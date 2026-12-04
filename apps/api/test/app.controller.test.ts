import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { AppController } from '../src/app.controller';
import { AppService } from '../src/app.service';

describe('AppController', () => {
  it('returns the API health status', () => {
    const controller = new AppController(new AppService());

    assert.deepEqual(controller.health(), { status: 'ok' });
  });
});