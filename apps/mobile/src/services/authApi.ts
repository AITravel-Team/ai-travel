import { ApiRequestError, normalizeBaseUrl, requestJson, type Fetcher } from './apiRequest.ts';

export interface AuthSession {
  token: string;
  username: string;
}

/** Mirrors API rules (USER-2026-12-18-AUTH-CHAT) so users see errors before a round trip. */
export const USERNAME_PATTERN = /^[a-z0-9_.]{3,32}$/;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;

export interface CredentialErrors {
  username?: string;
  password?: string;
  confirm?: string;
}

export function normalizeUsername(value: string): string {
  return value.trim().toLowerCase();
}

export function validateCredentials(
  username: string,
  password: string,
  confirm?: string,
): CredentialErrors {
  const errors: CredentialErrors = {};
  const name = normalizeUsername(username);
  if (!name) errors.username = 'Hãy nhập tên tài khoản.';
  else if (!USERNAME_PATTERN.test(name))
    errors.username = 'Tên tài khoản dài 3–32 ký tự, chỉ gồm chữ không dấu, số, dấu chấm hoặc gạch dưới.';
  const length = [...password].length;
  if (!length) errors.password = 'Hãy nhập mật khẩu.';
  else if (length < PASSWORD_MIN || length > PASSWORD_MAX)
    errors.password = `Mật khẩu dài ${PASSWORD_MIN}–${PASSWORD_MAX} ký tự.`;
  if (confirm !== undefined && confirm !== password) errors.confirm = 'Mật khẩu nhập lại chưa khớp.';
  return errors;
}

const sessionShape = (value: unknown): AuthSession => {
  const v = value as { token?: unknown; user?: { username?: unknown } } | null;
  if (
    !v ||
    typeof v.token !== 'string' ||
    !/^[A-Za-z0-9_-]{43}$/.test(v.token) ||
    typeof v.user?.username !== 'string'
  )
    throw new ApiRequestError('RESPONSE_INVALID');
  return { token: v.token, username: v.user.username };
};

export class AuthApi {
  private readonly base: string;
  private readonly fetcher: Fetcher;
  constructor(base: string, fetcher: Fetcher = (input, init) => fetch(input, init)) {
    this.base = normalizeBaseUrl(base) + '/v1/auth';
    this.fetcher = fetcher;
  }
  async register(username: string, password: string, signal?: AbortSignal): Promise<void> {
    const value = await requestJson(this.fetcher, this.base + '/register', {
      method: 'POST',
      body: { username: normalizeUsername(username), password },
      signal,
    });
    const v = value as { user?: { username?: unknown } } | null;
    if (!v || typeof v.user?.username !== 'string' || v.user.username !== normalizeUsername(username))
      throw new ApiRequestError('RESPONSE_INVALID');
  }
  async login(username: string, password: string, signal?: AbortSignal): Promise<AuthSession> {
    const value = await requestJson(this.fetcher, this.base + '/login', {
      method: 'POST',
      body: { username: normalizeUsername(username), password },
      signal,
    });
    return sessionShape(value);
  }
  async me(token: string, signal?: AbortSignal): Promise<string> {
    const value = (await requestJson(this.fetcher, this.base + '/me', { token, signal })) as {
      user?: { username?: unknown };
    } | null;
    if (typeof value?.user?.username !== 'string') throw new ApiRequestError('RESPONSE_INVALID');
    return value.user.username;
  }
  async logout(token: string, signal?: AbortSignal): Promise<void> {
    await requestJson(this.fetcher, this.base + '/logout', { method: 'POST', body: {}, token, signal });
  }
}

export function authErrorMessage(error: unknown): string {
  const code = error instanceof ApiRequestError ? error.code : '';
  if (code === 'USERNAME_TAKEN') return 'Tên tài khoản này đã có người dùng. Hãy chọn tên khác.';
  if (code === 'INVALID_CREDENTIALS') return 'Tên tài khoản hoặc mật khẩu chưa đúng.';
  if (code === 'AUTH_RATE_LIMIT')
    return 'Bạn đã nhập sai nhiều lần. Hãy đợi khoảng 15 phút rồi thử lại.';
  if (code === 'INPUT_INVALID') return 'Thông tin tài khoản chưa hợp lệ. Hãy kiểm tra lại các ô.';
  if (code === 'SESSION_INVALID') return 'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại.';
  if (code === 'AUTH_UNAVAILABLE')
    return 'Dịch vụ tài khoản chưa sẵn sàng. Bạn vẫn dùng được chế độ khách.';
  if (code === 'API_URL_INVALID' || code === 'API_NOT_CONFIGURED')
    return 'Ứng dụng chưa được kết nối máy chủ. Bạn vẫn dùng được chế độ khách.';
  return 'Chưa kết nối được máy chủ. Hãy kiểm tra mạng và thử lại.';
}
