/** PO-2026-12-04-01; FR-007/010/013/019/023. Pure shared rules, no secrets or IO. */
export type Severity = 'hard' | 'soft';
export type ValidationStatus = 'ready' | 'soft-warning' | 'hard' | 'unknown' | 'error';
export interface Finding {
  code: string;
  severity: Severity;
  message: string;
  activityIds: string[];
}
/** Unknown/error is a required-check result, never a Conflict severity. */
export interface RequiredCheckResult {
  code: string;
  status: 'unknown' | 'error';
  message: string;
  activityIds: string[];
}
export interface ValidationSummary {
  status: ValidationStatus;
  conflicts: Finding[];
  requiredChecks: RequiredCheckResult[];
  costLedger: CostLedger;
}
export interface TripInput {
  region: string;
  startDate: string;
  numberOfDays: 1 | 2 | 3;
  travelerCount: number;
  budget: {
    rawAmount: string;
    basis: 'person' | 'group';
    currency: 'VND';
    groupTotalVnd: number;
    coverage?: string;
  };
  optionalPreferences?: string[];
  transport?: string;
  startAnchor?: string;
}
export interface Activity {
  id: string;
  poiId: string;
  name: string;
  start: string | null;
  end: string | null;
  duration: number | null;
  travelEstimate: number | null;
  priceEstimate: number | null;
}
export interface Day {
  dayIndex: number;
  date: string;
  activities: Activity[];
}
export interface Itinerary {
  // Server-assigned fallback-sample-* IDs retain sample origin across save/reopen/edit.
  id: string;
  inputSnapshot: TripInput;
  days: Day[];
}
export interface PendingChange {
  targetId: string;
  before: unknown;
  after: unknown;
}
export interface Draft {
  id: string;
  revision: number;
  baseItineraryId: string;
  pendingChanges: PendingChange[];
  proposedDays: Day[];
}
export type SaveStatus = 'unsaved' | 'saving' | 'saved' | 'read-error' | 'write-error';
/** Wire/storage schema stays 0.2. Unknown stored versions are rejected by repository, not migrated. */
export interface LocalRecord {
  schemaVersion: string;
  itinerary: Itinerary;
  title?: string;
  savedAt: string;
  saveStatus: SaveStatus;
}
export interface Evidence {
  status: 'verified' | 'estimated' | 'unknown';
  source: string;
  checkedAt: string;
  validUntil: string;
}
export interface OpeningInterval {
  start: number;
  end: number;
  endDayOffset: 0 | 1;
}
export interface OpeningHours {
  timezone: 'Asia/Ho_Chi_Minh';
  weekly: Record<string, OpeningInterval[]>;
  exceptions: Record<string, OpeningInterval[]>;
  evidence: Evidence;
}
export interface CostItem {
  id: string;
  lowVnd: number;
  highVnd: number;
  basis: 'person' | 'group' | 'item';
  quantity?: number;
  maxGroupSize?: number;
  evidence: Evidence;
}
export interface CatalogPoi {
  id: string;
  name: string;
  region: string;
  tags: string[];
  coordinates: { lat: number; lng: number } | null;
  durationMinutes: number | null;
  durationEvidence: Evidence | null;
  hours: OpeningHours | null;
  costItems: CostItem[];
  costCoverage: {
    complete: boolean;
    included: string[];
    excluded: string[];
    unknown: string[];
    evidence: Evidence;
  };
  provenance: {
    source: string;
    rights: string;
    rightsStatus: 'approved' | 'pending';
    reviewedBy: string;
  };
}
export interface LedgerLine {
  activityId: string;
  itemId: string;
  lowVnd: number;
  highVnd: number;
  basis: CostItem['basis'];
  quantity: number;
  source: string;
  checkedAt: string;
}
export interface CostLedger {
  currency: 'VND';
  lines: LedgerLine[];
  knownLowVnd: number;
  knownHighVnd: number;
  totalLowVnd: number | null;
  totalHighVnd: number | null;
  complete: boolean;
  unknownActivityIds: string[];
  coverage: { included: string[]; excluded: string[]; unknown: string[] };
}
export interface Target {
  targetKind: 'initial-proposal' | 'draft';
  targetId: string;
  revision: number;
  snapshotHash: string;
  datasetVersion: string;
  baseItineraryId?: string;
}
export interface ValidationResult extends Target, ValidationSummary {
  checkId: string;
}
export interface ProposalRequest {
  requestId: string;
  datasetVersion: string;
  tripInput: TripInput;
}
export interface CheckRequest extends Target {
  requestId: string;
  itinerary: Itinerary;
}
export type ProposalResponse =
  | { requestId: string; outcome: 'refusal'; reason: string }
  | { requestId: string; outcome: 'blocked'; datasetVersion: string; validation: ValidationSummary }
  | { requestId: string; outcome: 'proposal'; itinerary: Itinerary; validation: ValidationResult };
export interface Acknowledgment extends Target {
  checkId: string;
}

export function isRecord(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === 'object' && !Array.isArray(v);
}
export function canonicalJson(value: unknown): string {
  if (value === null || typeof value === 'string' || typeof value === 'boolean')
    return JSON.stringify(value);
  if (typeof value === 'number' && Number.isFinite(value)) return JSON.stringify(value);
  if (Array.isArray(value)) return '[' + value.map(canonicalJson).join(',') + ']';
  if (isRecord(value))
    return (
      '{' +
      Object.keys(value)
        .sort()
        .filter((k) => value[k] !== undefined)
        .map((k) => JSON.stringify(k) + ':' + canonicalJson(value[k]))
        .join(',') +
      '}'
    );
  throw new Error('NON_JSON_VALUE');
}
export function isIsoDate(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value) || value.startsWith('0000-')) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === value;
}
export function addDays(date: string, offset: number): string {
  if (!isIsoDate(date)) throw new Error('INVALID_DATE');
  return new Date(Date.parse(date + 'T00:00:00Z') + offset * 86400000).toISOString().slice(0, 10);
}
export function minutes(value: unknown): number | null {
  if (typeof value !== 'string' || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return null;
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
}
export function validTripInput(v: unknown): v is TripInput {
  if (!isRecord(v) || !['Đà Nẵng', 'Hội An', 'Đà Nẵng – Hội An', 'Đà Nẵng - Hội An'].includes(String(v.region)))
    return false;
  const b = v.budget;
  return (
    isIsoDate(v.startDate) &&
    [1, 2, 3].includes(v.numberOfDays as number) &&
    isIsoDate(addDays(v.startDate as string, Number(v.numberOfDays) - 1)) &&
    Number.isSafeInteger(v.travelerCount) &&
    Number(v.travelerCount) >= 1 &&
    Number(v.travelerCount) <= 10 &&
    isRecord(b) &&
    typeof b.rawAmount === 'string' &&
    /^\d+$/.test(b.rawAmount) &&
    Number.isSafeInteger(Number(b.rawAmount)) &&
    Number(b.rawAmount) > 0 &&
    ['person', 'group'].includes(String(b.basis)) &&
    b.currency === 'VND' &&
    Number.isSafeInteger(b.groupTotalVnd) &&
    Number(b.groupTotalVnd) > 0 &&
    (b.coverage === undefined || (typeof b.coverage === 'string' && b.coverage.length <= 500)) &&
    (v.optionalPreferences === undefined ||
      (Array.isArray(v.optionalPreferences) &&
        v.optionalPreferences.length <= 10 &&
        v.optionalPreferences.every((x) => typeof x === 'string' && x.length <= 100))) &&
    (v.transport === undefined || (typeof v.transport === 'string' && v.transport.length <= 100)) &&
    (v.startAnchor === undefined ||
      (typeof v.startAnchor === 'string' && v.startAnchor.length <= 200))
  );
}
export function isEvidenceCurrent(v: Evidence | null, now: number): boolean {
  return (
    !!v &&
    v.status === 'verified' &&
    !!v.source.trim() &&
    Number.isFinite(Date.parse(v.checkedAt)) &&
    Date.parse(v.checkedAt) <= now &&
    Number.isFinite(Date.parse(v.validUntil)) &&
    Date.parse(v.validUntil) > now
  );
}
export function isPlanningEvidenceCurrent(v: Evidence | null, now: number): boolean {
  return isEvidenceCurrent(v, now) || (
    !!v && v.status === 'estimated' && v.source.startsWith('https://') &&
    Number.isFinite(Date.parse(v.checkedAt)) && Date.parse(v.checkedAt) <= now &&
    Number.isFinite(Date.parse(v.validUntil)) && Date.parse(v.validUntil) > now
  );
}
export function statusFor(
  findings: Finding[],
  requiredChecks: RequiredCheckResult[] = [],
): ValidationStatus {
  if (requiredChecks.some((x) => x.status === 'error')) return 'error';
  if (findings.some((x) => x.severity === 'hard')) return 'hard';
  if (requiredChecks.some((x) => x.status === 'unknown')) return 'unknown';
  return findings.length ? 'soft-warning' : 'ready';
}
function intervalsFor(hours: OpeningHours, date: string): OpeningInterval[] | null {
  if (Object.hasOwn(hours.exceptions, date)) return hours.exceptions[date] ?? null;
  const weekday = new Date(date + 'T00:00:00Z').getUTCDay() || 7;
  return hours.weekly[String(weekday)] ?? null;
}
function openAt(hours: OpeningHours, date: string, start: number, end: number): boolean | null {
  if (Object.hasOwn(hours.exceptions, date) && hours.exceptions[date]?.length === 0) return false;
  const current = intervalsFor(hours, date),
    previous = intervalsFor(hours, addDays(date, -1));
  const includes = (rows: OpeningInterval[], shift: number) =>
    rows.some((i) => start >= i.start + shift && end <= i.end + i.endDayOffset * 1440 + shift);
  if (current && includes(current, 0)) return true;
  if (
    previous &&
    includes(
      previous.filter((i) => i.endDayOffset === 1),
      -1440,
    )
  )
    return true;
  // Missing current or previous hours cannot prove closed around an overnight boundary.
  return current === null || previous === null ? null : false;
}

/** Recomputes trusted facts; candidate duration/prices/status are never authoritative. */
export function validateItinerary(
  itinerary: Itinerary,
  catalog: readonly CatalogPoi[],
  now = Date.now(),
): ValidationSummary {
  const conflicts: Finding[] = [],
    requiredChecks: RequiredCheckResult[] = [],
    lines: LedgerLine[] = [],
    unknown = new Set<string>();
  const report = (code: string, result: Severity | 'unknown' | 'error', ids: string[] = []) => {
    if (result === 'unknown' || result === 'error')
      requiredChecks.push({ code, status: result, message: code, activityIds: ids });
    else conflicts.push({ code, severity: result, message: code, activityIds: ids });
  };
  const costLedger: CostLedger = {
    currency: 'VND',
    lines,
    knownLowVnd: 0,
    knownHighVnd: 0,
    totalLowVnd: null,
    totalHighVnd: null,
    complete: false,
    unknownActivityIds: [],
    coverage: { included: [], excluded: [], unknown: [] },
  };
  if (itinerary.id.startsWith('fallback-sample-')) conflicts.push({
    code: 'SAMPLE_ITINERARY', severity: 'soft', activityIds: [],
    message: 'Lịch trình dự phòng — sắp xếp bằng thuật toán, không phải kết quả AI. Hãy xem lại giờ, chi phí và khả năng di chuyển trước khi sử dụng.',
  });
  if (!validTripInput(itinerary.inputSnapshot)) report('INPUT_INVALID', 'hard');
  if (itinerary.days.length !== itinerary.inputSnapshot.numberOfDays)
    report('DAY_COUNT_INVALID', 'hard');
  const seenDays = new Set<number>(),
    seenActivities = new Set<string>();
  for (const day of itinerary.days) {
    const validIndex =
      Number.isInteger(day.dayIndex) &&
      day.dayIndex >= 1 &&
      day.dayIndex <= itinerary.inputSnapshot.numberOfDays;
    if (
      !validIndex ||
      day.dayIndex < 1 ||
      day.dayIndex > itinerary.inputSnapshot.numberOfDays ||
      seenDays.has(day.dayIndex)
    )
      report('DAY_INDEX_INVALID', 'hard');
    seenDays.add(day.dayIndex);
    if (
      !isIsoDate(itinerary.inputSnapshot.startDate) ||
      !validIndex ||
      day.date !== addDays(itinerary.inputSnapshot.startDate, day.dayIndex - 1)
    )
      report('DAY_DATE_INVALID', 'hard');
    if (!day.activities.length) report('EMPTY_DAY', 'hard');
    const ranges: { start: number; end: number; id: string }[] = [];
    for (const a of day.activities) {
      if (!a.id || seenActivities.has(a.id)) report('ACTIVITY_ID_INVALID', 'hard', [a.id]);
      seenActivities.add(a.id);
      if (!a.name.trim()) report('ACTIVITY_NAME_REQUIRED', 'hard', [a.id]);
      const poi = catalog.find((p) => p.id === a.poiId);
      if (!poi) {
        report('FOREIGN_POI_ID', 'hard', [a.id]);
        unknown.add(a.id);
        continue;
      }
      const estimated = [
        poi.durationEvidence, poi.hours?.evidence, poi.costCoverage.evidence,
        ...poi.costItems.map(i => i.evidence),
      ].some(e => e?.status === 'estimated');
      if (estimated) {
        conflicts.push({
          code: 'ESTIMATED_PLANNING_DATA', severity: 'soft', activityIds: [a.id],
          message: 'Giờ tham quan, thời lượng và chi phí là ước lượng; cần xác nhận trước khi đi.',
        });
        if (poi.costCoverage.excluded.length) conflicts.push({
          code: 'PARTIAL_BUDGET_ESTIMATE', severity: 'soft', activityIds: [a.id],
          message: 'Dự toán chỉ gồm tham quan; chưa tính ăn uống, lưu trú, di chuyển và dịch vụ tùy chọn.',
        });
        if (poi.tags.includes('ISLAND_ACCESS_REQUIRES_CONFIRMATION')) conflicts.push({
          code: 'ACCESS_CONFIRMATION_REQUIRED', severity: 'soft', activityIds: [a.id],
          message: 'Điểm đảo cần xác nhận tàu, thời tiết và khả năng tiếp cận trước khi đi.',
        });
      }
      for (const field of ['included', 'excluded', 'unknown'] as const) {
        for (const label of poi.costCoverage[field]) {
          const description = `${poi.name}: ${label}`;
          if (!costLedger.coverage[field].includes(description))
            costLedger.coverage[field].push(description);
        }
      }
      const start = minutes(a.start),
        end = minutes(a.end);
      if (start === null || end === null || start >= end) report('TIME_INVALID', 'hard', [a.id]);
      else {
        ranges.push({ start, end, id: a.id });
        if (!isPlanningEvidenceCurrent(poi.durationEvidence, now) || poi.durationMinutes === null)
          report('DURATION_UNKNOWN', 'unknown', [a.id]);
        else if (end - start < poi.durationMinutes) report('VISIT_TOO_SHORT', 'hard', [a.id]);
        if (!poi.hours || !isPlanningEvidenceCurrent(poi.hours.evidence, now) || !isIsoDate(day.date))
          report('OPENING_UNKNOWN', 'unknown', [a.id]);
        else {
          const opened = openAt(poi.hours, day.date, start, end);
          if (opened === null) report('OPENING_UNKNOWN', 'unknown', [a.id]);
          else if (!opened) report('OUTSIDE_OPENING_HOURS', 'hard', [a.id]);
        }
      }
      if (
        !poi.costCoverage.complete ||
        poi.costCoverage.unknown.length ||
        (poi.costCoverage.excluded.length > 0 && poi.costCoverage.evidence.status !== 'estimated') ||
        !isPlanningEvidenceCurrent(poi.costCoverage.evidence, now) ||
        !poi.costItems.length
      )
        unknown.add(a.id);
      for (const item of poi.costItems) {
        const qty =
          item.basis === 'person'
            ? itinerary.inputSnapshot.travelerCount
            : item.basis === 'group' &&
                item.maxGroupSize !== undefined &&
                itinerary.inputSnapshot.travelerCount <= item.maxGroupSize
              ? 1
              : item.basis === 'item'
                ? item.quantity
                : undefined;
        if (
          !isPlanningEvidenceCurrent(item.evidence, now) ||
          !Number.isSafeInteger(qty) ||
          !qty ||
          qty < 1 ||
          !Number.isSafeInteger(item.lowVnd) ||
          !Number.isSafeInteger(item.highVnd) ||
          item.lowVnd < 0 ||
          item.highVnd < item.lowVnd ||
          !Number.isSafeInteger(item.highVnd * qty)
        ) {
          unknown.add(a.id);
          continue;
        }
        lines.push({
          activityId: a.id,
          itemId: item.id,
          lowVnd: item.lowVnd * qty,
          highVnd: item.highVnd * qty,
          basis: item.basis,
          quantity: qty,
          source: item.evidence.source,
          checkedAt: item.evidence.checkedAt,
        });
      }
    }
    ranges.sort((a, b) => a.start - b.start);
    for (let i = 0; i < ranges.length; i++)
      for (let j = i + 1; j < ranges.length; j++) {
        if (ranges[j]!.start < ranges[i]!.end)
          report('TIME_OVERLAP', 'hard', [ranges[i]!.id, ranges[j]!.id]);
      }
  }
  costLedger.knownLowVnd = lines.reduce((sum, x) => sum + x.lowVnd, 0);
  costLedger.knownHighVnd = lines.reduce((sum, x) => sum + x.highVnd, 0);
  if (!Number.isSafeInteger(costLedger.knownHighVnd)) {
    report('COST_OVERFLOW', 'error');
  }
  costLedger.unknownActivityIds = [...unknown];
  costLedger.complete = !unknown.size && Number.isSafeInteger(costLedger.knownHighVnd);
  if (costLedger.complete) {
    costLedger.totalLowVnd = costLedger.knownLowVnd;
    costLedger.totalHighVnd = costLedger.knownHighVnd;
    if (costLedger.totalHighVnd > itinerary.inputSnapshot.budget.groupTotalVnd)
      report('BUDGET_EXCEEDED', 'soft');
  } else report('REQUIRED_COST_UNKNOWN', 'unknown', [...unknown]);
  return { conflicts, requiredChecks, status: statusFor(conflicts, requiredChecks), costLedger };
}
/** Presentation classification only; existing soft policy remains high estimate > input budget. */
export function budgetState(
  ledger: CostLedger,
  groupTotalVnd: number,
): 'unknown' | 'within' | 'risk' | 'over' {
  if (!ledger.complete || ledger.totalLowVnd === null || ledger.totalHighVnd === null)
    return 'unknown';
  if (ledger.totalLowVnd > groupTotalVnd) return 'over';
  return ledger.totalHighVnd > groupTotalVnd ? 'risk' : 'within';
}
export function sameTarget(a: Target, b: Target): boolean {
  return (
    a.targetKind === b.targetKind &&
    a.targetId === b.targetId &&
    a.revision === b.revision &&
    a.snapshotHash === b.snapshotHash &&
    a.datasetVersion === b.datasetVersion &&
    a.baseItineraryId === b.baseItineraryId
  );
}
export function canAccept(
  target: Target,
  check: ValidationResult | null,
  ack: Acknowledgment | null,
): boolean {
  if (!check || !sameTarget(target, check) || !check.checkId) return false;
  if (
    !check.costLedger.complete ||
    check.costLedger.totalHighVnd === null ||
    !Number.isSafeInteger(check.costLedger.totalHighVnd)
  )
    return false;
  if (
    !Array.isArray(check.requiredChecks) ||
    check.requiredChecks.length > 0 ||
    statusFor(check.conflicts, check.requiredChecks) !== check.status ||
    check.conflicts.some((x) => x.severity !== 'soft')
  )
    return false;
  if (check.status === 'ready') return true;
  return (
    check.status === 'soft-warning' &&
    !!ack &&
    sameTarget(target, ack) &&
    ack.checkId === check.checkId
  );
}
