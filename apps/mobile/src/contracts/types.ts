export type EvidenceStatus = 'mock' | 'verified' | 'unknown';
export type BudgetBasis = 'person' | 'group';
export type MockCheckStatus = 'notChecked' | 'checking' | 'ready' | 'conflict' | 'error' | 'unknown';
export type MockGenerationStatus = 'idle' | 'loading' | 'success' | 'error';
export type SaveStatus = 'unsaved' | 'saving' | 'saved' | 'read-error' | 'write-error';

// currency/coverage: TBD theo OQ-01, nên để tùy chọn
export interface MoneyInput {
  rawAmount: string;
  basis: BudgetBasis;
  currency?: string;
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
  baseItineraryId: string;
  pendingChanges: PendingChange[];
  proposedDays: Day[];
}

// Chia xung đột cứng/mềm: OQ-03
export interface MockCheck {
  status: MockCheckStatus;
  conflicts: string[];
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
