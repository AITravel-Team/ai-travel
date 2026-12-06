/**
 * Week 4 QA date helper for browser/E2E and form harness alignment (W4-10 / M10).
 *
 * Historical Week 2 E2E scripts hardcoded dates ('28/11/2026', '2026-11-28', '2026-12-01'),
 * which fail TripInput validation (`date-in-past`) once destination clock advances past them.
 * This pure helper computes valid destination dates in `Asia/Ho_Chi_Minh` without modifying
 * application contracts, source files, or undocumented upper date boundaries (AC-018 pending).
 */

export const DESTINATION_TIME_ZONE = 'Asia/Ho_Chi_Minh';

export function isCalendarDateIso(value) {
  if (typeof value !== 'string') return false;
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  if (year < 1) return false;

  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function getDestinationTodayIso(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: DESTINATION_TIME_ZONE,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(now);
}

export function addUtcDaysIso(isoDate, offsetDays = 0) {
  if (!isCalendarDateIso(isoDate)) {
    throw new Error(`Invalid ISO calendar date: ${String(isoDate)}`);
  }
  if (!Number.isSafeInteger(offsetDays)) {
    throw new Error(`offsetDays must be a safe integer, received: ${String(offsetDays)}`);
  }

  const [year, month, day] = isoDate.split('-').map(Number);
  const utc = new Date(Date.UTC(year, month - 1, day));
  utc.setUTCDate(utc.getUTCDate() + offsetDays);
  return utc.toISOString().slice(0, 10);
}

export function formatDdMmYyyy(isoDate) {
  if (!isCalendarDateIso(isoDate)) {
    throw new Error(`Invalid ISO calendar date: ${String(isoDate)}`);
  }
  const [year, month, day] = isoDate.split('-');
  return `${day}/${month}/${year}`;
}

export function resolveQaTripDate(options = {}) {
  const { envDateIso, now = new Date(), offsetDays = 0 } = options;

  let isoDate;
  if (envDateIso !== undefined && String(envDateIso).trim().length > 0) {
    const candidate = String(envDateIso).trim();
    if (!isCalendarDateIso(candidate)) {
      throw new Error(`QA_TRIP_DATE_ISO must be YYYY-MM-DD, received: ${candidate}`);
    }
    isoDate = candidate;
  } else {
    isoDate = addUtcDaysIso(getDestinationTodayIso(now), offsetDays);
  }

  return {
    isoDate,
    displayDateDdMmYyyy: formatDdMmYyyy(isoDate),
    openSavedButtonLabel: `Mở lịch trình ${isoDate}`,
  };
}
