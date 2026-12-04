import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canConfirmDraft } from '../confirmationGate.ts';
import { createInitialState, itineraryReducer } from '../itineraryReducer.ts';
import {
  UNKNOWN_BUDGET_COVERAGE_TEXT,
  getActivityTimeValidation,
  getReviewHeaderStatus,
  getTimelineBudgetDisplay,
  getVisibleTimelineDays,
} from '../itineraryViewModel.ts';
import { validateDraft } from '../validation.ts';

function sampleItinerary(overrides = {}) {
  return {
    id: 'itin-w4-reg-01',
    inputSnapshot: {
      region: 'Đà Nẵng – Hội An',
      startDate: '2026-12-05',
      numberOfDays: 2,
      travelerCount: 2,
      budget: {
        rawAmount: '2000000',
        basis: 'group',
        currency: 'VND',
        groupTotalVnd: 2000000,
      },
      ...(overrides.inputSnapshot || {}),
    },
    days: overrides.days || [
      {
        dayIndex: 1,
        date: '2026-12-05',
        activities: [
          {
            id: 'act-1',
            name: 'Bãi biển Mỹ Khê',
            poiId: 'my-khe',
            start: '08:00',
            end: '10:00',
            duration: 120,
            travelEstimate: 15,
            priceEstimate: 0,
          },
          {
            id: 'act-2',
            name: 'Cầu Rồng',
            poiId: 'cau-rong',
            start: '10:30',
            end: '12:00',
            duration: 90,
            travelEstimate: 15,
            priceEstimate: null,
          },
        ],
      },
      {
        dayIndex: 2,
        date: '2026-12-06',
        activities: [
          {
            id: 'act-3',
            name: 'Phố cổ Hội An',
            poiId: 'hoi-an',
            start: '16:00',
            end: '19:00',
            duration: 180,
            travelEstimate: 35,
            priceEstimate: 80000,
          },
        ],
      },
    ],
  };
}

test('W4-07 regression: START_EDITING preserves existing active draft and checkResult', () => {
  let state = itineraryReducer(createInitialState(sampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-active-1',
  });

  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      ...state.draft.proposedDays[0].activities[0],
      name: 'Mỹ Khê buổi sáng',
    },
  });

  const check = validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays);
  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: check,
  });

  const nextState = itineraryReducer(state, {
    type: 'START_EDITING',
    draftId: 'draft-new-should-ignore',
  });

  assert.equal(nextState.draft.id, 'draft-active-1');
  assert.equal(nextState.draft.revision, 2);
  assert.equal(nextState.draft.pendingChanges.length, 1);
  assert.equal(nextState.draft.proposedDays[0].activities[0].name, 'Mỹ Khê buổi sáng');
  assert.deepEqual(nextState.checkResult, check);
});

for (const badTime of ['9:00', '24:00', '25:00', '09:60', '09:xx', '09:00abc', '', null]) {
  test(`W4-07 regression: strict HH:mm rejects invalid start/end "${String(badTime)}"`, () => {
    const state = itineraryReducer(createInitialState(sampleItinerary()), {
      type: 'START_EDITING',
      draftId: `draft-time-${String(badTime)}`,
    });

    const badStartState = itineraryReducer(state, {
      type: 'UPDATE_ACTIVITY',
      dayIndex: 1,
      activity: { ...state.draft.proposedDays[0].activities[0], start: badTime },
    });
    const startCheck = validateDraft(badStartState.draft, badStartState.currentItinerary.inputSnapshot.numberOfDays);
    assert.equal(startCheck.status, 'conflict');
    assert.ok(startCheck.conflicts.some((c) => c.code === 'HARD_INVALID_TIME_RANGE' && c.severity === 'hard'));
    assert.equal(canConfirmDraft(badStartState.draft, startCheck).canConfirm, false);

    const badEndState = itineraryReducer(state, {
      type: 'UPDATE_ACTIVITY',
      dayIndex: 1,
      activity: { ...state.draft.proposedDays[0].activities[0], end: badTime },
    });
    const endCheck = validateDraft(badEndState.draft, badEndState.currentItinerary.inputSnapshot.numberOfDays);
    assert.equal(endCheck.status, 'conflict');
    assert.ok(endCheck.conflicts.some((c) => c.code === 'HARD_INVALID_TIME_RANGE' && c.severity === 'hard'));
    assert.equal(canConfirmDraft(badEndState.draft, endCheck).canConfirm, false);
  });
}

test('W4-07 regression: strict HH:mm accepts 00:00-23:59 boundaries and adjacent slots', () => {
  let state = itineraryReducer(createInitialState(sampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-valid-bounds',
  });

  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      ...state.draft.proposedDays[0].activities[0],
      start: '00:00',
      end: '10:30',
    },
  });
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 2,
    activity: {
      ...state.draft.proposedDays[1].activities[0],
      start: '20:00',
      end: '23:59',
    },
  });

  const check = validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays);
  assert.equal(check.status, 'ready');
  assert.equal(check.conflicts.length, 0);
  assert.equal(canConfirmDraft(state.draft, check).canConfirm, true);
});

test('W4-07 regression: UPDATE_ACTIVITY keeps poiId and non-editable metadata immutable', () => {
  let state = itineraryReducer(createInitialState(sampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-field-guard',
  });

  const original = state.draft.proposedDays[0].activities[0];
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      ...original,
      name: 'Bãi biển Mỹ Khê (Sáng sớm)',
      poiId: 'poi-hijacked',
      duration: 999,
      travelEstimate: 999,
      priceEstimate: 999999,
    },
  });

  const updated = state.draft.proposedDays[0].activities[0];
  assert.equal(updated.name, 'Bãi biển Mỹ Khê (Sáng sớm)');
  assert.equal(updated.poiId, 'my-khe');
  assert.equal(updated.duration, 120);
  assert.equal(updated.travelEstimate, 15);
  assert.equal(updated.priceEstimate, 0);
});

test('W4-07 regression: repeated CONFIRM_BATCH does not double-apply changes', () => {
  let state = itineraryReducer(createInitialState(sampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-double-confirm',
  });

  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: { ...state.draft.proposedDays[0].activities[0], name: 'Tên mới một lần' },
  });
  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays),
  });

  const firstConfirm = itineraryReducer(state, { type: 'CONFIRM_BATCH' });
  assert.equal(firstConfirm.draft, null);
  assert.equal(firstConfirm.currentItinerary.days[0].activities[0].name, 'Tên mới một lần');

  // Second confirm after draft closed is blocked cleanly without changing currentItinerary
  const secondConfirm = itineraryReducer(firstConfirm, { type: 'CONFIRM_BATCH' });
  assert.equal(secondConfirm.draft, null);
  assert.deepEqual(secondConfirm.currentItinerary, firstConfirm.currentItinerary);
  assert.equal(secondConfirm.lastGateEvaluation?.code, 'BLOCKED_NO_DRAFT');
});

test('W4-07 view-model: getVisibleTimelineDays enforces 1-3 day limit (D02)', () => {
  const fourDayInput = sampleItinerary({
    days: [
      { dayIndex: 1, date: '2026-12-05', activities: [] },
      { dayIndex: 2, date: '2026-12-06', activities: [] },
      { dayIndex: 3, date: '2026-12-07', activities: [] },
      { dayIndex: 4, date: '2026-12-08', activities: [] },
    ],
  });

  const visible = getVisibleTimelineDays(fourDayInput);
  assert.equal(visible.length, 3);
  assert.deepEqual(visible.map((d) => d.dayIndex), [1, 2, 3]);
});

test('W4-07 view-model: getTimelineBudgetDisplay separates input budget, coverage, known-zero and unknown (AC-038, AC-042)', () => {
  const perPersonTrip = sampleItinerary({
    inputSnapshot: {
      budget: {
        rawAmount: '1000000',
        basis: 'person',
        currency: 'VND',
        groupTotalVnd: 2000000,
      },
    },
  });

  const display = getTimelineBudgetDisplay(perPersonTrip);
  assert.equal(display.groupTotalVnd, 2000000);
  assert.equal(display.basis, 'person');
  assert.equal(display.isCoverageKnown, false);
  assert.equal(display.coverage, UNKNOWN_BUDGET_COVERAGE_TEXT);
  assert.ok(display.basisNote?.includes('tổng nhóm được giữ nguyên'));
  // Known-zero (act-1: 0) + paid (act-3: 80000) = 80000; null (act-2) counted separately as unknown
  assert.equal(display.sampleKnownTotalVnd, 80000);
  assert.equal(display.sampleKnownZeroCount, 1);
  assert.equal(display.sampleUnknownCount, 1);
  assert.equal(display.totalActivitiesCount, 3);

  const withContractCoverage = sampleItinerary({
    inputSnapshot: {
      budget: {
        rawAmount: '2000000',
        basis: 'group',
        currency: 'VND',
        groupTotalVnd: 2000000,
        coverage: 'Theo hợp đồng đã duyệt',
      },
    },
  });
  const contractDisplay = getTimelineBudgetDisplay(withContractCoverage);
  assert.equal(contractDisplay.isCoverageKnown, true);
  assert.equal(contractDisplay.coverage, 'Theo hợp đồng đã duyệt');
});

test('W4-07 view-model: getActivityTimeValidation detects invalid HH:mm, whitespace and inverted intervals', () => {
  const baseAct = sampleItinerary().days[0].activities[0];

  assert.deepEqual(getActivityTimeValidation(baseAct), {});

  const badStart = getActivityTimeValidation({ ...baseAct, start: '9:00' });
  assert.ok(badStart.startError);
  assert.equal(badStart.endError, undefined);

  // Leading/trailing whitespace must fail UI validation just like Domain validateDraft() (F01)
  for (const padded of [' 09:00', '09:00 ', ' 09:00 ']) {
    const startPadded = getActivityTimeValidation({ ...baseAct, start: padded, end: '10:00' });
    assert.ok(startPadded.startError, `expected startError for "${padded}"`);
    const endPadded = getActivityTimeValidation({ ...baseAct, start: '09:00', end: padded });
    assert.ok(endPadded.endError, `expected endError for "${padded}"`);

    const state = itineraryReducer(createInitialState(sampleItinerary()), {
      type: 'START_EDITING',
      draftId: `draft-ws-${padded}`,
    });
    const editedStart = itineraryReducer(state, {
      type: 'UPDATE_ACTIVITY',
      dayIndex: 1,
      activity: { ...state.draft.proposedDays[0].activities[0], start: padded, end: '10:00' },
    });
    assert.equal(validateDraft(editedStart.draft, editedStart.currentItinerary.inputSnapshot.numberOfDays).status, 'conflict');

    const editedEnd = itineraryReducer(state, {
      type: 'UPDATE_ACTIVITY',
      dayIndex: 1,
      activity: { ...state.draft.proposedDays[0].activities[0], start: '09:00', end: padded },
    });
    assert.equal(validateDraft(editedEnd.draft, editedEnd.currentItinerary.inputSnapshot.numberOfDays).status, 'conflict');
  }

  const inverted = getActivityTimeValidation({ ...baseAct, start: '12:00', end: '10:00' });
  assert.equal(inverted.startError, undefined);
  assert.equal(inverted.endError, 'Giờ kết thúc phải sau giờ bắt đầu.');

  const equal = getActivityTimeValidation({ ...baseAct, start: '12:00', end: '12:00' });
  assert.equal(equal.endError, 'Giờ kết thúc phải sau giờ bắt đầu.');
});

test('W4-07 regression: rejected CONFIRM_BATCH due to stale state keeps draft non-null', () => {
  let state = itineraryReducer(createInitialState(sampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-stale-confirm',
  });
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: { ...state.draft.proposedDays[0].activities[0], name: 'Thay đổi 1' },
  });
  const staleCheck = validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays);
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: { ...state.draft.proposedDays[0].activities[0], name: 'Thay đổi 2' },
  });
  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: staleCheck,
  });

  const rejected = itineraryReducer(state, { type: 'CONFIRM_BATCH' });
  assert.ok(rejected.draft !== null);
  assert.equal(rejected.lastGateEvaluation?.code, 'BLOCKED_STALE_REVISION');
});

test('W4-07 view-model: getReviewHeaderStatus avoids technical codes and reflects gate state accurately', () => {
  const state = itineraryReducer(createInitialState(sampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-header-1',
  });
  const edited = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: { ...state.draft.proposedDays[0].activities[0], name: 'Tên mới' },
  });
  const draft = edited.draft;

  const staleCheck = { draftId: draft.id, draftRevision: 1, status: 'ready', conflicts: [], consequences: [] };
  const staleGate = canConfirmDraft(draft, staleCheck);
  const staleHeader = getReviewHeaderStatus(draft, staleCheck, staleGate);
  assert.equal(staleHeader.title, 'Chưa thể xác nhận');
  assert.ok(staleHeader.subtitle.includes('không còn khớp'));
  assert.equal(staleHeader.subtitle.includes('BLOCKED_'), false);

  const checkingCheck = { draftId: draft.id, draftRevision: draft.revision, status: 'checking', conflicts: [], consequences: [] };
  const checkingHeader = getReviewHeaderStatus(draft, checkingCheck, canConfirmDraft(draft, checkingCheck));
  assert.equal(checkingHeader.title, 'Đang kiểm tra thay đổi');

  const softCheck = {
    draftId: draft.id,
    draftRevision: draft.revision,
    status: 'ready',
    conflicts: [{ code: 'SOFT_SAMPLE', severity: 'soft', message: 'Cảnh báo mẫu', activityIds: ['act-1'] }],
    consequences: [],
  };
  const softHeader = getReviewHeaderStatus(draft, softCheck, canConfirmDraft(draft, softCheck));
  assert.equal(softHeader.title, 'Xem lại thay đổi');
  assert.ok(softHeader.subtitle.includes('cảnh báo'));
});


test('W4-07 regression: expected day count comes from input, never truncated draft', () => {
  const state = itineraryReducer(createInitialState(sampleItinerary()), {
    type: 'START_EDITING', draftId: 'draft-missing-day',
  });
  const truncated = { ...state.draft, proposedDays: state.draft.proposedDays.slice(0, 1) };
  const check = validateDraft(truncated, state.currentItinerary.inputSnapshot.numberOfDays);
  assert.equal(check.status, 'conflict');
  assert.ok(check.conflicts.some(c => c.code === 'HARD_MISSING_DAY_INDEX'));
  assert.equal(canConfirmDraft(truncated, check).canConfirm, false);
});
