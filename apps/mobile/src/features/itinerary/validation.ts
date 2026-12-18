import type { Activity, Conflict, Draft, MockCheck, Poi } from '../../contracts/types.ts';
import { isValidCalendarDate } from './calendarDate.ts';

/**
 * Chuyển đổi định dạng giờ HH:mm sang số phút từ đầu ngày để so sánh.
 * Trả về NaN nếu định dạng không hợp lệ.
 */
function parseTimeToMinutes(timeStr: string | null): number {
  if (!timeStr || !/^([01]\d|2[0-3]):[0-5]\d$/.test(timeStr)) return NaN;
  const parts = timeStr.trim().split(':');
  if (parts.length !== 2) return NaN;
  const hours = parseInt(parts[0]!, 10);
  const minutes = parseInt(parts[1]!, 10);
  if (
    Number.isNaN(hours) ||
    Number.isNaN(minutes) ||
    hours < 0 ||
    hours > 23 ||
    minutes < 0 ||
    minutes > 59
  ) {
    return NaN;
  }
  return hours * 60 + minutes;
}

/**
 * Kiểm tra tính hợp lệ và xung đột thời gian của bản nháp (Validation Engine).
 * Tuân thủ phạm vi PO-2026-11-20-02 (mục 4) & PO-2026-11-21-01:
 * - Hard conflict: Thời gian không hợp lệ (start >= end) và các hoạt động bị chồng giờ trong cùng ngày.
 * - Soft taxonomy/heuristics chưa duyệt giữ BLOCKED riêng, không tự ý thêm rule.
 * - Kết quả luôn được đóng dấu draftId và draftRevision của bản nháp được kiểm tra.
 */
export function validateDraft(
  draft: Draft,
  expectedDayCount: number,
  catalog?: readonly Poi[],
): MockCheck {
  const conflicts: Conflict[] = [];
  const consequences: string[] = [];
  let hasUnknownRequired = false;
  const validExpectedDayCount =
    Number.isInteger(expectedDayCount) && expectedDayCount >= 1 && expectedDayCount <= 3;

  const seenDayIndexes = new Set<number>();
  for (const [position, day] of (draft.proposedDays || []).entries()) {
    const duplicateDayIndex = seenDayIndexes.has(day.dayIndex);
    if (
      !Number.isInteger(day.dayIndex) ||
      day.dayIndex < 1 ||
      day.dayIndex > expectedDayCount ||
      duplicateDayIndex
    ) {
      conflicts.push({
        code: duplicateDayIndex ? 'HARD_DUPLICATE_DAY_INDEX' : 'HARD_INVALID_DAY_INDEX',
        severity: 'hard',
        message: `dayIndex không hợp lệ hoặc trùng: ${day.dayIndex}.`,
        activityIds: day.activities.map((activity) => activity.id),
      });
    }
    if (day.dayIndex !== position + 1) {
      conflicts.push({
        code: 'HARD_DAY_ORDER',
        severity: 'hard',
        message: `Ngày tại vị trí ${position + 1} phải có dayIndex ${position + 1}.`,
        activityIds: day.activities.map((activity) => activity.id),
      });
    }
    seenDayIndexes.add(day.dayIndex);

    if (!isValidCalendarDate(day.date)) {
      conflicts.push({
        code: 'HARD_INVALID_DAY_DATE',
        severity: 'hard',
        message: `Ngày ${day.dayIndex} không đúng định dạng YYYY-MM-DD.`,
        activityIds: day.activities.map((activity) => activity.id),
      });
    }
  }

  if (!validExpectedDayCount) {
    conflicts.push({
      code: 'HARD_INVALID_EXPECTED_DAY_COUNT',
      severity: 'hard',
      message: 'Số ngày chuyến đi phải là số nguyên từ 1 đến 3.',
      activityIds: [],
    });
  }

  for (let dayIndex = 1; validExpectedDayCount && dayIndex <= expectedDayCount; dayIndex += 1) {
    if (!seenDayIndexes.has(dayIndex)) {
      conflicts.push({
        code: 'HARD_MISSING_DAY_INDEX',
        severity: 'hard',
        message: `Thiếu ngày ${dayIndex} trong bản nháp.`,
        activityIds: [],
      });
    }
  }

  // 1. Kiểm tra từng ngày và các hoạt động bên trong
  for (const day of draft.proposedDays || []) {
    const activitiesWithTime: Array<{
      activity: Activity;
      startMin: number;
      endMin: number;
    }> = [];

    for (const act of day.activities || []) {
      const startMin = parseTimeToMinutes(act.start);
      const endMin = parseTimeToMinutes(act.end);

      if (!act.poiId || !act.poiId.trim()) {
        conflicts.push({
          code: 'HARD_MISSING_POI_ID',
          severity: 'hard',
          message: `Hoạt động "${act.name}" thiếu mã địa điểm hợp lệ trong catalog.`,
          activityIds: [act.id],
        });
      }

      if (catalog && draft.pendingChanges?.some((c) => {
        const b = c.before as { poiId?: string } | undefined;
        const a = c.after as { poiId?: string } | undefined;
        return c.targetId === act.id && b?.poiId && a?.poiId && b.poiId !== a.poiId;
      })) {
        const poi = catalog.find((p) => p.id === act.poiId);
        if (!poi) {
          conflicts.push({
            code: 'FOREIGN_POI_ID',
            severity: 'hard',
            message: `Địa điểm thay thế "${act.name}" (${act.poiId}) không có trong danh mục.`,
            activityIds: [act.id],
          });
        } else {
          const snap = poi.catalogSnapshot;
          if (
            !snap ||
            !snap.hours ||
            !snap.costItems.length ||
            snap.durationMinutes === null ||
            !Number.isSafeInteger(snap.durationMinutes) ||
            snap.durationMinutes <= 0
          ) {
            hasUnknownRequired = true;
            consequences.push(
              `Địa điểm thay thế "${poi.name}" thiếu dữ liệu bắt buộc về giờ mở cửa, giá tham khảo hoặc thời lượng; không thể xác nhận.`,
            );
          } else if (!Number.isNaN(startMin) && !Number.isNaN(endMin) && endMin - startMin < snap.durationMinutes) {
            conflicts.push({
              code: 'DURATION_SHORT',
              severity: 'hard',
              message: `Thời lượng dành cho "${poi.name}" (${endMin - startMin} phút) ngắn hơn thời lượng tối thiểu (${snap.durationMinutes} phút).`,
              activityIds: [act.id],
            });
          }
        }
      }

      if (Number.isNaN(startMin) || Number.isNaN(endMin)) {
        conflicts.push({
          code: 'HARD_INVALID_TIME_RANGE',
          severity: 'hard',
          message: `Hoạt động "${act.name}" cần giờ bắt đầu/kết thúc hợp lệ (HH:mm).`,
          activityIds: [act.id],
        });
      }
      // Nếu có nhập cả giờ bắt đầu và kết thúc
      if (!Number.isNaN(startMin) && !Number.isNaN(endMin)) {
        // Kiểm tra giờ kết thúc phải sau giờ bắt đầu
        if (startMin >= endMin) {
          conflicts.push({
            code: 'HARD_INVALID_TIME_RANGE',
            severity: 'hard',
            message: `Hoạt động "${act.name}" (Ngày ${day.dayIndex}) có mốc giờ không hợp lệ: giờ kết thúc (${act.end}) phải sau giờ bắt đầu (${act.start}).`,
            activityIds: [act.id],
          });
        } else {
          activitiesWithTime.push({ activity: act, startMin, endMin });
        }
      }
    }

    // Kiểm tra các hoạt động chồng giờ (overlap) trong cùng một ngày
    for (let i = 0; i < activitiesWithTime.length; i++) {
      for (let j = i + 1; j < activitiesWithTime.length; j++) {
        const itemA = activitiesWithTime[i]!;
        const itemB = activitiesWithTime[j]!;

        // Hai khoảng thời gian [startA, endA] và [startB, endB] bị chồng chéo nếu:
        // startA < endB && endA > startB
        const isOverlap = itemA.startMin < itemB.endMin && itemA.endMin > itemB.startMin;

        if (isOverlap) {
          conflicts.push({
            code: 'HARD_TIME_OVERLAP',
            severity: 'hard',
            message: `Hai hoạt động "${itemA.activity.name}" (${itemA.activity.start}-${itemA.activity.end}) và "${itemB.activity.name}" (${itemB.activity.start}-${itemB.activity.end}) ở Ngày ${day.dayIndex} bị chồng chéo thời gian.`,
            activityIds: [itemA.activity.id, itemB.activity.id],
          });
        }
      }
    }
  }

  // 2. Tạo danh sách hệ quả (Consequences) từ pendingChanges
  for (const change of draft.pendingChanges || []) {
    const beforeObj = change.before as { poiId?: string; name?: string; start?: string; end?: string } | undefined;
    const afterObj = change.after as { poiId?: string; name?: string; start?: string; end?: string } | undefined;

    const oldDesc = beforeObj
      ? `"${beforeObj.name || 'Hoạt động'}" (${beforeObj.start || '?'}-${beforeObj.end || '?'})`
      : 'Không xác định';
    const newDesc = afterObj
      ? `"${afterObj.name || 'Hoạt động'}" (${afterObj.start || '?'}-${afterObj.end || '?'})`
      : 'Không xác định';

    if (beforeObj?.poiId && afterObj?.poiId && beforeObj.poiId !== afterObj.poiId) {
      consequences.push(`Thay địa điểm (${beforeObj.poiId} → ${afterObj.poiId}): ${oldDesc} → ${newDesc}`);
    } else {
      consequences.push(`Thay đổi: ${oldDesc} → ${newDesc}`);
    }
  }

  // 3. Quyết định trạng thái kiểm tra (MockCheckStatus)
  const hasHardConflict = conflicts.some((c) => c.severity === 'hard');
  const status = hasHardConflict ? 'conflict' : hasUnknownRequired ? 'unknown' : 'ready';

  return {
    draftId: draft.id,
    draftRevision: draft.revision,
    status,
    conflicts,
    consequences,
  };
}
