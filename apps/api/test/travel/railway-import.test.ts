import test from 'node:test';
import assert from 'node:assert/strict';
import type { Pool } from 'mysql2/promise';
import { assertImportDatabase } from '../../src/travel/database-readiness';

test('demo import requires matching environment, private host and dedicated schema', async () => {
  const env = { RAILWAY_PROJECT_ID:'p', CONFIRM_DEMO_PROJECT:'p', RAILWAY_ENVIRONMENT_ID:'e',
    CONFIRM_DEMO_ENVIRONMENT:'e', DATABASE_NAME:'ai_travel_demo', DATABASE_PORT:'3306',
    DATABASE_HOST:'mysql.railway.internal', DATABASE_USER:'root' };
  let queries=0;
  const pool={query:async()=>{queries++;return [[{version:'8.4.0',db:'ai_travel_demo'}]]}} as unknown as Pool;
  for (const patch of [{CONFIRM_DEMO_PROJECT:''},{CONFIRM_DEMO_ENVIRONMENT:'wrong'},
    {DATABASE_HOST:'localhost'},{DATABASE_NAME:'ai_travel_dev'},{DATABASE_USER:'ai_travel_runtime'}]) {
    await assert.rejects(assertImportDatabase(pool,{...env,...patch}),/UNCONFIRMED_DEMO_TARGET/);
  }
  assert.equal(queries,0);
  await assertImportDatabase(pool,env);
  assert.equal(queries,1);
});
