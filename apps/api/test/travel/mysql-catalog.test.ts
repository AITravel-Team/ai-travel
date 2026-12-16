import assert from 'node:assert/strict';
import { test } from 'node:test';
import type { Pool } from 'mysql2/promise';
import { publishDataset, MysqlCatalogRepository } from '../../src/travel/mysql-catalog';
import { testRelease } from './fixtures';
function fakePool(existing: unknown[] = [], failInsert = false) {
  const calls: string[] = [];
  const connection = {
    beginTransaction: async () => {
      calls.push('begin');
    },
    commit: async () => {
      calls.push('commit');
    },
    rollback: async () => {
      calls.push('rollback');
    },
    release: () => {
      calls.push('release');
    },
    execute: async (sql: string) => {
      calls.push(sql);
      if (sql.startsWith('SELECT')) return [existing];
      if (failInsert && sql.startsWith('INSERT INTO dataset_release_poi'))
        throw new Error('INJECTED_WRITE_FAILURE');
      return [{ affectedRows: 1 }];
    },
  };
  return { pool: { getConnection: async () => connection } as unknown as Pool, calls };
}
test('dataset publish rolls back on snapshot write failure and releases connection', async () => {
  const { pool, calls } = fakePool([], true);
  await assert.rejects(publishDataset(pool, testRelease()), /WRITE_FAILURE/);
  assert.ok(calls.includes('rollback'));
  assert.ok(!calls.includes('commit'));
  assert.equal(calls.at(-1), 'release');
});
test('same release/hash is idempotent; different hash never overwrites published data', async () => {
  const release = testRelease();
  const same = fakePool([{ manifest_sha256: release.manifestHash, state: 'PUBLISHED' }]);
  await publishDataset(same.pool, release);
  assert.ok(!same.calls.some((x) => x.startsWith('INSERT')));
  const mismatch = fakePool([{ manifest_sha256: 'different', state: 'PUBLISHED' }]);
  await assert.rejects(publishDataset(mismatch.pool, release), /RELEASE_ID_REUSED/);
  assert.ok(!mismatch.calls.some((x) => x.startsWith('UPDATE')));
});
test('repository detects corrupted snapshot before returning catalog', async () => {
  let n = 0;
  const pool = {
    execute: async () =>
      ++n === 1
        ? [[{ release_id: 'r1', manifest_sha256: 'hash' }]]
        : [[{ snapshot: testRelease().pois[0], snapshot_sha256: 'corrupt' }]],
  } as unknown as Pool;
  await assert.rejects(new MysqlCatalogRepository(pool).getRelease(), /INTEGRITY/);
});
