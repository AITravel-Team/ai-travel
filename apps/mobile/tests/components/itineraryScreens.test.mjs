import { test } from 'node:test';
import assert from 'node:assert/strict';
import { canonicalJson } from '@ai-travel/domain';
import { loadComponent, renderComponent, setNavigationEnvironment } from './renderHost.mjs';

const { SC03_TimelineView } = loadComponent('src/features/itinerary/SC03_TimelineView.tsx');
const { SC04_DraftEditingView } = loadComponent('src/features/itinerary/SC04_DraftEditingView.tsx');
const { SC05_ReviewConfirmationView } = loadComponent(
  'src/features/itinerary/SC05_ReviewConfirmationView.tsx',
);

const sampleActivity = (overrides = {}) => ({
  id: 'act-1',
  name: 'Bãi biển Mỹ Khê',
  poiId: 'my-khe',
  start: '08:00',
  end: '10:00',
  duration: 120,
  travelEstimate: 15,
  priceEstimate: null,
  ...overrides,
});

const sampleItinerary = (overrides = {}) => ({
  id: 'itin-ui-01',
  inputSnapshot: {
    region: 'Đà Nẵng – Hội An',
    startDate: '2026-12-10',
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
  days: overrides.days ?? [
    {
      dayIndex: 1,
      date: '2026-12-10',
      activities: [sampleActivity()],
    },
    {
      dayIndex: 2,
      date: '2026-12-11',
      activities: [
        sampleActivity({
          id: 'act-2',
          name: 'Phố cổ Hội An',
          poiId: 'hoi-an',
          start: '15:00',
          end: '18:00',
          priceEstimate: 80000,
        }),
      ],
    },
  ],
});

const sampleDraft = (overrides = {}) => {
  const base = sampleItinerary();
  return {
    id: 'draft-ui-1',
    baseItineraryId: base.id,
    revision: 2,
    proposedDays: [
      {
        ...base.days[0],
        activities: [sampleActivity({ name: 'Mỹ Khê sáng sớm' })],
      },
      base.days[1],
    ],
    pendingChanges: [
      {
        targetId: 'act-1',
        field: 'activity',
        before: { name: 'Bãi biển Mỹ Khê', start: '08:00', end: '10:00' },
        after: { name: 'Mỹ Khê sáng sớm', start: '08:00', end: '10:00' },
      },
    ],
    ...overrides,
  };
};

const buttons = (r) => r.records.filter((x) => x.host === 'Pressable');
const texts = (r) =>
  r.records
    .filter((x) => x.host === 'Text' && typeof x.children === 'string')
    .map((x) => x.children);

test('SC-03: renders 1-3 days max, unknown-price DS3 notice and map action', () => {
  setNavigationEnvironment('/timeline', {});
  let mapOpened = 0;
  const fourDays = sampleItinerary({
    days: [
      { dayIndex: 1, date: '2026-12-10', activities: [sampleActivity()] },
      { dayIndex: 2, date: '2026-12-11', activities: [] },
      { dayIndex: 3, date: '2026-12-12', activities: [] },
      { dayIndex: 4, date: '2026-12-13', activities: [] },
    ],
  });

  const r = renderComponent(SC03_TimelineView, {
    itinerary: fourDays,
    onStartEditing: () => {},
    onOpenMap: () => mapOpened++,
    onSaveTrip: () => {},
  });

  assert.match(r.html, /Ngày 1/);
  assert.match(r.html, /Ngày 3/);
  assert.doesNotMatch(r.html, /Ngày 4/);
  assert.match(r.html, /Chưa có giá cho 1 hoạt động/);

  const mapAction = buttons(r).find((b) => b.accessibilityLabel === 'Xem lịch trình trên bản đồ');
  assert.ok(mapAction);
  mapAction.onPress();
  assert.equal(mapOpened, 1);
});

test('SC-03: empty itinerary shows unknown banner and disables edit/save', () => {
  setNavigationEnvironment('/timeline', {});
  let editCalls = 0;
  let saveCalls = 0;
  const r = renderComponent(SC03_TimelineView, {
    itinerary: sampleItinerary({ days: [] }),
    onStartEditing: () => editCalls++,
    onSaveTrip: () => saveCalls++,
  });

  assert.match(r.html, /Chưa có lịch trình để hiển thị/);
  const editBtn = buttons(r).find((b) => b.accessibilityLabel === 'Chỉnh sửa lịch trình');
  const saveBtn = buttons(r).find((b) => b.accessibilityLabel === 'Lưu lịch trình');
  assert.equal(editBtn.accessibilityState.disabled, true);
  assert.equal(saveBtn.accessibilityState.disabled, true);
  editBtn.onPress();
  saveBtn.onPress();
  assert.equal(editCalls, 0);
  assert.equal(saveCalls, 0);
});

test('SC-03: saving state exposes busy indicator and error feedback updates header', () => {
  setNavigationEnvironment('/timeline', {});
  const savingRender = renderComponent(SC03_TimelineView, {
    itinerary: sampleItinerary(),
    saving: true,
    onStartEditing: () => {},
    onSaveTrip: () => {},
  });
  assert.match(savingRender.html, /Đang lưu lịch trình/);
  assert.ok(savingRender.records.some((x) => x.host === 'ActivityIndicator'));

  const errorRender = renderComponent(SC03_TimelineView, {
    itinerary: sampleItinerary(),
    saveFeedback: { kind: 'error', message: 'Không thể lưu lịch trình' },
    onStartEditing: () => {},
  });
  assert.match(errorRender.html, /Lưu chưa thành công/);
  assert.match(errorRender.html, /Không thể lưu lịch trình/);
});

test('SC-04: shows inline HH:mm error on padded whitespace and disables review on blank name', () => {
  setNavigationEnvironment('/timeline', {});
  const paddedDraft = sampleDraft({
    proposedDays: [
      {
        dayIndex: 1,
        date: '2026-12-10',
        activities: [sampleActivity({ name: '', start: ' 09:00 ', end: '08:00' })],
      },
    ],
  });

  let reviewCalls = 0;
  let discardCalls = 0;
  const r = renderComponent(SC04_DraftEditingView, {
    draft: paddedDraft,
    onUpdateActivity: () => {},
    onNavigateToReview: () => reviewCalls++,
    onDiscard: () => discardCalls++,
  });

  const inputs = r.records.filter((x) => x.host === 'TextInput');
  const nameInput = inputs.find((x) => x.accessibilityLabel?.startsWith('Tên hoạt động 1'));
  const startInput = inputs.find((x) => x.accessibilityLabel?.startsWith('Giờ bắt đầu hoạt động 1'));
  assert.equal(nameInput['aria-invalid'], true);
  assert.match(nameInput.accessibilityLabel, /không được để trống/);
  assert.equal(startInput['aria-invalid'], true);
  assert.match(startInput.accessibilityLabel, /HH:mm/);

  const reviewBtn = buttons(r).find((b) => b.accessibilityLabel === 'Kiểm tra & xem lại');
  assert.equal(reviewBtn.accessibilityState.disabled, true);
  reviewBtn.onPress();
  assert.equal(reviewCalls, 0);

  const discardBtn = buttons(r).find((b) => b.accessibilityLabel === 'Hủy thay đổi');
  discardBtn.onPress();
  assert.equal(discardCalls, 1);
});

test('SC-04: editing activity forwards changes with original poiId and handles empty day', () => {
  setNavigationEnvironment('/timeline', {});
  const updates = [];
  const draft = sampleDraft();
  const r = renderComponent(SC04_DraftEditingView, {
    draft,
    selectedDayIndex: 1,
    onUpdateActivity: (dayIndex, act) => updates.push({ dayIndex, act }),
    onNavigateToReview: () => {},
    onDiscard: () => {},
  });

  const nameInput = r.records.find(
    (x) => x.host === 'TextInput' && x.accessibilityLabel?.startsWith('Tên hoạt động 1'),
  );
  nameInput.onChangeText('Mỹ Khê mới');
  assert.equal(updates.length, 1);
  assert.equal(updates[0].dayIndex, 1);
  assert.equal(updates[0].act.name, 'Mỹ Khê mới');
  assert.equal(updates[0].act.poiId, 'my-khe');

  const emptyDayDraft = sampleDraft({
    proposedDays: [{ dayIndex: 1, date: '2026-12-10', activities: [] }],
  });
  const emptyRender = renderComponent(SC04_DraftEditingView, {
    draft: emptyDayDraft,
    onUpdateActivity: () => {},
    onNavigateToReview: () => {},
    onDiscard: () => {},
  });
  assert.match(emptyRender.html, /Ngày 1 chưa có hoạt động/);
});

test('SC-05: soft-warning requires explicit acknowledgment before enabling batch confirm', () => {
  setNavigationEnvironment('/timeline', {});
  const draft = sampleDraft();
  const serverValidation = {
    targetKind: 'draft',
    targetId: draft.id,
    revision: draft.revision,
    snapshotHash: 'hash-1',
    datasetVersion: 'r1',
    baseItineraryId: draft.baseItineraryId,
    checkId: 'chk-soft-1',
    status: 'soft-warning',
    requiredChecks: [],
    conflicts: [
      {
        code: 'BUDGET_EXCEEDED',
        severity: 'soft',
        message: 'Dự toán có thể vượt ngân sách',
        activityIds: [],
      },
    ],
    costLedger: {
      coverage: { included: [], excluded: [], unknown: [] },
      currency: 'VND',
      complete: true,
      lines: [],
      knownLowVnd: 2200000,
      knownHighVnd: 2200000,
      totalLowVnd: 2200000,
      totalHighVnd: 2200000,
      unknownActivityIds: [],
    },
  };
  const unackedCheck = {
    draftId: draft.id,
    draftRevision: draft.revision,
    status: 'ready',
    conflicts: serverValidation.conflicts,
    consequences: [],
    serverValidation,
    checkedDaysJson: canonicalJson(draft.proposedDays),
  };

  let ackCalls = 0;
  let confirmCalls = 0;
  const unackedRender = renderComponent(SC05_ReviewConfirmationView, {
    draft,
    checkResult: unackedCheck,
    onAcknowledge: () => ackCalls++,
    onConfirmBatch: () => confirmCalls++,
    onReject: () => {},
    onBackToEdit: () => {},
  });

  const confirmBlockedBtn = buttons(unackedRender).find(
    (b) => b.accessibilityLabel === 'Xác nhận áp dụng tất cả',
  );
  assert.equal(confirmBlockedBtn.accessibilityState.disabled, true);
  confirmBlockedBtn.onPress();
  assert.equal(confirmCalls, 0);

  const ackBtn = buttons(unackedRender).find(
    (b) => b.accessibilityLabel === 'Tôi đã đọc và chấp nhận cảnh báo',
  );
  assert.ok(ackBtn);
  ackBtn.onPress();
  assert.equal(ackCalls, 1);

  const ackedRender = renderComponent(SC05_ReviewConfirmationView, {
    draft,
    checkResult: { ...unackedCheck, acknowledgment: { ...serverValidation } },
    onAcknowledge: () => {},
    onConfirmBatch: () => confirmCalls++,
    onReject: () => {},
    onBackToEdit: () => {},
  });

  assert.match(ackedRender.html, /Đã xác nhận đã đọc cảnh báo/);
  const confirmReadyBtn = buttons(ackedRender).find(
    (b) => b.accessibilityLabel === 'Xác nhận áp dụng tất cả',
  );
  assert.equal(confirmReadyBtn.accessibilityState.disabled, false);
  confirmReadyBtn.onPress();
  assert.equal(confirmCalls, 1);
  assert.ok(texts(ackedRender).every((t) => !t.includes('BLOCKED_')));
});

test('SC-05: checking, error and hard conflict block confirm while preserving edit/reject actions', () => {
  setNavigationEnvironment('/timeline', {});
  const draft = sampleDraft();
  let backCalls = 0;
  let rejectCalls = 0;

  for (const checkResult of [
    { draftId: draft.id, draftRevision: draft.revision, status: 'checking', conflicts: [], consequences: [] },
    { draftId: draft.id, draftRevision: draft.revision, status: 'error', conflicts: [], consequences: [] },
    {
      draftId: draft.id,
      draftRevision: draft.revision,
      status: 'conflict',
      conflicts: [{ code: 'HARD_OVERLAP', severity: 'hard', message: 'Trùng giờ', activityIds: ['act-1'] }],
      consequences: [],
    },
  ]) {
    const r = renderComponent(SC05_ReviewConfirmationView, {
      draft,
      checkResult,
      onConfirmBatch: () => {
        throw new Error('must stay blocked');
      },
      onBackToEdit: () => backCalls++,
      onReject: () => rejectCalls++,
    });
    const confirmBtn = buttons(r).find((b) => b.accessibilityLabel === 'Xác nhận áp dụng tất cả');
    assert.equal(confirmBtn.accessibilityState.disabled, true);
    confirmBtn.onPress();
  }

  const lastRender = renderComponent(SC05_ReviewConfirmationView, {
    draft,
    checkResult: null,
    onConfirmBatch: () => {},
    onBackToEdit: () => backCalls++,
    onReject: () => rejectCalls++,
  });
  buttons(lastRender)
    .find((b) => b.accessibilityLabel === 'Sửa tiếp, giữ bản nháp')
    .onPress();
  buttons(lastRender)
    .find((b) => b.accessibilityLabel === 'Không áp dụng thay đổi')
    .onPress();
  assert.equal(backCalls, 1);
  assert.equal(rejectCalls, 1);
});

test('AC-074 & AC-076: SC04 renders replacement action & SC05 displays 1:1 POI diff and costLedger impact', () => {
  setNavigationEnvironment('/timeline', {});
  const ev = { status: 'estimated', source: 'S1', checkedAt: '2026-12-01T00:00:00Z', validUntil: '2027-01-01T00:00:00Z' };
  const catalog = [
    {
      id: 'poi-1',
      name: 'Bãi biển Mỹ Khê',
      region: 'Đà Nẵng',
      tags: ['NATURE'],
      coordinates: null,
      openingHours: null,
      visitDuration: 90,
      estimatedPrice: null,
      evidence: ev,
      catalogSnapshot: {
        durationMinutes: 90,
        durationEvidence: ev,
        hours: { timezone: 'Asia/Ho_Chi_Minh', weekly: { '1': [{ start: 360, end: 1320, endDayOffset: 0 }] }, exceptions: {}, evidence: ev },
        costItems: [{ id: 'c0', lowVnd: 0, highVnd: 0, basis: 'person', evidence: ev }],
        costCoverage: { complete: true, included: ['Tham quan'], excluded: [], unknown: [], evidence: ev },
      },
    },
    {
      id: 'poi-2',
      name: 'Bảo tàng Chăm',
      region: 'Đà Nẵng',
      tags: ['HERITAGE'],
      coordinates: null,
      openingHours: null,
      visitDuration: 60,
      estimatedPrice: null,
      evidence: ev,
      catalogSnapshot: {
        durationMinutes: 60,
        durationEvidence: ev,
        hours: { timezone: 'Asia/Ho_Chi_Minh', weekly: { '1': [{ start: 420, end: 1050, endDayOffset: 0 }] }, exceptions: {}, evidence: ev },
        costItems: [{ id: 'c1', lowVnd: 60000, highVnd: 60000, basis: 'person', evidence: ev }],
        costCoverage: { complete: true, included: ['Vé vào cổng'], excluded: [], unknown: [], evidence: ev },
      },
    },
  ];
  const sc04 = renderComponent(SC04_DraftEditingView, {
    draft: sampleDraft(),
    catalog,
    travelerCount: 2,
    onUpdateActivity: () => {},
    onReplacePoi: () => {},
    onNavigateToReview: () => {},
    onDiscard: () => {},
  });
  assert.ok(buttons(sc04).some((b) => b.accessibilityLabel?.includes('Đổi địa điểm cho hoạt động 1')));

  const replaceDraft = sampleDraft({
    proposedDays: [
      {
        dayIndex: 1,
        date: '2026-12-10',
        activities: [sampleActivity({ id: 'act-1', poiId: 'poi-2', name: 'Bảo tàng Chăm' })],
      },
      sampleItinerary().days[1],
    ],
    pendingChanges: [
      {
        targetId: 'act-1',
        before: { poiId: 'poi-1', name: 'Bãi biển Mỹ Khê', start: '08:00', end: '10:00' },
        after: { poiId: 'poi-2', name: 'Bảo tàng Chăm', start: '08:00', end: '10:00' },
      },
    ],
  });
  const sc05 = renderComponent(SC05_ReviewConfirmationView, {
    draft: replaceDraft,
    checkResult: {
      draftId: replaceDraft.id,
      draftRevision: replaceDraft.revision,
      status: 'ready',
      conflicts: [],
      consequences: [],
      serverValidation: {
        checkId: 'chk-r',
        targetKind: 'draft',
        targetId: replaceDraft.id,
        revision: replaceDraft.revision,
        baseItineraryId: replaceDraft.baseItineraryId,
        datasetVersion: 'catalog150-planner71-20261211-v2',
        snapshotHash: 'x',
        status: 'ready',
        conflicts: [],
        requiredChecks: [],
        costLedger: {
          currency: 'VND',
          lines: [],
          knownLowVnd: 120000,
          knownHighVnd: 120000,
          totalLowVnd: 120000,
          totalHighVnd: 120000,
          complete: true,
          unknownActivityIds: [],
          coverage: { included: ['admission'], excluded: [], unknown: [] },
        },
      },
    },
    onConfirmBatch: () => {},
    onBackToEdit: () => {},
    onReject: () => {},
  });
  assert.match(sc05.html, /Địa điểm \(1:1\)/);
  assert.match(sc05.html, /Bãi biển Mỹ Khê \(poi-1\)/);
  assert.match(sc05.html, /Bảo tàng Chăm \(poi-2\)/);
  assert.match(sc05.html, /120\.000 – 120\.000 VND/);
});
