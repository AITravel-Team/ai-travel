import type { Activity, Day, Draft, Itinerary, MockCheck } from '../../contracts/types.ts';
import type { ConfirmationGateEvaluation } from './confirmationGate.ts';

const STRICT_HHMM = /^([01]\d|2[0-3]):[0-5]\d$/;

export const UNKNOWN_BUDGET_COVERAGE_TEXT =
  'Phạm vi ngân sách: chưa xác định (chờ dữ liệu hợp đồng).';

export interface TimelineBudgetDisplay {
  groupTotalVnd: number;
  basis: 'person' | 'group';
  coverage: string;
  isCoverageKnown: boolean;
  basisNote?: string;
  sampleKnownTotalVnd: number;
  sampleUnknownCount: number;
  sampleKnownZeroCount: number;
  totalActivitiesCount: number;
}

export interface ActivityTimeValidation {
  startError?: string;
  endError?: string;
}

export interface ReviewHeaderStatus {
  title: string;
  subtitle: string;
}

/**
 * Giới hạn hiển thị tối đa 1–3 ngày theo quyết định D02.
 */
export function getVisibleTimelineDays(itinerary: Itinerary): Day[] {
  return (itinerary.days || []).slice(0, 3);
}

/**
 * Chuẩn bị dữ liệu hiển thị ngân sách và ước tính chi phí mẫu tách biệt (AC-037, AC-038, AC-042).
 * Không quy đổi giá trị chưa biết (null) thành 0 và không tính ngược tổng nhóm.
 */
export function getTimelineBudgetDisplay(itinerary: Itinerary): TimelineBudgetDisplay {
  const { budget } = itinerary.inputSnapshot;
  const visibleDays = getVisibleTimelineDays(itinerary);

  let sampleKnownTotalVnd = 0;
  let sampleUnknownCount = 0;
  let sampleKnownZeroCount = 0;
  let totalActivitiesCount = 0;

  for (const day of visibleDays) {
    for (const activity of day.activities || []) {
      totalActivitiesCount += 1;
      if (activity.priceEstimate === null || activity.priceEstimate === undefined) {
        sampleUnknownCount += 1;
      } else {
        sampleKnownTotalVnd += activity.priceEstimate;
        if (activity.priceEstimate === 0) {
          sampleKnownZeroCount += 1;
        }
      }
    }
  }

  const trimmedCoverage = budget.coverage?.trim();
  return {
    groupTotalVnd: budget.groupTotalVnd,
    basis: budget.basis,
    coverage: trimmedCoverage || UNKNOWN_BUDGET_COVERAGE_TEXT,
    isCoverageKnown: Boolean(trimmedCoverage),
    basisNote:
      budget.basis === 'person'
        ? 'Giá trị/người là xấp xỉ; tổng nhóm được giữ nguyên.'
        : undefined,
    sampleKnownTotalVnd,
    sampleUnknownCount,
    sampleKnownZeroCount,
    totalActivitiesCount,
  };
}

/**
 * Kiểm tra định dạng giờ HH:mm (00:00–23:59) và thứ tự giờ bắt đầu/kết thúc cho UI SC-04.
 * Lưu ý: Đây là kiểm tra hiển thị trực tiếp trên form; validation chính thức vẫn qua validation.ts (M03).
 */
export function getActivityTimeValidation(activity: Activity): ActivityTimeValidation {
  // Kiểm tra trực tiếp giá trị gốc (không trim) để đồng nhất với validateDraft() ở tầng Domain.
  const start = activity.start ?? '';
  const end = activity.end ?? '';

  const startValid = STRICT_HHMM.test(start);
  const endValid = STRICT_HHMM.test(end);

  const result: ActivityTimeValidation = {};

  if (!startValid) {
    result.startError = 'Nhập giờ hợp lệ HH:mm (00:00–23:59).';
  }
  if (!endValid) {
    result.endError = 'Nhập giờ hợp lệ HH:mm (00:00–23:59).';
  }
  if (startValid && endValid && start >= end) {
    result.endError = 'Giờ kết thúc phải sau giờ bắt đầu.';
  }

  return result;
}

/**
 * Tạo tiêu đề và mô tả trạng thái màn hình SC-05 theo kết quả cổng xác nhận chung,
 * đảm bảo không dùng ký hiệu kỹ thuật và phân biệt rõ các trạng thái chặn (AC-066..AC-070, AC-110).
 */
export function getReviewHeaderStatus(
  draft: Draft,
  checkResult: MockCheck | null,
  gate: ConfirmationGateEvaluation,
): ReviewHeaderStatus {
  if (checkResult?.status === 'checking' || gate.code === 'BLOCKED_CHECKING') {
    return {
      title: 'Đang kiểm tra thay đổi',
      subtitle: 'Vui lòng chờ kiểm tra xong trước khi xác nhận. Bản nháp vẫn được giữ nguyên.',
    };
  }

  if(gate.code==='BLOCKED_NO_CHECK'&&gate.softConflicts.length>0)return {title:'Xem lại thay đổi',subtitle:'Xác nhận đã xem lại trước khi áp dụng cả nhóm thay đổi.'};

  if (gate.canConfirm) {
    if (gate.softConflicts.length > 0) {
      return {
        title: 'Xem lại thay đổi',
        subtitle: `${draft.pendingChanges.length} hoạt động được chỉnh sửa · có ${gate.softConflicts.length} cảnh báo cần xem xét trước khi áp dụng cả nhóm.`,
      };
    }

    return {
      title: 'Xem lại thay đổi',
      subtitle: `${draft.pendingChanges.length} hoạt động được chỉnh sửa · áp dụng cả nhóm.`,
    };
  }

  if (gate.code === 'BLOCKED_STALE_REVISION' || gate.code === 'BLOCKED_WRONG_DRAFT') {
    return {
      title: 'Chưa thể xác nhận',
      subtitle: 'Kết quả kiểm tra không còn khớp bản nháp hiện tại. Hãy quay lại sửa hoặc kiểm tra lại.',
    };
  }

  if (gate.code === 'BLOCKED_ERROR' || gate.code === 'BLOCKED_UNKNOWN') {
    return {
      title: 'Chưa thể xác nhận',
      subtitle: 'Không thể xác thực thay đổi lúc này. Bản nháp vẫn được giữ nguyên.',
    };
  }

  return {
    title: 'Chưa thể xác nhận',
    subtitle: 'Bản nháp vẫn được giữ nguyên.',
  };
}
