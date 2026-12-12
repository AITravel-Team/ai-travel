import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  presentDiscoveryCatalog,
  presentDiscoveryPlace,
  selectDiscoveryPlace,
} from '../discoveryPresentation.ts';

function place(overrides = {}) {
  return {
    id: 'hoi-an',
    name: 'Phố cổ Hội An',
    region: 'Hội An',
    tags: ['văn hóa'],
    coordinates: null,
    openingHours: null,
    visitDuration: null,
    estimatedPrice: null,
    evidence: { status: 'unknown' },
    ...overrides,
  };
}
test('duration is displayed only with current sourced evidence, never inferred from a number', () => {
  const snapshot = { durationMinutes: 90, durationEvidence: null, costItems: [], hours: null };
  assert.match(presentDiscoveryPlace(place({ catalogSnapshot: snapshot })).visitDurationText, /Chưa có/);
  snapshot.durationEvidence = {
    status: 'verified', source: 'https://example.org/synthetic',
    checkedAt: new Date(Date.now() - 1000).toISOString(),
    validUntil: new Date(Date.now() + 86400000).toISOString(),
  };
  assert.equal(presentDiscoveryPlace(place({ catalogSnapshot: snapshot })).visitDurationText, '90 phút · theo nguồn');
  snapshot.durationEvidence.status = 'unknown';
  assert.match(presentDiscoveryPlace(place({ catalogSnapshot: snapshot })).visitDurationText, /Chưa có/);
});

test('versioned catalog formats explicit VND basis without changing legacy price interpretation', () => {
  const evidence = {
    status: 'verified',
    source: 'https://example.org/synthetic',
    checkedAt: new Date(Date.now() - 1000).toISOString(),
    validUntil: new Date(Date.now() + 86400000).toISOString(),
  };
  const record = place({
    catalogSnapshot: {
      costItems: [{ lowVnd: 100000, highVnd: 120000, basis: 'person', evidence }],
      hours: { weekly: { 1: [{ start: 480, end: 1080, endDayOffset: 0 }] }, evidence },
    },
  });
  const result = presentDiscoveryPlace(record);
  assert.equal(result.priceText, '100.000–120.000 VND/người');
  assert.match(result.openingHoursText, /08:00–18:00/);
  record.catalogSnapshot.costItems[0].evidence = {
    ...evidence,
    validUntil: new Date(Date.now() - 1).toISOString(),
  };
  assert.equal(presentDiscoveryPlace(record).priceText, 'Chưa có thông tin giá');
});

test('catalog and detail retain the same POI identity and supplied source', () => {
  const records = [
    place(),
    place({
      id: 'my-khe',
      name: 'Bãi biển Mỹ Khê',
      region: 'Đà Nẵng',
      evidence: { status: 'verified', source: 'Nguồn fixture để kiểm thử' },
    }),
  ];
  const cards = presentDiscoveryCatalog(records);
  assert.deepEqual(selectDiscoveryPlace(records, 'my-khe'), cards[1]);
  assert.equal(cards[1].sourceText, records[1].evidence.source);
  assert.equal(cards[1].photoKey, 'my-khe');
});

test('missing information never becomes zero price or all-day opening', () => {
  const view = presentDiscoveryPlace(place());
  assert.equal(view.priceText, 'Chưa có thông tin giá');
  assert.equal(view.openingHoursText, 'Chưa có thông tin giờ mở cửa');
  assert.equal(view.sourceText, 'Chưa có nguồn xác minh');
  assert.equal(view.evidenceText, 'Thông tin chưa xác minh');
});

test('zero and sample prices are not promoted to free or verified prices', () => {
  for (const estimatedPrice of [0, 80000]) {
    const view = presentDiscoveryPlace(place({ estimatedPrice, evidence: { status: 'mock' } }));
    assert.equal(view.priceText, 'Giá mẫu · chưa xác minh');
    assert.equal(view.evidenceText, 'Dữ liệu mẫu · chưa xác minh');
  }
});

test('a supplied price is not formatted as VND while units remain pending', () => {
  for (const estimatedPrice of [0, 80000]) {
    const view = presentDiscoveryPlace(
      place({
        estimatedPrice,
        evidence: { status: 'verified', source: 'Nguồn fixture' },
      }),
    );
    assert.equal(view.priceText, 'Chờ xác nhận đơn vị giá');
  }
});

test('a verification flag without provenance does not produce a sourced label', () => {
  const view = presentDiscoveryPlace(place({ evidence: { status: 'verified', source: '  ' } }));
  assert.equal(view.evidenceText, 'Thông tin chưa xác minh');
  assert.equal(view.sourceText, 'Chưa có nguồn xác minh');
});

test('blank opening hours stay unknown and supplied text is not rewritten', () => {
  assert.equal(
    presentDiscoveryPlace(place({ openingHours: '  ' })).openingHoursText,
    'Chưa có thông tin giờ mở cửa',
  );
  assert.equal(
    presentDiscoveryPlace(place({ openingHours: 'Giờ mẫu — chưa xác minh' })).openingHoursText,
    'Giờ mẫu — chưa xác minh',
  );
});

test('unknown, missing and repeated route parameters never default to another POI', () => {
  const catalog = [place()];
  for (const id of [undefined, '', 'missing', ['hoi-an'], ['hoi-an', 'my-khe']]) {
    assert.equal(selectDiscoveryPlace(catalog, id), undefined);
  }
  assert.equal(selectDiscoveryPlace([place(), place()], 'hoi-an'), undefined);
});

test('empty catalog stays empty instead of fabricating a successful list', () => {
  assert.deepEqual(presentDiscoveryCatalog([]), []);
  assert.equal(selectDiscoveryPlace([], 'hoi-an'), undefined);
});

test('unsupported images expose a named placeholder instead of another destination', () => {
  const view = presentDiscoveryPlace(place({ id: 'unknown-place', name: 'Địa điểm chưa có ảnh' }));
  assert.equal(view.photoKey, null);
  assert.equal(view.imageFallbackLabel, 'Chưa có ảnh cho Địa điểm chưa có ảnh');
});

test('invalid numeric prices cannot leak NaN or negative values into UI copy', () => {
  for (const estimatedPrice of [NaN, Infinity, -1]) {
    assert.equal(
      presentDiscoveryPlace(place({ estimatedPrice })).priceText,
      'Chưa có thông tin giá',
    );
  }
});

test('presentation does not mutate catalog or share the input tags array', () => {
  const poi = place();
  Object.freeze(poi.tags);
  Object.freeze(poi.evidence);
  Object.freeze(poi);
  const catalog = Object.freeze([poi]);
  const snapshot = JSON.stringify(catalog);
  const view = selectDiscoveryPlace(catalog, 'hoi-an');
  assert.notEqual(view.tags, poi.tags);
  assert.equal(JSON.stringify(catalog), snapshot);
});
