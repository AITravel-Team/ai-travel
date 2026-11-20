import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  createTripStorage,
  SAVED_TRIPS_KEY,
  SCHEMA_VERSION,
} from '../../src/services/storage/tripStorageCore.ts';

function createMemoryStorage() {
  const values = new Map();
  let failNextWrite = false;

  return {
    async getItem(key) {
      return values.get(key) ?? null;
    },
    async setItem(key, value) {
      if (failNextWrite) {
        failNextWrite = false;
        throw new Error('simulated write failure');
      }
      values.set(key, value);
    },
    async removeItem(key) {
      values.delete(key);
    },
    seed(key, value) {
      values.set(key, value);
    },
    failNextWrite() {
      failNextWrite = true;
    },
  };
}

function itinerary(id) {
  return {
    id,
    inputSnapshot: {
      region: 'Da Nang',
      startDate: '2026-12-01',
      numberOfDays: 1,
      travelerCount: 1,
      budget: { rawAmount: '1000000', basis: 'group' },
    },
    days: [{ dayIndex: 1, date: '2026-12-01', activities: [] }],
  };
}

test('rejects malformed JSON', async () => {
  const storage = createMemoryStorage();
  storage.seed(SAVED_TRIPS_KEY, '{not-json');
  const trips = createTripStorage(storage);

  await assert.rejects(trips.list(), /JSON hợp lệ/);
});

test('rejects invalid records and unsupported schema versions', async (t) => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);

  await t.test('rejects invalid record schema', async () => {
    storage.seed(SAVED_TRIPS_KEY, JSON.stringify([{ schemaVersion: SCHEMA_VERSION, itinerary: {}, savedAt: 12 }]));
    await assert.rejects(trips.list(), /record 0.*schema không khớp/);
  });

  await t.test('rejects unsupported schema version', async () => {
    storage.seed(SAVED_TRIPS_KEY, JSON.stringify([{ schemaVersion: SCHEMA_VERSION + 1 }]));
    await assert.rejects(trips.list(), /schemaVersion/);
  });
});

test('preserves both records when two saves run concurrently', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);

  await Promise.all([trips.save(itinerary('trip-a')), trips.save(itinerary('trip-b'))]);

  assert.deepEqual(
    (await trips.list()).map((record) => record.itinerary.id).sort(),
    ['trip-a', 'trip-b'],
  );
});

test('continues processing queued operations after a write failure', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);

  storage.failNextWrite();
  await assert.rejects(trips.save(itinerary('failed-trip')), /simulated write failure/);
  await trips.save(itinerary('next-trip'));

  assert.deepEqual((await trips.list()).map((record) => record.itinerary.id), ['next-trip']);
});
