import { databasePool } from '../src/travel/mysql-catalog';
import { assertLocalDatabase } from '../src/travel/database-readiness';
async function main() {
  const flags = {
    aiEnabled: process.env.AI_ENABLED === 'true',
    accountReviewed: process.env.AI_ACCOUNT_VERIFIED === 'true',
    keyPresent: !!process.env.AI_API_KEY?.trim(),
    modelPresent: !!process.env.AI_MODEL?.trim(),
    databaseConfigured: !!process.env.DATABASE_HOST,
  };
  console.log(JSON.stringify(flags)); // Booleans only; no key/password/connection string.
  if (!flags.databaseConfigured) {
    console.log('BLOCKED: configure dedicated MySQL8 database in apps/api/.env.');
    process.exitCode = 2;
    return;
  }
  const pool = databasePool();
  try {
    await assertLocalDatabase(pool);
    console.log(
      'PASS: confirmed dedicated local MySQL8 connection. Dataset/migration not assessed.',
    );
  } catch {
    console.log('BLOCKED: database config/version/connection not ready. No database changes made.');
    process.exitCode = 2;
  } finally {
    await pool.end();
  }
}
main().catch(() => {
  console.error('BLOCKED: configuration not ready. No secrets logged.');
  process.exitCode = 2;
});
