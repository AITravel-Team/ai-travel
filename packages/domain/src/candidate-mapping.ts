import type { CandidateActivity, CandidateItinerary } from './ai';
import { addDays, isIsoDate, type Activity, type Day, type TripInput } from './core';

export type CandidateDayProjectionErrorCode =
  | 'INVALID_CANDIDATE'
  | 'INVALID_START_DATE'
  | 'INVALID_TRIP_DAYS'
  | 'INVALID_DAY_NUMBER'
  | 'EXTRA_DAY'
  | 'DUPLICATE_DAY'
  | 'MISSING_DAY'
  | 'DATE_OUT_OF_RANGE';

export type CandidateDayProjectionResult =
  | { ok: true; days: Day[] }
  | {
      ok: false;
      code: CandidateDayProjectionErrorCode;
      message: string;
      /** Best-effort projected days for downstream hard validation diagnostics when shape is iterable. */
      fallbackDays: Day[];
    };

/**
 * Pure Domain projection of AI Candidate `days[]` into stably ordered `Day[]` objects
 * with 1-based `dayIndex = dayNumber` and calendar-day `date = addDays(startDate, dayNumber - 1)`.
 * Orchestration concerns (catalog enrichment, UUID generation) stay in `mapActivity`.
 */
export function mapCandidateDaysToDomain(
  candidate: CandidateItinerary | null | undefined,
  input: Pick<TripInput, 'startDate' | 'numberOfDays'>,
  mapActivity: (activity: CandidateActivity, dayNumber: number, activityIndex: number) => Activity,
): CandidateDayProjectionResult {
  const validStartDate = isIsoDate(input?.startDate);
  const validTripDays = Number.isInteger(input?.numberOfDays) && input.numberOfDays >= 1 && input.numberOfDays <= 3;

  const projectUnsafe = (rawDays: unknown): Day[] => {
    if (!Array.isArray(rawDays)) return [];
    return rawDays.map((rawDay) => {
      const dayNum = typeof (rawDay as { dayNumber?: unknown })?.dayNumber === 'number'
        ? (rawDay as { dayNumber: number }).dayNumber
        : 0;
      let date = '';
      if (validStartDate && Number.isInteger(dayNum) && dayNum >= 1 && dayNum <= 366) {
        try {
          const computed = addDays(input.startDate, dayNum - 1);
          date = isIsoDate(computed) ? computed : '';
        } catch {
          date = '';
        }
      }
      const rawActivities = Array.isArray((rawDay as { activities?: unknown })?.activities)
        ? ((rawDay as { activities: CandidateActivity[] }).activities)
        : [];
      return {
        dayIndex: dayNum,
        date,
        activities: rawActivities.map((a, idx) => mapActivity(a, dayNum, idx)),
      };
    });
  };

  if (!candidate || !Array.isArray(candidate.days) || candidate.days.length === 0) {
    return {
      ok: false,
      code: 'INVALID_CANDIDATE',
      message: 'Candidate must include a non-empty days array.',
      fallbackDays: [],
    };
  }
  if (!validStartDate) {
    return {
      ok: false,
      code: 'INVALID_START_DATE',
      message: 'Trip startDate must be a valid YYYY-MM-DD calendar date.',
      fallbackDays: projectUnsafe(candidate.days),
    };
  }
  if (!validTripDays) {
    return {
      ok: false,
      code: 'INVALID_TRIP_DAYS',
      message: 'Trip numberOfDays must be within MVP range 1..3.',
      fallbackDays: projectUnsafe(candidate.days),
    };
  }

  const seen = new Set<number>();
  for (const day of candidate.days) {
    if (!day || typeof day !== 'object' || !Array.isArray(day.activities)) {
      return {
        ok: false,
        code: 'INVALID_CANDIDATE',
        message: 'Each candidate day must contain an activities array.',
        fallbackDays: projectUnsafe(candidate.days),
      };
    }
    if (!Number.isInteger(day.dayNumber) || day.dayNumber < 1) {
      return {
        ok: false,
        code: 'INVALID_DAY_NUMBER',
        message: `Invalid dayNumber: ${String(day.dayNumber)}.`,
        fallbackDays: projectUnsafe(candidate.days),
      };
    }
    if (day.dayNumber > input.numberOfDays) {
      return {
        ok: false,
        code: 'EXTRA_DAY',
        message: `dayNumber ${day.dayNumber} exceeds tripDays (${input.numberOfDays}).`,
        fallbackDays: projectUnsafe(candidate.days),
      };
    }
    if (seen.has(day.dayNumber)) {
      return {
        ok: false,
        code: 'DUPLICATE_DAY',
        message: `Duplicate dayNumber ${day.dayNumber} in candidate days.`,
        fallbackDays: projectUnsafe(candidate.days),
      };
    }
    seen.add(day.dayNumber);
  }

  for (let dayNum = 1; dayNum <= input.numberOfDays; dayNum += 1) {
    if (!seen.has(dayNum)) {
      return {
        ok: false,
        code: 'MISSING_DAY',
        message: `Missing dayNumber ${dayNum} for ${input.numberOfDays}-day trip.`,
        fallbackDays: projectUnsafe(candidate.days),
      };
    }
  }

  const ordered = [...candidate.days].sort((a, b) => a.dayNumber - b.dayNumber);
  const projectedDays: Day[] = [];
  for (const d of ordered) {
    let date: string;
    try {
      date = addDays(input.startDate, d.dayNumber - 1);
    } catch {
      return {
        ok: false,
        code: 'DATE_OUT_OF_RANGE',
        message: `Projected date for dayNumber ${d.dayNumber} is out of calendar range.`,
        fallbackDays: projectUnsafe(candidate.days),
      };
    }
    if (!isIsoDate(date)) {
      return {
        ok: false,
        code: 'DATE_OUT_OF_RANGE',
        message: `Projected date ${date} is not a valid YYYY-MM-DD calendar date.`,
        fallbackDays: projectUnsafe(candidate.days),
      };
    }
    projectedDays.push({
      dayIndex: d.dayNumber,
      date,
      activities: d.activities.map((a, idx) => mapActivity(a, d.dayNumber, idx)),
    });
  }

  return { ok: true, days: projectedDays };
}
