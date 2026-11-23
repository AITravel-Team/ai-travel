import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canConfirmDraft } from '../../src/features/itinerary/confirmationGate.ts';

function createSampleDraft(overrides = {}) {
  return {
    id: 'draft-100',
    revision: 2,
    baseItineraryId: 'itin-01',
    pendingChanges: [
      {
        targetId: 'act-01',
        before: { name: 'Chùa Linh Ứng', start: '08:00', end: '09:00' },
        after: { name: 'Chùa Linh Ứng (Sửa)', start: '08:30', end: '10:00' },
      },
    ],
    proposedDays: [
      {
        dayIndex: 1,
        date: '2026-12-01',
        activities: [
          {
            id: 'act-01',
            name: 'Chùa Linh Ứng (Sửa)',
            poiId: 'poi-linh-ung',
            start: '08:30',
            end: '10:00',
            duration: 90,
            travelEstimate: null,
            priceEstimate: null,
          },
        ],
      },
    ],
    ...overrides,
  };
}

function createSampleCheck(overrides = {}) {
  return {
    draftId: 'draft-100',
    draftRevision: 2,
    status: 'ready',
    conflicts: [],
    consequences: ['Thay đổi: Chùa Linh Ứng -> Chùa Linh Ứng (Sửa)'],
    ...overrides,
  };
}

test('ConfirmationGate: blocks when draft is null', () => {
  const result = canConfirmDraft(null, createSampleCheck());
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_NO_DRAFT');
});

test('ConfirmationGate: blocks when draft has no pending changes', () => {
  const draft = createSampleDraft({ pendingChanges: [] });
  const result = canConfirmDraft(draft, createSampleCheck());
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_NO_CHANGES');
});

test('ConfirmationGate: blocks when checkResult is null', () => {
  const draft = createSampleDraft();
  const result = canConfirmDraft(draft, null);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_NO_CHECK');
});

test('ConfirmationGate: blocks when checkResult has a different draftId', () => {
  const draft = createSampleDraft({ id: 'draft-100' });
  const check = createSampleCheck({ draftId: 'draft-999' }); // Draft khác
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_WRONG_DRAFT');
  assert.match(result.reason, /bản nháp khác/);
});

test('ConfirmationGate: blocks when checkResult has stale draftRevision (draft was edited)', () => {
  const draft = createSampleDraft({ revision: 3 }); // Draft đã lên revision 3
  const check = createSampleCheck({ draftRevision: 2 }); // Check cũ ở revision 2
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_STALE_REVISION');
  assert.match(result.reason, /đã cũ/);
});

test('ConfirmationGate: blocks when checkResult has revision ahead of draft', () => {
  const draft = createSampleDraft({ revision: 2 });
  const check = createSampleCheck({ draftRevision: 5 });
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_STALE_REVISION');
});

test('ConfirmationGate: blocks when check status is notChecked', () => {
  const draft = createSampleDraft();
  const check = createSampleCheck({ status: 'notChecked' });
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_NOT_CHECKED');
});

test('ConfirmationGate: blocks when check status is checking', () => {
  const draft = createSampleDraft();
  const check = createSampleCheck({ status: 'checking' });
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_CHECKING');
});

test('ConfirmationGate: blocks when check status is error', () => {
  const draft = createSampleDraft();
  const check = createSampleCheck({ status: 'error' });
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_ERROR');
});

test('ConfirmationGate: blocks when check status is unknown', () => {
  const draft = createSampleDraft();
  const check = createSampleCheck({ status: 'unknown' });
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_UNKNOWN');
});

test('ConfirmationGate: blocks when hard conflict exists', () => {
  const draft = createSampleDraft();
  const check = createSampleCheck({
    status: 'conflict',
    conflicts: [
      {
        code: 'HARD_INVALID_TIME_RANGE',
        severity: 'hard',
        message: 'Giờ kết thúc phải sau giờ bắt đầu.',
        activityIds: ['act-01'],
      },
    ],
  });
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_HARD_CONFLICT');
  assert.equal(result.blockingConflicts.length, 1);
});

test('ConfirmationGate: blocks when hard conflict exists even if status was marked ready', () => {
  const draft = createSampleDraft();
  const check = createSampleCheck({
    status: 'ready', // Lỗi logic giả lập: status ghi ready nhưng có hard conflict
    conflicts: [
      {
        code: 'HARD_TIME_OVERLAP',
        severity: 'hard',
        message: 'Hoạt động chồng giờ.',
        activityIds: ['act-01'],
      },
    ],
  });
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, false);
  assert.equal(result.code, 'BLOCKED_HARD_CONFLICT');
});

test('ConfirmationGate: allows confirmation when soft-only conflicts exist and status is ready', () => {
  const draft = createSampleDraft();
  const check = createSampleCheck({
    status: 'ready',
    conflicts: [
      {
        code: 'SOFT_TIGHT_SCHEDULE',
        severity: 'soft',
        message: 'Khoảng cách giữa hai hoạt động khá ngắn.',
        activityIds: ['act-01'],
      },
    ],
  });
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, true);
  assert.equal(result.code, 'CONFIRMABLE_SOFT_WARNING');
  assert.equal(result.softConflicts.length, 1);
  assert.equal(result.blockingConflicts.length, 0);
});

test('ConfirmationGate: allows confirmation when status is ready with zero conflicts', () => {
  const draft = createSampleDraft();
  const check = createSampleCheck({
    status: 'ready',
    conflicts: [],
  });
  const result = canConfirmDraft(draft, check);
  assert.equal(result.canConfirm, true);
  assert.equal(result.code, 'CONFIRMABLE_READY');
  assert.equal(result.blockingConflicts.length, 0);
  assert.equal(result.softConflicts.length, 0);
});
