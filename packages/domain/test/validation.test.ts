import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  validateItinerary,
  validTripInput,
  canAccept,
  type CatalogPoi,
  type Itinerary,
  type ValidationResult,
  type Target,
} from '../src';
const now = Date.parse('2026-12-04T00:00:00Z');
export function fixture() {
  const evidence = {
    status: 'verified' as const,
    source: 'https://example.org/synthetic-test-only',
    checkedAt: '2026-12-01T00:00:00Z',
    validUntil: '2027-01-01T00:00:00Z',
  };
  const poi: CatalogPoi = {
    id: 'synthetic-01',
    name: 'Synthetic test POI',
    region: 'Hội An',
    tags: [],
    coordinates: null,
    durationMinutes: 30,
    durationEvidence: evidence,
    hours: {
      timezone: 'Asia/Ho_Chi_Minh',
      weekly: Object.fromEntries(
        [1, 2, 3, 4, 5, 6, 7].map((d) => [String(d), [{ start: 480, end: 1080, endDayOffset: 0 }]]),
      ),
      exceptions: {},
      evidence,
    },
    costItems: [{ id: 'ticket', lowVnd: 100000, highVnd: 120000, basis: 'person', evidence }],
    costCoverage: {
      complete: true,
      included: ['synthetic-full-test-coverage'],
      excluded: [],
      unknown: [],
      evidence,
    },
    provenance: {
      source: evidence.source,
      rights: 'synthetic test input, no operational claims',
      rightsStatus: 'approved',
      reviewedBy: 'test-only',
    },
  };
  const itinerary: Itinerary = {
    id: 'trip-test',
    inputSnapshot: {
      region: 'Đà Nẵng – Hội An',
      startDate: '2026-12-10',
      numberOfDays: 1,
      travelerCount: 2,
      budget: { rawAmount: '500000', basis: 'group', currency: 'VND', groupTotalVnd: 500000 },
    },
    days: [
      {
        dayIndex: 1,
        date: '2026-12-10',
        activities: [
          {
            id: 'activity-1',
            poiId: poi.id,
            name: poi.name,
            start: '09:00',
            end: '10:00',
            duration: null,
            priceEstimate: null,
            travelEstimate: null,
          },
        ],
      },
    ],
  };
  return { poi, itinerary };
}
test('recomputes ledger and ignores generated estimates', () => {
  const { poi, itinerary } = fixture();
  itinerary.days[0]!.activities[0]!.priceEstimate = 0;
  const r = validateItinerary(itinerary, [poi], now);
  assert.equal(r.status, 'ready');
  assert.equal(r.costLedger.totalHighVnd, 240000);
});
test('unknown cost cannot become zero or soft-ack bypass', () => {
  const { poi, itinerary } = fixture();
  poi.costItems = [];
  const r = validateItinerary(itinerary, [poi], now);
  assert.equal(r.status, 'unknown');
  assert.equal(r.costLedger.totalHighVnd, null);
});
test('free requires current evidence; expired facts stay unknown', () => {
  const { poi, itinerary } = fixture();
  poi.costItems[0]!.lowVnd = 0;
  poi.costItems[0]!.highVnd = 0;
  assert.equal(validateItinerary(itinerary, [poi], now).costLedger.totalHighVnd, 0);
  poi.costItems[0]!.evidence = {
    ...poi.costItems[0]!.evidence,
    validUntil: '2026-12-03T00:00:00Z',
  };
  assert.equal(validateItinerary(itinerary, [poi], now).status, 'unknown');
});
test('opening exact close, exception and overnight carry use local date', () => {
  const { poi, itinerary } = fixture(),
    a = itinerary.days[0]!.activities[0]!;
  a.start = '17:00';
  a.end = '18:00';
  assert.equal(validateItinerary(itinerary, [poi], now).status, 'ready');
  poi.hours!.exceptions['2026-12-10'] = [];
  assert.equal(validateItinerary(itinerary, [poi], now).status, 'hard');
  delete poi.hours!.exceptions['2026-12-10'];
  poi.hours!.exceptions['2026-12-09'] = [{ start: 1320, end: 120, endDayOffset: 1 }];
  a.start = '00:30';
  a.end = '01:30';
  assert.equal(validateItinerary(itinerary, [poi], now).status, 'ready');
});
test('overlap, foreign POI and inconsistent dates cannot pass', () => {
  const { poi, itinerary } = fixture();
  itinerary.days[0]!.activities.push({ ...itinerary.days[0]!.activities[0]!, id: 'activity-2' });
  assert.ok(
    validateItinerary(itinerary, [poi], now).conflicts.some((x) => x.code === 'TIME_OVERLAP'),
  );
  itinerary.days[0]!.date = '2026-12-11';
  itinerary.days[0]!.activities[0]!.poiId = 'foreign';
  const r = validateItinerary(itinerary, [poi], now);
  assert.equal(r.status, 'hard');
  assert.ok(r.conflicts.some((x) => x.code === 'FOREIGN_POI_ID'));
});
test('group price requires explicit capacity and safe integer quantities', () => {
  const { poi, itinerary } = fixture();
  poi.costItems[0]!.basis = 'group';
  assert.equal(validateItinerary(itinerary, [poi], now).status, 'unknown');
  poi.costItems[0]!.maxGroupSize = 2;
  assert.equal(validateItinerary(itinerary, [poi], now).costLedger.totalHighVnd, 120000);
});
test('ack exact check/target/hash required, Save is not acknowledgment', () => {
  const target: Target = {
    targetKind: 'initial-proposal',
    targetId: 'p',
    revision: 1,
    datasetVersion: 'r',
    snapshotHash: 'hash',
  };
  const { poi, itinerary } = fixture();
  itinerary.inputSnapshot.budget.groupTotalVnd = 200000;
  const check: ValidationResult = {
    ...target,
    checkId: 'check1',
    ...validateItinerary(itinerary, [poi], now),
  };
  assert.equal(check.status, 'soft-warning');
  assert.equal(canAccept(target, check, null), false);
  assert.equal(canAccept(target, check, { ...target, checkId: 'check1' }), true);
  assert.equal(
    canAccept(target, { ...check, checkId: 'check2' }, { ...target, checkId: 'check1' }),
    false,
  );
  assert.equal(
    canAccept({ ...target, revision: 2 }, check, { ...target, checkId: 'check1' }),
    false,
  );
  assert.equal(
    canAccept(
      target,
      { ...check, conflicts: [{ code: 'HARD', severity: 'hard', message: '', activityIds: [] }] },
      { ...target, checkId: 'check1' },
    ),
    false,
  );
});


test('AC-065 opening endpoints, split sessions, date exceptions and overnight boundaries', () => {
  const run=(start:string,end:string,weekly:any,exceptions:any={})=>{
    const {poi,itinerary}=fixture();
    poi.hours!.weekly=Object.fromEntries([1,2,3,4,5,6,7].map(d=>[String(d),weekly]));
    poi.hours!.exceptions=exceptions;
    Object.assign(itinerary.days[0].activities[0],{start,end});
    return validateItinerary(itinerary,[poi],now);
  };
  const rows=[{start:480,end:720,endDayOffset:0},{start:780,end:1080,endDayOffset:0}];
  for(const [start,end] of [['08:00','08:30'],['17:30','18:00']]) assert.ok(!run(start,end,rows).conflicts.some(c=>c.code==='OUTSIDE_OPENING_HOURS'));
  for(const [start,end] of [['07:59','08:29'],['17:31','18:01'],['11:45','13:15']]) assert.ok(run(start,end,rows).conflicts.some(c=>c.code==='OUTSIDE_OPENING_HOURS'));
  assert.ok(run('09:00','09:30',rows,{'2026-12-10':[]}).conflicts.some(c=>c.code==='OUTSIDE_OPENING_HOURS'));
  const overnight=[{start:1200,end:120,endDayOffset:1}];
  assert.ok(!run('01:00','01:30',overnight).conflicts.some(c=>c.code==='OUTSIDE_OPENING_HOURS'));
  assert.ok(run('01:00','01:30',overnight,{'2026-12-10':[]}).conflicts.some(c=>c.code==='OUTSIDE_OPENING_HOURS'));
  assert.ok(!run('10:00','10:30',[],{'2026-12-10':[{start:600,end:630,endDayOffset:0}]}).conflicts.some(c=>c.code==='OUTSIDE_OPENING_HOURS'));
  const {poi,itinerary}=fixture();poi.hours!.weekly={};assert.ok(validateItinerary(itinerary,[poi],now).requiredChecks.some(c=>c.code==='OPENING_UNKNOWN'));
});

test('AC-018/022 domain boundaries: year 0001..9999 without end overflow and safe-integer group VND', () => {
  const { itinerary } = fixture();
  const baseInput = itinerary.inputSnapshot;
  assert.equal(validTripInput({ ...baseInput, startDate: '9999-12-29', numberOfDays: 3 }), true);
  assert.equal(validTripInput({ ...baseInput, startDate: '2028-02-29', numberOfDays: 1 }), true);
  assert.equal(validTripInput({ ...baseInput, startDate: '0000-01-01', numberOfDays: 1 }), false);
  assert.equal(validTripInput({ ...baseInput, startDate: '2027-02-29', numberOfDays: 1 }), false);
  assert.equal(validTripInput({ ...baseInput, startDate: '9999-12-30', numberOfDays: 3 }), false);
  assert.equal(validTripInput({ ...baseInput, startDate: '9999-12-31', numberOfDays: 3 }), false);
  assert.equal(
    validTripInput({
      ...baseInput,
      budget: { rawAmount: '9007199254740991', basis: 'group', currency: 'VND', groupTotalVnd: Number.MAX_SAFE_INTEGER },
    }),
    true,
  );
  assert.equal(
    validTripInput({
      ...baseInput,
      budget: { rawAmount: '9007199254740992', basis: 'group', currency: 'VND', groupTotalVnd: 9007199254740992 },
    }),
    false,
  );
});
