/**
 * DRAFT — theo Contract Draft v0.2 (PENDING REVIEW)
 *
 * Nguồn tham chiếu:
 * - Contract Draft v0.2 (origin/feat/week4-m03-domain-logic:docs/contracts/issue-37-contract-draft-v0.2.md, commit bb23c82)
 * - docs/product/acceptance-criteria.md: AC-024, AC-025, AC-027 (L410-L468)
 * - docs/product/decision-log.md: P02 (L531), PO-2026-11-21-01 (L341-L363)
 * - apps/mobile/src/contracts/types.ts: Activity (L47-L56), Day (L58-L62)
 *
 * Các mục PENDING (chưa tự chốt, không triển khai ngoài phạm vi CONFIRMED):
 * - `date` (Day.date): nguồn và quy tắc ánh xạ ngày — PENDING REVIEW (draft v0.2 L40, L137-L142, L159, L239, L263)
 * - `Activity.id`: quyền cấp phát / nguồn sinh Activity.id cho candidate — PENDING (draft v0.2 L35, L116-L120, L153, L240)
 * - `wrapper` (adapter result envelope): cấu trúc bọc kết quả chính thức — PENDING (draft v0.2 L40, L65-L67, L186, L196, L244, L261)
 * - `dạng reason` / tính bắt buộc của `reason` (REFUSAL & candidate) — PENDING (draft v0.2 mục 8-10: L66, L80-L82, L158, L194-L196, L244)
 */

import type {
  AiAdapterResult,
  AiFailureResult,
  AiRefusalResult,
  CandidateActivity,
  CandidateDay,
} from './types.ts';
import { CANDIDATE_DAY_NUMBER_FIELD } from './types.ts';

export interface ParseModelOutputContext {
  tripDays: number;
}

const STRICT_HHMM_REGEX = /^(?:[01]\d|2[0-3]):[0-5]\d$/;

function isPlainObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function failure(
  errorCode: 'PARSE_ERROR' | 'SCHEMA_MISMATCH',
  message: string,
): AiFailureResult {
  return {
    kind: 'ADAPTER_FAILURE',
    errorCode,
    message,
  };
}

function parseActivity(
  rawActivity: unknown,
  dayIndex: number,
  actIndex: number,
): CandidateActivity | null {
  if (!isPlainObject(rawActivity)) {
    return null;
  }

  const { poiId, name, start, end, description, reason } = rawActivity;

  if (!isNonEmptyString(poiId)) {
    return null;
  }
  if (!isNonEmptyString(name)) {
    return null;
  }
  if (typeof start !== 'string' || !STRICT_HHMM_REGEX.test(start)) {
    return null;
  }
  if (typeof end !== 'string' || !STRICT_HHMM_REGEX.test(end)) {
    return null;
  }
  // tính bắt buộc PENDING theo draft v0.2 mục 8-10
  if (description !== undefined && typeof description !== 'string') {
    return null;
  }
  if (reason !== undefined && typeof reason !== 'string') {
    return null;
  }

  void dayIndex;
  void actIndex;

  const activity: CandidateActivity = {
    poiId,
    name,
    start,
    end,
  };
  if (description !== undefined) {
    activity.description = description;
  }
  if (reason !== undefined) {
    activity.reason = reason;
  }

  return activity;
}

function parseDay(rawDay: unknown, tripDays: number, dayIndex: number): CandidateDay | null {
  if (!isPlainObject(rawDay)) {
    return null;
  }

  const dayNumber = rawDay[CANDIDATE_DAY_NUMBER_FIELD];
  if (
    typeof dayNumber !== 'number' ||
    !Number.isInteger(dayNumber) ||
    dayNumber < 1 ||
    dayNumber > tripDays
  ) {
    return null;
  }

  const rawActivities = rawDay.activities;
  if (!Array.isArray(rawActivities)) {
    return null;
  }

  const activities: CandidateActivity[] = [];
  for (let i = 0; i < rawActivities.length; i += 1) {
    const parsedActivity = parseActivity(rawActivities[i], dayIndex, i);
    if (!parsedActivity) {
      return null;
    }
    activities.push(parsedActivity);
  }

  return {
    [CANDIDATE_DAY_NUMBER_FIELD]: dayNumber,
    activities,
  };
}

/**
 * Kiểm tra hình thức output thô từ model và phân nhánh về 1 trong 3 kết quả:
 * CANDIDATE | REFUSAL | ADAPTER_FAILURE (PARSE_ERROR | SCHEMA_MISMATCH).
 *
 * Nguyên tắc bắt buộc:
 * - Không sửa/vá JSON lỗi rồi coi là hợp lệ.
 * - Không tra catalog, không gán/tạo `Activity.id` hay `poiId`.
 * - Không kết luận tính hợp lệ nghiệp vụ (overlap, start < end, opening hours, budget).
 */
export function parseModelOutput(
  raw: string,
  ctx: ParseModelOutputContext,
): AiAdapterResult {
  if (typeof raw !== 'string' || raw.trim().length === 0) {
    return failure('PARSE_ERROR', 'Model output is empty.');
  }

  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return failure('PARSE_ERROR', 'Model output is not valid JSON.');
  }

  if (!isPlainObject(parsed)) {
    return failure('SCHEMA_MISMATCH', 'Model output root must be a JSON object.');
  }

  if (parsed.kind === 'REFUSAL') {
    if ('candidate' in parsed || 'days' in parsed) {
      return failure(
        'SCHEMA_MISMATCH',
        'REFUSAL output must not include candidate data.',
      );
    }
    // tính bắt buộc PENDING theo draft v0.2 mục 8-10
    if (parsed.reason !== undefined && typeof parsed.reason !== 'string') {
      return failure(
        'SCHEMA_MISMATCH',
        'REFUSAL reason must be a string when provided.',
      );
    }
    const refusal: AiRefusalResult = {
      kind: 'REFUSAL',
    };
    if (parsed.reason !== undefined) {
      refusal.reason = parsed.reason;
    }
    return refusal;
  }

  if ('kind' in parsed && parsed.kind !== undefined) {
    return failure(
      'SCHEMA_MISMATCH',
      'Unexpected kind field in candidate output.',
    );
  }

  if (!Number.isInteger(ctx.tripDays) || ctx.tripDays < 1) {
    return failure(
      'SCHEMA_MISMATCH',
      'Context tripDays must be a positive integer.',
    );
  }

  if (!Array.isArray(parsed.days) || parsed.days.length === 0) {
    return failure(
      'SCHEMA_MISMATCH',
      'Candidate output must include a non-empty days array.',
    );
  }

  const days: CandidateDay[] = [];
  for (let i = 0; i < parsed.days.length; i += 1) {
    const parsedDay = parseDay(parsed.days[i], ctx.tripDays, i);
    if (!parsedDay) {
      return failure(
        'SCHEMA_MISMATCH',
        `Invalid day entry at days[${i}].`,
      );
    }
    days.push(parsedDay);
  }

  return {
    kind: 'CANDIDATE',
    candidate: { days },
  };
}

export const parseCandidateItinerary = parseModelOutput;
