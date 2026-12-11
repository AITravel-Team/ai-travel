import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createResearchDiscoveryCatalog } from '../researchDiscovery.ts';
import { presentDiscoveryPlace, selectDiscoveryPlace } from '../discoveryPresentation.ts';
const read = name => JSON.parse(fs.readFileSync(new URL('../' + name, import.meta.url), 'utf8'));
const metadata = read('discoveryResearchCatalog.json');
const content = read('discoveryContentData.json');

test('all 42 crawled identities have editorial content without duplicate or invented IDs', () => {
  assert.equal(metadata.length, 42);
  assert.equal(content.length, 42);
  assert.deepEqual(new Set(content.map(c => c.id)), new Set(metadata.map(c => c.id)));
  for (const item of content) {
    assert.ok(item.summary.trim().length > 20);
    assert.ok(item.paragraphs.length > 0 && item.paragraphs.every(p => p.trim().length > 20));
    assert.ok(item.sources.length > 0 && item.sources.every(s => /^https:\/\//.test(s.url)));
  }
});
test('editorial research cannot promote scheduling fields, evidence or Catalog snapshots', () => {
  const catalog = createResearchDiscoveryCatalog(metadata, content);
  for (const poi of catalog) {
    assert.equal(poi.evidence.status, 'unknown');
    assert.equal(poi.catalogSnapshot, undefined);
    assert.equal(poi.estimatedPrice, null);
    assert.equal(poi.openingHours, null);
    assert.equal(poi.visitDuration, null);
    assert.equal(presentDiscoveryPlace(poi).priceText, 'Chưa có thông tin giá');
    assert.equal(presentDiscoveryPlace(poi).content.summary, poi.discoveryContent.summary);
  }
});
test('existing Home deep links resolve to the same destination, not a random fallback', () => {
  const catalog = createResearchDiscoveryCatalog(metadata, content);
  for (const [alias, id] of [['my-khe','POI-02'],['hoi-an','POI-03'],['cau-rong','poi-dn-cau-rong']]) {
    assert.equal(selectDiscoveryPlace(catalog, alias).id, id);
  }
  assert.equal(selectDiscoveryPlace(catalog, 'missing'), undefined);
  assert.equal(selectDiscoveryPlace(catalog, ['hoi-an']), undefined);
});
test('duplicate/foreign editorial IDs are rejected before composing the UI catalog', () => {
  assert.throws(() => createResearchDiscoveryCatalog(metadata, [...content, content[0]]), /ID_MISMATCH/);
  assert.throws(() => createResearchDiscoveryCatalog(metadata, [{...content[0],id:'not-in-research'}]), /ID_MISMATCH/);
});
test('remote photographs retain explicit per-file credit and license references', () => {
  const photos = content.filter(c => c.photo);
  assert.ok(photos.length > 0);
  for (const {photo} of photos) {
    assert.match(photo.uri, /^https:\/\//);
    assert.ok(photo.author.trim());
    assert.ok(photo.license.trim());
    assert.match(photo.licenseUrl, /^https:\/\//);
    assert.match(photo.sourceUrl, /^https:\/\//);
  }
});
