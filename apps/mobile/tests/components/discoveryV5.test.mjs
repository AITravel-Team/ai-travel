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
