import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createDiscoveryCatalogCache } from '../../src/prototype/discoveryCatalogCache.ts';

test('discoveryCatalogCache fetches once across tab switches and deduplicates concurrent mounts', async () => {
  const cache = createDiscoveryCatalogCache();
  let calls = 0;
  let resolveFetch;
  const fetcher = () => {
    calls += 1;
    return new Promise((resolve) => {
      resolveFetch = resolve;
    });
  };
  const init = { status: 'loading' };
  const p1 = cache.ensureLoaded('api:http://localhost:3000', init, fetcher);
  const p2 = cache.ensureLoaded('api:http://localhost:3000', init, fetcher);
  assert.equal(calls, 1);

  resolveFetch({ status: 'ready', catalog: [{ id: 'p1' }], isMock: false });
  await Promise.all([p1, p2]);
  assert.equal(cache.getState('api:http://localhost:3000', init).status, 'ready');

  await cache.ensureLoaded('api:http://localhost:3000', init, fetcher);
  assert.equal(calls, 1, 'tab remount must reuse ready cache without refetch');
});

test('discoveryCatalogCache recovers from error on explicit reload and ignores aborted stale results', async () => {
  const cache = createDiscoveryCatalogCache();
  const init = { status: 'loading' };
  let attempt = 0;

  await cache.ensureLoaded('api:http://localhost:3000', init, async () => {
    attempt += 1;
    throw new Error('NETWORK_FAIL');
  });
  assert.equal(attempt, 1);
  assert.equal(cache.getState('api:http://localhost:3000', init).status, 'error');

  let resolveSlow;
  let slowAborted = false;
  const slowReload = cache.reload('api:http://localhost:3000', init, (signal) => {
    attempt += 1;
    return new Promise((resolve) => {
      signal.addEventListener('abort', () => {
        slowAborted = true;
      });
      resolveSlow = resolve;
    });
  });

  const fastReload = cache.reload('api:http://localhost:3000', init, async () => {
    attempt += 1;
    return { status: 'ready', catalog: [{ id: 'fresh' }], isMock: false };
  });

  await fastReload;
  assert.equal(slowAborted, true);
  resolveSlow({ status: 'ready', catalog: [{ id: 'stale' }], isMock: false });
  await slowReload;

  const state = cache.getState('api:http://localhost:3000', init);
  assert.equal(state.status, 'ready');
  if (state.status === 'ready') {
    assert.deepEqual(state.catalog, [{ id: 'fresh' }]);
  }
});
