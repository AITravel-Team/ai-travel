import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { isRecord } from '@ai-travel/domain';
import { apiError } from '../travel/travel.service';
import {
  DuplicateUsernameError,
  type AccountRepository,
} from './account-repository';
import { dummyPasswordHash, hashPassword, verifyPassword } from './password';

export const USERNAME_PATTERN = /^[a-z0-9_.]{3,32}$/;
export const PASSWORD_MIN = 8;
export const PASSWORD_MAX = 72;
const FAILURE_LIMIT = 5;
const FAILURE_WINDOW_MS = 15 * 60_000;
const DAY_MS = 86_400_000;

export interface Credentials {
  username: string;
  password: string;
}
export interface AuthResult {
  token: string;
  user: { username: string };
}
export interface RegistrationResult {
  user: { username: string };
}
export interface AuthenticatedUser {
  userId: string;
  username: string;
  tokenSha256: string;
}

export function sessionDays(env: NodeJS.ProcessEnv = process.env): number {
  const days = Number(env.AUTH_SESSION_DAYS ?? 30);
  return Number.isInteger(days) && days >= 1 && days <= 365 ? days : 30;
}

export const tokenDigest = (token: string) => createHash('sha256').update(token).digest('hex');

/** Returns normalized credentials or null. Username is trimmed + lowercased; password is kept as typed. */
export function parseCredentials(body: unknown): Credentials | null {
  if (!isRecord(body) || Object.keys(body).some((k) => k !== 'username' && k !== 'password'))
    return null;
  if (typeof body.username !== 'string' || typeof body.password !== 'string') return null;
  const username = body.username.trim().toLowerCase();
  const length = [...body.password].length;
  if (!USERNAME_PATTERN.test(username) || length < PASSWORD_MIN || length > PASSWORD_MAX)
    return null;
  return { username, password: body.password };
}

export class AuthService {
  private readonly failures = new Map<string, number[]>();
  constructor(
    private readonly repository: AccountRepository | null,
    private readonly now: () => number = Date.now,
    private readonly ttlDays: number = sessionDays(),
  ) {}

  private repo(): AccountRepository {
    if (!this.repository) apiError(503, 'AUTH_UNAVAILABLE', true);
    return this.repository;
  }

  private async issue(userId: string, username: string): Promise<AuthResult> {
    const token = randomBytes(32).toString('base64url');
    const now = this.now();
    await this.repo().createSession(tokenDigest(token), userId, now, now + this.ttlDays * DAY_MS);
    return { token, user: { username } };
  }

  async register(credentials: Credentials): Promise<RegistrationResult> {
    const repo = this.repo();
    const userId = randomUUID();
    const passwordHash = await hashPassword(credentials.password);
    try {
      await repo.createUser({ userId, username: credentials.username, passwordHash }, this.now());
    } catch (error) {
      if (error instanceof DuplicateUsernameError) apiError(409, 'USERNAME_TAKEN');
      throw error;
    }
    return { user: { username: credentials.username } };
  }

  private recentFailures(key: string): number[] {
    const since = this.now() - FAILURE_WINDOW_MS;
    const list = (this.failures.get(key) ?? []).filter((t) => t > since);
    if (list.length) this.failures.set(key, list);
    else this.failures.delete(key);
    return list;
  }

  async login(credentials: Credentials, clientKey: string): Promise<AuthResult> {
    const repo = this.repo();
    const key = credentials.username + '|' + clientKey;
    if (this.recentFailures(key).length >= FAILURE_LIMIT) apiError(429, 'AUTH_RATE_LIMIT', true);
    const user = await repo.findByUsername(credentials.username);
    const ok = await verifyPassword(
      credentials.password,
      user?.passwordHash ?? (await dummyPasswordHash()),
    );
    if (!user || !ok) {
      this.failures.set(key, [...this.recentFailures(key), this.now()]);
      apiError(401, 'INVALID_CREDENTIALS');
    }
    this.failures.delete(key);
    return this.issue(user.userId, user.username);
  }

  async authenticate(token: string): Promise<AuthenticatedUser> {
    if (!/^[A-Za-z0-9_-]{43}$/.test(token)) apiError(401, 'SESSION_INVALID');
    const tokenSha256 = tokenDigest(token);
    const session = await this.repo().findSession(tokenSha256);
    if (!session || session.revokedAt !== null || session.expiresAt <= this.now())
      apiError(401, 'SESSION_INVALID');
    return { userId: session.userId, username: session.username, tokenSha256 };
  }

  async logout(user: AuthenticatedUser): Promise<void> {
    await this.repo().revokeSession(user.tokenSha256, this.now());
  }
}
