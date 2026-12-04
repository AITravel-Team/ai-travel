import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createMockItinerary } from '../../src/mocks/fixtures.ts';
import { createInitialState, itineraryReducer } from '../../src/features/itinerary/itineraryReducer.ts';
import { canConfirmDraft } from '../../src/features/itinerary/confirmationGate.ts';
import { createTripStorage, SAVED_TRIPS_KEY } from '../../src/services/storage/tripStorageCore.ts';

// W4-10/#44: approved current/record preservation and non-ready guards.
// AC-077/078/079/082/110: logic regression subsets, not integrated/native AC PASS.
// Existing schema 0.2 and mock fixtures only; no new domain/API/ack policy.
const input = {
  region: 'Đà Nẵng – Hội An', startDate: '2026-12-02',
  numberOfDays: 1, travelerCount: 2,
  budget: { rawAmount: '1000000', basis: 'group', currency: 'VND', groupTotalVnd: 1000000 },
};
const trip = (id) => createMockItinerary(input, id);
function deferred() {
  let resolve;
  const promise = new Promise((done) => { resolve = done; });
  return { promise, resolve };
}

test('W4 queued read waits for committed save; a second queued save preserves both record identities [AC-077/079/082 subset]', async () => {
  const values = new Map();
  const entered = deferred();
  const release = deferred();
  let writes = 0;
  const storage = createTripStorage({
    getItem: async (key) => values.get(key) ?? null,
    setItem: async (key, value) => {
      if (++writes === 1) { entered.resolve(); await release.promise; }
      values.set(key, value);
    },
    removeItem: async (key) => { values.delete(key); },
  });
  const expectedA = trip('queued-a');
  const expectedB = trip('queued-b');
  const firstSave = storage.save(expectedA);
  await entered.promise;
  assert.equal(values.has(SAVED_TRIPS_KEY), false);

  let readFinished = false;
  const queuedRead = storage.get('queued-a').then((record) => { readFinished = true; return record; });
  const secondSave = storage.save(expectedB);
  await Promise.resolve();
  assert.equal(readFinished, false);
  release.resolve();
  await Promise.all([firstSave, secondSave]);

  assert.deepEqual((await queuedRead).itinerary, expectedA);
  assert.deepEqual((await storage.get('queued-b')).itinerary, expectedB);
  assert.deepEqual((await storage.list()).map((record) => record.itinerary.id), ['queued-b', 'queued-a']);
});

test('W4 failed in-flight update preserves old record while the already queued new-trip intent completes [AC-078/082 subset]', async () => {
  const originalA = trip('existing-a');
  const values = new Map([[SAVED_TRIPS_KEY, JSON.stringify([{
    schemaVersion: '0.2', itinerary: originalA,
    savedAt: '2026-12-02T00:00:00.000Z', saveStatus: 'saved',
  }])]]);
  const entered = deferred();
  const release = deferred();
  let rejectFirstWrite = true;
  const storage = createTripStorage({
    getItem: async (key) => values.get(key) ?? null,
    setItem: async (key, value) => {
      if (rejectFirstWrite) {
        rejectFirstWrite = false;
        entered.resolve();
        await release.promise;
        throw new Error('QA in-flight write failure');
      }
      values.set(key, value);
    },
    removeItem: async (key) => { values.delete(key); },
  });
  const rawBefore = values.get(SAVED_TRIPS_KEY);
  const updateA = structuredClone(originalA);
  updateA.days[0].activities[0].name = 'Thay đổi chưa được ghi';
  const failedUpdate = storage.save(updateA);
  const rejected = assert.rejects(failedUpdate, /QA in-flight write failure/);
  await entered.promise;
  const expectedB = trip('new-b');
  const pendingNewTrip = storage.save(expectedB);
  assert.equal(values.get(SAVED_TRIPS_KEY), rawBefore);
  release.resolve();
  await Promise.all([rejected, pendingNewTrip]);

  assert.deepEqual((await storage.get('existing-a')).itinerary, originalA);
  assert.deepEqual((await storage.get('new-b')).itinerary, expectedB);
  assert.equal((await storage.list()).length, 2);
  assert.deepEqual(originalA, trip('existing-a'));
});

test('W4 conflict status without hard entries and an unsupported runtime status never pass the apply boundary [AC-110 guard subset]', () => {
  const original = trip('guard-trip');
  let state = itineraryReducer(createInitialState(original), { type: 'START_EDITING', draftId: 'guard-draft' });
  const activity = state.draft.proposedDays[0].activities[0];
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY', dayIndex: 1,
    activity: { ...activity, name: 'Tên chỉ ở bản nháp' },
  });
  for (const status of ['conflict', 'unsupported-qa-status']) {
    // The second value is intentionally invalid input to this JS boundary, not a new enum.
    const result = {
      draftId: state.draft.id, draftRevision: state.draft.revision,
      status, conflicts: [], consequences: [],
    };
    assert.equal(canConfirmDraft(state.draft, result).canConfirm, false);
    const checked = itineraryReducer(state, { type: 'SET_CHECK_RESULT', checkResult: result });
    const after = itineraryReducer(checked, { type: 'CONFIRM_BATCH' });
    assert.deepEqual(after.currentItinerary, original);
    assert.deepEqual(after.draft, state.draft);
    assert.equal(after.lastGateEvaluation.canConfirm, false);
  }
});
