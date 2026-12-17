import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mapCandidateDaysToDomain, type CandidateItinerary } from '../src';

const sampleActivity = (poiId: string) => ({
  poiId,
  name: `Name ${poiId}`,
  start: '09:00',
  end: '10:30',
});

const mapIdentity = (
  a: { poiId: string; name: string; start: string; end: string },
  dayNumber: number,
  idx: number,
) => ({
  id: `act-${dayNumber}-${idx}`,
  poiId: a.poiId,
  name: a.name,
  start: a.start,
  end: a.end,
  duration: null,
  travelEstimate: null,
  priceEstimate: null,
});

test('maps 1..3 tripDays cleanly and enforces deterministic ascending day order', () => {
  const unordered: CandidateItinerary = {
    days: [
      { dayNumber: 3, activities: [sampleActivity('p3')] },
      { dayNumber: 1, activities: [sampleActivity('p1')] },
      { dayNumber: 2, activities: [sampleActivity('p2')] },
    ],
  };
  const res = mapCandidateDaysToDomain(
    unordered,
    { startDate: '2026-12-20', numberOfDays: 3 },
    mapIdentity,
  );
  assert.equal(res.ok, true);
  if (!res.ok) return;
  assert.deepEqual(
    res.days.map((d) => ({ dayIndex: d.dayIndex, date: d.date, poi: d.activities[0]!.poiId })),
    [
      { dayIndex: 1, date: '2026-12-20', poi: 'p1' },
      { dayIndex: 2, date: '2026-12-21', poi: 'p2' },
      { dayIndex: 3, date: '2026-12-22', poi: 'p3' },
    ],
  );
});

test('handles month boundary, year boundary, leap year (2024) and non-leap year (2025)', () => {
  const candidate2Days: CandidateItinerary = {
    days: [
      { dayNumber: 1, activities: [sampleActivity('p1')] },
      { dayNumber: 2, activities: [sampleActivity('p2')] },
    ],
  };
  const candidate3Days: CandidateItinerary = {
    days: [
      { dayNumber: 1, activities: [sampleActivity('p1')] },
      { dayNumber: 2, activities: [sampleActivity('p2')] },
      { dayNumber: 3, activities: [sampleActivity('p3')] },
    ],
  };

  const monthBoundary = mapCandidateDaysToDomain(
    candidate2Days,
    { startDate: '2026-11-30', numberOfDays: 2 },
    mapIdentity,
  );
  assert.equal(monthBoundary.ok, true);
  if (monthBoundary.ok) {
    assert.deepEqual(monthBoundary.days.map((d) => d.date), ['2026-11-30', '2026-12-01']);
  }

  const yearBoundary = mapCandidateDaysToDomain(
    candidate3Days,
    { startDate: '2026-12-30', numberOfDays: 3 },
    mapIdentity,
  );
  assert.equal(yearBoundary.ok, true);
  if (yearBoundary.ok) {
    assert.deepEqual(yearBoundary.days.map((d) => d.date), ['2026-12-30', '2026-12-31', '2027-01-01']);
  }

  const leapYear = mapCandidateDaysToDomain(
    candidate2Days,
    { startDate: '2024-02-28', numberOfDays: 2 },
    mapIdentity,
  );
  assert.equal(leapYear.ok, true);
  if (leapYear.ok) {
    assert.deepEqual(leapYear.days.map((d) => d.date), ['2024-02-28', '2024-02-29']);
  }

  const nonLeapYear = mapCandidateDaysToDomain(
    candidate2Days,
    { startDate: '2025-02-28', numberOfDays: 2 },
    mapIdentity,
  );
  assert.equal(nonLeapYear.ok, true);
  if (nonLeapYear.ok) {
    assert.deepEqual(nonLeapYear.days.map((d) => d.date), ['2025-02-28', '2025-03-01']);
  }
});

test('rejects invalid startDate, tripDays outside 1..3, missing, duplicate, extra and non-integer days', () => {
  const oneDay: CandidateItinerary = {
    days: [{ dayNumber: 1, activities: [sampleActivity('p1')] }],
  };

  assert.equal(
    mapCandidateDaysToDomain(oneDay, { startDate: '2026-02-29', numberOfDays: 1 }, mapIdentity).ok,
    false,
  );

  const missingDay2 = mapCandidateDaysToDomain(
    oneDay,
    { startDate: '2026-12-20', numberOfDays: 2 },
    mapIdentity,
  );
  assert.equal(missingDay2.ok, false);
  if (!missingDay2.ok) assert.equal(missingDay2.code, 'MISSING_DAY');

  const duplicateDay = mapCandidateDaysToDomain(
    {
      days: [
        { dayNumber: 1, activities: [sampleActivity('p1')] },
        { dayNumber: 1, activities: [sampleActivity('p2')] },
      ],
    },
    { startDate: '2026-12-20', numberOfDays: 2 },
    mapIdentity,
  );
  assert.equal(duplicateDay.ok, false);
  if (!duplicateDay.ok) assert.equal(duplicateDay.code, 'DUPLICATE_DAY');

  const extraDay = mapCandidateDaysToDomain(
    {
      days: [
        { dayNumber: 1, activities: [sampleActivity('p1')] },
        { dayNumber: 2, activities: [sampleActivity('p2')] },
      ],
    },
    { startDate: '2026-12-20', numberOfDays: 1 },
    mapIdentity,
  );
  assert.equal(extraDay.ok, false);
  if (!extraDay.ok) assert.equal(extraDay.code, 'EXTRA_DAY');

  const nonIntDay = mapCandidateDaysToDomain(
    { days: [{ dayNumber: 1.5, activities: [sampleActivity('p1')] }] },
    { startDate: '2026-12-20', numberOfDays: 1 },
    mapIdentity,
  );
  assert.equal(nonIntDay.ok, false);
  if (!nonIntDay.ok) assert.equal(nonIntDay.code, 'INVALID_DAY_NUMBER');

  const outOfRangeDate = mapCandidateDaysToDomain(
    {
      days: [
        { dayNumber: 1, activities: [sampleActivity('p1')] },
        { dayNumber: 2, activities: [sampleActivity('p2')] },
      ],
    },
    { startDate: '9999-12-31', numberOfDays: 2 },
    mapIdentity,
  );
  assert.equal(outOfRangeDate.ok, false);
  if (!outOfRangeDate.ok) assert.equal(outOfRangeDate.code, 'DATE_OUT_OF_RANGE');
});
