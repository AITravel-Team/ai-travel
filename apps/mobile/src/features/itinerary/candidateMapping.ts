import type {
  Activity,
  CandidateMappingInput,
  Day,
  TripInput,
} from '../../contracts/types.ts';
import { addCalendarDays, isValidCalendarDate } from './calendarDate.ts';

export type CandidateMappingErrorCode =
  | 'INVALID_CANDIDATE'
  | 'INVALID_START_DATE'
  | 'INVALID_TRIP_LENGTH'
  | 'DATE_OUT_OF_RANGE'
  | 'INVALID_DAY_NUMBER'
  | 'MISSING_DAY'
  | 'DUPLICATE_DAY'
  | 'OUT_OF_RANGE_DAY'
  | 'INVALID_ACTIVITY'
  | 'INVALID_ACTIVITY_ID';

export type CandidateMappingResult =
  | { ok: true; days: Day[] }
  | { ok: false; code: CandidateMappingErrorCode; message: string };

export function mapCandidateToDomain(
  candidate: CandidateMappingInput,
  input: TripInput,
  createActivityId: (dayNumber: number, activityIndex: number) => string,
): CandidateMappingResult {
  if (!candidate || !Array.isArray(candidate.days)) {
    return {
      ok: false,
      code: 'INVALID_CANDIDATE',
      message: 'Candidate phải có danh sách days hợp lệ.',
    };
  }

  if (!isValidCalendarDate(input.startDate)) {
    return {
      ok: false,
      code: 'INVALID_START_DATE',
      message: 'Ngày bắt đầu chuyến đi không hợp lệ.',
    };
  }
  if (!Number.isInteger(input.numberOfDays) || input.numberOfDays < 1 || input.numberOfDays > 3) {
    return {
      ok: false,
      code: 'INVALID_TRIP_LENGTH',
      message: 'Số ngày chuyến đi phải nằm trong phạm vi 1–3.',
    };
  }

  const dayNumbers: number[] = [];
  for (const day of candidate.days) {
    if (!day || typeof day !== 'object' || !Array.isArray(day.activities)) {
      return {
        ok: false,
        code: 'INVALID_CANDIDATE',
        message: 'Mỗi ngày Candidate phải có danh sách activities hợp lệ.',
      };
    }
    dayNumbers.push(day.dayNumber);
  }
  for (const dayNumber of dayNumbers) {
    if (!Number.isInteger(dayNumber) || dayNumber < 1) {
      return {
        ok: false,
        code: 'INVALID_DAY_NUMBER',
        message: 'dayNumber phải là số nguyên bắt đầu từ 1.',
      };
    }
    if (dayNumber > input.numberOfDays) {
      return {
        ok: false,
        code: 'OUT_OF_RANGE_DAY',
        message: `dayNumber ${dayNumber} vượt quá số ngày của chuyến đi.`,
      };
    }
  }

  if (new Set(dayNumbers).size !== dayNumbers.length) {
    return {
      ok: false,
      code: 'DUPLICATE_DAY',
      message: 'Danh sách ngày không được trùng dayNumber.',
    };
  }

  for (let dayNumber = 1; dayNumber <= input.numberOfDays; dayNumber += 1) {
    if (!dayNumbers.includes(dayNumber)) {
      return {
        ok: false,
        code: 'MISSING_DAY',
        message: `Thiếu ngày ${dayNumber} trong danh sách Candidate.`,
      };
    }
  }

  const orderedDays = [...candidate.days].sort((a, b) => a.dayNumber - b.dayNumber);
  const days: Day[] = [];
  const activityIds = new Set<string>();

  for (const candidateDay of orderedDays) {
    const activities: Activity[] = [];
    for (let activityIndex = 0; activityIndex < candidateDay.activities.length; activityIndex += 1) {
      const candidateActivity = candidateDay.activities[activityIndex]!;
      if (
        !candidateActivity ||
        typeof candidateActivity !== 'object' ||
        typeof candidateActivity.name !== 'string' ||
        candidateActivity.name.trim().length === 0 ||
        typeof candidateActivity.poiId !== 'string' ||
        candidateActivity.poiId.trim().length === 0 ||
        (candidateActivity.start !== null && typeof candidateActivity.start !== 'string') ||
        (candidateActivity.end !== null && typeof candidateActivity.end !== 'string')
      ) {
        return {
          ok: false,
          code: 'INVALID_ACTIVITY',
          message: `Hoạt động ở ngày ${candidateDay.dayNumber} thiếu name hoặc poiId hợp lệ.`,
        };
      }

      const activityId = createActivityId(candidateDay.dayNumber, activityIndex);
      if (typeof activityId !== 'string' || activityId.trim().length === 0 || activityIds.has(activityId)) {
        return {
          ok: false,
          code: 'INVALID_ACTIVITY_ID',
          message: 'Activity ID phải không rỗng và không được trùng.',
        };
      }
      activityIds.add(activityId);

      activities.push({
        id: activityId,
        name: candidateActivity.name,
        poiId: candidateActivity.poiId,
        start: candidateActivity.start,
        end: candidateActivity.end,
        duration: null,
        travelEstimate: null,
        priceEstimate: null,
      });
    }

    const date = addCalendarDays(input.startDate, candidateDay.dayNumber - 1);
    if (!isValidCalendarDate(date)) {
      return {
        ok: false,
        code: 'DATE_OUT_OF_RANGE',
        message: `Ngày ${candidateDay.dayNumber} nằm ngoài phạm vi YYYY-MM-DD.`,
      };
    }

    days.push({
      dayIndex: candidateDay.dayNumber,
      date,
      activities,
    });
  }

  return { ok: true, days };
}
