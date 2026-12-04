import test from 'node:test';
import assert from 'node:assert/strict';
import { createMockItinerary, pois } from '../../src/mocks/fixtures.ts';
import {
  createInitialState,
  itineraryReducer,
} from '../../src/features/itinerary/itineraryReducer.ts';
import { validateDraft } from '../../src/features/itinerary/validation.ts';
import { canConfirmDraft } from '../../src/features/itinerary/confirmationGate.ts';
import { createTripStorage, SAVED_TRIPS_KEY } from '../../src/services/storage/tripStorageCore.ts';
const input = {
  region: 'Đà Nẵng – Hội An',
  startDate: '2026-12-01',
  numberOfDays: 3,
  travelerCount: 3,
  budget: { rawAmount: '100', basis: 'group', currency: 'VND', groupTotalVnd: 100 },
};
const initial = () =>
  itineraryReducer(createInitialState(createMockItinerary(input, 'test-trip')), {
    type: 'START_EDITING',
    draftId: 'draft-integration',
  });
function edit(state, patch) {
  const a = state.draft.proposedDays[0].activities[0];
  return itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: { ...a, ...patch },
  });
}
function checked(state) {
  return itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays),
  });
}
test('fixtures cover 1–3 days, stable POI references and exact budget snapshot', () => {
  for (const n of [1, 2, 3]) {
    const data = createMockItinerary({ ...input, numberOfDays: n }, `trip-${n}`);
    assert.equal(data.days.length, n);
    assert.equal(data.inputSnapshot.budget.groupTotalVnd, 100);
    for (const d of data.days)
      for (const a of d.activities)
        assert.ok(pois.some((p) => p.id === a.poiId && p.evidence.status === 'mock'));
  }
});
for (const value of ['25:00', '09:xx', '09:00abc', '9:00', '', null])
  test(`invalid/missing time ${value} blocks commit`, () => {
    let s = edit(initial(), { name: 'Changed', start: value });
    s = checked(s);
    assert.equal(canConfirmDraft(s.draft, s.checkResult).canConfirm, false);
    const result = itineraryReducer(s, { type: 'CONFIRM_BATCH' });
    assert.deepEqual(result.currentItinerary, s.currentItinerary);
    assert.ok(result.draft);
  });
test('only editable fields can cross the reducer boundary, no caller alias', () => {
  let s = initial();
  const original = s.draft.proposedDays[0].activities[0];
  const malicious = { ...original, name: 'New name', poiId: 'injected', priceEstimate: 99999 };
  s = itineraryReducer(s, { type: 'UPDATE_ACTIVITY', dayIndex: 1, activity: malicious });
  malicious.name = 'External mutation';
  assert.equal(s.draft.proposedDays[0].activities[0].name, 'New name');
  assert.equal(s.draft.proposedDays[0].activities[0].poiId, original.poiId);
  assert.equal(s.draft.proposedDays[0].activities[0].priceEstimate, original.priceEstimate);
});
test('overlap blocks; adjacent intervals allowed; stale result cannot apply', () => {
  let s = edit(initial(), { name: 'Overlap', start: '12:00', end: '13:00' });
  s = checked(s);
  assert.ok(s.checkResult.conflicts.some((c) => c.code === 'HARD_TIME_OVERLAP'));
  s = edit(s, { end: '11:30', start: '10:30' });
  s = checked(s);
  assert.equal(canConfirmDraft(s.draft, s.checkResult).canConfirm, true);
  const old = s.checkResult;
  s = edit(s, { name: 'New revision' });
  s = itineraryReducer(s, { type: 'SET_CHECK_RESULT', checkResult: old });
  assert.equal(canConfirmDraft(s.draft, s.checkResult).canConfirm, false);
});
test('end-to-end: edit/check/commit/save/new reader/reopen/update retains one record; new trip adds another', async () => {
  const data = new Map();
  const adapter = {
    getItem: async (k) => data.get(k) ?? null,
    setItem: async (k, v) => {
      data.set(k, v);
    },
    removeItem: async (k) => data.delete(k),
  };
  let s = edit(initial(), { name: 'Updated itinerary' });
  s = checked(s);
  s = itineraryReducer(s, { type: 'CONFIRM_BATCH' });
  assert.equal(s.draft, null);
  const storage = createTripStorage(adapter);
  await storage.save(s.currentItinerary);
  const reopened = await createTripStorage(adapter).get('test-trip');
  assert.equal(reopened.itinerary.days[0].activities[0].name, 'Updated itinerary');
  await storage.save({ ...reopened.itinerary, days: reopened.itinerary.days });
  assert.equal((await storage.list()).length, 1);
  await storage.save(createMockItinerary(input, 'second-trip'));
  assert.equal((await storage.list()).length, 2);
  assert.ok(data.get(SAVED_TRIPS_KEY));
});
test('starting editing twice cannot silently discard pending draft', () => {
  const state = edit(initial(), { name: 'Keep this' });
  assert.equal(itineraryReducer(state, { type: 'START_EDITING', draftId: 'another' }), state);
});

import { validateTripInput } from '../../src/features/trip-input/validateTripInput.ts';
test('region outside approved scope cannot generate', () => {
  const v = {
    region: 'Hà Nội',
    startDate: '2026-12-01',
    numberOfDays: '1',
    travelerCount: '1',
    budgetAmount: '1',
    budgetBasis: 'group',
  };
  assert.equal(validateTripInput(v, { todayAtDestination: '2026-11-24' }).ready, false);
});
