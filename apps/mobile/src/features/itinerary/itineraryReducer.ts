import type {
  Activity,
  Day,
  Draft,
  Itinerary,
  MockCheck,
  PendingChange,
} from '../../contracts/types.ts';
import { canConfirmDraft, type ConfirmationGateEvaluation } from './confirmationGate.ts';

export interface ItineraryReducerState {
  /** Accepted validation accompanies the same atomic current-itinerary transition. Not persisted in 0.2. */
  serverReceipt?: {
    validation: import('@ai-travel/domain').ValidationResult;
    ack: import('@ai-travel/domain').Acknowledgment | null;
  };
  currentItinerary: Itinerary;
  draft: Draft | null;
  checkResult: MockCheck | null;
  lastGateEvaluation: ConfirmationGateEvaluation | null;
  error: string | null;
}

export type ItineraryReducerAction =
  | { type: 'START_EDITING'; draftId?: string }
  | { type: 'UPDATE_ACTIVITY'; dayIndex: number; activity: Activity }
  | {
      type: 'REPLACE_POI';
      dayIndex: number;
      activityId: string;
      replacement: {
        poiId: string;
        name: string;
        duration?: number | null;
        priceEstimate?: number | null;
      };
    }
  | { type: 'SET_CHECK_RESULT'; checkResult: MockCheck }
  | { type: 'CONFIRM_BATCH' }
  | { type: 'DISCARD_DRAFT' }
  | { type: 'KEEP_EDITING' }
  | { type: 'CLEAR_ERROR' };

/**
 * Deep clone an object safely without external dependencies.
 */
function deepClone<T>(obj: T): T {
  return JSON.parse(JSON.stringify(obj));
}

/**
 * Tạo trạng thái khởi tạo cho reducer từ một Itinerary chính thức.
 */
export function createInitialState(itinerary: Itinerary): ItineraryReducerState {
  return {
    currentItinerary: deepClone(itinerary),
    draft: null,
    checkResult: null,
    lastGateEvaluation: null,
    error: null,
  };
}

/**
 * Itinerary Reducer quản lý vòng đời Draft & Confirmation Gate.
 * Tuân thủ nghiêm ngặt các tiêu chí W2-07-GATE:
 * - Draft có ID và revision; sửa dữ liệu thực tế tăng revision và vô hiệu check trước đó.
 * - Thao tác không thay đổi dữ liệu không làm tăng revision và không tạo pending change giả.
 * - Guard nằm tại reducer apply boundary: kiểm tra canConfirm trước khi áp dụng vào currentItinerary.
 * - Batch Confirmation áp dụng cả nhóm thay đổi một lần, không mutate currentItinerary trước đó.
 * - Sửa tiếp giữ draft; Hủy/Từ chối không làm thay đổi currentItinerary.
 */
export function itineraryReducer(
  state: ItineraryReducerState,
  action: ItineraryReducerAction,
): ItineraryReducerState {
  switch (action.type) {
    case 'START_EDITING': {
      if (state.draft) return state;
      const draftId = action.draftId || `draft-${Date.now()}`;
      const newDraft: Draft = {
        id: draftId,
        revision: 1,
        baseItineraryId: state.currentItinerary.id,
        pendingChanges: [],
        proposedDays: deepClone(state.currentItinerary.days),
      };

      return {
        ...state,
        draft: newDraft,
        checkResult: null,
        lastGateEvaluation: null,
        error: null,
      };
    }

    case 'UPDATE_ACTIVITY': {
      if (!state.draft) {
        return state;
      }

      const { dayIndex } = action;
      let activity = action.activity;

      // 1. Tìm hoạt động hiện tại trong draft
      const draftDay = state.draft.proposedDays.find((d) => d.dayIndex === dayIndex);
      const currentInDraft = draftDay?.activities.find((a) => a.id === activity.id);

      if (!currentInDraft) {
        return state;
      }

      activity = {
        ...currentInDraft,
        name: activity.name,
        start: activity.start,
        end: activity.end,
      };

      // Kiểm tra xem thao tác này có thực sự thay đổi dữ liệu so với draft hiện thời không
      const isChangedFromDraft =
        currentInDraft.name !== activity.name ||
        currentInDraft.start !== activity.start ||
        currentInDraft.end !== activity.end;

      if (!isChangedFromDraft) {
        // Không có thay đổi dữ liệu thực tế so với draft hiện tại -> Không tăng revision, không đổi state
        return state;
      }

      // 2. Tìm hoạt động gốc trong currentItinerary (committed) để đối soát diff
      const originalDay = state.currentItinerary.days.find((d) => d.dayIndex === dayIndex);
      const originalActivity = originalDay?.activities.find((a) => a.id === activity.id);

      // Cập nhật proposedDays
      const updatedDays: Day[] = state.draft.proposedDays.map((d) => {
        if (d.dayIndex !== dayIndex) return d;
        return {
          ...d,
          activities: d.activities.map((a) => (a.id === activity.id ? activity : a)),
        };
      });

      // Kiểm tra xem dữ liệu mới có khác so với bản gốc ban đầu không
      const isDifferentFromOriginal = originalActivity
        ? originalActivity.poiId !== activity.poiId ||
          originalActivity.name !== activity.name ||
          originalActivity.start !== activity.start ||
          originalActivity.end !== activity.end
        : true;

      // Cập nhật pendingChanges
      let updatedChanges: PendingChange[] = state.draft.pendingChanges.filter(
        (c) => c.targetId !== activity.id,
      );

      if (isDifferentFromOriginal && originalActivity) {
        updatedChanges.push({
          targetId: activity.id,
          before: {
            poiId: originalActivity.poiId,
            name: originalActivity.name,
            start: originalActivity.start,
            end: originalActivity.end,
          },
          after: {
            poiId: activity.poiId,
            name: activity.name,
            start: activity.start,
            end: activity.end,
          },
        });
      }

      // Sửa dữ liệu thực tế:
      // - Tăng revision thêm 1
      // - Vô hiệu hóa checkResult trước đó (set về null) vì kết quả cũ đã trở thành stale
      const updatedDraft: Draft = {
        ...state.draft,
        revision: state.draft.revision + 1,
        proposedDays: updatedDays,
        pendingChanges: updatedChanges,
      };

      return {
        ...state,
        draft: updatedDraft,
        checkResult: null,
        lastGateEvaluation: null,
        error: null,
      };
    }

    case 'REPLACE_POI': {
      if (!state.draft) {
        return state;
      }

      const targetPoiId = action.replacement.poiId.trim();
      const targetName = action.replacement.name.trim();
      if (!targetPoiId || !targetName) {
        return state;
      }

      const draftDay = state.draft.proposedDays.find((d) => d.dayIndex === action.dayIndex);
      const currentInDraft = draftDay?.activities.find((a) => a.id === action.activityId);
      if (!currentInDraft) {
        return state;
      }

      if (currentInDraft.poiId === targetPoiId && currentInDraft.name === targetName) {
        return state;
      }

      const replacedActivity: Activity = {
        ...currentInDraft,
        poiId: targetPoiId,
        name: targetName,
        duration:
          action.replacement.duration !== undefined
            ? action.replacement.duration
            : currentInDraft.duration,
        priceEstimate:
          action.replacement.priceEstimate !== undefined
            ? action.replacement.priceEstimate
            : currentInDraft.priceEstimate,
      };

      const originalDay = state.currentItinerary.days.find((d) => d.dayIndex === action.dayIndex);
      const originalActivity = originalDay?.activities.find((a) => a.id === action.activityId);

      // Strict 1:1 replacement: keep slot count and Activity.id identical (FR-022 / AC-074).
      const updatedDays: Day[] = state.draft.proposedDays.map((d) => {
        if (d.dayIndex !== action.dayIndex) return d;
        return {
          ...d,
          activities: d.activities.map((a) => (a.id === action.activityId ? replacedActivity : a)),
        };
      });

      const isDifferentFromOriginal = originalActivity
        ? originalActivity.poiId !== replacedActivity.poiId ||
          originalActivity.name !== replacedActivity.name ||
          originalActivity.start !== replacedActivity.start ||
          originalActivity.end !== replacedActivity.end
        : true;

      const updatedChanges: PendingChange[] = state.draft.pendingChanges.filter(
        (c) => c.targetId !== action.activityId,
      );

      if (isDifferentFromOriginal && originalActivity) {
        updatedChanges.push({
          targetId: action.activityId,
          before: {
            poiId: originalActivity.poiId,
            name: originalActivity.name,
            start: originalActivity.start,
            end: originalActivity.end,
          },
          after: {
            poiId: replacedActivity.poiId,
            name: replacedActivity.name,
            start: replacedActivity.start,
            end: replacedActivity.end,
          },
        });
      }

      return {
        ...state,
        draft: {
          ...state.draft,
          revision: state.draft.revision + 1,
          proposedDays: updatedDays,
          pendingChanges: updatedChanges,
        },
        checkResult: null,
        lastGateEvaluation: null,
        error: null,
      };
    }

    case 'SET_CHECK_RESULT': {
      if (!state.draft) {
        return state;
      }

      // Đánh giá điều kiện xác nhận tại thời điểm nhận kết quả kiểm tra
      const evaluation = canConfirmDraft(state.draft, action.checkResult);

      return {
        ...state,
        checkResult: action.checkResult,
        lastGateEvaluation: evaluation,
        error: null,
      };
    }

    case 'CONFIRM_BATCH': {
      // 1. Kiểm tra guard tại apply boundary: Không chỉ dựa vào disabled của UI
      const evaluation = canConfirmDraft(state.draft, state.checkResult);

      if (!evaluation.canConfirm) {
        // Chặn áp dụng vào currentItinerary khi gate không cho phép
        return {
          ...state,
          lastGateEvaluation: evaluation,
          error: evaluation.reason,
        };
      }

      if (!state.draft) {
        return state;
      }

      // 2. Gate cho phép: Áp dụng cả nhóm thay đổi một lần duy nhất vào currentItinerary
      const updatedCurrentItinerary: Itinerary = {
        ...state.currentItinerary,
        days: deepClone(state.draft.proposedDays),
      };

      // Đóng bản nháp và dọn dẹp kết quả kiểm tra
      return {
        ...state,
        currentItinerary: updatedCurrentItinerary,
        ...(state.checkResult?.serverValidation
          ? {
              serverReceipt: {
                validation: state.checkResult.serverValidation,
                ack: state.checkResult.acknowledgment ?? null,
              },
            }
          : {}),
        draft: null,
        checkResult: null,
        lastGateEvaluation: null,
        error: null,
      };
    }

    case 'DISCARD_DRAFT': {
      // Hủy bỏ bản nháp: Current itinerary tuyệt đối không bị thay đổi (D09/D13)
      return {
        ...state,
        draft: null,
        checkResult: null,
        lastGateEvaluation: null,
        error: null,
      };
    }

    case 'KEEP_EDITING': {
      // Tiếp tục chỉnh sửa: Giữ nguyên draft và pending changes
      return {
        ...state,
        error: null,
      };
    }

    case 'CLEAR_ERROR': {
      return {
        ...state,
        error: null,
      };
    }

    default:
      return state;
  }
}
