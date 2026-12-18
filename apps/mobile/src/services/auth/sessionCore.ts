import { ApiRequestError } from '../apiRequest.ts';

export interface TokenStore {
  read(): Promise<string | null>;
  write(token: string): Promise<void>;
  clear(): Promise<void>;
}

export type AuthState =
  | { status: 'restoring' }
  | { status: 'guest' }
  | { status: 'signedIn'; username: string; token: string; verified: boolean };

/** Persisted shape: token plus last known username so offline restarts can still show the account. */
export function encodeStoredSession(token: string, username: string): string {
  return JSON.stringify({ v: 1, token, username });
}
export function decodeStoredSession(raw: string | null): { token: string; username: string } | null {
  if (!raw) return null;
  try {
    const value = JSON.parse(raw) as { v?: unknown; token?: unknown; username?: unknown };
    if (value.v === 1 && typeof value.token === 'string' && typeof value.username === 'string')
      return { token: value.token, username: value.username };
  } catch {
    /* fall through */
  }
  return null;
}

/**
 * AC-114: an invalid/expired session never keeps reading account data; it returns to guest.
 * A network failure keeps the stored session but marks it unverified.
 */
export async function restoreSession(
  store: TokenStore,
  me: (token: string) => Promise<string>,
): Promise<AuthState> {
  let stored: { token: string; username: string } | null = null;
  try {
    stored = decodeStoredSession(await store.read());
  } catch {
    stored = null;
  }
  if (!stored) {
    await store.clear().catch(() => undefined);
    return { status: 'guest' };
  }
  try {
    const username = await me(stored.token);
    if (username !== stored.username)
      await store.write(encodeStoredSession(stored.token, username)).catch(() => undefined);
    return { status: 'signedIn', username, token: stored.token, verified: true };
  } catch (error) {
    if (error instanceof ApiRequestError && (error.code === 'SESSION_INVALID' || error.status === 401)) {
      await store.clear().catch(() => undefined);
      return { status: 'guest' };
    }
    return { status: 'signedIn', username: stored.username, token: stored.token, verified: false };
  }
}
