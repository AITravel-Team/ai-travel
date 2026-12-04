import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  formatDdMmYyyy,
  getDestinationTodayIso,
  resolveQaTripDate,
} from '../e2e/week4DateHarness.mjs';
import {
  selectBudgetBasis,
  validateTripInput,
} from '../../src/features/trip-input/validateTripInput.ts';
import {
  failMockGeneration,
  markMockGenerationUnknown,
  retryMockGeneration,
  startMockGeneration,
  succeedMockGeneration,
} from '../../src/features/generation/mockGenerationState.ts';
import { canConfirmDraft } from '../../src/features/itinerary/confirmationGate.ts';
import {
  createInitialState,
  itineraryReducer,
} from '../../src/features/itinerary/itineraryReducer.ts';
import { validateDraft } from '../../src/features/itinerary/validation.ts';
import { createMockItinerary } from '../../src/mocks/fixtures.ts';
import {
  createTripStorage,
  SAVED_TRIPS_KEY,
  SCHEMA_VERSION,
} from '../../src/services/storage/tripStorageCore.ts';

/**
 * W4-10 / M10 — Cross-module regression & fault harness on approved baseline contracts.
 * Traceability:
 * - US-005 / FR-005: AC-013, AC-014, AC-015, AC-016 (AC-018 date horizon kept pending, not asserted)
 * - US-006 / FR-006: AC-019, AC-020, AC-021 (AC-022 people-change/max kept pending, not asserted)
 * - US-008 / FR-008: AC-029, AC-031, AC-032, AC-033
 * - US-012 / US-014..017 / FR-016..021: AC-047, AC-056..060, AC-063, AC-064, AC-066, AC-069..073, AC-110
 * - US-019 / FR-023..024: AC-077, AC-078, AC-079, AC-081, AC-082 (AC-083 recovery kept pending)
 */

const BASE_FORM = {
  region: 'Đà Nẵng – Hội An',
  startDate: '2026-12-02',
  numberOfDays: '2',
  travelerCount: '3',
  budgetAmount: '1000000',
  budgetBasis: 'group',
};

test('W4-10 [AC-013..015]: accepts exact destination today boundary, dash/whitespace region normalization, and leap-year calendar rules', () => {
  const todayCtx = { todayAtDestination: '2026-12-02' };

  // Exact todayAtDestination is valid per PO-2026-11-20-01 ("không trước ngày hiện tại tại điểm đến")
  const exactToday = validateTripInput(BASE_FORM, todayCtx);
  assert.equal(exactToday.ready, true);

  // Region dash/whitespace variants within the sole approved Đà Nẵng – Hội An scope
  for (const regionVariant of [
    'Đà Nẵng - Hội An',
    'Đà Nẵng – Hội An',
    '  Đà Nẵng   —   Hội An  ',
  ]) {
    const res = validateTripInput({ ...BASE_FORM, region: regionVariant }, todayCtx);
    assert.equal(res.ready, true);
  }

  // Approved days (1, 2, 3) and travelerCount (1, 10) boundaries
  for (const numberOfDays of ['1', '2', '3']) {
    for (const travelerCount of ['1', '10']) {
      const res = validateTripInput({ ...BASE_FORM, numberOfDays, travelerCount }, todayCtx);
      assert.equal(res.ready, true);
    }
  }

  // Non-leap 2026-02-29 rejected; leap 2028-02-29 accepted
  const nonLeap = validateTripInput({ ...BASE_FORM, startDate: '2026-02-29' }, { todayAtDestination: '2026-02-01' });
  assert.equal(nonLeap.ready, false);
  if (!nonLeap.ready) assert.equal(nonLeap.fieldErrors.startDate, 'invalid-date');

  const leapYear = validateTripInput({ ...BASE_FORM, startDate: '2028-02-29' }, { todayAtDestination: '2026-12-02' });
  assert.equal(leapYear.ready, true);
});

test('W4-10 [E2E-HARNESS / AC-014]: reproduces fixed-date E2E drift on 2026-12-02 and verifies dynamic Asia/Ho_Chi_Minh date helper', () => {
  const dec02Context = { todayAtDestination: '2026-12-02' };

  for (const staleE2eDate of ['2026-11-28', '2026-12-01']) {
    const staleCheck = validateTripInput({ ...BASE_FORM, startDate: staleE2eDate }, dec02Context);
    assert.equal(staleCheck.ready, false);
    if (!staleCheck.ready) assert.equal(staleCheck.fieldErrors.startDate, 'date-in-past');
  }

  // Late UTC afternoon (17:30Z = 00:30+07 next day in Asia/Ho_Chi_Minh) resolves destination date accurately
  const resolved = resolveQaTripDate({ now: new Date('2026-12-02T17:30:00.000Z') });
  assert.equal(resolved.isoDate, '2026-12-03');
  assert.equal(resolved.displayDateDdMmYyyy, '03/12/2026');
  assert.equal(resolved.openSavedButtonLabel, 'Mở lịch trình 2026-12-03');

  const todayIso = getDestinationTodayIso(new Date('2026-12-02T10:00:00.000Z'));
  assert.equal(todayIso, '2026-12-02');
  assert.equal(formatDdMmYyyy(todayIso), '02/12/2026');

  const validWithHarness = validateTripInput(
    { ...BASE_FORM, startDate: resolved.isoDate },
    { todayAtDestination: todayIso },
  );
  assert.equal(validWithHarness.ready, true);
  assert.throws(() => resolveQaTripDate({ envDateIso: '28/11/2026' }), /YYYY-MM-DD/);
});

test('W4-10 [AC-019..021]: repeated group/person switches never drift indivisible canonical totals and survive storage 0.2 round-trip', async () => {
  const cases = [
    { groupTotalVnd: 1_000_000, travelers: 3, expectedPersonDisplay: '333333' },
    { groupTotalVnd: 1_000_001, travelers: 7, expectedPersonDisplay: '142857' },
    { groupTotalVnd: 2_500_000, travelers: 6, expectedPersonDisplay: '416667' },
  ];

  const memory = new Map();
  const storage = createTripStorage({
    getItem: async (k) => memory.get(k) ?? null,
    setItem: async (k, v) => {
      memory.set(k, v);
    },
    removeItem: async (k) => {
      memory.delete(k);
    },
  });

  for (const { groupTotalVnd, travelers, expectedPersonDisplay } of cases) {
    let current = { basis: 'group', groupTotalVnd, displayAmount: String(groupTotalVnd) };
    for (let cycle = 0; cycle < 4; cycle++) {
      const asPerson = selectBudgetBasis(current, 'person', travelers);
      assert.equal(asPerson.groupTotalVnd, groupTotalVnd);
      assert.equal(asPerson.displayAmount, expectedPersonDisplay);

      const asGroup = selectBudgetBasis(asPerson, 'group', travelers);
      assert.equal(asGroup.groupTotalVnd, groupTotalVnd);
      assert.equal(asGroup.displayAmount, String(groupTotalVnd));
      current = asGroup;
    }

    const personSelection = selectBudgetBasis(current, 'person', travelers);
    const validated = validateTripInput(
      {
        ...BASE_FORM,
        travelerCount: String(travelers),
        budgetAmount: String(personSelection.groupTotalVnd),
        budgetBasis: 'group',
      },
      { todayAtDestination: '2026-12-02' },
    );
    assert.equal(validated.ready, true);
    if (!validated.ready) continue;

    const tripId = `trip-budget-${travelers}`;
    const itinerary = createMockItinerary(
      {
        ...validated.value,
        budget: {
          ...validated.value.budget,
          rawAmount: personSelection.displayAmount,
          basis: 'person',
          groupTotalVnd: personSelection.groupTotalVnd,
        },
      },
      tripId,
    );

    await storage.save(itinerary);
    const saved = await storage.get(tripId);
    assert.ok(saved);
    assert.equal(saved.schemaVersion, SCHEMA_VERSION);
    assert.equal(saved.itinerary.inputSnapshot.budget.basis, 'person');
    assert.equal(saved.itinerary.inputSnapshot.budget.rawAmount, expectedPersonDisplay);
    assert.equal(saved.itinerary.inputSnapshot.budget.groupTotalVnd, groupTotalVnd);
  }
});

test('W4-10 [AC-029, AC-031..033]: generation state isolates input snapshot and ignores late error, unknown, or post-terminal responses', () => {
  const mutableInput = {
    region: 'Đà Nẵng – Hội An',
    startDate: '2026-12-02',
    numberOfDays: 2,
    travelerCount: 2,
    budget: { rawAmount: '2000000', basis: 'group', currency: 'VND', groupTotalVnd: 2000000 },
    optionalPreferences: ['biển'],
  };

  const firstAttempt = startMockGeneration('req-1', 'FX-01', mutableInput);
  // External caller mutation after submission must not alter captured attempt input
  mutableInput.budget.groupTotalVnd = 999;
  mutableInput.optionalPreferences.push('ẩm thực');
  assert.equal(firstAttempt.input.budget.groupTotalVnd, 2000000);
  assert.deepEqual(firstAttempt.input.optionalPreferences, ['biển']);

  // Transition req-1 -> error -> retry as req-2
  const failedFirst = failMockGeneration(firstAttempt, 'req-1', 'provider timeout');
  const activeRetry = retryMockGeneration(failedFirst, 'req-2');

  // Late failure or late unknown from req-1 must not overwrite active req-2
  assert.equal(failMockGeneration(activeRetry, 'req-1', 'late error'), activeRetry);
  assert.equal(markMockGenerationUnknown(activeRetry, 'req-1'), activeRetry);

  // Late success arriving after terminal error or unknown must never fabricate success (AC-032/AC-033)
  const sampleItinerary = createMockItinerary(firstAttempt.input, 'late-itin');
  assert.equal(succeedMockGeneration(failedFirst, 'req-1', sampleItinerary).generation.status, 'error');

  const unknownAttempt = markMockGenerationUnknown(
    startMockGeneration('req-u', 'FX-03', firstAttempt.input),
    'req-u',
  );
  assert.equal(succeedMockGeneration(unknownAttempt, 'req-u', sampleItinerary).generation.status, 'unknown');
});

test('W4-10 [AC-047, AC-056..073, AC-110]: multi-day atomic batch confirm, hard+soft block precedence, double-confirm guard, and post-discard late check safety', () => {
  const baseTrip = createMockItinerary(
    {
      region: 'Đà Nẵng – Hội An',
      startDate: '2026-12-02',
      numberOfDays: 2,
      travelerCount: 2,
      budget: { rawAmount: '2000000', basis: 'group', currency: 'VND', groupTotalVnd: 2000000 },
    },
    'trip-multiday',
  );

  let state = itineraryReducer(createInitialState(baseTrip), {
    type: 'START_EDITING',
    draftId: 'draft-w4',
  });

  // Out-of-range dayIndex or unknown activity id must not mutate draft or bump revision (AC-059)
  const untouchedDay = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 99,
    activity: { ...baseTrip.days[0].activities[0], name: 'Ignored' },
  });
  assert.equal(untouchedDay, state);
  const untouchedAct = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: { ...baseTrip.days[0].activities[0], id: 'non-existent', name: 'Ignored' },
  });
  assert.equal(untouchedAct, state);

  // Edit Day 1 and Day 2 with identical clock hours (08:30-10:00): valid across separate days
  const d1Act1 = state.draft.proposedDays[0].activities[0];
  const d2Act1 = state.draft.proposedDays[1].activities[0];
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: { ...d1Act1, name: 'Bình minh Mỹ Khê', start: '08:30', end: '10:00' },
  });
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 2,
    activity: { ...d2Act1, name: 'Dạo phố cổ sớm', start: '08:30', end: '10:00' },
  });
  assert.equal(state.draft.pendingChanges.length, 2);
  assert.deepEqual(state.currentItinerary, baseTrip);

  // Zero-duration interval (10:00-10:00) must trigger hard invalid time range
  const zeroLenDraft = {
    ...state.draft,
    proposedDays: [
      {
        ...state.draft.proposedDays[0],
        activities: [
          { ...state.draft.proposedDays[0].activities[0], start: '10:00', end: '10:00' },
        ],
      },
    ],
  };
  const zeroLenCheck = validateDraft(zeroLenDraft, state.currentItinerary.inputSnapshot.numberOfDays);
  assert.equal(zeroLenCheck.status, 'conflict');
  assert.ok(zeroLenCheck.conflicts.some((c) => c.code === 'HARD_INVALID_TIME_RANGE'));

  // Mixed hard + soft conflicts must still block confirmation even if status='ready' (AC-047)
  const mixedCheck = {
    draftId: state.draft.id,
    draftRevision: state.draft.revision,
    status: 'ready',
    conflicts: [
      { code: 'SOFT_SAMPLE', severity: 'soft', message: 'Soft warning', activityIds: [d1Act1.id] },
      { code: 'HARD_TIME_OVERLAP', severity: 'hard', message: 'Hard overlap', activityIds: [d1Act1.id] },
    ],
    consequences: [],
  };
  const mixedGate = canConfirmDraft(state.draft, mixedCheck);
  assert.equal(mixedGate.canConfirm, false);
  assert.equal(mixedGate.code, 'BLOCKED_HARD_CONFLICT');
  const blockedMixed = itineraryReducer(
    itineraryReducer(state, { type: 'SET_CHECK_RESULT', checkResult: mixedCheck }),
    { type: 'CONFIRM_BATCH' },
  );
  assert.deepEqual(blockedMixed.currentItinerary, baseTrip);

  // Valid check -> atomic multi-day CONFIRM_BATCH -> immediate duplicate CONFIRM_BATCH (AC-066, AC-070)
  const validCheck = validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays);
  assert.equal(validCheck.status, 'ready');
  const readyState = itineraryReducer(state, { type: 'SET_CHECK_RESULT', checkResult: validCheck });
  const confirmedOnce = itineraryReducer(readyState, { type: 'CONFIRM_BATCH' });
  assert.equal(confirmedOnce.draft, null);
  assert.equal(confirmedOnce.currentItinerary.days[0].activities[0].name, 'Bình minh Mỹ Khê');
  assert.equal(confirmedOnce.currentItinerary.days[1].activities[0].name, 'Dạo phố cổ sớm');
  assert.equal(confirmedOnce.currentItinerary.days[0].activities[0].poiId, d1Act1.poiId);
  assert.equal(confirmedOnce.currentItinerary.days[1].activities[0].poiId, d2Act1.poiId);

  const confirmedTwice = itineraryReducer(confirmedOnce, { type: 'CONFIRM_BATCH' });
  assert.equal(confirmedTwice.draft, null);
  assert.equal(confirmedTwice.lastGateEvaluation.code, 'BLOCKED_NO_DRAFT');
  assert.deepEqual(confirmedTwice.currentItinerary, confirmedOnce.currentItinerary);

  // Discard draft -> late SET_CHECK_RESULT arriving afterwards cannot resurrect draft (AC-071, AC-073)
  let discardFlow = itineraryReducer(confirmedOnce, { type: 'START_EDITING', draftId: 'draft-discard' });
  discardFlow = itineraryReducer(discardFlow, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: { ...discardFlow.draft.proposedDays[0].activities[0], name: 'Bản nháp đã hủy' },
  });
  const staleInFlightCheck = validateDraft(discardFlow.draft, discardFlow.currentItinerary.inputSnapshot.numberOfDays);
  discardFlow = itineraryReducer(discardFlow, { type: 'DISCARD_DRAFT' });
  const afterLateCheck = itineraryReducer(discardFlow, {
    type: 'SET_CHECK_RESULT',
    checkResult: staleInFlightCheck,
  });
  assert.equal(afterLateCheck.draft, null);
  assert.equal(afterLateCheck.checkResult, null);
  assert.deepEqual(afterLateCheck.currentItinerary, confirmedOnce.currentItinerary);
});

test('W4-10 [AC-077..079, AC-081..082]: storage read failure recovery and opened-record update retry without duplicating or mutating sibling trips', async () => {
  const backing = new Map();
  let failNextRead = false;
  let failNextWrite = false;

  const adapter = {
    async getItem(key) {
      if (failNextRead) {
        failNextRead = false;
        throw new Error('simulated read failure');
      }
      return backing.get(key) ?? null;
    },
    async setItem(key, value) {
      if (failNextWrite) {
        failNextWrite = false;
        throw new Error('simulated write failure');
      }
      backing.set(key, value);
    },
    async removeItem(key) {
      backing.delete(key);
    },
  };

  const trips = createTripStorage(adapter);
  const baseInput = {
    region: 'Đà Nẵng – Hội An',
    startDate: '2026-12-02',
    numberOfDays: 1,
    travelerCount: 2,
    budget: { rawAmount: '1500000', basis: 'group', currency: 'VND', groupTotalVnd: 1500000 },
  };

  const tripA = createMockItinerary(baseInput, 'trip-a');
  const tripB = createMockItinerary({ ...baseInput, startDate: '2026-12-03' }, 'trip-b');
  await trips.save(tripA);
  await trips.save(tripB);
  const rawAfterSeed = backing.get(SAVED_TRIPS_KEY);
  const snapshotBeforeUpdateB = await trips.get('trip-b');

  // Read failures reject cleanly, leave stored bytes intact, and do not wedge the operation queue
  failNextRead = true;
  await assert.rejects(trips.list(), /simulated read failure/);
  failNextRead = true;
  await assert.rejects(trips.get('trip-a'), /simulated read failure/);
  failNextRead = true;
  await assert.rejects(trips.save(tripA), /simulated read failure/);
  assert.equal(backing.get(SAVED_TRIPS_KEY), rawAfterSeed);

  // Recovery after read failure returns both records
  assert.equal((await trips.list()).length, 2);

  // Updating opened record trip-a: write failure then retry updates in place without duplicating or touching trip-b
  const reopenedA = await trips.get('trip-a');
  assert.ok(reopenedA);
  const updatedItineraryA = structuredClone(reopenedA.itinerary);
  updatedItineraryA.days[0].activities[0].name = 'Cập nhật sau mở lại';

  failNextWrite = true;
  await assert.rejects(trips.save(updatedItineraryA), /simulated write failure/);
  assert.equal(backing.get(SAVED_TRIPS_KEY), rawAfterSeed);

  await trips.save(updatedItineraryA);
  const finalList = await trips.list();
  assert.equal(finalList.length, 2);
  assert.deepEqual(
    finalList.map((r) => r.itinerary.id),
    ['trip-b', 'trip-a'],
  );
  assert.equal((await trips.get('trip-a')).itinerary.days[0].activities[0].name, 'Cập nhật sau mở lại');
  assert.deepEqual(await trips.get('trip-b'), snapshotBeforeUpdateB);
});
