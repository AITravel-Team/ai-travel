import AsyncStorage from '@react-native-async-storage/async-storage';
import { createTripStorage } from './tripStorageCore';

export {
  createTripStorage,
  isLocalRecord,
  SAVED_TRIPS_KEY,
  SCHEMA_VERSION,
} from './tripStorageCore';

export const tripStorage = createTripStorage(AsyncStorage);

export { createTripPresentationStorage } from './tripPresentationCore';
