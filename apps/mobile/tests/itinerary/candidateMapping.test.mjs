import assert from 'node:assert/strict';
import { test } from 'node:test';
import { mapCandidateToDomain } from '../../src/features/itinerary/candidateMapping.ts';

function tripInput(numberOfDays = 3) {
  return {
    region: 'Đà Nẵng - Hội An',
    startDate: '2026-12-01',
    numberOfDays,
    travelerCount: 2,
    budget: {
      rawAmount: '3000000',
      basis: 'group',
      currency: 'VND',
      groupTotalVnd: 3000000,
    },
  };
}

test('Candidate mapper maps 1 day with 1-based dayIndex and generated Activity ID', () => {
  const candidate = {
    days: [{
      dayNumber: 1,
      activities: [{
        name: 'Chùa Linh Ứng',
        poiId: 'poi-linh-ung',
        start: '08:30',
        end: '10:30',
      }],
    }],
  };
  const result = mapCandidateToDomain(candidate, tripInput(1), (day, index) => `activity-${day}-${index}`);

  assert.equal(result.ok, true);
  assert.equal(result.days[0].dayIndex, 1);
  assert.equal(result.days[0].date, '2026-12-01');
  assert.equal(result.days[0].activities[0].poiId, 'poi-linh-ung');
  assert.equal(result.days[0].activities[0].id, 'activity-1-0');
  assert.notEqual(result.days[0].activities[0].id, result.days[0].activities[0].poiId);
  assert.equal(result.days[0].activities[0].duration, null);
  assert.equal(result.days[0].activities[0].travelEstimate, null);
  assert.equal(result.days[0].activities[0].priceEstimate, null);
});

test('Candidate mapper maps 3 days in dayNumber order', () => {
  const candidate = {
    days: [3, 1, 2].map((dayNumber) => ({
      dayNumber,
      activities: [],
    })),
  };
  const result = mapCandidateToDomain(candidate, tripInput(3), (day, index) => `act-${day}-${index}`);

  assert.equal(result.ok, true);
  assert.deepEqual(result.days.map((day) => day.dayIndex), [1, 2, 3]);
  assert.deepEqual(result.days.map((day) => day.date), [
    '2026-12-01',
    '2026-12-02',
    '2026-12-03',
  ]);
});

test('Candidate mapper rejects missing, duplicate, and out-of-range days', () => {
  assert.equal(
    mapCandidateToDomain({ days: [{ dayNumber: 1, activities: [] }] }, tripInput(3), () => 'act').code,
    'MISSING_DAY',
  );
  assert.equal(
    mapCandidateToDomain({
      days: [
        { dayNumber: 1, activities: [] },
        { dayNumber: 1, activities: [] },
        { dayNumber: 2, activities: [] },
      ],
    }, tripInput(3), () => 'act').code,
    'DUPLICATE_DAY',
  );
  assert.equal(
    mapCandidateToDomain({
      days: [
        { dayNumber: 1, activities: [] },
        { dayNumber: 2, activities: [] },
        { dayNumber: 4, activities: [] },
      ],
    }, tripInput(3), () => 'act').code,
    'OUT_OF_RANGE_DAY',
  );
});

test('Candidate mapper rejects invalid dayNumber and invalid activity identity', () => {
  assert.equal(
    mapCandidateToDomain({ days: [{ dayNumber: 0, activities: [] }] }, tripInput(1), () => 'act').code,
    'INVALID_DAY_NUMBER',
  );
  assert.equal(
    mapCandidateToDomain({
      days: [{
        dayNumber: 1,
        activities: [{ name: '', poiId: 'poi-1', start: null, end: null }],
      }],
    }, tripInput(1), () => 'act').code,
    'INVALID_ACTIVITY',
  );
});

test('Candidate mapper rejects malformed candidate collections and activity fields', () => {
  assert.equal(mapCandidateToDomain(null, tripInput(1), () => 'act').code, 'INVALID_CANDIDATE');
  assert.equal(mapCandidateToDomain({ days: [{ dayNumber: 1 }] }, tripInput(1), () => 'act').code, 'INVALID_CANDIDATE');
  assert.equal(
    mapCandidateToDomain({
      days: [{
        dayNumber: 1,
        activities: [{ name: 'Place', poiId: 'poi-1', start: undefined, end: null }],
      }],
    }, tripInput(1), () => 'act').code,
    'INVALID_ACTIVITY',
  );
});

test('Candidate mapper rejects empty or duplicate generated Activity IDs', () => {
  const candidate = {
    days: [{
      dayNumber: 1,
      activities: [
        { name: 'Place 1', poiId: 'poi-1', start: null, end: null },
        { name: 'Place 2', poiId: 'poi-2', start: null, end: null },
      ],
    }],
  };
  assert.equal(mapCandidateToDomain(candidate, tripInput(1), () => '  ').code, 'INVALID_ACTIVITY_ID');
  assert.equal(mapCandidateToDomain(candidate, tripInput(1), () => 'same-id').code, 'INVALID_ACTIVITY_ID');
});

test('Candidate mapper preserves Candidate name and POI ID values and maps the last valid day', () => {
  const candidate = {
    days: [1, 2, 3].map((dayNumber) => ({
      dayNumber,
      activities: dayNumber === 3
        ? [{ name: '  Original name  ', poiId: ' poi-3 ', start: null, end: null }]
        : [],
    })),
  };
  const result = mapCandidateToDomain(candidate, tripInput(3), (day, index) => `act-${day}-${index}`);

  assert.equal(result.ok, true);
  assert.equal(result.days[2].dayIndex, 3);
  assert.equal(result.days[2].date, '2026-12-03');
  assert.equal(result.days[2].activities[0].name, '  Original name  ');
  assert.equal(result.days[2].activities[0].poiId, ' poi-3 ');
});

test('Candidate mapper rejects invalid calendar dates and dates beyond the supported format', () => {
  assert.equal(mapCandidateToDomain(
    { days: [{ dayNumber: 1, activities: [] }] },
    { ...tripInput(1), startDate: '2026-02-29' },
    () => 'act',
  ).code, 'INVALID_START_DATE');
  assert.equal(mapCandidateToDomain(
    { days: [{ dayNumber: 1, activities: [] }, { dayNumber: 2, activities: [] }] },
    { ...tripInput(2), startDate: '9999-12-31' },
    () => 'act',
  ).code, 'DATE_OUT_OF_RANGE');
});
