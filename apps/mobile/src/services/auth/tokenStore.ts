import * as SecureStore from 'expo-secure-store';
import type { TokenStore } from './sessionCore';

const KEY = 'ai_travel.auth_session.v1';

/** Native: Keychain / Android Keystore-backed storage. */
export const tokenStore: TokenStore = {
  read: () => SecureStore.getItemAsync(KEY),
  write: (value) => SecureStore.setItemAsync(KEY, value),
  clear: () => SecureStore.deleteItemAsync(KEY),
};
