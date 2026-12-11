import assert from 'node:assert/strict';
import { test } from 'node:test';
import { React, loadComponent, renderComponent } from './renderHost.mjs';
const { ComponentFontProvider } = loadComponent('src/components/ui/ComponentTypography.tsx');
const fonts = {
  displaySemiBold: 'RegisteredDisplay',
  bodyRegular: 'RegisteredBody',
  bodySemiBold: 'RegisteredSemibold',
  bodyBold: 'RegisteredBold',
};
const wrap = (children) => React.createElement(ComponentFontProvider, { fonts }, children);
test('Planner inline typography receives registered M05 faces and keeps valid input submit', () => {
  const { TripInputScreen } = loadComponent('src/features/trip-input/TripInputScreen.tsx');
  let result;
  const props = {
    values: {
      region: 'Đà Nẵng – Hội An',
      startDate: '2026-12-15',
      numberOfDays: '2',
      travelerCount: '2',
      budgetAmount: '2000000',
      budgetBasis: 'group',
    },
    todayAtDestination: '2026-12-04',
    onValuesChange() {},
    onBudgetBasisChange() {},
    onBudgetAmountEdited() {},
    onGenerate: (value) => (result = value),
  };
  const { records } = renderComponent(TripInputScreen, props, wrap);
  const inline = records.find(
    (x) =>
      x.host === 'Text' && typeof x.children === 'string' && x.children === 'Thêm lựa chọn của bạn',
  );
  assert.equal(inline.style.fontFamily, 'RegisteredDisplay');
  records
    .find((x) => x.host === 'Pressable' && x.accessibilityLabel === 'Tạo lịch trình mẫu')
    .onPress();
  assert.equal(result.budget.groupTotalVnd, 2000000);
});
test('Saved Trips gets body/display registered faces without invalidating saved data', () => {
  const { SavedItineraryScreen } = loadComponent(
    'src/features/saved-itinerary/SavedItineraryScreen.tsx',
  );
  const { records } = renderComponent(
    SavedItineraryScreen,
    { status: 'ready', records: [], onRetryRead() {}, onOpen() {} },
    wrap,
  );
  assert.ok(records.some((x) => x.host === 'Text' && x.style.fontFamily === 'RegisteredDisplay'));
});
