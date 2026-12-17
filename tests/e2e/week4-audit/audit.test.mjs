import test from 'node:test';
import assert from 'node:assert/strict';
import {
  MVP_FR_IDS,
  MVP_US_IDS,
  compareFileHash,
  sha256Buffer,
  verifyMvpScopeDefinitions,
} from './audit-lib.mjs';

test('verifyMvpScopeDefinitions accepts 32 MVP FR, 28 core US + separate US-029 without Post-MVP', () => {
  const result = verifyMvpScopeDefinitions({
    frIds: [...MVP_FR_IDS],
    storyIds: [...MVP_US_IDS, 'US-029'],
    mappedFrIds: [...MVP_FR_IDS],
    mappedUsIds: [...MVP_US_IDS],
  });
  assert.equal(result.ok, true);
  assert.equal(result.embeddedMapStoryPresent, true);
  assert.deepEqual(result.postMvpInDefinitions, []);
  assert.deepEqual(result.postMvpInMapping, []);
});

test('verifyMvpScopeDefinitions rejects Post-MVP FR-034 or US-030 leaking into MVP definitions', () => {
  const result = verifyMvpScopeDefinitions({
    frIds: [...MVP_FR_IDS, 'FR-034'],
    storyIds: [...MVP_US_IDS, 'US-030'],
    mappedFrIds: [...MVP_FR_IDS],
    mappedUsIds: [...MVP_US_IDS],
  });
  assert.equal(result.ok, false);
  assert.deepEqual(result.postMvpInDefinitions, ['FR-034', 'US-030']);
});

test('compareFileHash distinguishes Windows CRLF line endings from real text mutations', () => {
  const lf = Buffer.from('line1\nline2\n', 'utf8');
  const expected = sha256Buffer(lf);

  const crlf = Buffer.from('line1\r\nline2\r\n', 'utf8');
  const crlfCmp = compareFileHash('docs/testing/w2-10/sample.md', crlf, expected);
  assert.equal(crlfCmp.match, true);
  assert.equal(crlfCmp.mode, 'crlf-normalized');

  const edited = Buffer.from('line1\r\nmutated\r\n', 'utf8');
  const editedCmp = compareFileHash('docs/testing/w2-10/sample.md', edited, expected);
  assert.equal(editedCmp.match, false);
  assert.equal(editedCmp.mode, 'changed');

  const binaryCmp = compareFileHash('docs/testing/w2-10/image.png', crlf, expected);
  assert.equal(binaryCmp.match, false);
  assert.equal(binaryCmp.mode, 'changed');
});

test('CRLF manifest versus LF checkout still rejects changed text and binary files', () => {
  const text = Buffer.from('Địa điểm\n');
  const original = sha256Buffer(Buffer.from('Địa điểm\r\n'));
  assert.equal(compareFileHash('a.md', text, original).mode, 'crlf-normalized');
  assert.equal(compareFileHash('a.md', Buffer.from('Khác\n'), original).match, false);
  assert.equal(compareFileHash('a.png', text, original).match, false);
});
