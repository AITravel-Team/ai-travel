import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createInitialState,
  itineraryReducer,
} from '../../src/features/itinerary/itineraryReducer.ts';
import { validateDraft } from '../../src/features/itinerary/validation.ts';

function createSampleItinerary() {
  return {
    id: 'itin-dn-001',
    inputSnapshot: {
      region: 'Đà Nẵng - Hội An',
      startDate: '2026-12-01',
      numberOfDays: 1,
      travelerCount: 2,
      budget: {
        rawAmount: '3000000',
        basis: 'group',
        currency: 'VND',
        groupTotalVnd: 3000000,
      },
    },
    days: [
      {
        dayIndex: 1,
        date: '2026-12-01',
        activities: [
          {
            id: 'act-1',
            name: 'Chùa Linh Ứng',
            poiId: 'poi-linh-ung',
            start: '08:30',
            end: '10:30',
            duration: 120,
            travelEstimate: 15,
            priceEstimate: 0,
          },
          {
            id: 'act-2',
            name: 'Bãi biển Mỹ Khê',
            poiId: 'poi-my-khe',
            start: '15:30',
            end: '17:30',
            duration: 120,
            travelEstimate: 10,
            priceEstimate: 50000,
          },
        ],
      },
    ],
  };
}

test('Reducer: START_EDITING initializes draft with revision 1 and does not change currentItinerary', () => {
  const initialItinerary = createSampleItinerary();
  const state = createInitialState(initialItinerary);

  const nextState = itineraryReducer(state, {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  assert.notEqual(nextState.draft, null);
  assert.equal(nextState.draft.id, 'draft-test-01');
  assert.equal(nextState.draft.revision, 1);
  assert.equal(nextState.draft.pendingChanges.length, 0);
  assert.equal(nextState.draft.baseItineraryId, 'itin-dn-001');
  assert.deepEqual(nextState.draft.proposedDays, nextState.currentItinerary.days);
  assert.notStrictEqual(nextState.draft.proposedDays, nextState.currentItinerary.days);
  // Current itinerary giữ nguyên
  assert.deepEqual(nextState.currentItinerary, initialItinerary);
});

test('Reducer: START_EDITING preserves the existing draft and current itinerary', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng đã sửa',
      poiId: 'poi-linh-ung',
      start: '09:00',
      end: '11:00',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  const existingDraft = state.draft;
  const currentItinerarySnapshot = structuredClone(state.currentItinerary);
  const restartedState = itineraryReducer(state, {
    type: 'START_EDITING',
    draftId: 'draft-test-02',
  });

  assert.strictEqual(restartedState.draft, existingDraft);
  assert.equal(restartedState.draft.id, 'draft-test-01');
  assert.deepEqual(restartedState.currentItinerary, currentItinerarySnapshot);
});

test('Reducer: UPDATE_ACTIVITY with actual change increments revision and records pending change', () => {
  const state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  const updatedActivity = {
    id: 'act-1',
    name: 'Chùa Linh Ứng (Đã đổi tên)',
    poiId: 'poi-linh-ung',
    start: '09:00',
    end: '11:00',
    duration: 120,
    travelEstimate: 15,
    priceEstimate: 0,
  };

  const nextState = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: updatedActivity,
  });

  assert.equal(nextState.draft.revision, 2); // Tăng revision
  assert.equal(nextState.draft.pendingChanges.length, 1);
  assert.equal(nextState.draft.pendingChanges[0].targetId, 'act-1');
  assert.equal(nextState.draft.pendingChanges[0].before.name, 'Chùa Linh Ứng');
  assert.equal(nextState.draft.pendingChanges[0].after.name, 'Chùa Linh Ứng (Đã đổi tên)');
  // Lịch chính thức vẫn không bị thay đổi
  assert.equal(nextState.currentItinerary.days[0].activities[0].name, 'Chùa Linh Ứng');
});

test('Reducer: UPDATE_ACTIVITY with identical data does NOT increment revision and does not create fake change', () => {
  const state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  // Gửi lại đúng dữ liệu hiện tại đang có
  const identicalActivity = {
    id: 'act-1',
    name: 'Chùa Linh Ứng',
    poiId: 'poi-linh-ung',
    start: '08:30',
    end: '10:30',
    duration: 120,
    travelEstimate: 15,
    priceEstimate: 0,
  };

  const nextState = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: identicalActivity,
  });

  // Revision không tăng, pendingChanges vẫn là 0
  assert.equal(nextState.draft.revision, 1);
  assert.equal(nextState.draft.pendingChanges.length, 0);
});

test('Reducer: Reverting a modified activity back to original removes it from pendingChanges', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  // Bước 1: Sửa
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng Tạm',
      poiId: 'poi-linh-ung',
      start: '09:00',
      end: '11:00',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });
  assert.equal(state.draft.pendingChanges.length, 1);
  assert.equal(state.draft.revision, 2);

  // Bước 2: Sửa ngược lại y như ban đầu
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng',
      poiId: 'poi-linh-ung',
      start: '08:30',
      end: '10:30',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  // Đã quay về gốc: pendingChanges bị xóa đi
  assert.equal(state.draft.pendingChanges.length, 0);
  assert.equal(state.draft.revision, 3); // Revision vẫn tăng vì có thao tác sửa đổi draft
});

test('Reducer: UPDATE_ACTIVITY invalidates previous checkResult', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  // Sửa lần 1
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng (Lần 1)',
      poiId: 'poi-linh-ung',
      start: '08:30',
      end: '10:30',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  // Gắn checkResult hợp lệ cho revision 2
  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: {
      draftId: 'draft-test-01',
      draftRevision: 2,
      status: 'ready',
      conflicts: [],
      consequences: [],
    },
  });
  assert.notEqual(state.checkResult, null);

  // Sửa lần 2 -> revision lên 3 -> checkResult lập tức bị invalidate (về null)
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-2',
      name: 'Biển Mỹ Khê Chiều',
      poiId: 'poi-my-khe',
      start: '16:00',
      end: '18:00',
      duration: 120,
      travelEstimate: 10,
      priceEstimate: 50000,
    },
  });

  assert.equal(state.draft.revision, 3);
  assert.equal(state.checkResult, null); // Đã bị vô hiệu hóa
});

test('Reducer: CONFIRM_BATCH is blocked when checkResult is null or stale', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng Mới',
      poiId: 'poi-linh-ung',
      start: '08:30',
      end: '10:30',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  // Case A: Chưa check (checkResult = null) mà bấm CONFIRM_BATCH
  const blockedStateNoCheck = itineraryReducer(state, { type: 'CONFIRM_BATCH' });
  assert.notEqual(blockedStateNoCheck.error, null);
  // Current itinerary không bị đổi
  assert.equal(blockedStateNoCheck.currentItinerary.days[0].activities[0].name, 'Chùa Linh Ứng');
  assert.notEqual(blockedStateNoCheck.draft, null);

  // Case B: Stale revision (Draft ở revision 2, nhưng checkResult ở revision 1)
  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: {
      draftId: 'draft-test-01',
      draftRevision: 1, // Stale!
      status: 'ready',
      conflicts: [],
      consequences: [],
    },
  });

  const blockedStateStale = itineraryReducer(state, { type: 'CONFIRM_BATCH' });
  assert.notEqual(blockedStateStale.error, null);
  assert.match(blockedStateStale.error, /đã cũ/);
  assert.equal(blockedStateStale.currentItinerary.days[0].activities[0].name, 'Chùa Linh Ứng');
});

test('Reducer: CONFIRM_BATCH is blocked when checkResult has wrong draftId or hard conflict', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng Lỗi',
      poiId: 'poi-linh-ung',
      start: '10:30',
      end: '08:30', // Sai giờ
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  // Validation phát hiện hard conflict
  const check = validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays);
  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: check,
  });

  assert.equal(check.conflicts.some((c) => c.severity === 'hard'), true);

  // Bấm xác nhận bị chặn tại boundary
  const blockedState = itineraryReducer(state, { type: 'CONFIRM_BATCH' });
  assert.notEqual(blockedState.error, null);
  assert.match(blockedState.error, /hard conflict/);
  assert.equal(blockedState.currentItinerary.days[0].activities[0].name, 'Chùa Linh Ứng');
});

test('Reducer: CONFIRM_BATCH does not apply a ready check from another draft', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng đã sửa',
      poiId: 'poi-linh-ung',
      start: '09:00',
      end: '11:00',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  const currentBeforeConfirm = state.currentItinerary;
  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: {
      draftId: 'draft-other',
      draftRevision: state.draft.revision,
      status: 'ready',
      conflicts: [],
      consequences: [],
    },
  });

  const blockedState = itineraryReducer(state, { type: 'CONFIRM_BATCH' });

  assert.match(blockedState.error, /bản nháp khác/);
  assert.deepEqual(blockedState.currentItinerary, currentBeforeConfirm);
  assert.equal(blockedState.draft.id, 'draft-test-01');
});

test('Reducer: CONFIRM_BATCH succeeds and applies batch changes in one go when valid', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  // Sửa hoạt động 1
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng Hợp Lệ',
      poiId: 'poi-linh-ung',
      start: '08:00',
      end: '10:00',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  // Sửa hoạt động 2
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-2',
      name: 'Tắm biển Mỹ Khê Chiều',
      poiId: 'poi-my-khe',
      start: '15:00',
      end: '17:00',
      duration: 120,
      travelEstimate: 10,
      priceEstimate: 50000,
    },
  });

  assert.equal(state.draft.revision, 3);
  assert.equal(state.draft.pendingChanges.length, 2);

  // Chạy validation hợp lệ cho draft revision 3
  const check = validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays);
  assert.equal(check.status, 'ready');
  assert.equal(check.conflicts.length, 0);

  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: check,
  });

  // Xác nhận cả nhóm (Batch Confirmation)
  const confirmedState = itineraryReducer(state, { type: 'CONFIRM_BATCH' });

  // Thành công:
  assert.equal(confirmedState.error, null);
  assert.equal(confirmedState.draft, null); // Draft được đóng
  assert.equal(confirmedState.checkResult, null);
  // Current itinerary được cập nhật trọn vẹn cả 2 hoạt động
  assert.equal(
    confirmedState.currentItinerary.days[0].activities[0].name,
    'Chùa Linh Ứng Hợp Lệ'
  );
  assert.equal(
    confirmedState.currentItinerary.days[0].activities[1].name,
    'Tắm biển Mỹ Khê Chiều'
  );
});

test('Reducer: DISCARD_DRAFT clears draft and checkResult without mutating currentItinerary', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Tên Bị Hủy',
      poiId: 'poi-linh-ung',
      start: '08:30',
      end: '10:30',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  const discardedState = itineraryReducer(state, { type: 'DISCARD_DRAFT' });

  assert.equal(discardedState.draft, null);
  assert.equal(discardedState.checkResult, null);
  assert.equal(discardedState.error, null);
  // Lịch chính thức không hề bị thay đổi
  assert.equal(discardedState.currentItinerary.days[0].activities[0].name, 'Chùa Linh Ứng');
});

test('Reducer: late check response after discard does not restore the draft or change currentItinerary', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-discarded',
  });
  const currentItinerarySnapshot = structuredClone(state.currentItinerary);
  state = itineraryReducer(state, { type: 'DISCARD_DRAFT' });

  const stateAfterDiscard = state;
  const afterLateResponse = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: {
      draftId: 'draft-discarded',
      draftRevision: 1,
      status: 'ready',
      conflicts: [],
      consequences: [],
    },
  });

  assert.strictEqual(afterLateResponse, stateAfterDiscard);
  assert.equal(afterLateResponse.draft, null);
  assert.equal(afterLateResponse.checkResult, null);
  assert.deepEqual(afterLateResponse.currentItinerary, currentItinerarySnapshot);
});

test('Reducer: late response from a discarded draft is stored but blocked for a new draft', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-old',
  });
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng bản cũ',
      poiId: 'poi-linh-ung',
      start: '09:00',
      end: '11:00',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });
  const oldDraftCheck = {
    draftId: 'draft-old',
    draftRevision: 2,
    status: 'ready',
    conflicts: [],
    consequences: ['Kết quả của draft cũ'],
  };
  const currentItinerarySnapshot = structuredClone(state.currentItinerary);
  state = itineraryReducer(state, { type: 'DISCARD_DRAFT' });
  state = itineraryReducer(state, {
    type: 'START_EDITING',
    draftId: 'draft-new',
  });
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng bản mới',
      poiId: 'poi-linh-ung',
      start: '09:30',
      end: '11:30',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  const afterLateResponse = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: oldDraftCheck,
  });

  assert.equal(afterLateResponse.draft.id, 'draft-new');
  assert.strictEqual(afterLateResponse.checkResult, oldDraftCheck);
  assert.equal(afterLateResponse.lastGateEvaluation.code, 'BLOCKED_WRONG_DRAFT');
  assert.deepEqual(afterLateResponse.currentItinerary, currentItinerarySnapshot);
});

test('Reducer: SET_CHECK_RESULT currently stores the response received later for the same draft revision', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });
  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Chùa Linh Ứng đã sửa',
      poiId: 'poi-linh-ung',
      start: '09:00',
      end: '11:00',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  const firstCheck = {
    draftId: 'draft-test-01',
    draftRevision: 2,
    status: 'ready',
    conflicts: [],
    consequences: ['Kết quả được gửi trước'],
  };
  const laterCheck = {
    ...firstCheck,
    consequences: ['Kết quả được gửi sau'],
  };

  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: firstCheck,
  });
  assert.strictEqual(state.checkResult, firstCheck);

  // This records current arrival-order behavior only; it does not define a correlation policy.
  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: laterCheck,
  });

  assert.strictEqual(state.checkResult, laterCheck);
  assert.deepEqual(state.checkResult.consequences, ['Kết quả được gửi sau']);
  assert.equal(state.draft.id, firstCheck.draftId);
  assert.equal(state.draft.revision, firstCheck.draftRevision);
});

test('Reducer: KEEP_EDITING retains draft and pending changes intact', () => {
  let state = itineraryReducer(createInitialState(createSampleItinerary()), {
    type: 'START_EDITING',
    draftId: 'draft-test-01',
  });

  state = itineraryReducer(state, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: {
      id: 'act-1',
      name: 'Đang Sửa Tiếp',
      poiId: 'poi-linh-ung',
      start: '08:30',
      end: '10:30',
      duration: 120,
      travelEstimate: 15,
      priceEstimate: 0,
    },
  });

  const keptState = itineraryReducer(state, { type: 'KEEP_EDITING' });

  assert.notEqual(keptState.draft, null);
  assert.equal(keptState.draft.pendingChanges.length, 1);
  assert.equal(keptState.draft.revision, 2);
});

test('AC-074..075: REPLACE_POI performs strict 1:1 swap, preserves Activity.id & currentItinerary, invalidates prior check/ack', () => {
  const initialItinerary = createSampleItinerary();
  let state = itineraryReducer(createInitialState(initialItinerary), {
    type: 'START_EDITING',
    draftId: 'draft-replace-01',
  });

  state = itineraryReducer(state, {
    type: 'SET_CHECK_RESULT',
    checkResult: {
      draftId: 'draft-replace-01',
      draftRevision: 1,
      status: 'ready',
      conflicts: [],
      consequences: [],
    },
  });
  assert.ok(state.checkResult);

  // Strict 1:1 replacement
  state = itineraryReducer(state, {
    type: 'REPLACE_POI',
    dayIndex: 1,
    activityId: 'act-1',
    replacement: {
      poiId: 'poi-cham-museum',
      name: 'Bảo tàng Điêu khắc Chăm',
      duration: 90,
      priceEstimate: 120000,
    },
  });

  assert.equal(state.draft.proposedDays[0].activities.length, initialItinerary.days[0].activities.length);
  const replacedAct = state.draft.proposedDays[0].activities[0];
  assert.equal(replacedAct.id, 'act-1');
  assert.equal(replacedAct.poiId, 'poi-cham-museum');
  assert.equal(replacedAct.name, 'Bảo tàng Điêu khắc Chăm');
  assert.equal(replacedAct.start, '08:30');
  assert.equal(replacedAct.end, '10:30');
  assert.equal(replacedAct.duration, 90);
  assert.equal(replacedAct.priceEstimate, 120000);
  assert.equal(state.draft.revision, 2);
  // AC-075: checkResult and gate evaluation invalidated immediately
  assert.equal(state.checkResult, null);
  assert.equal(state.lastGateEvaluation, null);
  assert.equal(state.draft.pendingChanges.length, 1);
  assert.equal(state.draft.pendingChanges[0].before.poiId, 'poi-linh-ung');
  assert.equal(state.draft.pendingChanges[0].after.poiId, 'poi-cham-museum');
  // Current itinerary untouched before confirmation
  assert.equal(state.currentItinerary.days[0].activities[0].poiId, 'poi-linh-ung');

  // Re-replacing back to original POI cancels the pending change cleanly
  state = itineraryReducer(state, {
    type: 'REPLACE_POI',
    dayIndex: 1,
    activityId: 'act-1',
    replacement: {
      poiId: 'poi-linh-ung',
      name: 'Chùa Linh Ứng',
      duration: 120,
      priceEstimate: 0,
    },
  });
  assert.equal(state.draft.pendingChanges.length, 0);
});
