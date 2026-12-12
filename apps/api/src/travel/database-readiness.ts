import type { Pool, RowDataPacket } from 'mysql2/promise';
/** Read-only check. Never infer the target is disposable from a local host alone. */
export async function assertLocalDatabase(
  pool: Pool,
  env: NodeJS.ProcessEnv = process.env,
): Promise<void> {
  if (
    env.DATABASE_CONFIRMED_LOCAL !== 'true' ||
    !['127.0.0.1', 'localhost', '::1'].includes(env.DATABASE_HOST ?? '') ||
    !/^ai_travel_[a-zA-Z0-9_]+$/.test(env.DATABASE_NAME ?? '')
  )
    throw new Error('DEDICATED_LOCAL_DATABASE_NOT_CONFIRMED');
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT VERSION() AS version, DATABASE() AS database_name',
  );
  if (
    !rows[0] ||
    !/^8\./.test(String(rows[0].version)) ||
    rows[0].database_name !== env.DATABASE_NAME
  )
    throw new Error('MYSQL8_OR_DATABASE_MISMATCH');
}
