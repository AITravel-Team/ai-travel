/** MySQL8 integration smoke. DML only; every synthetic row is rolled back. */
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';
import type { RowDataPacket } from 'mysql2/promise';
import { databasePool } from '../src/travel/mysql-catalog';
import { assertLocalDatabase } from '../src/travel/database-readiness';

async function main() {
  if (!process.argv.includes('--rollback-only')) throw new Error('ROLLBACK_FLAG_REQUIRED');
  const pool = databasePool();
  const id = 'qa-' + randomUUID();
  let checks = 0;
  try {
    await assertLocalDatabase(pool);
    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      await connection.execute('INSERT INTO poi_identity(poi_id) VALUES (?)', [id]);
      await connection.execute(
        "INSERT INTO dataset_releases(release_id,manifest_sha256,state,created_at) VALUES (?,?,'DRAFT',UTC_TIMESTAMP(3))",
        [id, id.replace(/-/g, '').padEnd(64, '0')],
      );
      await connection.execute(
        'INSERT INTO dataset_release_poi(release_id,poi_id,snapshot,snapshot_sha256) VALUES (?,?,?,?)',
        [id, id, JSON.stringify({ status: 'synthetic-rollback-test' }), '0'.repeat(64)],
      );
      await connection.execute("UPDATE dataset_releases SET state='PUBLISHED',published_at=UTC_TIMESTAMP(3) WHERE release_id=?", [id]);
      for (const [sql, args] of [
        ["UPDATE dataset_releases SET state='DRAFT' WHERE release_id=?", [id]],
        ['DELETE FROM dataset_releases WHERE release_id=?', [id]],
        ['UPDATE dataset_release_poi SET snapshot=? WHERE release_id=?', ['{}', id]],
        ['DELETE FROM dataset_release_poi WHERE release_id=?', [id]],
        ['INSERT INTO dataset_release_poi(release_id,poi_id,snapshot,snapshot_sha256) VALUES (?,?,?,?)', [id, id, '{}', '0'.repeat(64)]],
      ] as const) {
        await assert.rejects(connection.execute(sql, [...args]), (e: unknown) =>
          typeof e === 'object' && e !== null && 'sqlState' in e && e.sqlState === '45000');
        checks++;
      }
    } finally {
      await connection.rollback();
      connection.release();
    }
    for (const table of ['dataset_release_poi', 'dataset_releases', 'poi_identity']) {
      const key = table === 'poi_identity' ? 'poi_id' : 'release_id';
      // Table/key values are fixed above, never caller input.
      const [rows] = await pool.execute<RowDataPacket[]>(`SELECT COUNT(*) AS n FROM ${table} WHERE ${key}=?`, [id]);
      assert.equal(Number(rows[0]!.n), 0);
      checks++;
    }
    console.log(JSON.stringify({ mysqlTriggersAndRollback: 'PASS', checks, persistedSyntheticRows: 0 }));
  } finally { await pool.end(); }
}
main().catch(() => {
  console.error('DB_SMOKE_FAILED: no details/credentials logged; transaction rollback attempted.');
  process.exitCode = 1;
});
