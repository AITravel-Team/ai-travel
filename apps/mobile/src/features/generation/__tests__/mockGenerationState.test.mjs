import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  failMockGeneration,
  markMockGenerationUnknown,
  retryMockGeneration,
  startMockGeneration,
  succeedMockGeneration,
} from '../mockGenerationState.ts';

const input = {
  region: 'Đà Nẵng – Hội An',
  startDate: '2026-12-01',
  numberOfDays: 1,
  travelerCount: 1,
  budget: {
    rawAmount: '1',
    basis: 'group',
    currency: 'VND',
    groupTotalVnd: 1,
  },
};

const result = {
  id: 'provided-result',
  inputSnapshot: input,
  days: [],
};

test('models loading, success, error, and unknown as distinct mock states', () => {
  const loading = startMockGeneration('request-1', 'scenario-1', input);
  assert.equal(loading.generation.status, 'loading');

  const success = succeedMockGeneration(loading, 'request-1', result);
  assert.equal(success.generation.status, 'success');

  const failure = failMockGeneration(loading, 'request-1', 'mock failure');
  assert.equal(failure.generation.status, 'error');

  const unknown = markMockGenerationUnknown(loading, 'request-1');
  assert.equal(unknown.generation.status, 'unknown');
});

test('retry after error retains the submitted input and uses a new request identity', () => {
  const loading = startMockGeneration('request-1', 'scenario-1', input);
  const failure = failMockGeneration(loading, 'request-1', 'mock failure');
  const retry = retryMockGeneration(failure, 'request-2');

  assert.equal(retry.generation.status, 'loading');
  assert.equal(retry.input.budget.groupTotalVnd, 1);
  assert.notEqual(retry.input, failure.input);
  assert.deepEqual(retry.input, failure.input);
  assert.throws(() => retryMockGeneration(failure, 'request-1'), /new/);
  assert.throws(() => retryMockGeneration(unknownAttempt(), 'request-3'), /failed/);
});

test('ignores late results from an older request without changing the current attempt', () => {
  const first = startMockGeneration('request-1', 'scenario-1', input);
  const failed = failMockGeneration(first, 'request-1', 'mock failure');
  const retry = retryMockGeneration(failed, 'request-2');
  const lateResult = succeedMockGeneration(retry, 'request-1', result);

  assert.equal(lateResult, retry);
  assert.equal(lateResult.generation.status, 'loading');
  assert.equal(lateResult.input.region, input.region);
});

function unknownAttempt() {
  const loading = startMockGeneration('request-1', 'scenario-1', input);
  return markMockGenerationUnknown(loading, 'request-1');
}
