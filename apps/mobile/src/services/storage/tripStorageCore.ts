import type {
  Activity,
  Day,
  Itinerary,
  LocalRecord,
  MoneyInput,
  Poi,
  PoiEvidence,
  SaveStatus,
  TripInput,
} from '@/contracts/types';

export const SAVED_TRIPS_KEY = '@ai_travel_saved_trips';
// Breaking contract update: legacy records are reported, never silently rewritten/deleted.
export const SCHEMA_VERSION = '0.2';

export interface AsyncKeyValueStorage {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function isString(value: unknown): value is string {
  return typeof value === 'string';
}

function isNullableString(value: unknown): value is string | null {
  return value === null || isString(value);
}

function isNullableNumber(value: unknown): value is number | null {
  return value === null || (typeof value === 'number' && Number.isFinite(value));
}

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(isString);
}

function isSaveStatus(value: unknown): value is SaveStatus {
  return (
    value === 'unsaved' ||
    value === 'saving' ||
    value === 'saved' ||
    value === 'read-error' ||
    value === 'write-error'
  );
}

function isMoneyInput(value: unknown): value is MoneyInput {
  if (!isObject(value)) return false;
  return (
    isString(value.rawAmount) &&
    (value.basis === 'person' || value.basis === 'group') &&
    value.currency === 'VND' &&
    typeof value.groupTotalVnd === 'number' &&
    Number.isSafeInteger(value.groupTotalVnd) &&
    value.groupTotalVnd > 0 &&
    (value.coverage === undefined || isString(value.coverage))
  );
}

function isTripInput(value: unknown): value is TripInput {
  if (!isObject(value)) return false;
  return (
    isString(value.region) &&
    isString(value.startDate) &&
    (value.numberOfDays === 1 || value.numberOfDays === 2 || value.numberOfDays === 3) &&
    typeof value.travelerCount === 'number' &&
    Number.isFinite(value.travelerCount) &&
    isMoneyInput(value.budget) &&
    (value.optionalPreferences === undefined || isStringArray(value.optionalPreferences)) &&
    (value.transport === undefined || isString(value.transport)) &&
    (value.startAnchor === undefined || isString(value.startAnchor))
  );
}

function isPoiEvidence(value: unknown): value is PoiEvidence {
  if (!isObject(value)) return false;
  return (
    (value.status === 'mock' || value.status === 'verified' || value.status === 'unknown') &&
    (value.source === undefined || isString(value.source)) &&
    (value.checkedAt === undefined || isString(value.checkedAt))
  );
}

function isPoi(value: unknown): value is Poi {
  if (!isObject(value)) return false;
  return (
    isString(value.id) &&
    isString(value.name) &&
    isString(value.region) &&
    isStringArray(value.tags) &&
    (value.coordinates === null ||
      (isObject(value.coordinates) &&
        typeof value.coordinates.lat === 'number' &&
        Number.isFinite(value.coordinates.lat) &&
        typeof value.coordinates.lng === 'number' &&
        Number.isFinite(value.coordinates.lng))) &&
    isNullableString(value.openingHours) &&
    isNullableNumber(value.visitDuration) &&
    isNullableNumber(value.estimatedPrice) &&
    isPoiEvidence(value.evidence)
  );
}

function isActivity(value: unknown): value is Activity {
  if (!isObject(value)) return false;
  return (
    isString(value.id) &&
    isString(value.name) &&
    isString(value.poiId) &&
    isNullableString(value.start) &&
    isNullableString(value.end) &&
    isNullableNumber(value.duration) &&
    isNullableNumber(value.travelEstimate) &&
    isNullableNumber(value.priceEstimate)
  );
}

function isDay(value: unknown): value is Day {
  if (!isObject(value)) return false;
  return (
    typeof value.dayIndex === 'number' &&
    Number.isFinite(value.dayIndex) &&
    isString(value.date) &&
    Array.isArray(value.activities) &&
    value.activities.every(isActivity)
  );
}

function isItinerary(value: unknown): value is Itinerary {
  if (!isObject(value)) return false;
  return (
    isString(value.id) &&
    isTripInput(value.inputSnapshot) &&
    Array.isArray(value.days) &&
    value.days.every(isDay)
  );
}

export function isLocalRecord(value: unknown): value is LocalRecord {
  if (!isObject(value)) return false;
  return (
    isString(value.schemaVersion) &&
    value.schemaVersion === SCHEMA_VERSION &&
    isItinerary(value.itinerary) &&
    (value.title === undefined || isString(value.title)) &&
    isString(value.savedAt) &&
    isSaveStatus(value.saveStatus)
  );
}

export function createTripStorage(storage: AsyncKeyValueStorage) {
  let operationQueue: Promise<void> = Promise.resolve();

  function enqueue<T>(operation: () => Promise<T>): Promise<T> {
    const result = operationQueue.then(operation, operation);
    operationQueue = result.then(
      () => undefined,
      () => undefined,
    );
    return result;
  }

  async function readAll(): Promise<LocalRecord[]> {
    const raw = await storage.getItem(SAVED_TRIPS_KEY);
    if (raw === null) return [];

    let parsed: unknown;
    try {
      parsed = JSON.parse(raw);
    } catch (error) {
      throw new Error(
        `Dữ liệu đã lưu không phải JSON hợp lệ: ${error instanceof Error ? error.message : 'JSON parse error'}`,
      );
    }

    if (!Array.isArray(parsed)) {
      throw new Error('Dữ liệu đã lưu không đúng định dạng: giá trị gốc phải là một mảng');
    }

    const seenIds = new Set<string>();
    parsed.forEach((record, index) => {
      if (!isObject(record)) {
        throw new Error(`Dữ liệu đã lưu không hợp lệ tại record ${index}: record phải là object`);
      }
      if (record.schemaVersion !== SCHEMA_VERSION) {
        throw new Error(
          `Dữ liệu đã lưu không hỗ trợ tại record ${index}: schemaVersion=${String(record.schemaVersion)}`,
        );
      }
      if (!isLocalRecord(record)) {
        throw new Error(`Dữ liệu đã lưu không hợp lệ tại record ${index}: schema không khớp`);
      }
      if (seenIds.has(record.itinerary.id)) throw new Error('Dữ liệu đã lưu có ID trùng; không thể ghi đè an toàn');
      seenIds.add(record.itinerary.id);
    });

    return parsed;
  }

  async function writeAll(records: LocalRecord[]): Promise<void> {
    await storage.setItem(SAVED_TRIPS_KEY, JSON.stringify(records));
  }

  return {
    // Read-only partial recovery: strict readAll remains the gate for every write.
    listRecoverable: () => enqueue(async (): Promise<{records: LocalRecord[]; unreadableCount: number}> => {
      const raw = await storage.getItem(SAVED_TRIPS_KEY);
      if (raw === null) return {records: [], unreadableCount: 0};
      let parsed: unknown;
      try { parsed = JSON.parse(raw); } catch { throw new Error('Dữ liệu đã lưu không phải JSON hợp lệ'); }
      if (!Array.isArray(parsed)) throw new Error('Dữ liệu đã lưu không đúng định dạng: giá trị gốc phải là một mảng');
      const valid = parsed.filter(isLocalRecord);
      const counts = new Map<string, number>();
      for (const record of parsed) {
        if (isObject(record) && isObject(record.itinerary) && typeof record.itinerary.id === 'string') {
          const id = record.itinerary.id;
          counts.set(id, (counts.get(id) ?? 0) + 1);
        }
      }
      const records = valid.filter(record => counts.get(record.itinerary.id) === 1);
      return {records, unreadableCount: parsed.length - records.length};
    }),

    list: (): Promise<LocalRecord[]> => enqueue(readAll),

    get: (itineraryId: string): Promise<LocalRecord | null> =>
      enqueue(async () => {
        const records = await readAll();
        return records.find((record) => record.itinerary.id === itineraryId) ?? null;
      }),

    save: async (itinerary: Itinerary): Promise<void> => {
      if (!isItinerary(itinerary))
        throw new Error('Không thể lưu: itinerary không khớp schema hiện tại');
      // Freeze intent before queued reads or the caller can mutate the accepted snapshot.
      const snapshot: Itinerary = JSON.parse(JSON.stringify(itinerary));
      return enqueue(async () => {
        const records = await readAll();
        const record: LocalRecord = {
          schemaVersion: SCHEMA_VERSION,
          itinerary: snapshot,
          savedAt: new Date().toISOString(),
          saveStatus: 'saved',
        };
        const existingIndex = records.findIndex((item) => item.itinerary.id === snapshot.id);
        if (existingIndex >= 0) records[existingIndex] = { ...records[existingIndex], ...record };
        else records.unshift(record);
        await writeAll(records);
      });
    },

    manage: (
      expected: LocalRecord,
      change: { kind: 'rename'; title: string } | { kind: 'delete' },
      activeId?: string,
    ): Promise<LocalRecord[]> =>
      enqueue(async () => {
        const records = await readAll();
        const index = records.findIndex((r) => r.itinerary.id === expected.itinerary.id);
        if (index < 0 || JSON.stringify(records[index]) !== JSON.stringify(expected)) {
          throw new Error('STALE_RECORD');
        }
        if (change.kind === 'delete') {
          if (expected.itinerary.id === activeId) throw new Error('ACTIVE_TRIP');
          records.splice(index, 1);
        } else {
          const title = change.title.trim().normalize('NFC');
          if (!title || Array.from(title).length > 80) throw new Error('INVALID_TITLE');
          records[index] = { ...expected, title };
        }
        await writeAll(records);
        return records;
      }),

    clear: (): Promise<void> =>
      enqueue(async () => {
        await storage.removeItem(SAVED_TRIPS_KEY);
      }),
  };
}
