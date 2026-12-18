import assert from 'node:assert/strict';
import { test } from 'node:test';
import { validateDraft } from '../../src/features/itinerary/validation.ts';

function createDraft(activities, overrides = {}) {
  return {
    id: 'draft-validation',
    revision: 4,
    baseItineraryId: 'itinerary-validation',
    pendingChanges: [],
    proposedDays: [
      {
        dayIndex: 1,
        date: '2026-12-01',
        activities,
      },
    ],
    ...overrides,
  };
}

function createActivity(id, start, end) {
  return {
    id,
    name: `Activity ${id}`,
    poiId: `poi-${id}`,
    start,
    end,
    duration: null,
    travelEstimate: null,
    priceEstimate: null,
  };
}

test('validateDraft accepts strict HH:mm ranges when start is before end', () => {
  const draft = createDraft([createActivity('one', '09:05', '10:30')]);

  const result = validateDraft(draft, 1);

  assert.equal(result.status, 'ready');
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.draftId, draft.id);
  assert.equal(result.draftRevision, draft.revision);
});

test('AC-076: validateDraft blocks replacement POI missing required hours/cost with unknown and rejects foreign POI', () => {
  const act = {
    ...createActivity('one', '08:00', '09:30'),
    poiId: 'poi-missing-data',
    name: 'Điểm thiếu dữ liệu',
  };
  const draft = createDraft([act], {
    pendingChanges: [
      {
        targetId: 'one',
        before: { poiId: 'poi-old', name: 'Cũ', start: '08:00', end: '09:30' },
        after: { poiId: 'poi-missing-data', name: 'Điểm thiếu dữ liệu', start: '08:00', end: '09:30' },
      },
    ],
  });
  const catalog = [
    {
      id: 'poi-missing-data',
      name: 'Điểm thiếu dữ liệu',
      region: 'Đà Nẵng',
      tags: ['HERITAGE'],
      coordinates: null,
      openingHours: null,
      visitDuration: null,
      estimatedPrice: null,
      evidence: { status: 'unknown' },
      catalogSnapshot: {
        durationMinutes: null,
        durationEvidence: { status: 'unknown', source: '', checkedAt: '2026-12-01T00:00:00Z', validUntil: '2027-01-01T00:00:00Z' },
        hours: null,
        costItems: [],
        costCoverage: { complete: false, included: [], excluded: [], unknown: ['all'], evidence: { status: 'unknown', source: '', checkedAt: '', validUntil: '' } },
      },
    },
  ];
  const unknownResult = validateDraft(draft, 1, catalog);
  assert.equal(unknownResult.status, 'unknown');
  assert.ok(unknownResult.consequences.some((c) => /thiếu dữ liệu bắt buộc/i.test(c)));

  const foreignDraft = createDraft([{ ...act, poiId: 'outside-catalog' }], {
    pendingChanges: [
      {
        targetId: 'one',
        before: { poiId: 'poi-old', name: 'Cũ', start: '08:00', end: '09:30' },
        after: { poiId: 'outside-catalog', name: 'Ngoài catalog', start: '08:00', end: '09:30' },
      },
    ],
  });
  const foreignResult = validateDraft(foreignDraft, 1, catalog);
  assert.equal(foreignResult.status, 'conflict');
  assert.ok(foreignResult.conflicts.some((c) => c.code === 'FOREIGN_POI_ID'));
});

test('validateDraft treats malformed, missing, and null times as hard invalid-time conflicts', () => {
  for (const [id, start, end] of [
    ['hour-padding', '9:00', '10:00'],
    ['hour-range', '24:00', '25:00'],
    ['minute-range', '09:60', '10:00'],
    ['whitespace', ' 09:00', '10:00'],
    ['trailing-whitespace', '09:00 ', '10:00'],
    ['invalid-end-whitespace', '09:00', ' 10:00'],
    ['empty-start', '', '10:00'],
    ['missing-start', undefined, '10:00'],
    ['missing-end', '09:00', undefined],
    ['null-start', null, '10:00'],
    ['null-end', '09:00', null],
  ]) {
    const result = validateDraft(createDraft([createActivity(id, start, end)]), 1);

    assert.equal(result.status, 'conflict', id);
    assert.equal(result.conflicts[0].code, 'HARD_INVALID_TIME_RANGE', id);
    assert.equal(result.conflicts[0].severity, 'hard', id);
  }
});

test('validateDraft treats equal or reversed time ranges as hard conflicts', () => {
  for (const [id, start, end] of [
    ['equal', '10:00', '10:00'],
    ['reversed', '11:00', '10:00'],
  ]) {
    const result = validateDraft(createDraft([createActivity(id, start, end)]), 1);

    assert.equal(result.status, 'conflict', id);
    assert.equal(result.conflicts[0].code, 'HARD_INVALID_TIME_RANGE', id);
    assert.equal(result.conflicts[0].activityIds[0], id);
  }
});

test('validateDraft reports overlapping activities in the same day as hard conflicts', () => {
  const result = validateDraft(createDraft([
    createActivity('one', '09:00', '10:30'),
    createActivity('two', '10:00', '11:00'),
  ]), 1);

  assert.equal(result.status, 'conflict');
  assert.ok(result.conflicts.some((conflict) =>
    conflict.code === 'HARD_TIME_OVERLAP'
      && conflict.severity === 'hard'
      && conflict.activityIds.includes('one')
      && conflict.activityIds.includes('two')));
});

test('validateDraft checks overlap pairs across multiple activities in one day', () => {
  const result = validateDraft(createDraft([
    createActivity('one', '09:00', '10:00'),
    createActivity('two', '09:30', '10:30'),
    createActivity('three', '10:30', '11:30'),
    createActivity('four', '11:30', '12:30'),
  ]), 1);

  const overlapConflicts = result.conflicts.filter(
    (conflict) => conflict.code === 'HARD_TIME_OVERLAP'
  );
  assert.equal(overlapConflicts.length, 1);
  assert.deepEqual(overlapConflicts[0].activityIds, ['one', 'two']);
});

test('validateDraft allows adjacent non-overlapping activities', () => {
  const result = validateDraft(createDraft([
    createActivity('one', '09:00', '10:00'),
    createActivity('two', '10:00', '11:00'),
  ]), 1);

  assert.equal(result.status, 'ready');
  assert.deepEqual(result.conflicts, []);
});

test('validateDraft does not compare activities from different days for overlap', () => {
  const result = validateDraft(createDraft([], {
    proposedDays: [
      {
        dayIndex: 1,
        date: '2026-12-01',
        activities: [createActivity('day-one', '09:00', '10:00')],
      },
      {
        dayIndex: 2,
        date: '2026-12-02',
        activities: [createActivity('day-two', '09:00', '10:00')],
      },
    ],
  }), 2);

  assert.equal(result.status, 'ready');
  assert.deepEqual(result.conflicts, []);
});

test('validateDraft requires unique, ordered, continuous day indexes for the trip length', () => {
  const baseDay = (dayIndex, date) => ({ dayIndex, date, activities: [] });
  const cases = [
    {
      name: 'missing middle day',
      days: [baseDay(1, '2026-12-01'), baseDay(3, '2026-12-03')],
      expectedDayCount: 3,
      expectedCodes: ['HARD_DAY_ORDER', 'HARD_MISSING_DAY_INDEX'],
    },
    {
      name: 'duplicate day index',
      days: [baseDay(1, '2026-12-01'), baseDay(1, '2026-12-02')],
      expectedDayCount: 2,
      expectedCodes: ['HARD_DUPLICATE_DAY_INDEX', 'HARD_DAY_ORDER'],
    },
    {
      name: 'out of range day index',
      days: [baseDay(1, '2026-12-01'), baseDay(3, '2026-12-03')],
      expectedDayCount: 2,
      expectedCodes: ['HARD_INVALID_DAY_INDEX', 'HARD_DAY_ORDER', 'HARD_MISSING_DAY_INDEX'],
    },
    {
      name: 'missing final day from trip',
      days: [baseDay(1, '2026-12-01'), baseDay(2, '2026-12-02')],
      expectedDayCount: 3,
      expectedCodes: ['HARD_MISSING_DAY_INDEX'],
    },
  ];

  for (const testCase of cases) {
    const result = validateDraft(createDraft([], { proposedDays: testCase.days }), testCase.expectedDayCount);
    assert.equal(result.status, 'conflict', testCase.name);
    for (const code of testCase.expectedCodes) {
      assert.ok(result.conflicts.some((conflict) => conflict.code === code), `${testCase.name}: ${code}`);
    }
  }
});

test('validateDraft rejects impossible calendar dates and accepts leap-day dates', () => {
  const impossibleDate = validateDraft(createDraft([], {
    proposedDays: [{ dayIndex: 1, date: '2026-02-29', activities: [] }],
  }), 1);
  assert.equal(impossibleDate.status, 'conflict');
  assert.ok(impossibleDate.conflicts.some((conflict) => conflict.code === 'HARD_INVALID_DAY_DATE'));

  const leapDate = validateDraft(createDraft([], {
    proposedDays: [{ dayIndex: 1, date: '2024-02-29', activities: [] }],
  }), 1);
  assert.equal(leapDate.status, 'ready');
  assert.deepEqual(leapDate.conflicts, []);
});

test('validateDraft rejects an invalid expected trip day count', () => {
  const result = validateDraft(createDraft([]), 0);
  assert.equal(result.status, 'conflict');
  assert.ok(result.conflicts.some((conflict) => conflict.code === 'HARD_INVALID_EXPECTED_DAY_COUNT'));
});

test('validateDraft accepts a complete multi-activity draft with nullable estimates', () => {
  const firstActivity = {
    ...createActivity('one', '00:00', '00:45'),
    duration: 45,
    travelEstimate: 15,
    priceEstimate: 50000,
  };
  const secondActivity = {
    ...createActivity('two', '23:15', '23:59'),
    duration: 44,
  };
  const draft = createDraft([firstActivity, secondActivity]);

  const result = validateDraft(draft, 1);

  assert.equal(result.status, 'ready');
  assert.deepEqual(result.conflicts, []);
  assert.equal(result.draftId, draft.id);
  assert.equal(result.draftRevision, draft.revision);
});

test('AC-076: validateDraft blocks replacement POI missing required hours/cost with unknown and rejects foreign POI', () => {
  const act = {
    ...createActivity('one', '08:00', '09:30'),
    poiId: 'poi-missing-data',
    name: 'Điểm thiếu dữ liệu',
  };
  const draft = createDraft([act], {
    pendingChanges: [
      {
        targetId: 'one',
        before: { poiId: 'poi-old', name: 'Cũ', start: '08:00', end: '09:30' },
        after: { poiId: 'poi-missing-data', name: 'Điểm thiếu dữ liệu', start: '08:00', end: '09:30' },
      },
    ],
  });
  const catalog = [
    {
      id: 'poi-missing-data',
      name: 'Điểm thiếu dữ liệu',
      region: 'Đà Nẵng',
      tags: ['HERITAGE'],
      coordinates: null,
      openingHours: null,
      visitDuration: null,
      estimatedPrice: null,
      evidence: { status: 'unknown' },
      catalogSnapshot: {
        durationMinutes: null,
        durationEvidence: { status: 'unknown', source: '', checkedAt: '2026-12-01T00:00:00Z', validUntil: '2027-01-01T00:00:00Z' },
        hours: null,
        costItems: [],
        costCoverage: { complete: false, included: [], excluded: [], unknown: ['all'], evidence: { status: 'unknown', source: '', checkedAt: '', validUntil: '' } },
      },
    },
  ];
  const unknownResult = validateDraft(draft, 1, catalog);
  assert.equal(unknownResult.status, 'unknown');
  assert.ok(unknownResult.consequences.some((c) => /thiếu dữ liệu bắt buộc/i.test(c)));

  const foreignDraft = createDraft([{ ...act, poiId: 'outside-catalog' }], {
    pendingChanges: [
      {
        targetId: 'one',
        before: { poiId: 'poi-old', name: 'Cũ', start: '08:00', end: '09:30' },
        after: { poiId: 'outside-catalog', name: 'Ngoài catalog', start: '08:00', end: '09:30' },
      },
    ],
  });
  const foreignResult = validateDraft(foreignDraft, 1, catalog);
  assert.equal(foreignResult.status, 'conflict');
  assert.ok(foreignResult.conflicts.some((c) => c.code === 'FOREIGN_POI_ID'));
});
