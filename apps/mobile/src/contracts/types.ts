export type EvidenceStatus = 'mock' | 'verified' | 'unknown';
export type BudgetBasis = 'person' | 'group';
export type MockCheckStatus = 'notChecked' | 'checking' | 'ready' | 'conflict' | 'error' | 'unknown';
// Generation lifecycle is separate from validation/check lifecycle.
export type MockGenerationStatus = 'idle' | 'loading' | 'success' | 'error' | 'unknown';
export type SaveStatus = 'unsaved' | 'saving' | 'saved' | 'read-error' | 'write-error';

// PO-2026-11-21-01, D12: display basis/raw input must not replace the canonical group total.
export interface MoneyInput {
  rawAmount: string;
  basis: BudgetBasis;
  currency: 'VND';
  groupTotalVnd: number; // Positive safe integer VND; never recompute from rounded display.
  coverage?: string;
}

export interface TripInput {
  region: string;
  startDate: string; // ISO date, format/timezone chờ review
  numberOfDays: 1 | 2 | 3;
  travelerCount: number;
  budget: MoneyInput;
  optionalPreferences?: string[];
  transport?: string;
  startAnchor?: string;
}

export interface PoiEvidence {
  status: EvidenceStatus;
  source?: string;
  checkedAt?: string;
}

// Đơn vị của visitDuration/estimatedPrice chờ M02/M09 chốt
export interface Poi {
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

export interface Activity {
  id: string;
  name: string; // Editable activity label; does not rename the referenced POI.
  poiId: string;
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
  revision: number; // Increment on every actual edit; previous check results become stale.
  baseItineraryId: string;
  pendingChanges: PendingChange[];
  proposedDays: Day[];
}

// Taxonomy/code values remain pending; no new soft-conflict rules are introduced here.
export interface Conflict {
  code: string;
  severity: 'hard' | 'soft';
  message: string;
  activityIds: string[];
}

// Confirmation also requires a reviewed result for this exact draft ID/revision.
// notChecked/checking/error/unknown or any hard conflict must block confirmation.
export interface MockCheck {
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

export interface LocalRecord {
  schemaVersion: string;
  itinerary: Itinerary;
  savedAt: string;
  saveStatus: SaveStatus;
}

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
