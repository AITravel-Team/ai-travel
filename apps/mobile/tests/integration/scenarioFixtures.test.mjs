import test from 'node:test';
import assert from 'node:assert/strict';
import { createScenarioFixture, scenarios } from '../../src/mocks/scenarios.ts';
import { pois } from '../../src/mocks/fixtures.ts';
import { createTripStorage } from '../../src/services/storage/tripStorageCore.ts';

const input = { region: 'Đà Nẵng – Hội An', startDate: '2026-12-01', numberOfDays: 3, travelerCount: 3, budget: { rawAmount: '1000000', basis: 'group', currency: 'VND', groupTotalVnd: 1000000 } };
test('all five handoff scenarios are deterministic and reference mock POIs for 1–3 days', () => {
  for (const numberOfDays of [1, 2, 3]) for (const scenario of scenarios) {
    const fixture = createScenarioFixture(scenario.id, { ...input, numberOfDays });
    assert.deepEqual(fixture, createScenarioFixture(scenario.id, { ...input, numberOfDays }));
    assert.equal(fixture.current.days.length, numberOfDays);
    assert.equal(fixture.current.inputSnapshot.budget.groupTotalVnd, 1000000);
    for (const day of fixture.current.days) for (const activity of day.activities) {
      const poi = pois.find(p => p.id === activity.poiId);
      assert.ok(poi); assert.equal(poi.evidence.status, 'mock'); assert.ok(activity.name);
    }
  }
});
test('FX-04 changes multiple activities, detects approved hard overlap and leaves current unchanged', () => {
  const fixture = createScenarioFixture('FX-04', input);
  assert.equal(fixture.draft.pendingChanges.length, 2);
  assert.ok(fixture.check.conflicts.some(c => c.severity === 'hard'));
  assert.notEqual(fixture.current.days[0].activities[0].name, fixture.draft.proposedDays[0].activities[0].name);
  assert.equal(fixture.current.days[0].activities[0].poiId, fixture.draft.proposedDays[0].activities[0].poiId);
});
test('FX-05 saves and reopens a new schema 0.2 record through the shared storage contract', async () => {
  const memory = new Map();
  const storage = createTripStorage({ getItem: async key => memory.get(key) ?? null, setItem: async (key, value) => { memory.set(key, value); } });
  const fixture = createScenarioFixture('FX-05', input);
  await storage.save(fixture.current);
  const record = await storage.get(fixture.current.id);
  assert.equal(record.schemaVersion, '0.2'); assert.deepEqual(record.itinerary, fixture.current);
});
