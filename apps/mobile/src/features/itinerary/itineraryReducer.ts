import { Itinerary, ItineraryState, ActivityChange, Activity, MockCheckResult } from './types';

export type ItineraryAction =
  | { type: 'ENTER_DRAFT_EDITING' }
  | { type: 'UPDATE_DRAFT_ACTIVITY'; dayIndex: number; activity: Activity }
  | { type: 'DISCARD_DRAFT' }
  | { type: 'NAVIGATE_TO_REVIEW' }
  | { type: 'CONFIRM_BATCH_CHANGES' }
  | { type: 'SELECT_DAY'; dayIndex: number }
  | { type: 'NAVIGATE_BACK_TO_TIMELINE' };

/**
 * Hàm kiểm tra ràng buộc mock (Constraint Check)
 * Tuân thủ D13 & chuẩn bị cho OQ-03
 */
export function runMockConstraintCheck(changes: ActivityChange[]): MockCheckResult {
  if (changes.length === 0) {
    return { status: 'clean', conflicts: [], consequences: [] };
  }

  const conflicts: MockCheckResult['conflicts'] = [];
  const consequences: string[] = [];

  changes.forEach((c) => {
    consequences.push(`Thay đổi "${c.original.title}" thành "${c.proposed.title}" (${c.proposed.start} - ${c.proposed.end})`);

    // Giả lập phát hiện xung đột thời gian (start >= end)
    if (c.proposed.start >= c.proposed.end) {
      conflicts.push({
        id: `conf-${c.activityId}`,
        severity: 'hard',
        message: 'Lỗi mốc thời gian không hợp lệ',
        detail: `Giờ kết thúc (${c.proposed.end}) phải sau giờ bắt đầu (${c.proposed.start}).`,
      });
    }
  });

  return {
    status: conflicts.length > 0 ? 'conflict' : 'ready',
    conflicts,
    consequences,
  };
}

export function itineraryReducer(state: ItineraryState, action: ItineraryAction): ItineraryState {
  switch (action.type) {
    case 'SELECT_DAY':
      return { ...state, selectedDayIndex: action.dayIndex };

    case 'ENTER_DRAFT_EDITING':
      return {
        ...state,
        // Clone sâu committed sang draft (D09/D13)
        draftItinerary: JSON.parse(JSON.stringify(state.committedItinerary)),
        pendingChanges: [],
        checkResult: null,
        activeScreen: 'SC04',
      };

    case 'UPDATE_DRAFT_ACTIVITY': {
      if (!state.draftItinerary) return state;

      const updatedDays = state.draftItinerary.days.map((day) => {
        if (day.dayIndex !== action.dayIndex) return day;
        return {
          ...day,
          activities: day.activities.map((act) =>
            act.id === action.activity.id ? action.activity : act
          ),
        };
      });

      const updatedDraft: Itinerary = { ...state.draftItinerary, days: updatedDays };

      // Tìm hoạt động gốc từ committed để so sánh diff
      const originalDay = state.committedItinerary.days.find((d) => d.dayIndex === action.dayIndex);
      const originalAct = originalDay?.activities.find((a) => a.id === action.activity.id);

      let newChanges = [...state.pendingChanges];
      if (originalAct) {
        newChanges = newChanges.filter((ch) => ch.activityId !== action.activity.id);
        newChanges.push({
          activityId: action.activity.id,
          dayIndex: action.dayIndex,
          original: originalAct,
          proposed: action.activity,
          changeType: 'edited',
        });
      }

      return {
        ...state,
        draftItinerary: updatedDraft,
        pendingChanges: newChanges,
      };
    }

    case 'NAVIGATE_TO_REVIEW': {
      const checkResult = runMockConstraintCheck(state.pendingChanges);
      return {
        ...state,
        checkResult,
        activeScreen: 'SC05',
      };
    }

    case 'DISCARD_DRAFT':
      // Hủy bỏ toàn bộ nháp, lịch hiện hành giữ nguyên 100% (D09/D13)
      return {
        ...state,
        draftItinerary: null,
        pendingChanges: [],
        checkResult: null,
        activeScreen: 'SC03',
      };

    case 'CONFIRM_BATCH_CHANGES': {
      // Chỉ khi người dùng bấm Confirm ở SC-05, draft mới được ghi đè vào committed (D09/D13)
      if (!state.draftItinerary) return state;

      return {
        ...state,
        committedItinerary: state.draftItinerary,
        draftItinerary: null,
        pendingChanges: [],
        checkResult: null,
        activeScreen: 'SC03',
      };
    }

    case 'NAVIGATE_BACK_TO_TIMELINE':
      return {
        ...state,
        activeScreen: 'SC03',
      };

    default:
      return state;
  }
}
