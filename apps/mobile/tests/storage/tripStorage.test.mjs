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
test('save snapshots caller intent before queued reads and external mutation', async () => {
  const memory = createMemoryStorage(),
    repo = createTripStorage(memory);
  const trip = itinerary('immutable-save');
  const write = repo.save(trip);
  trip.id = 'mutated-id';
  trip.days[0].activities[0].name = 'mutated-name';
  await write;
  const saved = await repo.get('immutable-save');
  assert.equal(saved.itinerary.id, 'immutable-save');
  assert.notEqual(saved.itinerary.days[0].activities[0].name, 'mutated-name');
  assert.equal(await repo.get('mutated-id'), null);
});

function itinerary(id) {
  return {
    id,
    inputSnapshot: {
      region: 'Da Nang',
      startDate: '2026-12-01',
      numberOfDays: 1,
      travelerCount: 1,
      budget: { rawAmount: '1000000', basis: 'group', currency: 'VND', groupTotalVnd: 1000000 },
    },
    days: [
      {
        dayIndex: 1,
        date: '2026-12-01',
        activities: [
          {
            id: `${id}-activity`,
            name: 'Hoạt động mẫu',
            poiId: 'POI-01',
            start: '08:00',
            end: '09:00',
            duration: 60,
            travelEstimate: null,
            priceEstimate: null,
          },
        ],
      },
    ],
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
    storage.seed(
      SAVED_TRIPS_KEY,
      JSON.stringify([
        {
          schemaVersion: SCHEMA_VERSION,
          itinerary: {},
          savedAt: '2026-11-20T00:00:00.000Z',
          saveStatus: 'saved',
        },
      ]),
    );
    await assert.rejects(trips.list(), /record 0.*schema không khớp/);
  });

  await t.test('rejects unsupported schema version', async () => {
    storage.seed(
      SAVED_TRIPS_KEY,
      JSON.stringify([
        {
          schemaVersion: 'unsupported-version',
          itinerary: {},
          savedAt: '2026-11-20T00:00:00.000Z',
          saveStatus: 'saved',
        },
      ]),
    );
    await assert.rejects(trips.list(), /schemaVersion/);
  });

  await t.test('rejects numeric schema version', async () => {
    storage.seed(
      SAVED_TRIPS_KEY,
      JSON.stringify([
        {
          schemaVersion: 1,
          itinerary: {},
          savedAt: '2026-11-20T00:00:00.000Z',
          saveStatus: 'saved',
        },
      ]),
    );
    await assert.rejects(trips.list(), /schemaVersion/);
  });

  await t.test('rejects missing or invalid save status', async () => {
    const validFields = {
      schemaVersion: SCHEMA_VERSION,
      itinerary: itinerary('trip-a'),
      savedAt: '2026-11-20T00:00:00.000Z',
    };
    storage.seed(SAVED_TRIPS_KEY, JSON.stringify([{ ...validFields }]));
    await assert.rejects(trips.list(), /schema không khớp/);

    storage.seed(SAVED_TRIPS_KEY, JSON.stringify([{ ...validFields, saveStatus: 'unknown' }]));
    await assert.rejects(trips.list(), /schema không khớp/);
  });
});

test('preserves both records when two saves run concurrently', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);

  await Promise.all([trips.save(itinerary('trip-a')), trips.save(itinerary('trip-b'))]);

  const records = await trips.list();
  assert.deepEqual(records.map((record) => record.itinerary.id).sort(), ['trip-a', 'trip-b']);
  assert.ok(records.every((record) => record.schemaVersion === SCHEMA_VERSION));
  assert.ok(records.every((record) => record.saveStatus === 'saved'));
});

test('continues processing queued operations after a write failure', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);

  storage.failNextWrite();
  await assert.rejects(trips.save(itinerary('failed-trip')), /simulated write failure/);
  await trips.save(itinerary('next-trip'));

  assert.deepEqual(
    (await trips.list()).map((record) => record.itinerary.id),
    ['next-trip'],
  );
});

test('rejects a record without activity name and preserves stored data', async () => {
  const storage = createMemoryStorage();
  const trip = itinerary('missing-name');
  delete trip.days[0].activities[0].name;
  const raw = JSON.stringify([
    {
      schemaVersion: SCHEMA_VERSION,
      itinerary: trip,
      savedAt: '2026-11-21T00:00:00.000Z',
      saveStatus: 'saved',
    },
  ]);
  storage.seed(SAVED_TRIPS_KEY, raw);
  await assert.rejects(createTripStorage(storage).list(), /schema không khớp/);
  assert.equal(await storage.getItem(SAVED_TRIPS_KEY), raw);
});

test('rejects legacy schema without deleting or overwriting records', async () => {
  const storage = createMemoryStorage();
  const raw = JSON.stringify([
    {
      schemaVersion: '0.1',
      itinerary: itinerary('legacy'),
      savedAt: '2026-11-20T00:00:00.000Z',
      saveStatus: 'saved',
    },
  ]);
  storage.seed(SAVED_TRIPS_KEY, raw);
  const trips = createTripStorage(storage);
  await assert.rejects(trips.save(itinerary('new')), /schemaVersion/);
  assert.equal(await storage.getItem(SAVED_TRIPS_KEY), raw);
});

test('updates activity label without changing POI and retains exact group total', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);
  const trip = itinerary('label-edit');
  trip.inputSnapshot.travelerCount = 3;
  await trips.save(trip);
  trip.days[0].activities[0].name = 'Tên hoạt động mới';
  trip.inputSnapshot.budget.basis = 'person';
  trip.inputSnapshot.budget.rawAmount = '333333'; // Approximate display, not a new input event.
  await trips.save(trip);
  const saved = await trips.get(trip.id);
  assert.equal((await trips.list()).length, 1);
  assert.equal(saved.itinerary.days[0].activities[0].name, 'Tên hoạt động mới');
  assert.equal(saved.itinerary.days[0].activities[0].poiId, 'POI-01');
  assert.equal(saved.itinerary.inputSnapshot.budget.groupTotalVnd, 1000000);
});

test('rejects missing, fractional, non-positive or unsafe canonical totals before writing', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);
  for (const total of [undefined, 0, -1, 1.5, Number.MAX_SAFE_INTEGER + 1]) {
    const trip = itinerary('invalid-money');
    trip.inputSnapshot.budget.groupTotalVnd = total;
    await assert.rejects(trips.save(trip), /schema hiện tại/);
  }
  assert.equal(await storage.getItem(SAVED_TRIPS_KEY), null);
});
test('round-trips a saved trip as schema 0.2 and returns null for unknown id', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);
  await trips.save(itinerary('round-trip'));

  const saved = await trips.get('round-trip');
  assert.equal(saved.schemaVersion, SCHEMA_VERSION);
  assert.equal(saved.saveStatus, 'saved');
  assert.deepEqual(saved.itinerary, itinerary('round-trip'));
  assert.equal(await trips.get('does-not-exist'), null);
});

test('rejects non-VND currency on save and on read', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);
  const trip = itinerary('usd-trip');
  trip.inputSnapshot.budget.currency = 'USD';

  await assert.rejects(trips.save(trip), /schema hiện tại/);
  assert.equal(await storage.getItem(SAVED_TRIPS_KEY), null);

  storage.seed(
    SAVED_TRIPS_KEY,
    JSON.stringify([
      {
        schemaVersion: SCHEMA_VERSION,
        itinerary: trip,
        savedAt: '2026-11-21T00:00:00.000Z',
        saveStatus: 'saved',
      },
    ]),
  );
  await assert.rejects(trips.list(), /schema không khớp/);
});

test('keeps previously saved data intact when a write fails', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);
  await trips.save(itinerary('old-trip'));
  const before = await storage.getItem(SAVED_TRIPS_KEY);

  storage.failNextWrite();
  await assert.rejects(trips.save(itinerary('new-trip')), /simulated write failure/);

  assert.equal(await storage.getItem(SAVED_TRIPS_KEY), before);
  assert.deepEqual(
    (await trips.list()).map((r) => r.itinerary.id),
    ['old-trip'],
  );
});

test('adds new ids at the front and replaces an existing id in place', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);
  await trips.save(itinerary('trip-a'));
  await trips.save(itinerary('trip-b'));
  assert.deepEqual(
    (await trips.list()).map((r) => r.itinerary.id),
    ['trip-b', 'trip-a'],
  );

  const edited = itinerary('trip-a');
  edited.days[0].activities[0].name = 'Đã sửa';
  await trips.save(edited);

  const records = await trips.list();
  assert.deepEqual(
    records.map((r) => r.itinerary.id),
    ['trip-b', 'trip-a'],
  );
  assert.equal(records[1].itinerary.days[0].activities[0].name, 'Đã sửa');
});

test('blocks list and save when valid and legacy records are mixed, leaving data untouched', async () => {
  const storage = createMemoryStorage();
  const raw = JSON.stringify([
    {
      schemaVersion: SCHEMA_VERSION,
      itinerary: itinerary('valid'),
      savedAt: '2026-11-21T00:00:00.000Z',
      saveStatus: 'saved',
    },
    {
      schemaVersion: '0.1',
      itinerary: itinerary('legacy'),
      savedAt: '2026-11-20T00:00:00.000Z',
      saveStatus: 'saved',
    },
  ]);
  storage.seed(SAVED_TRIPS_KEY, raw);
  const trips = createTripStorage(storage);

  await assert.rejects(trips.list(), /record 1.*schemaVersion/);
  await assert.rejects(trips.save(itinerary('another')), /schemaVersion/);
  assert.equal(await storage.getItem(SAVED_TRIPS_KEY), raw);
});

test('rejects an invalid itinerary without touching existing records', async () => {
  const storage = createMemoryStorage();
  const trips = createTripStorage(storage);
  await trips.save(itinerary('keep-me'));
  const before = await storage.getItem(SAVED_TRIPS_KEY);

  const bad = itinerary('bad-days');
  bad.inputSnapshot.numberOfDays = 4;
  await assert.rejects(trips.save(bad), /schema hiện tại/);

  assert.equal(await storage.getItem(SAVED_TRIPS_KEY), before);
});


test('AC-083 reads valid records from mixed storage without rewriting invalid entries', async () => {
  const storage = createMemoryStorage(), repo = createTripStorage(storage);
  await repo.save(itinerary('good'));
  const records = JSON.parse(await storage.getItem(SAVED_TRIPS_KEY));
  records.push({schemaVersion:'0.1',itinerary:itinerary('legacy')}, null);
  const before = JSON.stringify(records); storage.seed(SAVED_TRIPS_KEY,before);
  const result = await repo.listRecoverable();
  assert.deepEqual(result.records.map(r=>r.itinerary.id),['good']);
  assert.equal(result.unreadableCount,2);
  assert.equal(await storage.getItem(SAVED_TRIPS_KEY),before);
  await assert.rejects(repo.save(itinerary('new')),/schemaVersion/);
  assert.equal(await storage.getItem(SAVED_TRIPS_KEY),before);
  const again = await repo.listRecoverable(); assert.deepEqual(again,result);
});

test('AC-083 duplicate IDs are not selected arbitrarily and writes are blocked', async () => {
  const storage=createMemoryStorage(), repo=createTripStorage(storage);
  await repo.save(itinerary('duplicate'));
  const records=JSON.parse(await storage.getItem(SAVED_TRIPS_KEY));
  const before=JSON.stringify([...records,...records]);storage.seed(SAVED_TRIPS_KEY,before);
  assert.deepEqual(await repo.listRecoverable(),{records:[],unreadableCount:2});
  await assert.rejects(repo.save(itinerary('new')),/ID trùng/);
  assert.equal(await storage.getItem(SAVED_TRIPS_KEY),before);
});


test('AC-083 an unsupported record sharing an ID also makes that ID ambiguous', async () => {
 const storage=createMemoryStorage(),repo=createTripStorage(storage);
 await repo.save(itinerary('same'));
 const records=JSON.parse(await storage.getItem(SAVED_TRIPS_KEY));
 records.push({...records[0],schemaVersion:'0.1'});
 storage.seed(SAVED_TRIPS_KEY,JSON.stringify(records));
 assert.deepEqual(await repo.listRecoverable(),{records:[],unreadableCount:2});
});

test('AC-089 rename preserves the snapshot, permits duplicate titles and survives a subsequent save', async () => {
  const memory = createMemoryStorage();
  const trips = createTripStorage(memory);
  await trips.save(itinerary('a'));
  await trips.save(itinerary('b'));
  const a = await trips.get('a');
  const b = await trips.get('b');
  const rename = (title) => ({ kind: 'rename', title });
  for (const invalid of ['  ', 'x'.repeat(81)])
    await assert.rejects(trips.manage(a, rename(invalid)), /INVALID_TITLE/);
  memory.failNextWrite();
  await assert.rejects(trips.manage(a, rename('A')));
  assert.deepEqual(await trips.get('a'), a);
  const title = 'ế'.repeat(80);
  await trips.manage(a, rename('  ' + title + '  '), 'a');
  assert.deepEqual(await trips.get('a'), { ...a, title });
  assert.deepEqual(await trips.get('b'), b);
  await trips.manage(b, rename(title));
  await trips.save(a.itinerary);
  assert.deepEqual((await createTripStorage(memory).list()).map((r) => r.title), [title, title]);
});

test('AC-092 delete refuses active, stale and failed writes and touches only the chosen ID', async () => {
  const memory = createMemoryStorage();
  const trips = createTripStorage(memory);
  await trips.save(itinerary('a'));
  await trips.save(itinerary('b'));
  const a = await trips.get('a');
  const b = await trips.get('b');
  const remove = { kind: 'delete' };
  await assert.rejects(trips.manage(a, remove, 'a'), /ACTIVE_TRIP/);
  memory.failNextWrite();
  await assert.rejects(trips.manage(a, remove, 'b'));
  assert.deepEqual(await trips.list(), [b, a]);
  await trips.manage(a, { kind: 'rename', title: 'A' });
  await assert.rejects(trips.manage(a, remove, 'b'), /STALE_RECORD/);
  await trips.manage(await trips.get('a'), remove, 'b');
  assert.deepEqual(await createTripStorage(memory).list(), [b]);
  await trips.manage(b, remove);
  assert.deepEqual(await trips.list(), []);
});
