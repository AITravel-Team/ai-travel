import { test } from 'node:test';
import assert from 'node:assert/strict';
import { configuredAdapter } from '../../src/travel/configured-adapter';
const env = {
  AI_ENABLED: 'true',
  AI_ACCOUNT_VERIFIED: 'true',
  AI_FREE_TIER_CONFIRMED: 'true',
  AI_PROVIDER: 'gemini',
  AI_MODEL: 'synthetic-model',
  AI_API_KEY: 'synthetic-not-a-real-key',
  AI_OUTPUT_TOKEN_CAP: '100',
  AI_DAILY_REQUEST_LIMIT: '2',
  AI_REQUESTS_PER_MINUTE: '1',
  AI_MODEL_CONTEXT_TOKENS:'65536',
  AI_INPUT_TOKEN_BUDGET:'20000',
};
const request = {
  input: {
    region: 'Đà Nẵng – Hội An',
    startDate: '2026-12-10',
    tripDays: 1,
    travelerCount: 1,
    budgetGroupTotalVnd: 100000,
  },
  poiWhitelist: [],
};
test('rate and rolling quota guards block provider calls without auto-retry', async () => {
  let calls = 0,
    time = 0;
  const adapter = configuredAdapter(env, {
    now: () => time,
    provider: {
      generate: async () => {
        calls++;
        return { kind: 'REFUSAL', reason: 'synthetic' };
      },
    },
  })!;
  assert.equal((await adapter.generate(request)).kind, 'REFUSAL');
  const rate = await adapter.generate(request);
  assert.equal(rate.kind, 'ADAPTER_FAILURE');
  assert.equal(calls, 1);
  time = 60001;
  await adapter.generate(request);
  assert.equal(calls, 2);
  time = 120002;
  const quota = await adapter.generate(request);
  assert.equal(quota.kind, 'ADAPTER_FAILURE');
  assert.equal(calls, 2);
});
test('unconfirmed free tier, invalid bounds or large prompt never calls provider', async () => {
  assert.equal(configuredAdapter({ ...env, AI_FREE_TIER_CONFIRMED: 'false' }), null);
  assert.equal(configuredAdapter({ ...env, AI_REQUESTS_PER_MINUTE: '0' }), null);
  let calls = 0;
  const adapter = configuredAdapter(
    { ...env, AI_INPUT_TOKEN_BUDGET: '1' },
    {
      provider: {
        generate: async () => {
          calls++;
          return { kind: 'REFUSAL', reason: 'test' };
        },
      },
    },
  )!;
  assert.equal((await adapter.generate(request)).kind, 'ADAPTER_FAILURE');
  assert.equal(calls, 0);
});
