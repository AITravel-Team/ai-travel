import type { Pool, RowDataPacket } from 'mysql2/promise';

export interface UserRecord {
  userId: string;
  username: string;
  passwordHash: string;
}
export interface SessionRecord {
  userId: string;
  username: string;
  expiresAt: number;
  revokedAt: number | null;
}
export class DuplicateUsernameError extends Error {
  constructor() {
    super('USERNAME_TAKEN');
  }
}

/** Storage boundary for accounts. Only token SHA-256 digests are stored, never raw tokens. */
export interface AccountRepository {
  createUser(user: UserRecord, now: number): Promise<void>;
  findByUsername(username: string): Promise<UserRecord | null>;
  createSession(tokenSha256: string, userId: string, now: number, expiresAt: number): Promise<void>;
  findSession(tokenSha256: string): Promise<SessionRecord | null>;
  revokeSession(tokenSha256: string, now: number): Promise<void>;
}

export class InMemoryAccountRepository implements AccountRepository {
  private readonly users = new Map<string, UserRecord>();
  private readonly sessions = new Map<
    string,
    { userId: string; expiresAt: number; revokedAt: number | null }
  >();
  async createUser(user: UserRecord): Promise<void> {
    if (this.users.has(user.username)) throw new DuplicateUsernameError();
    this.users.set(user.username, { ...user });
  }
  async findByUsername(username: string): Promise<UserRecord | null> {
    const user = this.users.get(username);
    return user ? { ...user } : null;
  }
  async createSession(tokenSha256: string, userId: string, _now: number, expiresAt: number) {
    this.sessions.set(tokenSha256, { userId, expiresAt, revokedAt: null });
  }
  async findSession(tokenSha256: string): Promise<SessionRecord | null> {
    const session = this.sessions.get(tokenSha256);
    if (!session) return null;
    const user = [...this.users.values()].find((u) => u.userId === session.userId);
    return user ? { ...session, username: user.username } : null;
  }
  async revokeSession(tokenSha256: string, now: number): Promise<void> {
    const session = this.sessions.get(tokenSha256);
    if (session && session.revokedAt === null) session.revokedAt = now;
  }
  get userCount(): number {
    return this.users.size;
  }
}

const toDate = (ms: number) => new Date(ms);
const toMs = (value: unknown) => (value instanceof Date ? value.getTime() : Date.parse(String(value) + 'Z'));

export class MysqlAccountRepository implements AccountRepository {
  constructor(private readonly pool: Pool) {}
  async createUser(user: UserRecord, now: number): Promise<void> {
    try {
      await this.pool.execute(
        'INSERT INTO users(user_id,username,password_hash,created_at) VALUES (?,?,?,?)',
        [user.userId, user.username, user.passwordHash, toDate(now)],
      );
    } catch (error) {
      if ((error as { code?: string }).code === 'ER_DUP_ENTRY') throw new DuplicateUsernameError();
      throw error;
    }
  }
  async findByUsername(username: string): Promise<UserRecord | null> {
    const [rows] = await this.pool.execute<RowDataPacket[]>(
      'SELECT user_id, username, password_hash FROM users WHERE username=?',
      [username],
    );
    const row = rows[0];
    return row
      ? { userId: row.user_id, username: row.username, passwordHash: row.password_hash }
      : null;
  }
  async createSession(tokenSha256: string, userId: string, now: number, expiresAt: number) {
    await this.pool.execute(
      'INSERT INTO auth_sessions(token_sha256,user_id,created_at,expires_at) VALUES (?,?,?,?)',
      [tokenSha256, userId, toDate(now), toDate(expiresAt)],
    );
  }
  async findSession(tokenSha256: string): Promise<SessionRecord | null> {
    const [rows] = await this.pool.execute<RowDataPacket[]>(
      'SELECT s.user_id, u.username, s.expires_at, s.revoked_at FROM auth_sessions s JOIN users u ON u.user_id=s.user_id WHERE s.token_sha256=?',
      [tokenSha256],
    );
    const row = rows[0];
    if (!row) return null;
    return {
      userId: row.user_id,
      username: row.username,
      expiresAt: toMs(row.expires_at),
      revokedAt: row.revoked_at === null ? null : toMs(row.revoked_at),
    };
  }
  async revokeSession(tokenSha256: string, now: number): Promise<void> {
    await this.pool.execute(
      'UPDATE auth_sessions SET revoked_at=? WHERE token_sha256=? AND revoked_at IS NULL',
      [toDate(now), tokenSha256],
    );
  }
}
