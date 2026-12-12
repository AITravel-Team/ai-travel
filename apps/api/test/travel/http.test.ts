import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { TravelController } from '../../src/travel/travel.controller';
import { TravelService } from '../../src/travel/travel.service';
import { configuredAdapter } from '../../src/travel/configured-adapter';
import { ApiExceptionFilter } from '../../src/travel/api-exception.filter';
import { testRelease, input } from './fixtures';
test('HTTP catalog/proposal/check contracts with synthetic adapter, no external network', async () => {
  class TestRoot {}
  const service = new TravelService(
    { getRelease: async (v) => (!v || v === 'test-release' ? testRelease() : null) },
    {
      generate: async () => ({
        kind: 'CANDIDATE',
        candidate: {
          days: [
            {
              dayNumber: 1,
              activities: [{ poiId: 'synthetic-01', name: 'Test', start: '09:00', end: '10:00' }],
            },
          ],
        },
      }),
    },
    () => Date.parse('2026-12-04T00:00:00Z'),
  );
  Module({
    controllers: [TravelController],
    providers: [{ provide: TravelService, useValue: service }],
  })(TestRoot);
  const app = await NestFactory.create(TestRoot, { logger: false });
  app.useGlobalFilters(new ApiExceptionFilter());
  await app.listen(0, '127.0.0.1');
  try {
    const url = await app.getUrl();
    const catalog = await fetch(url + '/v1/catalog');
    assert.equal(catalog.status, 200);
    assert.equal((await catalog.json()).items.length, 1);
    assert.equal((await fetch(url + '/v1/catalog/no-such-poi')).status, 404);
    assert.equal((await fetch(url + '/v1/catalog?limit=0')).status, 400);
    const post = (path: string, body: unknown) =>
      fetch(url + path, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });
    const invalid = await post('/v1/itineraries/proposals', {
      tripInput: input,
      requestId: 'correlated-invalid',
    });
    assert.equal(invalid.status, 422);
    assert.equal((await invalid.json()).requestId, 'correlated-invalid');
    const response = await post('/v1/itineraries/proposals', {
      requestId: 'http-request',
      datasetVersion: 'test-release',
      tripInput: input,
    });
    assert.equal(response.status, 200);
    const proposal = await response.json();
    assert.equal(proposal.outcome, 'proposal');
    const { checkId, status, conflicts, requiredChecks, costLedger, ...target } =
      proposal.validation;
    const checked = await post('/v1/itineraries/checks', {
      ...target,
      requestId: 'http-check',
      itinerary: proposal.itinerary,
    });
    assert.equal(checked.status, 200);
    assert.equal((await checked.json()).status, 'ready');
  } finally {
    await app.close();
  }
});
test('presence of key never activates AI without explicit readiness and bounded config', () => {
  assert.equal(configuredAdapter({ AI_API_KEY: 'test-not-a-real-key' }), null);
  assert.equal(
    configuredAdapter({
      AI_ENABLED: 'true',
      AI_ACCOUNT_VERIFIED: 'true',
      AI_PROVIDER: 'gemini',
      AI_MODEL: 'test',
      AI_API_KEY: 'fake',
    }),
    null,
  );
});
test('HTTP unexpected failure is redacted and correlated without raw provider/SQL details', async () => {
  class BrokenRoot {}
  const service = new TravelService(
    {
      getRelease: async () => {
        throw new Error('SENSITIVE_SQL_TEST_ONLY');
      },
    },
    null,
  );
  Module({
    controllers: [TravelController],
    providers: [{ provide: TravelService, useValue: service }],
  })(BrokenRoot);
  const app = await NestFactory.create(BrokenRoot, { logger: false });
  app.useGlobalFilters(new ApiExceptionFilter());
  await app.listen(0, '127.0.0.1');
  try {
    const response = await fetch((await app.getUrl()) + '/v1/catalog');
    assert.equal(response.status, 503);
    const value = await response.json();
    assert.equal(value.error.code, 'CATALOG_UNAVAILABLE');
    assert.ok(value.requestId);
    assert.ok(!JSON.stringify(value).includes('SENSITIVE_SQL_TEST_ONLY'));
  } finally {
    await app.close();
  }
});
