/**
 * Contract Types cho M07 - Part B
 * Nguồn: docs/design/design-system.md#mock & docs/product/decision-log.md (D02, D09, D13)
 */

export interface Activity {
  id: string;
  poiId: string;
  title: string;
  location: string;
  start: string; // HH:mm
  end: string;   // HH:mm
  durationMinutes: number;
  travelEstimate?: string;
  priceEstimate?: string;
  evidence: 'mock' | 'verified' | 'unknown';
}

export interface DayPlan {
  dayIndex: number; // 1, 2, 3 (D02)
  date: string;     // YYYY-MM-DD
  title: string;
  activities: Activity[];
}

export interface Itinerary {
  id: string;
  destination: string; // "Đà Nẵng - Hội An"
  startDate: string;
  numberOfDays: number;
  days: DayPlan[];
}

export interface ActivityChange {
  activityId: string;
  dayIndex: number;
  original: Activity;
  proposed: Activity;
  changeType: 'edited' | 'reordered';
}

export interface MockConflict {
  id: string;
  severity: 'hard' | 'soft';
  message: string;
  detail: string;
}

export interface MockCheckResult {
  status: 'clean' | 'ready' | 'conflict' | 'error';
  conflicts: MockConflict[];
  consequences: string[];
}

export interface ItineraryState {
  // Lịch trình chính thức đã duyệt (D09)
  committedItinerary: Itinerary;
  // Bản nháp đang sửa đổi - tách biệt hoàn toàn (D13)
  draftItinerary: Itinerary | null;
  // Danh sách các thay đổi chưa xác nhận
  pendingChanges: ActivityChange[];
  // Kết quả kiểm tra ràng buộc mock
  checkResult: MockCheckResult | null;
  // Trạng thái màn hình hiện tại
  activeScreen: 'SC03' | 'SC04' | 'SC05';
  selectedDayIndex: number;
}
