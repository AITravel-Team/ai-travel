import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ApiRequestError } from '../services/apiRequest';
import { AuthApi } from '../services/authApi';
import { ChatApi } from '../services/chatApi';
import { encodeStoredSession, restoreSession, type AuthState } from '../services/auth/sessionCore';
import { tokenStore } from '../services/auth/tokenStore';

const apiUrl =
  process.env.EXPO_PUBLIC_PLANNER_TEST50 === 'true' ? '' : (process.env.EXPO_PUBLIC_API_URL?.trim() ?? '');

function create<T>(factory: () => T): T | null {
  try {
    return apiUrl ? factory() : null;
  } catch {
    return null;
  }
}
const authApi = create(() => new AuthApi(apiUrl));
const chatApi = create(() => new ChatApi(apiUrl));

interface AuthContextValue {
  state: AuthState;
  /** False in mock/prototype mode: account and assistant need a real API. */
  apiConfigured: boolean;
  chatApi: ChatApi | null;
  login(username: string, password: string): Promise<void>;
  register(username: string, password: string): Promise<void>;
  logout(): Promise<void>;
  /** Called when an authenticated request reports SESSION_INVALID. */
  sessionExpired(): Promise<void>;
  guestEntered: boolean;
  enterGuestMode(): void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(authApi ? { status: 'restoring' } : { status: 'guest' });
  const [guestEntered, setGuestEntered] = useState(false);

  useEffect(() => {
    if (!authApi) return;
    let active = true;
    void restoreSession(tokenStore, (token) => authApi.me(token)).then((next) => {
      if (active) setState(next);
    });
    return () => {
      active = false;
    };
  }, []);

  const login = useCallback(
    async (username: string, password: string) => {
      if (!authApi) throw new ApiRequestError('API_NOT_CONFIGURED');
      const session = await authApi.login(username, password);
      // Only the account session is stored. Guest trips on this device are never uploaded (AC-112).
      await tokenStore.write(encodeStoredSession(session.token, session.username)).catch(() => undefined);
      setState({ status: 'signedIn', username: session.username, token: session.token, verified: true });
    },
    [],
  );

  const register = useCallback(async (username: string, password: string) => {
    if (!authApi) throw new ApiRequestError('API_NOT_CONFIGURED');
    // Creating an account must not establish or persist an authenticated session.
    await authApi.register(username, password);
  }, []);

  const clearSession = useCallback(async () => {
    await tokenStore.clear().catch(() => undefined);
    setGuestEntered(false);
    setState({ status: 'guest' });
  }, []);

  const enterGuestMode = useCallback(() => {
    setGuestEntered(true);
  }, []);

  const logout = useCallback(async () => {
    const token = state.status === 'signedIn' ? state.token : null;
    await clearSession();
    // Local sign-out always succeeds; server revocation is best effort when offline.
    if (token && authApi) await authApi.logout(token).catch(() => undefined);
  }, [state, clearSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      state,
      apiConfigured: !!authApi,
      chatApi,
      login,
      register,
      logout,
      sessionExpired: clearSession,
      guestEntered,
      enterGuestMode,
    }),
    [state, login, register, logout, clearSession, guestEntered, enterGuestMode],
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const value = useContext(AuthContext);
  if (!value) throw new Error('useAuth must be used inside AuthProvider');
  return value;
}
