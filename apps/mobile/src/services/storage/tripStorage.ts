import AsyncStorage from '@react-native-async-storage/async-storage';
import type { Itinerary, LocalRecord } from '@/contracts/types';

export const SAVED_TRIPS_KEY = '@ai_travel_saved_trips';
const SCHEMA_VERSION = 1;

// Lỗi đọc/ghi được ném ra để SC-06 hiện read-error / write-error thật
async function readAll(): Promise<LocalRecord[]> {
  const raw = await AsyncStorage.getItem(SAVED_TRIPS_KEY);
  if (raw === null) return [];
  const parsed: unknown = JSON.parse(raw);
  if (!Array.isArray(parsed)) {
    throw new Error('Dữ liệu đã lưu không đúng định dạng');
  }
  return parsed as LocalRecord[];
}

async function writeAll(records: LocalRecord[]): Promise<void> {
  await AsyncStorage.setItem(SAVED_TRIPS_KEY, JSON.stringify(records));
}

export const tripStorage = {
  list: readAll,

  get: async (itineraryId: string): Promise<LocalRecord | null> => {
    const records = await readAll();
    return records.find((r) => r.itinerary.id === itineraryId) ?? null;
  },

  // Chỉ nhận lịch đã xác nhận (committed). Bản nháp có lưu hay không: OQ-04, chưa chốt.
  save: async (itinerary: Itinerary): Promise<void> => {
    const records = await readAll();
    const record: LocalRecord = {
      schemaVersion: SCHEMA_VERSION,
      itinerary,
      savedAt: new Date().toISOString(),
    };
    const i = records.findIndex((r) => r.itinerary.id === itinerary.id);
    if (i >= 0) records[i] = record;
    else records.unshift(record);
    await writeAll(records);
  },

  // Chỉ dùng khi dev/test. Xóa/khôi phục chưa được chốt ở D04.
  clear: async (): Promise<void> => {
    await AsyncStorage.removeItem(SAVED_TRIPS_KEY);
  },
};