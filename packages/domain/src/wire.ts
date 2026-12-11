import {
  isRecord,
  validTripInput,
  addDays,
  minutes,
  type Itinerary,
  type Target,
  type TripInput,
  statusFor,
  type ValidationSummary,
  type ValidationResult,
  type ProposalResponse,
} from './core';

function nonNegative(v: unknown): v is number {
  return Number.isSafeInteger(v) && Number(v) >= 0;
}
function strings(v: unknown): v is string[] {
  return Array.isArray(v) && v.every((x) => typeof x === 'string');
}
export function validationSummaryValid(v: unknown): v is ValidationSummary {
  if (
    !isRecord(v) ||
    !Array.isArray(v.conflicts) ||
    !Array.isArray(v.requiredChecks) ||
    !v.conflicts.every(
      (c) =>
        isRecord(c) &&
        ['hard', 'soft'].includes(String(c.severity)) &&
        typeof c.code === 'string' &&
        typeof c.message === 'string' &&
        strings(c.activityIds),
    ) ||
    !v.requiredChecks.every(
      (c) =>
        isRecord(c) &&
        ['unknown', 'error'].includes(String(c.status)) &&
        typeof c.code === 'string' &&
        typeof c.message === 'string' &&
        strings(c.activityIds),
    )
  )
    return false;
  const ledger = v.costLedger;
  if (
    !isRecord(ledger) ||
    ledger.currency !== 'VND' ||
    typeof ledger.complete !== 'boolean' ||
    !strings(ledger.unknownActivityIds) ||
    !Array.isArray(ledger.lines) ||
    !nonNegative(ledger.knownLowVnd) ||
    !nonNegative(ledger.knownHighVnd) ||
    ledger.knownHighVnd < ledger.knownLowVnd ||
    !isRecord(ledger.coverage) ||
    !['included', 'excluded', 'unknown'].every((k) =>
      strings((ledger.coverage as Record<string, unknown>)[k]),
    ) ||
    !ledger.lines.every(
      (l) =>
        isRecord(l) &&
        typeof l.activityId === 'string' &&
        typeof l.itemId === 'string' &&
        ['person', 'group', 'item'].includes(String(l.basis)) &&
        Number.isSafeInteger(l.quantity) &&
        Number(l.quantity) >= 1 &&
        typeof l.source === 'string' &&
        /^https:\/\//.test(l.source) &&
        typeof l.checkedAt === 'string' &&
        Number.isFinite(Date.parse(l.checkedAt)) &&
        nonNegative(l.lowVnd) &&
        nonNegative(l.highVnd) &&
        l.highVnd >= l.lowVnd,
    )
  )
    return false;
  const lines = ledger.lines as { lowVnd: number; highVnd: number }[];
  if (
    lines.reduce((n, l) => n + l.lowVnd, 0) !== ledger.knownLowVnd ||
    lines.reduce((n, l) => n + l.highVnd, 0) !== ledger.knownHighVnd
  )
    return false;
  if (
    ledger.complete
      ? ledger.unknownActivityIds.length !== 0 ||
        ledger.totalLowVnd !== ledger.knownLowVnd ||
        ledger.totalHighVnd !== ledger.knownHighVnd
      : ledger.totalLowVnd !== null || ledger.totalHighVnd !== null
  )
    return false;
  const typed = v as unknown as ValidationSummary;
  return (
    typed.status === statusFor(typed.conflicts, typed.requiredChecks) &&
    (!['ready', 'soft-warning'].includes(typed.status) || ledger.complete)
  );
}
export function validationResultValid(v: unknown): v is ValidationResult {
  return (
    validationSummaryValid(v) &&
    isRecord(v) &&
    ['initial-proposal', 'draft'].includes(String(v.targetKind)) &&
    typeof v.targetId === 'string' &&
    !!v.targetId &&
    typeof v.checkId === 'string' &&
    !!v.checkId &&
    Number.isSafeInteger(v.revision) &&
    Number(v.revision) >= 1 &&
    typeof v.snapshotHash === 'string' &&
    /^[a-f0-9]{64}$/.test(v.snapshotHash) &&
    typeof v.datasetVersion === 'string' &&
    !!v.datasetVersion &&
    (v.targetKind === 'draft'
      ? typeof v.baseItineraryId === 'string' && !!v.baseItineraryId
      : v.baseItineraryId === undefined)
  );
}
const COST_ONLY_UNKNOWN_CODES = new Set([
  'REQUIRED_COST_UNKNOWN',
  'MEAL_COST_UNKNOWN',
  'LOCAL_TRANSPORT_COST_UNKNOWN',
  'MEAL_COVERAGE_OVERLAP_UNKNOWN',
  'TRANSPORT_COVERAGE_OVERLAP_UNKNOWN',
]);

export function isViewableProposalValidation(
  v: Pick<ValidationSummary, 'status' | 'conflicts' | 'requiredChecks'>,
): boolean {
  if (['ready', 'soft-warning'].includes(v.status)) return true;
  return (
    v.status === 'unknown' &&
    v.conflicts.every((c) => c.severity === 'soft') &&
    v.requiredChecks.length > 0 &&
    v.requiredChecks.every(
      (c) => c.status === 'unknown' && COST_ONLY_UNKNOWN_CODES.has(c.code),
    )
  );
}

export function proposalResponseValid(v: unknown): v is ProposalResponse {
  if (!isRecord(v) || typeof v.requestId !== 'string' || !v.requestId) return false;
  if (v.outcome === 'refusal')
    return (
      strictKeys(v, ['requestId', 'outcome', 'reason']) &&
      typeof v.reason === 'string' &&
      !!v.reason.trim()
    );
  if (v.outcome === 'blocked')
    return (
      strictKeys(v, ['requestId', 'outcome', 'datasetVersion', 'validation']) &&
      typeof v.datasetVersion === 'string' &&
      !!v.datasetVersion &&
      validationSummaryValid(v.validation) &&
      strictKeys(v.validation as unknown as Record<string, unknown>, [
        'status',
        'conflicts',
        'requiredChecks',
        'costLedger',
      ]) &&
      !['ready', 'soft-warning'].includes(v.validation.status)
    );
  if (
    v.outcome !== 'proposal' ||
    !strictKeys(v, ['requestId', 'outcome', 'itinerary', 'validation']) ||
    !itineraryValid(v.itinerary) ||
    !validationResultValid(v.validation)
  )
    return false;
  const itinerary = v.itinerary;
  return (
    itinerary.days.length === itinerary.inputSnapshot.numberOfDays &&
    new Set(itinerary.days.map((d) => d.dayIndex)).size === itinerary.days.length &&
    itinerary.days.every(
      (d) =>
        d.dayIndex <= itinerary.inputSnapshot.numberOfDays &&
        d.date === addDays(itinerary.inputSnapshot.startDate, d.dayIndex - 1) &&
        d.activities.length > 0 &&
        d.activities.every(
          (a) =>
            !!a.name.trim() &&
            minutes(a.start) !== null &&
            minutes(a.end) !== null &&
            minutes(a.start)! < minutes(a.end)!,
        ),
    ) &&
    new Set(itinerary.days.flatMap((d) => d.activities.map((a) => a.id))).size ===
      itinerary.days.reduce((n, d) => n + d.activities.length, 0) &&
    v.validation.targetKind === 'initial-proposal' &&
    v.validation.targetId === itinerary.id &&
    isViewableProposalValidation(v.validation)
  );
}
import type { ProposalRequest, CheckRequest } from './index';

export function strictKeys(value: Record<string, unknown>, keys: readonly string[]): boolean {
  return Object.keys(value).every((k) => keys.includes(k));
}
const id = (v: unknown) => typeof v === 'string' && /^[A-Za-z0-9_-]{1,100}$/.test(v);
export function inputValid(v: unknown): v is TripInput {
  return (
    validTripInput(v) &&
    strictKeys(v as unknown as Record<string, unknown>, [
      'region',
      'startDate',
      'numberOfDays',
      'travelerCount',
      'budget',
      'optionalPreferences',
      'transport',
      'startAnchor',
    ]) &&
    strictKeys(v.budget as unknown as Record<string, unknown>, [
      'rawAmount',
      'basis',
      'currency',
      'groupTotalVnd',
      'coverage',
    ])
  );
}
export function proposalRequestValid(v: unknown): v is ProposalRequest {
  return (
    isRecord(v) &&
    strictKeys(v, ['requestId', 'datasetVersion', 'tripInput']) &&
    id(v.requestId) &&
    id(v.datasetVersion) &&
    inputValid(v.tripInput)
  );
}
export function itineraryValid(v: unknown): v is Itinerary {
  if (
    !isRecord(v) ||
    !strictKeys(v, ['id', 'inputSnapshot', 'days']) ||
    !id(v.id) ||
    !inputValid(v.inputSnapshot) ||
    !Array.isArray(v.days) ||
    v.days.length > 3
  )
    return false;
  return v.days.every(
    (d) =>
      isRecord(d) &&
      strictKeys(d, ['dayIndex', 'date', 'activities']) &&
      Number.isInteger(d.dayIndex) &&
      Number(d.dayIndex) >= 1 &&
      Number(d.dayIndex) <= 3 &&
      typeof d.date === 'string' &&
      d.date.length <= 10 &&
      Array.isArray(d.activities) &&
      d.activities.length <= 50 &&
      d.activities.every(
        (a) =>
          isRecord(a) &&
          strictKeys(a, [
            'id',
            'poiId',
            'name',
            'start',
            'end',
            'duration',
            'travelEstimate',
            'priceEstimate',
          ]) &&
          id(a.id) &&
          id(a.poiId) &&
          typeof a.name === 'string' &&
          a.name.length <= 200 &&
          (a.start === null || (typeof a.start === 'string' && a.start.length <= 5)) &&
          (a.end === null || (typeof a.end === 'string' && a.end.length <= 5)) &&
          ['duration', 'travelEstimate', 'priceEstimate'].every(
            (k) => a[k] === null || (typeof a[k] === 'number' && Number.isFinite(a[k])),
          ),
      ),
  );
}
export function checkRequestValid(v: unknown): v is CheckRequest {
  return (
    isRecord(v) &&
    strictKeys(v, [
      'requestId',
      'targetKind',
      'targetId',
      'revision',
      'snapshotHash',
      'datasetVersion',
      'baseItineraryId',
      'itinerary',
    ]) &&
    id(v.requestId) &&
    id(v.targetId) &&
    id(v.datasetVersion) &&
    ['draft', 'initial-proposal'].includes(String(v.targetKind)) &&
    Number.isSafeInteger(v.revision) &&
    Number(v.revision) >= 1 &&
    typeof v.snapshotHash === 'string' &&
    /^[a-f0-9]{64}$/.test(v.snapshotHash) &&
    (v.targetKind === 'draft' ? id(v.baseItineraryId) : v.baseItineraryId === undefined) &&
    itineraryValid(v.itinerary)
  );
}
