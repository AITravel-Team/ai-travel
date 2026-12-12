import { test } from 'node:test';
import assert from 'node:assert/strict';
import { validationSummaryValid, proposalResponseValid } from '../src';
const ledger = {
  currency: 'VND',
  coverage: { included: [], excluded: [], unknown: [] },
  lines: [],
  knownLowVnd: 0,
  knownHighVnd: 0,
  totalLowVnd: null,
  totalHighVnd: null,
  complete: false,
  unknownActivityIds: ['a'],
};
test('unknown is a required result, not Conflict severity', () => {
  const summary = {
    status: 'unknown',
    conflicts: [],
    requiredChecks: [
      { code: 'OPENING_UNKNOWN', status: 'unknown', message: '', activityIds: ['a'] },
    ],
    costLedger: ledger,
  };
  assert.equal(validationSummaryValid(summary), true);
  assert.equal(
    validationSummaryValid({
      ...summary,
      requiredChecks: [],
      conflicts: [{ code: 'U', severity: 'unknown', message: '', activityIds: [] }],
    }),
    false,
  );
  assert.equal(
    proposalResponseValid({
      requestId: 'r',
      outcome: 'blocked',
      datasetVersion: 'release',
      validation: summary,
    }),
    true,
  );
  assert.equal(
    proposalResponseValid({
      requestId: 'r',
      outcome: 'blocked',
      datasetVersion: 'release',
      proposalId: 'invented',
      validation: summary,
    }),
    false,
  );
});
test('refusal has reason only, no invented itinerary/proposal identity', () => {
  assert.equal(
    proposalResponseValid({ requestId: 'r', outcome: 'refusal', reason: 'No data' }),
    true,
  );
  assert.equal(
    proposalResponseValid({ requestId: 'r', outcome: 'refusal', reason: 'No data', itinerary: {} }),
    false,
  );
});
test('ready ledger rejects negatives, mismatched sums or unknown required result', () => {
  const good = {
    status: 'ready',
    conflicts: [],
    requiredChecks: [],
    costLedger: {
      ...ledger,
      complete: true,
      unknownActivityIds: [],
      totalLowVnd: 0,
      totalHighVnd: 0,
    },
  };
  assert.equal(validationSummaryValid(good), true);
  assert.equal(
    validationSummaryValid({ ...good, costLedger: { ...good.costLedger, totalHighVnd: -1 } }),
    false,
  );
  assert.equal(
    validationSummaryValid({ ...good, costLedger: { ...good.costLedger, knownHighVnd: 100 } }),
    false,
  );
  assert.equal(
    validationSummaryValid({
      ...good,
      requiredChecks: [{ code: 'U', status: 'unknown', message: '', activityIds: [] }],
    }),
    false,
  );
  // Cost-only unknown preserves viewable proposal while OPENING_UNKNOWN remains disallowed on proposal outcome
  const baseItinerary = {
    id: 'p1',
    inputSnapshot: {
      region: 'Đà Nẵng – Hội An' as const,
      startDate: '2026-12-10',
      numberOfDays: 1 as const,
      travelerCount: 2,
      budget: { rawAmount: '1000000', basis: 'group' as const, currency: 'VND' as const, groupTotalVnd: 1000000 },
    },
    days: [{ dayIndex: 1 as const, date: '2026-12-10', activities: [{ id: 'a1', poiId: 'p1', name: 'A', start: '09:00', end: '10:00', duration: 60, travelEstimate: null, priceEstimate: null }] }],
  };
  const target = {
    targetKind: 'initial-proposal' as const,
    targetId: 'p1',
    revision: 1,
    snapshotHash: 'a'.repeat(64),
    datasetVersion: 'r1',
    checkId: 'c1',
  };
  assert.equal(
    proposalResponseValid({
      requestId: 'r',
      outcome: 'proposal',
      itinerary: baseItinerary,
      validation: {
        ...target,
        status: 'unknown',
        conflicts: [],
        requiredChecks: [{ code: 'LOCAL_TRANSPORT_COST_UNKNOWN', status: 'unknown', message: 'Missing', activityIds: ['a1'] }],
        costLedger: ledger,
      },
    }),
    true,
  );
  assert.equal(
    proposalResponseValid({
      requestId: 'r',
      outcome: 'proposal',
      itinerary: baseItinerary,
      validation: {
        ...target,
        status: 'unknown',
        conflicts: [],
        requiredChecks: [{ code: 'OPENING_UNKNOWN', status: 'unknown', message: 'Missing', activityIds: ['a1'] }],
        costLedger: ledger,
      },
    }),
    false,
  );
});
