import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  applyCorrelatedResponse,
  canApplyCorrelatedResponse,
} from '../../src/features/itinerary/responseCorrelation.ts';

const pending = {
  requestId: 'request-1',
  draftId: 'draft-1',
  draftRevision: 2,
};

test('accepts a response matching requestId, draftId, and draftRevision', () => {
  assert.equal(canApplyCorrelatedResponse(pending, {
    requestId: 'request-1',
    draftId: 'draft-1',
    draftRevision: 2,
    payload: {},
  }, new Set()), true);
});

test('rejects wrong request, draft, and stale draftRevision', () => {
  for (const overrides of [
    { requestId: 'request-old' },
    { draftId: 'draft-old' },
    { draftRevision: 1 },
  ]) {
    assert.equal(canApplyCorrelatedResponse(pending, {
      requestId: 'request-1',
      draftId: 'draft-1',
      draftRevision: 2,
      payload: {},
      ...overrides,
    }, new Set()), false);
  }
});

test('rejects duplicate and discarded-draft responses', () => {
  const response = {
    requestId: 'request-1',
    draftId: 'draft-1',
    draftRevision: 2,
    payload: {},
  };
  assert.equal(canApplyCorrelatedResponse(pending, response, new Set(['request-1'])), false);
  assert.equal(canApplyCorrelatedResponse(null, response, new Set()), false);
});

test('marks a response processed only after its apply callback succeeds', () => {
  const response = {
    requestId: 'request-1',
    draftId: 'draft-1',
    draftRevision: 2,
    payload: 'result',
  };
  const processedRequestIds = new Set();
  const applied = [];

  assert.equal(applyCorrelatedResponse(pending, response, processedRequestIds, (payload) => {
    applied.push(payload);
  }), true);
  assert.deepEqual(applied, ['result']);
  assert.equal(processedRequestIds.has(response.requestId), true);
  assert.equal(applyCorrelatedResponse(pending, response, processedRequestIds, () => {
    assert.fail('duplicate response must not be applied');
  }), false);
});

test('does not mark a response processed when applying it throws', () => {
  const response = {
    requestId: 'request-1',
    draftId: 'draft-1',
    draftRevision: 2,
    payload: 'result',
  };
  const processedRequestIds = new Set();

  assert.throws(() => applyCorrelatedResponse(pending, response, processedRequestIds, () => {
    throw new Error('apply failed');
  }), /apply failed/);
  assert.equal(processedRequestIds.has(response.requestId), false);
});
