import AsyncStorage from '@react-native-async-storage/async-storage';
import type { TokenStore } from './sessionCore';

const KEY = 'ai_travel.auth_session.v1';

/**
 * Web has no secure keystore: the session lives in browser storage and is readable by
 * scripts on this origin. Acceptable for local review only, not a production web policy.
 */
export const tokenStore: TokenStore = {
  read: () => AsyncStorage.getItem(KEY),
  write: (value) => AsyncStorage.setItem(KEY, value),
  clear: () => AsyncStorage.removeItem(KEY),
};
