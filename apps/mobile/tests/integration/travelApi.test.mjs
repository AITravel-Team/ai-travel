import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { TravelApi, TravelApiError } from '../../src/services/travelApi.ts';
import { travelErrorMessage, blockedProposalMessage } from '../../src/services/travelApi.ts';
const digest = async (text) => createHash('sha256').update(text).digest('hex');
test('blocked generation explains source gaps without displaying technical check codes', () => {
  const message = blockedProposalMessage({ status: 'unknown', requiredChecks: [
    { code: 'OPENING_UNKNOWN' }, { code: 'DURATION_UNKNOWN' }, { code: 'REQUIRED_COST_UNKNOWN' },
  ] });
  assert.match(message, /giờ mở cửa/);
  assert.match(message, /thời lượng tham quan/);
  assert.match(message, /chi phí dự toán/);
  assert.ok(!message.includes('UNKNOWN'));
});
test('late transport success after cancellation cannot be accepted', async () => {
  const controller = new AbortController();
  const api = new TravelApi('http://localhost', digest, async () => {
    controller.abort();
    return new Response(JSON.stringify({ datasetVersion: 'r1' }));
  });
  await assert.rejects(api.datasetVersion(controller.signal), /REQUEST_CANCELLED/);
});
test('catalog rejects empty continuation pages and cursors above the catalog bound', async () => {
  for (const nextCursor of ['1', '501']) {
    let calls = 0;
    const api = new TravelApi('http://localhost', digest, async () => {
      calls++;
      return new Response(JSON.stringify({ datasetVersion: 'r1', items: [], nextCursor }));
    });
    await assert.rejects(api.catalogItems(), /RESPONSE_INVALID/);
    assert.equal(calls, 1);
  }
});
test('proposal captures input before asynchronous catalog lookup', async () => {
  const input = { budget: { rawAmount: '100000', groupTotalVnd: 100000 }, optionalPreferences: ['biển'] };
  let sent;
  const api = new TravelApi('http://localhost', digest, async (_url, init) => {
    if (init.method === 'GET') {
      input.budget.groupTotalVnd = 1;
      input.optionalPreferences[0] = 'changed';
      return new Response(JSON.stringify({ datasetVersion: 'r1' }));
    }
    sent = JSON.parse(init.body);
    return new Response(JSON.stringify({ requestId: 'snapshot', outcome: 'refusal', reason: 'Test only' }));
  });
  await api.propose('snapshot', input);
  assert.equal(sent.tripInput.budget.groupTotalVnd, 100000);
  assert.deepEqual(sent.tripInput.optionalPreferences, ['biển']);
});
test('quota and input-cap errors have distinct actionable messages without raw codes', () => {
  assert.match(travelErrorMessage(new TravelApiError('AI_QUOTA_LIMIT')), /giới hạn tạo lịch/);
  assert.match(travelErrorMessage(new TravelApiError('AI_INPUT_LIMIT')), /rút gọn/);
});
test('default fetch is invoked without binding the TravelApi instance as Window', async () => {
  const original = globalThis.fetch;
  globalThis.fetch = function () {
    assert.equal(this, undefined);
    return Promise.resolve(new Response(JSON.stringify({ datasetVersion: 'r1' })));
  };
  try {
    assert.equal(await new TravelApi('http://localhost', digest).datasetVersion(), 'r1');
  } finally {
    globalThis.fetch = original;
  }
});
test('API mode does not replace missing dataset with mock data', async () => {
  const api = new TravelApi(
    'http://localhost:3000',
    digest,
    async () =>
      new Response(JSON.stringify({ error: { code: 'DATASET_UNAVAILABLE' } }), { status: 503 }),
  );
  await assert.rejects(
    api.datasetVersion(),
    (e) => e instanceof TravelApiError && e.code === 'DATASET_UNAVAILABLE',
  );
});
test('catalog cannot silently mix releases or loop pagination', async () => {
  let calls = 0;
  const api = new TravelApi(
    'http://localhost:3000',
    digest,
    async () =>
      new Response(
        JSON.stringify({ datasetVersion: 'r1', items: [], nextCursor: ++calls === 1 ? '1' : '1' }),
      ),
  );
  await assert.rejects(api.catalogItems(), /RESPONSE_INVALID/);
});
test('check rejects a mismatched target even when response status is ready', async () => {
  const itinerary = { id: 'trip', inputSnapshot: {}, days: [] };
  const snapshotHash = await new TravelApi('http://localhost', digest).hash(itinerary);
  const result = {
    targetKind: 'draft',
    targetId: 'wrong',
    revision: 1,
    baseItineraryId: 'trip',
    datasetVersion: 'r1',
    snapshotHash,
    checkId: 'c1',
    status: 'ready',
    requiredChecks: [],
    conflicts: [],
    costLedger: {
      coverage: { included: [], excluded: [], unknown: [] },
      currency: 'VND',
      complete: true,
      lines: [],
      unknownActivityIds: [],
      knownLowVnd: 0,
      knownHighVnd: 0,
      totalLowVnd: 0,
      totalHighVnd: 0,
    },
  };
  const api = new TravelApi(
    'http://localhost',
    digest,
    async () => new Response(JSON.stringify(result)),
  );
  await assert.rejects(
    api.check('req', itinerary, {
      targetKind: 'draft',
      targetId: 'draft',
      revision: 1,
      baseItineraryId: 'trip',
      datasetVersion: 'r1',
    }),
    /RESPONSE_MISMATCH/,
  );
});
test('cancelled request cannot become a successful API result', async () => {
  const controller = new AbortController();
  controller.abort();
  const api = new TravelApi('http://localhost', digest, async (_url, init) => {
    assert.equal(init.signal.aborted, true);
    throw new Error('Aborted');
  });
  await assert.rejects(api.datasetVersion(controller.signal), /REQUEST_CANCELLED/);
});
