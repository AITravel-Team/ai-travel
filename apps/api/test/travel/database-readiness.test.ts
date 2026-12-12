import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Pool } from 'mysql2/promise';
import { assertLocalDatabase } from '../../src/travel/database-readiness';
test('mutation guard refuses unconfirmed/remote/general-purpose database before any SQL', async () => {
  const pool = {
    query: () => {
      throw new Error('MUST_NOT_QUERY');
    },
  } as unknown as Pool;
  await assert.rejects(assertLocalDatabase(pool, {}), /NOT_CONFIRMED/);
  await assert.rejects(
    assertLocalDatabase(pool, {
      DATABASE_CONFIRMED_LOCAL: 'true',
      DATABASE_HOST: 'db.example.org',
      DATABASE_NAME: 'ai_travel_dev',
    }),
    /NOT_CONFIRMED/,
  );
  await assert.rejects(
    assertLocalDatabase(pool, {
      DATABASE_CONFIRMED_LOCAL: 'true',
      DATABASE_HOST: 'localhost',
      DATABASE_NAME: 'mysql',
    }),
    /NOT_CONFIRMED/,
  );
});
test('mutation guard enforces MySQL8 and exact selected database', async () => {
  const env = {
    DATABASE_CONFIRMED_LOCAL: 'true',
    DATABASE_HOST: '127.0.0.1',
    DATABASE_NAME: 'ai_travel_dev',
  };
  const pool = (version: string, name: string) =>
    ({ query: async () => [[{ version, database_name: name }]] }) as unknown as Pool;
  await assert.rejects(assertLocalDatabase(pool('9.2.0', 'ai_travel_dev'), env), /MISMATCH/);
  await assert.rejects(assertLocalDatabase(pool('8.4.0', 'other'), env), /MISMATCH/);
  await assertLocalDatabase(pool('8.4.0', 'ai_travel_dev'), env);
});
