import type { TripInput } from '../contracts/types.ts';
import { createMockItinerary } from './fixtures.ts';
import { createInitialState, itineraryReducer } from '../features/itinerary/itineraryReducer.ts';
import { validateDraft } from '../features/itinerary/validation.ts';

export const scenarios = [
  { id: 'FX-01', label: 'Sinh lịch mẫu thành công', outcome: 'success' },
  { id: 'FX-02', label: 'Lỗi tạo lịch, thử lại', outcome: 'error' },
  { id: 'FX-03', label: 'Chưa xác định kết quả', outcome: 'unknown' },
  { id: 'FX-04', label: 'Sửa nhiều mục và phát hiện chồng giờ', outcome: 'success' },
  { id: 'FX-05', label: 'Lưu và mở lại trên thiết bị', outcome: 'success' },
] as const;

/** Deterministic, synthetic handoff fixtures. No storage/network side effects or soft rules. */
export function createScenarioFixture(id: typeof scenarios[number]['id'], input: TripInput) {
  const scenario = scenarios.find(s => s.id === id)!;
  const current = createMockItinerary(input, `fixture-${id}`);
  if (id !== 'FX-04') return { scenario, current, draft: null, check: null };
  let state = itineraryReducer(createInitialState(current), { type: 'START_EDITING', draftId: 'fixture-FX-04-draft' });
  const first = state.draft!.proposedDays[0]!.activities[0]!;
  const second = state.draft!.proposedDays[0]!.activities[1]!;
  state = itineraryReducer(state, { type: 'UPDATE_ACTIVITY', dayIndex: 1, activity: { ...first, name: 'Hoạt động mẫu đã sửa', start: '10:00', end: '12:00' } });
  state = itineraryReducer(state, { type: 'UPDATE_ACTIVITY', dayIndex: 1, activity: { ...second, name: 'Hoạt động mẫu thứ hai', start: '11:30', end: '12:30' } });
  return {
    scenario,
    current: state.currentItinerary,
    draft: state.draft,
    check: validateDraft(state.draft!, input.numberOfDays),
  };
}
