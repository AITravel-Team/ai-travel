import type {
  Conflict,
  Draft,
  MockCheck,
} from '../../contracts/types.ts';

export type ConfirmationGateCode =
  | 'CONFIRMABLE_READY'
  | 'CONFIRMABLE_SOFT_WARNING'
  | 'BLOCKED_NO_DRAFT'
  | 'BLOCKED_NO_CHANGES'
  | 'BLOCKED_NO_CHECK'
  | 'BLOCKED_WRONG_DRAFT'
  | 'BLOCKED_STALE_REVISION'
  | 'BLOCKED_NOT_CHECKED'
  | 'BLOCKED_CHECKING'
  | 'BLOCKED_ERROR'
  | 'BLOCKED_UNKNOWN'
  | 'BLOCKED_CONFLICT_STATUS'
  | 'BLOCKED_HARD_CONFLICT';

export interface ConfirmationGateEvaluation {
  canConfirm: boolean;
  code: ConfirmationGateCode;
  reason: string;
  blockingConflicts: Conflict[];
  softConflicts: Conflict[];
}

/**
 * Đánh giá điều kiện xác nhận bản nháp theo hợp đồng W2-07-GATE & PO-2026-11-21-01:
 * - Check result phải gắn đúng draftId và draftRevision; kết quả cũ/stale hoặc sai ID luôn chặn.
 * - notChecked/checking/error/unknown hoặc hard conflict luôn chặn xác nhận.
 * - soft-only sau khi review được phép xác nhận nếu không có trạng thái chặn.
 * - Lưu ý: Trạng thái hợp lệ không đồng nghĩa với khả thi thực địa ngoài đời thực (D06).
 */
export function canConfirmDraft(
  draft: Draft | null,
  checkResult: MockCheck | null
): ConfirmationGateEvaluation {
  if (!draft) {
    return {
      canConfirm: false,
      code: 'BLOCKED_NO_DRAFT',
      reason: 'Chưa có bản nháp nào được khởi tạo.',
      blockingConflicts: [],
      softConflicts: [],
    };
  }

  if (!draft.pendingChanges || draft.pendingChanges.length === 0) {
    return {
      canConfirm: false,
      code: 'BLOCKED_NO_CHANGES',
      reason: 'Bản nháp chưa có thay đổi nào so với lịch trình chính thức.',
      blockingConflicts: [],
      softConflicts: [],
    };
  }

  if (!checkResult) {
    return {
      canConfirm: false,
      code: 'BLOCKED_NO_CHECK',
      reason: 'Chưa có kết quả kiểm tra ràng buộc cho bản nháp.',
      blockingConflicts: [],
      softConflicts: [],
    };
  }

  // 1. Kiểm tra định danh draftId: kết quả kiểm tra phải thuộc về chính bản nháp này
  if (checkResult.draftId !== draft.id) {
    return {
      canConfirm: false,
      code: 'BLOCKED_WRONG_DRAFT',
      reason: `Kết quả kiểm tra thuộc bản nháp khác (ID: ${checkResult.draftId}), không khớp với bản nháp hiện tại (ID: ${draft.id}).`,
      blockingConflicts: [],
      softConflicts: [],
    };
  }

  // 2. Kiểm tra Stale Revision: nếu bản nháp đã sửa đổi tiếp (revision tăng), kết quả cũ bị vô hiệu
  if (checkResult.draftRevision !== draft.revision) {
    return {
      canConfirm: false,
      code: 'BLOCKED_STALE_REVISION',
      reason: `Kết quả kiểm tra (revision: ${checkResult.draftRevision}) đã cũ so với bản nháp hiện tại (revision: ${draft.revision}). Vui lòng kiểm tra lại.`,
      blockingConflicts: [],
      softConflicts: [],
    };
  }

  // Phân loại danh sách xung đột
  const conflicts = checkResult.conflicts || [];
  const blockingConflicts = conflicts.filter((c) => c.severity === 'hard');
  const softConflicts = conflicts.filter((c) => c.severity === 'soft');

  // 3. Kiểm tra các trạng thái chặn cơ bản: notChecked, checking, error, unknown
  if (checkResult.status === 'notChecked') {
    return {
      canConfirm: false,
      code: 'BLOCKED_NOT_CHECKED',
      reason: 'Bản nháp chưa được kiểm tra ràng buộc.',
      blockingConflicts,
      softConflicts,
    };
  }

  if (checkResult.status === 'checking') {
    return {
      canConfirm: false,
      code: 'BLOCKED_CHECKING',
      reason: 'Hệ thống đang tiến hành kiểm tra ràng buộc bản nháp.',
      blockingConflicts,
      softConflicts,
    };
  }

  if (checkResult.status === 'error') {
    return {
      canConfirm: false,
      code: 'BLOCKED_ERROR',
      reason: 'Lỗi trong quá trình kiểm tra ràng buộc bản nháp.',
      blockingConflicts,
      softConflicts,
    };
  }

  if (checkResult.status === 'unknown') {
    return {
      canConfirm: false,
      code: 'BLOCKED_UNKNOWN',
      reason: 'Trạng thái kiểm tra bản nháp chưa được xác định.',
      blockingConflicts,
      softConflicts,
    };
  }

  // 4. Kiểm tra Hard Conflict: bất kỳ hard conflict nào đều phải chặn xác nhận
  if (blockingConflicts.length > 0) {
    return {
      canConfirm: false,
      code: 'BLOCKED_HARD_CONFLICT',
      reason: `Bản nháp có ${blockingConflicts.length} xung đột nghiêm trọng (hard conflict) chặn xác nhận.`,
      blockingConflicts,
      softConflicts,
    };
  }

  // 5. Kiểm tra trạng thái conflict status chung
  if (checkResult.status === 'conflict') {
    return {
      canConfirm: false,
      code: 'BLOCKED_CONFLICT_STATUS',
      reason: 'Bản nháp đang ở trạng thái xung đột.',
      blockingConflicts,
      softConflicts,
    };
  }

  // 6. Trạng thái ready:
  // - Nếu có soft conflict: cho phép xác nhận kèm cảnh báo (CONFIRMABLE_SOFT_WARNING)
  // - Nếu không có conflict: cho phép xác nhận (CONFIRMABLE_READY)
  if (checkResult.status === 'ready') {
    if (softConflicts.length > 0) {
      return {
        canConfirm: true,
        code: 'CONFIRMABLE_SOFT_WARNING',
        reason: `Bản nháp có ${softConflicts.length} cảnh báo nhẹ (soft-only). Cho phép xác nhận sau khi xem xét.`,
        blockingConflicts: [],
        softConflicts,
      };
    }

    return {
      canConfirm: true,
      code: 'CONFIRMABLE_READY',
      reason: 'Bản nháp hợp lệ theo bộ kiểm tra thử nghiệm. Sẵn sàng xác nhận.',
      blockingConflicts: [],
      softConflicts: [],
    };
  }

  // Fallback an toàn: chặn bất kỳ trạng thái nào ngoài dự kiến
  return {
    canConfirm: false,
    code: 'BLOCKED_UNKNOWN',
    reason: `Trạng thái kiểm tra không được hỗ trợ: ${checkResult.status}.`,
    blockingConflicts,
    softConflicts,
  };
}
