import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadComponent, renderComponent } from './renderHost.mjs';

const { SavedItineraryScreen } = loadComponent('src/features/saved-itinerary/SavedItineraryScreen.tsx');
const { HeritageHomeScreen } = loadComponent('src/features/discovery/HeritageHomeScreen.tsx');
const { HeritageDetailScreen } = loadComponent('src/features/discovery/HeritageDetailScreen.tsx');

const baseRecord = (id, title) => ({
  schemaVersion: '0.2',
  savedAt: '2026-12-10T00:00:00Z',
  saveStatus: 'saved',
  ...(title ? { title } : {}),
  itinerary: {
    id,
    inputSnapshot: {
      region: 'Đà Nẵng – Hội An',
      startDate: '2026-12-20',
      numberOfDays: 1,
      travelerCount: 2,
      budget: { rawAmount: '1000000', basis: 'group', currency: 'VND', groupTotalVnd: 1000000 },
    },
    days: [
      {
        dayIndex: 1,
        date: '2026-12-20',
        activities: [
          {
            id: 'act-1',
            poiId: 'catalog150-001',
            name: 'Ngũ Hành Sơn',
            start: '09:00',
            end: '10:30',
            duration: 90,
            travelEstimate: null,
            priceEstimate: 80000,
          },
        ],
      },
    ],
  },
});

test('MASTER V5 SavedItineraryScreen renders custom title, rename & delete actions (AC-089/092) and protects active trip', () => {
  const recA = baseRecord('trip-a', 'Kỳ nghỉ Hội An');
  const recB = baseRecord('trip-b');
  const activeHtml = renderComponent(SavedItineraryScreen, {
    status: 'ready',
    records: [recA, recB],
    preferredId: 'trip-a',
    onRetryRead() {},
    onOpen() {},
    onManage: async () => 'OK',
  }).html;
  assert.match(activeHtml, /Kỳ nghỉ Hội An/);
  assert.match(activeHtml, /Đổi tên/);
  assert.match(activeHtml, /Chuyến đang mở được bảo vệ/);

  const inactiveHtml = renderComponent(SavedItineraryScreen, {
    status: 'ready',
    records: [recA, recB],
    preferredId: 'trip-other',
    onRetryRead() {},
    onOpen() {},
    onManage: async () => 'OK',
  }).html;
  assert.match(inactiveHtml, /Xóa chuyến đi/);
});

test('QA-W4-OBS-04 mock mode exposes explicit Dữ liệu mẫu banner while live API omits mock badge', () => {
  const poi = {
    id: 'catalog150-001',
    name: 'Chùa Cầu',
    region: 'Hội An',
    tags: ['HERITAGE'],
    coordinates: null,
    openingHours: null,
    estimatedPrice: null,
    evidence: { status: 'unknown' },
  };
  const mockHome = renderComponent(HeritageHomeScreen, {
    navigation: null,
    state: { status: 'ready', catalog: [poi], isMock: true },
    onRetry() {},
    onOpenPlanner() {},
    onOpenDestination() {},
    onOpenExplore() {},
  }).html;
  assert.match(mockHome, /Dữ liệu mẫu/);

  const liveHome = renderComponent(HeritageHomeScreen, {
    navigation: null,
    state: { status: 'ready', catalog: [poi], isMock: false },
    onRetry() {},
    onOpenPlanner() {},
    onOpenDestination() {},
    onOpenExplore() {},
  }).html;
  assert.doesNotMatch(liveHome, /Dữ liệu mẫu/);

  const mockDetail = renderComponent(HeritageDetailScreen, {
    navigation: null,
    state: { status: 'ready', catalog: [poi], isMock: true },
    destinationId: 'catalog150-001',
    onRetry() {},
    onBack() {},
    onOpenPlanner() {},
  }).html;
  assert.match(mockDetail, /Dữ liệu mẫu/);
});
