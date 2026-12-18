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

/** Separate, explicit opt-in for the one-shot demo initializer. */
export async function assertImportDatabase(pool: Pool, env: NodeJS.ProcessEnv = process.env): Promise<void> {
  if (!env.RAILWAY_PROJECT_ID) return assertLocalDatabase(pool,env);
  if (env.RAILWAY_PROJECT_ID !== env.CONFIRM_DEMO_PROJECT ||
      !env.RAILWAY_ENVIRONMENT_ID || env.RAILWAY_ENVIRONMENT_ID !== env.CONFIRM_DEMO_ENVIRONMENT ||
      !/^[a-z0-9-]+\.railway\.internal$/.test(env.DATABASE_HOST ?? '') ||
      env.DATABASE_NAME !== 'ai_travel_demo' || env.DATABASE_USER !== 'root' ||
      env.DATABASE_PORT !== '3306') throw Error('UNCONFIRMED_DEMO_TARGET');
  const [rows] = await pool.query<RowDataPacket[]>('SELECT VERSION() AS version, DATABASE() AS db');
  if (!rows[0]?.version?.startsWith('8.') || rows[0].db !== env.DATABASE_NAME)
    throw Error('MYSQL8_OR_DATABASE_MISMATCH');
}
