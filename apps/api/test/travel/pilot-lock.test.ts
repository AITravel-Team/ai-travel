import { test } from 'node:test';
import assert from 'node:assert/strict';
import { preparePilot } from '../../src/travel/pilot-lock';
import { testRelease, input } from './fixtures';
const context = {
  codeCommit: 'a'.repeat(40),
  sourceHash: 'b'.repeat(64),
  promptHash: 'c'.repeat(64),
  model: 'synthetic-model',
  outputTokenCap: 100,
};
test('pilot locks immutable expected/held-out/config before attempts; no calls', () => {
  const manifest = {
    version: 'test',
    attemptsPerCase: 3,
    datasetVersion: 'test-release',
    reviewedBy: ['M08', 'M10'],
    heldOutCaseIds: ['EV-12'],
    cases: Array.from({ length: 12 }, (_, i) => ({ id: `EV-${i + 1}`, input, expected: 'ready' })),
  };
  const first = preparePilot(manifest, testRelease(), context);
  assert.equal(first.totalAttempts, 36);
  assert.equal(first.state, 'LOCKED_NOT_EXECUTED');
  const second = preparePilot(
    { ...manifest, cases: manifest.cases.map((c, i) => (i ? c : { ...c, expected: 'refusal' })) },
    testRelease(),
    context,
  );
  assert.notEqual(first.lockHash, second.lockHash);
  assert.throws(
    () => preparePilot({ ...manifest, heldOutCaseIds: [] }, testRelease(), context),
    /INCOMPLETE/,
  );
  assert.throws(
    () => preparePilot({ ...manifest, reviewedBy: ['M08'] }, testRelease(), context),
    /INCOMPLETE/,
  );
});
