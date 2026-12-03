import assert from 'node:assert/strict';
import { test } from 'node:test';
import { React, loadComponent, renderComponent } from './renderHost.mjs';
const get = (n) => loadComponent('src/features/discovery/' + n + '.tsx')[n];
const catalog = [
  {
    id: 'hoi-an',
    name: 'Phố cổ Hội An',
    region: 'Hội An',
    tags: [],
    coordinates: null,
    openingHours: null,
    visitDuration: null,
    estimatedPrice: null,
    evidence: { status: 'unknown' },
  },
];
const props = {
  state: { status: 'ready', catalog },
  navigation: null,
  onRetry() {},
  onBack() {},
  onOpenExplore() {},
  onOpenPlanner() {},
  onOpenDestination() {},
};
test('Home passes exact destination identity and planner action to owner', () => {
  let id,
    planner = 0;
  const r = renderComponent(get('HomeScreen'), {
    ...props,
    onOpenDestination: (v) => (id = v),
    onOpenPlanner: () => planner++,
  });
  r.records.find((x) => x.accessibilityLabel === 'Khám phá Phố cổ Hội An').onPress();
  r.records.find((x) => x.accessibilityLabel === 'Lập kế hoạch chuyến đi').onPress();
  assert.equal(id, 'hoi-an');
  assert.equal(planner, 1);
});
test('Explore does not expose conditional search without supplied capability', () => {
  const r = renderComponent(get('ExploreScreen'), props);
  assert.equal(r.records.filter((x) => x.host === 'TextInput').length, 0);
});
test('catalog error offers retry without showing stale destination tiles', () => {
  let retries = 0;
  const r = renderComponent(get('ExploreScreen'), {
    ...props,
    state: { status: 'error' },
    onRetry: () => retries++,
  });
  assert.ok(r.html.includes('Chưa tải được địa điểm'));
  assert.equal(
    r.records.filter((x) => x.accessibilityLabel === 'Khám phá Phố cổ Hội An').length,
    0,
  );
  r.records.find((x) => x.accessibilityLabel === 'Thử lại').onPress();
  assert.equal(retries, 1);
});
test('loading and empty remain different states', () => {
  const C = get('ExploreScreen');
  assert.match(
    renderComponent(C, { ...props, state: { status: 'loading' } }).html,
    /Đang tải địa điểm/,
  );
  assert.match(
    renderComponent(C, { ...props, state: { status: 'ready', catalog: [] } }).html,
    /Chưa có địa điểm/,
  );
});
test('invalid destination never offers planner for another POI', () => {
  const r = renderComponent(get('DestinationDetailScreen'), { ...props, destinationId: 'missing' });
  assert.equal(
    r.records.filter((x) => x.accessibilityLabel === 'Lập kế hoạch chuyến đi').length,
    0,
  );
  assert.ok(!r.html.includes('Phố cổ Hội An'));
});
test('Detail preserves unknown price and hours and offers explicit back', () => {
  let back = 0;
  const r = renderComponent(get('DestinationDetailScreen'), {
    ...props,
    destinationId: 'hoi-an',
    onBack: () => back++,
  });
  assert.match(r.html, /Chưa có thông tin giờ mở cửa/);
  assert.ok(!r.html.includes('0 VND'));
  r.records.find((x) => x.accessibilityLabel === 'Quay lại').onPress();
  assert.equal(back, 1);
});

test('M01 headings consume registered M05 font faces after provider handoff', () => {
  const { ComponentFontProvider } = loadComponent('src/components/ui/ComponentTypography.tsx');
  const fonts = {
    displaySemiBold: 'RegisteredDisplay',
    bodyRegular: 'RegisteredBody',
    bodySemiBold: 'RegisteredSemibold',
    bodyBold: 'RegisteredBold',
  };
  const r = renderComponent(get('HomeScreen'), props, (children) =>
    React.createElement(ComponentFontProvider, { fonts }, children),
  );
  const heading = r.records.find((x) => x.host === 'Text' && x.accessibilityRole === 'header');
  assert.equal(heading.style.fontFamily, 'RegisteredDisplay');
  assert.equal(heading.style.fontWeight, '400');
});
