import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { ContentController } from '../../src/travel/content.controller';
import { ApiExceptionFilter } from '../../src/travel/api-exception.filter';

test('ContentController enforces CATALOG_SOURCE=mysql, safe IDs, redacted 503 CONTENT_UNAVAILABLE and deterministic utilities sort', async () => {
  const prevSource = process.env.CATALOG_SOURCE;
  const prevHost = process.env.DATABASE_HOST;
  class ContentRoot {}
  Module({ controllers: [ContentController] })(ContentRoot);
  const app = await NestFactory.create(ContentRoot, { logger: false });
  app.useGlobalFilters(new ApiExceptionFilter());
  await app.listen(0, '127.0.0.1');
  try {
    const url = await app.getUrl();
    delete process.env.CATALOG_SOURCE;
    const disabledStory = await fetch(url + '/v1/content/stories/catalog150-001');
    assert.equal(disabledStory.status, 404);
    assert.equal((await disabledStory.json()).error.code, 'NOT_FOUND');

    process.env.CATALOG_SOURCE = 'mysql';
    delete process.env.DATABASE_HOST;
    const badId = await fetch(url + '/v1/content/stories/bad.id!');
    assert.equal(badId.status, 404);

    const unavailable = await fetch(url + '/v1/content/utilities');
    assert.equal(unavailable.status, 503);
    const unavailableBody = await unavailable.json();
    assert.equal(unavailableBody.error.code, 'CONTENT_UNAVAILABLE');
    assert.equal(unavailableBody.error.retryable, true);

    const controller = app.get(ContentController) as unknown as {
      pool?: { execute: (sql: string, params?: unknown[]) => Promise<[unknown[]]> };
    };
    controller.pool = {
      execute: async (sql: string) => {
        if (sql.includes('FROM poi_guides')) {
          return [[{ release_id: 'v2', story: { id: 'catalog150-001', poiId: 'catalog150-001', summary: 'Ok' } }]];
        }
        return [[
          { release_id: 'v2', attribution: { source: 'OSM' }, point: { sourceId: 'u2', order: 2 } },
          { release_id: 'v2', attribution: { source: 'OSM' }, point: { sourceId: 'u1', order: 1 } },
        ]];
      },
    };
    const storyRes = await fetch(url + '/v1/content/stories/catalog150-001');
    assert.equal(storyRes.status, 200);
    assert.equal((await storyRes.json()).datasetVersion, 'v2');

    const utilRes = await fetch(url + '/v1/content/utilities');
    assert.equal(utilRes.status, 200);
    const utilBody = await utilRes.json();
    assert.deepEqual(utilBody.points.map((p: { sourceId: string }) => p.sourceId), ['u1', 'u2']);
    delete (controller as { pool?: unknown }).pool;
  } finally {
    if (prevSource === undefined) delete process.env.CATALOG_SOURCE;
    else process.env.CATALOG_SOURCE = prevSource;
    if (prevHost === undefined) delete process.env.DATABASE_HOST;
    else process.env.DATABASE_HOST = prevHost;
    await app.close();
  }
});
