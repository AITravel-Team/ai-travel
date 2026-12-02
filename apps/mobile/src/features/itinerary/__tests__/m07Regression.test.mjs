import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canConfirmDraft } from '../confirmationGate.ts';
import { createInitialState, itineraryReducer } from '../itineraryReducer.ts';
import { validateDraft } from '../validation.ts';

function sampleItinerary() {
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
    },
    days: [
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
            priceEstimate: 0,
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

  const check = validateDraft(state.draft);
  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: check,
  });

  // Dispatching START_EDITING again must NOT reset draft, revision, pendingChanges, or checkResult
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
    let state = itineraryReducer(createInitialState(sampleItinerary()), {
      type: 'START_EDITING',
      draftId: `draft-time-start-${String(badTime)}`,
    });

    // Invalid start
    const badStartState = itineraryReducer(state, {
      type: 'UPDATE_ACTIVITY',
      dayIndex: 1,
      activity: { ...state.draft.proposedDays[0].activities[0], start: badTime },
    });
    const startCheck = validateDraft(badStartState.draft);
    assert.equal(startCheck.status, 'conflict');
    assert.ok(startCheck.conflicts.some((c) => c.code === 'HARD_INVALID_TIME_RANGE' && c.severity === 'hard'));
    assert.equal(canConfirmDraft(badStartState.draft, startCheck).canConfirm, false);

    // Invalid end
    const badEndState = itineraryReducer(state, {
      type: 'UPDATE_ACTIVITY',
      dayIndex: 1,
      activity: { ...state.draft.proposedDays[0].activities[0], end: badTime },
    });
    const endCheck = validateDraft(badEndState.draft);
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

  // Adjacent interval: act-1 ends at 10:30, act-2 starts at 10:30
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

  const check = validateDraft(state.draft);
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
