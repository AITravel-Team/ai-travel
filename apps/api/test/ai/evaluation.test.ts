import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseCliArgs, scoreOutcome, runIfLive } from './evaluation-core';

test('evaluation defaults to no network with or without an environment key', async () => {
  let calls = 0;
  for (const key of ['', 'dummy-review-key']) {
    for (const args of [[], ['--dry-run']]) {
      const options = parseCliArgs(args, key);
      await runIfLive(options, async () => {
        calls++;
        return 'unexpected';
      });
      assert.equal(options.dryRun, true);
    }
  }
  assert.equal(calls, 0);
});
test('evaluation live mode requires explicit flag and nonblank key', async () => {
  assert.throws(() => parseCliArgs(['--live'], ''), /requires/);
  assert.throws(() => parseCliArgs(['--live'], '  '), /requires/);
  assert.throws(() => parseCliArgs(['--live', '--dry-run'], 'dummy'), /either/);
  let calls = 0;
  await runIfLive(parseCliArgs(['--live'], 'dummy'), async () => {
    calls++;
    return 'mock';
  });
  assert.equal(calls, 1);
});
test('invalid CLI options fail instead of silently expanding live request count', () => {
  for (const args of [
    ['--limit', '0'],
    ['--attempts', '-1'],
    ['--attempts', '1.5'],
    ['--limit'],
    ['--output'],
    ['--unknown'],
  ]) {
    assert.throws(() => parseCliArgs(args));
  }
  assert.deepEqual(parseCliArgs(['--limit', '2', '--attempts', '1', '--output', 'result.json']), {
    dryRun: true,
    limit: 2,
    attemptsOverride: 1,
    output: 'result.json',
  });
});
test('schema success and expected branch match are separate metrics', () => {
  assert.deepEqual(scoreOutcome('CANDIDATE', 'REFUSAL'), {
    parseSuccess: true,
    expectedMatch: false,
  });
  assert.deepEqual(scoreOutcome('REFUSAL', 'CANDIDATE'), {
    parseSuccess: true,
    expectedMatch: false,
  });
  assert.deepEqual(scoreOutcome('REFUSAL', 'REFUSAL'), { parseSuccess: true, expectedMatch: true });
  assert.deepEqual(scoreOutcome('CANDIDATE', 'ADAPTER_FAILURE'), {
    parseSuccess: false,
    expectedMatch: false,
  });
});
