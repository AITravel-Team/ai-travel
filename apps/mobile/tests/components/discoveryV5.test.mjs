import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadComponent, renderComponent } from './renderHost.mjs';

const { HeritageDetailScreen } = loadComponent('src/features/discovery/HeritageDetailScreen.tsx');
const { HeritageExploreScreen } = loadComponent('src/features/discovery/HeritageExploreScreen.tsx');
const { DestinationArticle } = loadComponent('src/features/discovery/DestinationArticle.tsx');
const props = { navigation:null, onBack(){}, onRetry(){}, onOpenPlanner(){}, onOpenDestination(){} };

test('Discovery distinguishes unresolved catalog from missing ID and no search matches', () => {
  for (const status of ['loading', 'error']) {
    const state = { status };
    const detail = renderComponent(HeritageDetailScreen, { ...props, state }).html;
    assert.doesNotMatch(detail, /Không tìm thấy địa điểm|Lập lịch trình/);
    const result = renderComponent(HeritageExploreScreen, { ...props, state, search:{query:'x'} });
    assert.doesNotMatch(result.html, /địa điểm phù hợp/);
  }
});

test('Missing media, hours, cost and coordinates remain explicit', () => {
  const poi = { id:'no-data', name:'QA', region:'Hội An', tags:[], coordinates:null,
    openingHours:null, estimatedPrice:null, evidence:{status:'unknown'} };
  const state = {status:'ready', catalog:[poi]};
  const {html} = renderComponent(HeritageDetailScreen, {...props, state, destinationId:poi.id});
  for(const label of ['Chưa có ảnh','Chưa có thông tin giá','Chưa có thông tin giờ mở cửa','Chưa có tọa độ'])
    assert.ok(html.includes(label), label);
  assert.doesNotMatch(html,/Free|Miễn phí|24\/7/);
});

test('Story without sections preserves introduction and explicit empty state', () => {
  const {html} = renderComponent(DestinationArticle, {story:{summary:'Đoạn đầu', introduction:'Đoạn sau', destinationStory:[]}});
  assert.match(html,/Đoạn sau/);
  assert.match(html,/Chưa có đề mục/);
});

test('AC-007..009: Explore preference recommendations ground reasons, stay unpersonalized when empty, and report low tag coverage', () => {
  const catalog = [
    { id:'p-her-1', name:'Phố cổ Hội An', region:'Hội An', tags:['HERITAGE'], coordinates:null, openingHours:null, estimatedPrice:null, evidence:{status:'estimated',source:'S1',checkedAt:'2026-12-01T00:00:00Z',validUntil:'2027-01-01T00:00:00Z'} },
    { id:'p-her-2', name:'Bảo tàng Chăm', region:'Đà Nẵng', tags:['HERITAGE','LOCAL'], coordinates:null, openingHours:null, estimatedPrice:null, evidence:{status:'estimated',source:'S1',checkedAt:'2026-12-01T00:00:00Z',validUntil:'2027-01-01T00:00:00Z'} },
    { id:'p-nat-1', name:'Biển Mỹ Khê', region:'Đà Nẵng', tags:['NATURE'], coordinates:null, openingHours:null, estimatedPrice:null, evidence:{status:'estimated',source:'S1',checkedAt:'2026-12-01T00:00:00Z',validUntil:'2027-01-01T00:00:00Z'} },
  ];
  const emptyView = renderComponent(HeritageExploreScreen, { ...props, state:{status:'ready', catalog} });
  assert.doesNotMatch(emptyView.html, /Địa điểm phù hợp với sở thích|Khớp sở thích:/);
  assert.ok(emptyView.records.filter(r => ['Văn hóa & di sản','Biển & thiên nhiên','Ẩm thực & địa phương','Vui chơi & trải nghiệm'].includes(r.accessibilityLabel)).every(r => !r.accessibilityState?.selected));

  const heritageView = renderComponent(HeritageExploreScreen, { ...props, state:{status:'ready', catalog}, initialPreferences:['HERITAGE'] });
  assert.match(heritageView.html, /Địa điểm phù hợp với sở thích/);
  assert.match(heritageView.html, /Khớp sở thích: Văn hóa &amp; di sản|Khớp sở thích: Văn hóa & di sản/);
  assert.match(heritageView.html, /Phố cổ Hội An/);
  assert.match(heritageView.html, /Bảo tàng Chăm/);
  assert.doesNotMatch(heritageView.html, /Biển Mỹ Khê/);

  const scarceView = renderComponent(HeritageExploreScreen, { ...props, state:{status:'ready', catalog}, initialPreferences:['NATURE'] });
  assert.match(scarceView.html, /chỉ có 1 địa điểm phù hợp/);
  assert.match(scarceView.html, /Biển Mỹ Khê/);

  const missingView = renderComponent(HeritageExploreScreen, { ...props, state:{status:'ready', catalog}, initialPreferences:['EXPERIENCE'] });
  assert.match(missingView.html, /Chưa có địa điểm phù hợp trong danh mục cho sở thích đã chọn/);
  assert.ok(missingView.records.some(r => r.accessibilityLabel === 'Bỏ sở thích'));
});

test('AC-010..012: FEAT-05 Explore and Map price filtering enforces consistent per-person unit and keeps unknown/group distinct from zero', async () => {
  const { presentDiscoveryCatalog } = await import('../../src/features/discovery/discoveryPresentation.ts');
  const { filterExplorePlaces, evaluatePriceFilterNotice } = await import('../../src/features/discovery/exploreModel.ts');
  const { catalogMapPoints, filterMapPoints } = await import('../../src/features/map/mapModel.ts');

  const futureEv = { status:'estimated', source:'S1', checkedAt:'2026-12-01T00:00:00Z', validUntil:'2027-01-01T00:00:00Z' };
  const verifiedEv = { status:'verified', source:'S2', checkedAt:'2026-12-01T00:00:00Z', validUntil:'2027-01-01T00:00:00Z' };
  const snapshot = (costItems) => ({
    durationMinutes: 60,
    durationEvidence: futureEv,
    hours: null,
    costItems,
    costCoverage: { complete: true, included: ['Tham quan'], excluded: [], unknown: [], evidence: futureEv },
  });

  const catalog = [
    { id:'p-free', name:'Chùa Linh Ứng', region:'Đà Nẵng', tags:['HERITAGE'], coordinates:{lat:16.1,lng:108.2}, openingHours:null, estimatedPrice:null, evidence:verifiedEv, catalogSnapshot: snapshot([{ id:'c1', lowVnd:0, highVnd:0, basis:'person', evidence:verifiedEv }]) },
    { id:'p-est-zero', name:'Bãi biển Mỹ Khê', region:'Đà Nẵng', tags:['NATURE'], coordinates:{lat:16.05,lng:108.24}, openingHours:null, estimatedPrice:null, evidence:futureEv, catalogSnapshot: snapshot([{ id:'c2', lowVnd:0, highVnd:0, basis:'person', evidence:futureEv }]) },
    { id:'p-paid-low', name:'Phố cổ Hội An', region:'Hội An', tags:['HERITAGE'], coordinates:{lat:15.87,lng:108.32}, openingHours:null, estimatedPrice:null, evidence:futureEv, catalogSnapshot: snapshot([{ id:'c3', lowVnd:80000, highVnd:120000, basis:'person', evidence:futureEv }]) },
    { id:'p-paid-high', name:'Bà Nà Hills', region:'Đà Nẵng', tags:['EXPERIENCE'], coordinates:{lat:15.99,lng:107.98}, openingHours:null, estimatedPrice:null, evidence:futureEv, catalogSnapshot: snapshot([{ id:'c4', lowVnd:600000, highVnd:950000, basis:'person', evidence:futureEv }]) },
    { id:'p-group-only', name:'Thuyền Hội An nhóm', region:'Hội An', tags:['LOCAL'], coordinates:{lat:15.88,lng:108.33}, openingHours:null, estimatedPrice:null, evidence:futureEv, catalogSnapshot: snapshot([{ id:'c5', lowVnd:100000, highVnd:100000, basis:'group', evidence:futureEv }]) },
    { id:'p-unknown', name:'Đỉnh Bàn Cờ', region:'Đà Nẵng', tags:['NATURE'], coordinates:{lat:16.11,lng:108.27}, openingHours:null, estimatedPrice:0, evidence:{ status:'unknown', source:'', checkedAt:'2026-12-01T00:00:00Z', validUntil:'2027-01-01T00:00:00Z' } },
  ];

  const places = presentDiscoveryCatalog(catalog);
  const mapPoints = catalogMapPoints(catalog);

  // AC-011: 'free' excludes 'unknown' even though p-unknown had legacy estimatedPrice=0 without snapshot/unit
  const freeExplore = filterExplorePlaces(places, '', null, null, 'free');
  const freeMap = filterMapPoints(mapPoints, null, null, '', 'free');
  assert.deepEqual(freeExplore.map(p => p.id), ['p-free', 'p-est-zero']);
  assert.deepEqual(freeMap.map(p => p.poiId), ['p-free', 'p-est-zero']);

  // AC-010 & AC-012: 'under-150k' compares per-person only; excludes 'group' basis & 'unknown' without equating group price to per-person
  const lowExplore = filterExplorePlaces(places, '', null, null, 'under-150k');
  const lowMap = filterMapPoints(mapPoints, null, null, '', 'under-150k');
  assert.deepEqual(lowExplore.map(p => p.id), ['p-paid-low']);
  assert.deepEqual(lowMap.map(p => p.poiId), ['p-paid-low']);

  const highExplore = filterExplorePlaces(places, '', null, null, 'over-150k');
  assert.deepEqual(highExplore.map(p => p.id), ['p-paid-high']);

  // AC-011/012: 'unknown' bucket holds both missing price & group-only uncomparable unit
  const unkExplore = filterExplorePlaces(places, '', null, null, 'unknown');
  assert.deepEqual(unkExplore.map(p => p.id), ['p-group-only', 'p-unknown']);

  const notice = evaluatePriceFilterNotice(places, 'free');
  assert.equal(notice.excludedUnknownCount, 2);
  assert.match(notice.message, /không phải tổng ngân sách chuyến đi/i);
  assert.match(notice.message, /thay vì coi là 0 đ/i);

  // Explore screen UI with synced priceFilter shows notice + recovery button
  const exploreFreeUi = renderComponent(HeritageExploreScreen, {
    ...props,
    state: { status:'ready', catalog },
    filterState: { query:'', region:null, category:null, priceFilter:'free' },
  });
  assert.match(exploreFreeUi.html, /Chùa Linh Ứng/);
  assert.doesNotMatch(exploreFreeUi.html, /Đỉnh Bàn Cờ|Phố cổ Hội An/);
  assert.ok(exploreFreeUi.records.some(r => r.accessibilityLabel === 'Bỏ lọc giá'));

  // Explore and Map models filter identical POI identities for shared ExploreFilterState
  assert.deepEqual(
    filterMapPoints(mapPoints, 'Hội An', null, 'pho co', 'under-150k').map(p => p.poiId),
    filterExplorePlaces(places, 'pho co', 'Hội An', null, 'under-150k').map(p => p.id),
  );
  assert.deepEqual(
    filterMapPoints(mapPoints, null, null, '', 'unknown').map(p => p.poiId),
    filterExplorePlaces(places, '', null, null, 'unknown').map(p => p.id),
  );
});
