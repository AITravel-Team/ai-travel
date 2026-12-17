import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canAccept } from '@ai-travel/domain';
import { TravelService } from '../../src/travel/travel.service';
import { hash } from '../../src/travel/catalog';
import { parseProviderResponse } from '../../src/ai/structured-output/response-schema';
import type { AiAdapter } from '../../src/ai/provider/adapter';
import { input, testRelease } from './fixtures';

const now = () => Date.parse('2026-12-04T00:00:00Z');

test('CONTRACT-01: adapter rejects foreign POI ID with SCHEMA_MISMATCH/FOREIGN_POI_ID and TravelService retries once to succeed', async () => {
  const release = testRelease();
  let calls = 0;
  const adapter: AiAdapter = {
    generate: async (req) => {
      calls += 1;
      const raw =
        calls === 1
          ? JSON.stringify({
              days: [
                {
                  dayNumber: 1,
                  activities: [{ poiId: 'hallucinated-999', name: 'Hallucinated', start: '09:00', end: '10:00' }],
                },
              ],
              refusalReason: '',
            })
          : JSON.stringify({
              days: [
                {
                  dayNumber: 1,
                  activities: [{ poiId: 'synthetic-01', name: 'Synthetic POI', start: '09:00', end: '10:00' }],
                },
              ],
              refusalReason: '',
            });
      return parseProviderResponse(raw, req);
    },
  };
  const service = new TravelService({ getRelease: async () => release }, adapter, now, {
    maxRetries: 1,
    sampleFallback: false,
  });
  const res = await service.generate({
    requestId: 'contract01-retry-recover',
    datasetVersion: release.releaseId,
    tripInput: structuredClone(input),
  });
  assert.equal(calls, 2);
  assert.equal(res.outcome, 'proposal');
  if (res.outcome === 'proposal') {
    assert.equal(canAccept(res.validation, res.validation, null), true);
  }
});

test('CONTRACT-01: bounded retry exhaustion fails closed with 503 when sample fallback is disabled', async () => {
  const release = testRelease();
  let calls = 0;
  const adapter: AiAdapter = {
    generate: async (req) => {
      calls += 1;
      return parseProviderResponse(
        JSON.stringify({
          days: [
            {
              dayNumber: 1,
              activities: [{ poiId: 'hallucinated-999', name: 'Hallucinated', start: '09:00', end: '10:00' }],
            },
          ],
          refusalReason: '',
        }),
        req,
      );
    },
  };
  const service = new TravelService({ getRelease: async () => release }, adapter, now, {
    maxRetries: 1,
    sampleFallback: false,
  });
  await assert.rejects(
    service.generate({
      requestId: 'contract01-retry-exhaust',
      datasetVersion: release.releaseId,
      tripInput: structuredClone(input),
    }),
    /AI_GENERATION_FAILED/,
  );
  assert.equal(calls, 2);
});

test('CONTRACT-01: bypassed adapter candidates with foreign or ineligible catalog POI are blocked independently and never confirmable', async () => {
  const base = testRelease();
  const closedPoi = structuredClone(base.pois[0]!);
  closedPoi.id = 'ineligible-closed-02';
  closedPoi.name = 'Closed On Start Date';
  closedPoi.hours!.exceptions[input.startDate] = [];
  const release = {
    releaseId: 'test-release-2poi',
    pois: [base.pois[0]!, closedPoi],
    manifestHash: '',
  };
  release.manifestHash = hash(release.pois);

  const foreignBypass: AiAdapter = {
    generate: async () => ({
      kind: 'CANDIDATE',
      candidate: {
        days: [{ dayNumber: 1, activities: [{ poiId: 'outside-catalog-id', name: 'X', start: '09:00', end: '10:00' }] }],
      },
    }),
  };
  const foreignService = new TravelService({ getRelease: async () => release }, foreignBypass, now, {
    maxRetries: 0,
    sampleFallback: false,
  });
  const foreignRes = await foreignService.generate({
    requestId: 'contract01-foreign-bypass',
    datasetVersion: release.releaseId,
    tripInput: structuredClone(input),
  });
  assert.equal(foreignRes.outcome, 'blocked');
  if (foreignRes.outcome === 'blocked') {
    assert.ok(foreignRes.validation.conflicts.some((c) => c.code === 'FOREIGN_POI_ID'));
    assert.ok(foreignRes.validation.conflicts.some((c) => c.code === 'CANDIDATE_NOT_ELIGIBLE'));
  }

  const ineligibleBypass: AiAdapter = {
    generate: async () => ({
      kind: 'CANDIDATE',
      candidate: {
        days: [{ dayNumber: 1, activities: [{ poiId: 'ineligible-closed-02', name: 'Y', start: '09:00', end: '10:00' }] }],
      },
    }),
  };
  const ineligibleService = new TravelService({ getRelease: async () => release }, ineligibleBypass, now, {
    maxRetries: 0,
    sampleFallback: false,
  });
  const ineligibleRes = await ineligibleService.generate({
    requestId: 'contract01-ineligible-bypass',
    datasetVersion: release.releaseId,
    tripInput: structuredClone(input),
  });
  assert.equal(ineligibleRes.outcome, 'blocked');
  if (ineligibleRes.outcome === 'blocked') {
    assert.ok(ineligibleRes.validation.conflicts.some((c) => c.code === 'CANDIDATE_NOT_ELIGIBLE'));
  }
});

test('CONTRACT-03: TravelService projects Candidate days via shared @ai-travel/domain helper (unordered days, year boundary) and blocks invalid day sets', async () => {
  const base = testRelease();
  const poi2 = structuredClone(base.pois[0]!);
  poi2.id = 'synthetic-02';
  poi2.name = 'Synthetic POI 2';
  const poi3 = structuredClone(base.pois[0]!);
  poi3.id = 'synthetic-03';
  poi3.name = 'Synthetic POI 3';
  const release = { releaseId: 'test-release-3poi', pois: [base.pois[0]!, poi2, poi3], manifestHash: '' };
  release.manifestHash = hash(release.pois);

  const service = new TravelService(
    { getRelease: async () => release },
    {
      generate: async () => ({
        kind: 'CANDIDATE',
        candidate: {
          days: [
            { dayNumber: 3, activities: [{ poiId: 'synthetic-03', name: 'D3', start: '09:00', end: '10:00' }] },
            { dayNumber: 1, activities: [{ poiId: 'synthetic-01', name: 'D1', start: '09:00', end: '10:00' }] },
            { dayNumber: 2, activities: [{ poiId: 'synthetic-02', name: 'D2', start: '09:00', end: '10:00' }] },
          ],
        },
      }),
    },
    now,
    { maxRetries: 0, sampleFallback: false },
  );
  const yearBoundaryInput = {
    ...structuredClone(input),
    startDate: '2026-12-30',
    numberOfDays: 3 as const,
  };
  const orderedRes = await service.generate({
    requestId: 'contract03-year-boundary',
    datasetVersion: release.releaseId,
    tripInput: yearBoundaryInput,
  });
  assert.equal(orderedRes.outcome, 'proposal');
  if (orderedRes.outcome === 'proposal') {
    assert.deepEqual(
      orderedRes.itinerary.days.map((d) => ({ dayIndex: d.dayIndex, date: d.date })),
      [
        { dayIndex: 1, date: '2026-12-30' },
        { dayIndex: 2, date: '2026-12-31' },
        { dayIndex: 3, date: '2027-01-01' },
      ],
    );
  }

  const dupService = new TravelService(
    { getRelease: async () => release },
    {
      generate: async () => ({
        kind: 'CANDIDATE',
        candidate: {
          days: [
            { dayNumber: 1, activities: [{ poiId: 'synthetic-01', name: 'D1', start: '09:00', end: '10:00' }] },
            { dayNumber: 1, activities: [{ poiId: 'synthetic-01', name: 'D1b', start: '11:00', end: '12:00' }] },
          ],
        },
      }),
    },
    now,
    { maxRetries: 0, sampleFallback: false },
  );
  const dupRes = await dupService.generate({
    requestId: 'contract03-dup-day',
    datasetVersion: release.releaseId,
    tripInput: { ...structuredClone(input), numberOfDays: 2 as const },
  });
  assert.equal(dupRes.outcome, 'blocked');
  if (dupRes.outcome === 'blocked') {
    assert.ok(dupRes.validation.conflicts.some((c) => c.code === 'DAY_INDEX_INVALID'));
  }
});
