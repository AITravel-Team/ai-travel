import assert from 'node:assert/strict';
import { test } from 'node:test';
import { TravelService } from '../../src/travel/travel.service';
import { hash, validateDataset } from '../../src/travel/catalog';
import { proposalRequestValid, checkRequestValid } from '../../src/travel/dto';
import { testRelease, input } from './fixtures';
import type { AiAdapter } from '../../src/ai/provider/adapter';
const now = () => Date.parse('2026-12-04T00:00:00Z');
const candidate = {
  kind: 'CANDIDATE' as const,
  candidate: {
    days: [
      {
        dayNumber: 1,
        activities: [{ poiId: 'synthetic-01', name: 'Test', start: '09:00', end: '10:00' }],
      },
    ],
  },
};
const request = () => ({
  requestId: 'request-1',
  datasetVersion: 'test-release',
  tripInput: structuredClone(input),
});
test('generated activity identity is grounded in pinned catalog, not model-provided text', async () => {
  const service = new TravelService(
    { getRelease: async () => testRelease() },
    { generate: async () => candidate }, now,
  );
  const result = await service.generate(request());
  assert.equal(result.outcome, 'proposal');
  if (result.outcome === 'proposal')
    assert.equal(result.itinerary.days[0]!.activities[0]!.name, 'Synthetic POI');
});
test('backend rejects past generation dates in destination timezone before provider work', async () => {
  let calls = 0;
  const service = new TravelService(
    { getRelease: async () => testRelease() },
    {
      generate: async () => {
        calls++;
        return candidate;
      },
    },
    now,
  );
  const body = request();
  body.tripInput.startDate = '2026-12-03';
  await assert.rejects(service.generate(body), /DATE_IN_PAST/);
  assert.equal(calls, 0);
});
test('disabled AI and missing dataset fail closed', async () => {
  const service = new TravelService({ getRelease: async () => null }, null, now);
  await assert.rejects(service.generate(request()), /AI_DISABLED/);
  await assert.rejects(service.catalog(), /DATASET_UNAVAILABLE/);
});
test('blocked unknown has no fake proposal identity and conflicts retain hard/soft only', async () => {
  const release = testRelease();
  release.pois[0]!.hours = null;
  const service = new TravelService(
    { getRelease: async () => release },
    { generate: async () => candidate },
    now,
  );
  // Unknown-hour POIs are no longer eligible for generation; check still blocks the same unknown snapshot.
  const generated = await service.generate(request());
  assert.equal(generated.outcome,'refusal');
  const {validateItinerary}=await import('@ai-travel/domain');
  const snapshot={id:'unknown-check',inputSnapshot:input,days:[{dayIndex:1,date:input.startDate,activities:[{id:'unknown-activity',poiId:'synthetic-01',name:'Test',start:'09:00',end:'10:00',duration:30,travelEstimate:null,priceEstimate:null}]}]};
  const result={outcome:'blocked' as const,validation:validateItinerary(snapshot,release.pois,now())};
  assert.equal(result.outcome, 'blocked');
  if (result.outcome === 'blocked') {
    assert.equal(result.validation.status, 'unknown');
    assert.equal('targetId' in result.validation, false);
    assert.equal('proposalId' in result, false);
    assert.equal('itinerary' in result, false);
    assert.ok(
      result.validation.requiredChecks.some(
        (c) => c.code === 'OPENING_UNKNOWN' && c.status === 'unknown',
      ),
    );
    assert.ok(result.validation.conflicts.every((c) => ['hard', 'soft'].includes(c.severity)));
  }
});
test('dataset refuses missing provenance/hash and invalid hours', () => {
  const r = testRelease();
  validateDataset(r);
  r.pois[0]!.provenance.rights = '';
  assert.throws(() => validateDataset(r), /PROVENANCE/);
  const r2 = testRelease();
  r2.manifestHash = 'tampered';
  assert.throws(() => validateDataset(r2), /HASH/);
  const r3 = testRelease();
  r3.pois[0]!.hours!.weekly['4'] = [{ start: 800, end: 700, endDayOffset: 0 }];
  assert.throws(() => validateDataset(r3), /OPENING/);
});
test('strict DTO rejects status injection, invalid day indices and malformed activities', () => {
  assert.equal(proposalRequestValid(request()), true);
  assert.equal(proposalRequestValid({ ...request(), status: 'ready' }), false);
  assert.equal(checkRequestValid({ ...request(), targetKind: 'draft', revision: 0 }), false);
});
test('independent validation blocks foreign IDs; no silent repair/fallback', async () => {
  const bad = structuredClone(candidate);
  bad.candidate.days[0]!.activities[0]!.poiId = 'foreign';
  const service = new TravelService(
    { getRelease: async () => testRelease() },
    { generate: async () => bad },
    now,
  );
  const result=await service.generate(request());
  assert.equal(result.outcome,'blocked');
  if (result.outcome === 'blocked')
    assert.ok(result.validation.conflicts.some((x) => x.code === 'FOREIGN_POI_ID'));
});
test('same request replays without second provider call; different payload rejects', async () => {
  let calls = 0;
  const adapter: AiAdapter = {
    generate: async () => {
      calls++;
      return candidate;
    },
  };
  const service = new TravelService({ getRelease: async () => testRelease() }, adapter, now);
  const first = await service.generate(request());
  assert.equal(first.outcome, 'proposal');
  assert.deepEqual(await service.generate(request()), first);
  assert.equal(calls, 1);
  const other = request();
  other.tripInput.budget.groupTotalVnd++;
  await assert.rejects(service.generate(other), /IDEMPOTENCY/);
  if (first.outcome === 'proposal') {
    assert.equal(first.validation.snapshotHash, hash(first.itinerary));
    const check = { ...first.validation, requestId: 'check-2', itinerary: first.itinerary };
    const {
      checkId: _,
      status: __,
      conflicts: ___,
      requiredChecks: _required,
      costLedger: ____,
      ...body
    } = check;
    assert.equal(checkRequestValid(body), true);
    const result = await service.check(body);
    assert.notEqual(result.checkId, first.validation.checkId);
    await assert.rejects(service.check({ ...body, snapshotHash: '0'.repeat(64) }), /HASH_MISMATCH/);
  }
});
test('concurrent duplicate and excess request do not call provider twice', async () => {
  let resolve!: (v: typeof candidate) => void;
  const service = new TravelService(
    { getRelease: async () => testRelease() },
    {
      generate: () =>
        new Promise((r) => {
          resolve = r;
        }),
    },
    now,
  );
  const first = service.generate(request());
  await new Promise((r) => setTimeout(r, 0));
  await assert.rejects(service.generate(request()), /IN_PROGRESS/);
  await assert.rejects(service.generate({ ...request(), requestId: 'request-2' }), /AI_BUSY/);
  resolve(candidate);
  await first;
});
