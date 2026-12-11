export type EvidenceStatus = 'mock' | 'verified' | 'unknown';
export type BudgetBasis = 'person' | 'group';
export type MockCheckStatus =
  'notChecked' | 'checking' | 'ready' | 'conflict' | 'error' | 'unknown';
// Generation lifecycle is separate from validation/check lifecycle.
export type MockGenerationStatus = 'idle' | 'loading' | 'success' | 'error' | 'unknown';
export type SaveStatus = import('@ai-travel/domain').SaveStatus;

// PO-2026-11-21-01, D12: display basis/raw input must not replace the canonical group total.
// Canonical live/domain contracts; retain legacy import paths for existing consumers.
export type MoneyInput = import('@ai-travel/domain').TripInput['budget'];
export type TripInput = import('@ai-travel/domain').TripInput;

export interface PoiEvidence {
  status: EvidenceStatus;
  source?: string;
  checkedAt?: string;
}

// Đơn vị của visitDuration/estimatedPrice chờ M02/M09 chốt
export interface Poi {
  /** Versioned API snapshot; legacy numeric estimatedPrice still has no inferred basis. */
  catalogSnapshot?: import('@ai-travel/domain').CatalogPoi;
  id: string;
  name: string;
  region: string;
  tags: string[];
  coordinates: { lat: number; lng: number } | null;
  openingHours: string | null;
  visitDuration: number | null;
  estimatedPrice: number | null;
  evidence: PoiEvidence;
}

export type Activity = import('@ai-travel/domain').Activity;
export type Day = import('@ai-travel/domain').Day;
export type Itinerary = import('@ai-travel/domain').Itinerary;

export type PendingChange = import('@ai-travel/domain').PendingChange;
export type Draft = import('@ai-travel/domain').Draft;
export type Conflict = import('@ai-travel/domain').Finding;

// Confirmation also requires a reviewed result for this exact draft ID/revision.
// notChecked/checking/error/unknown or any hard conflict must block confirmation.
export interface MockCheck {
  /** Real API validation is separate from the historical mock-only fields. */
  serverValidation?: import('@ai-travel/domain').ValidationResult;
  checkedDaysJson?: string;
  acknowledgment?: import('@ai-travel/domain').Acknowledgment;
  draftId: string;
  draftRevision: number;
  status: MockCheckStatus;
  conflicts: Conflict[];
  consequences: string[];
}

export interface MockGeneration {
  scenarioId: string;
  status: MockGenerationStatus;
  result?: Itinerary;
  error?: string;
}

export type LocalRecord = import('@ai-travel/domain').LocalRecord;

/** M03 mapper projection; this is not the M08 adapter response schema. */
export interface CandidateMappingActivityInput {
  name: string;
  poiId: string;
  start: string | null;
  end: string | null;
}

export interface CandidateMappingDayInput {
  dayNumber: number;
  activities: CandidateMappingActivityInput[];
}

export interface CandidateMappingInput {
  days: CandidateMappingDayInput[];
}
