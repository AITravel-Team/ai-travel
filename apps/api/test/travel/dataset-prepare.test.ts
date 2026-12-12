import { test } from 'node:test';
import assert from 'node:assert/strict';
import { assembleDataset, validateDataset } from '../../src/travel/catalog';
import { testRelease } from './fixtures';

test('dataset packaging canonicalizes order, preserves input and hashes deterministically', () => {
  const first = testRelease().pois[0]!;
  const rows = [{ ...first, id: 'z' }, { ...first, id: 'A' }];
  const release = assembleDataset('reviewed-release', rows);
  validateDataset(release);
  assert.deepEqual(release.pois.map(p => p.id), ['A', 'z']);
  assert.equal(rows[0]!.id, 'z');
  assert.equal(assembleDataset('reviewed-release', [...rows].reverse()).manifestHash, release.manifestHash);
});
test('dataset packaging cannot promote pending rights, missing fields or duplicate IDs', () => {
  const p = testRelease().pois[0]!;
  assert.throws(() => assembleDataset('release', [{ ...p, provenance: { ...p.provenance, rightsStatus: 'pending' } }]));
  assert.throws(() => assembleDataset('release', [{ name: 'missing evidence' }]));
  assert.throws(() => assembleDataset('release', [p, p]));
  assert.throws(() => assembleDataset('release', []));
});
