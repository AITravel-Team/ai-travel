import { readFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';
import { databasePool } from '../src/travel/mysql-catalog';
import type { RowDataPacket } from 'mysql2/promise';
import { assertImportDatabase } from '../src/travel/database-readiness';

async function main() {
  if (!process.argv.includes('--apply'))
    throw new Error(
      'Pass --apply only after backup/environment review. MySQL DDL is not transactional.',
    );
  const version = process.argv.includes('--accounts')
    ? '003_accounts'
    : process.argv.includes('--content')
      ? '002_content'
      : '001_catalog';
  const sql = await readFile(resolve(process.cwd(), 'migrations/'+version+'.sql'), 'utf8');
  const digest = (source: string) => createHash('sha256').update(source).digest('hex');
  const lf = sql.replace(/\r\n/g, '\n');
  const checksum = digest(lf);
  const compatibleChecksums = new Set([checksum, digest(lf.replace(/\n/g, '\r\n'))]);
  const pool = databasePool();
  try {
    await assertImportDatabase(pool);
  } catch (error) {
    await pool.end();
    throw error;
  }
  const connection = await pool.getConnection();
  let locked = false;
  try {
    const [lock] = await connection.query<RowDataPacket[]>(
      "SELECT GET_LOCK('ai_travel_migrations',0) AS acquired",
    );
    if (lock[0]?.acquired !== 1) throw new Error('MIGRATION_ALREADY_RUNNING');
    locked = true;
    const statements = sql
      .split(/^-- statement\s*$/m)
      .map((s) => s.trim())
      .filter(Boolean);
    await connection.query(statements[0]!);
    const [applied] = await connection.execute<RowDataPacket[]>(
      'SELECT checksum FROM schema_migrations WHERE version=?',
      [version],
    );
    if (applied.length) {
      if (!compatibleChecksums.has(applied[0]!.checksum)) throw new Error('MIGRATION_CHECKSUM_MISMATCH');
      console.log('Migration already applied; checksum matches.');
      return;
    }
    // MySQL DDL auto-commits. Resume only known identical triggers after a partial failure.
    for (const statement of statements.slice(1)) {
      const trigger = /^CREATE TRIGGER (\w+) /i.exec(statement);
      if (trigger) {
        const [existing] = await connection.execute<RowDataPacket[]>(
          'SELECT ACTION_STATEMENT FROM information_schema.TRIGGERS WHERE TRIGGER_SCHEMA=DATABASE() AND TRIGGER_NAME=?',
          [trigger[1]!],
        );
        if (existing.length) {
          const normalize = (s: string) => s.replace(/\s+/g, ' ').trim();
          const body = statement.slice(statement.indexOf('BEGIN'));
          if (normalize(existing[0]!.ACTION_STATEMENT) !== normalize(body))
            throw new Error('PARTIAL_MIGRATION_TRIGGER_MISMATCH');
          continue;
        }
      }
      await connection.query(statement);
    }
    await connection.execute(
      'INSERT INTO schema_migrations(version,checksum,applied_at) VALUES (?,?,UTC_TIMESTAMP(3))',
      [version, checksum],
    );
    console.log('Applied',version);
  } finally {
    if (locked) await connection.query("SELECT RELEASE_LOCK('ai_travel_migrations')");
    connection.release();
    await pool.end();
  }
}
main().catch(() => {
  console.error('Migration failed; inspect local DB with operator. No credentials logged.');
  process.exitCode = 1;
});
