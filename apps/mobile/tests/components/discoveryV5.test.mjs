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
