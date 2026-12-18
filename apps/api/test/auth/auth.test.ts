import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AuthController } from '../../src/auth/auth.controller';
import { AuthGuard } from '../../src/auth/auth.guard';
import { AuthService, parseCredentials, tokenDigest } from '../../src/auth/auth.service';
import {
  InMemoryAccountRepository,
  MysqlAccountRepository,
  type AccountRepository,
} from '../../src/auth/account-repository';
import { accountRepository } from '../../src/auth/auth.module';
import { hashPassword, verifyPassword } from '../../src/auth/password';
import { ApiExceptionFilter } from '../../src/travel/api-exception.filter';

async function start(service: AuthService) {
  class Root {}
  Module({
    controllers: [AuthController],
    providers: [{ provide: AuthService, useValue: service }, AuthGuard],
  })(Root);
  const app = await NestFactory.create(Root, { logger: false });
  app.useGlobalFilters(new ApiExceptionFilter());
  await app.listen(0, '127.0.0.1');
  const url = (await app.getUrl()) + '/v1/auth';
  const post = (path: string, body: unknown, token?: string) =>
    fetch(url + path, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
      },
      body: JSON.stringify(body),
    });
  const me = (token?: string) =>
    fetch(url + '/me', { headers: token ? { Authorization: 'Bearer ' + token } : {} });
  return { app, post, me };
}

test('password hash verifies only the original password and never stores it in clear', async () => {
  const stored = await hashPassword('mật-khẩu-đủ-dài');
  assert.match(stored, /^scrypt\$16384\$8\$1\$/);
  assert.ok(!stored.includes('mật-khẩu'));
  assert.equal(await verifyPassword('mật-khẩu-đủ-dài', stored), true);
  assert.equal(await verifyPassword('mat-khau-khac', stored), false);
  assert.equal(await verifyPassword('x', 'garbage'), false);
});

test('credential rules normalize username and reject invalid shapes', () => {
  assert.deepEqual(parseCredentials({ username: '  Minh.Tran ', password: '12345678' }), {
    username: 'minh.tran',
    password: '12345678',
  });
  assert.equal(parseCredentials({ username: 'ab', password: '12345678' }), null);
  assert.equal(parseCredentials({ username: 'có dấu', password: '12345678' }), null);
  assert.equal(parseCredentials({ username: 'valid_name', password: '1234567' }), null);
  assert.equal(parseCredentials({ username: 'valid_name', password: 'x'.repeat(73) }), null);
  assert.equal(parseCredentials({ username: 'valid_name', password: '12345678', extra: 1 }), null);
});

test('registration creates an account without a session; login, me and logout manage sessions (AC-112–114)', async () => {
  const repo = new InMemoryAccountRepository();
  const { app, post, me } = await start(new AuthService(repo, Date.now, 30));
  try {
    const created = await post('/register', { username: 'Traveler_01', password: 'secret-pass' });
    assert.equal(created.status, 201);
    const body = (await created.json()) as { token?: string; user: { username: string } };
    assert.equal(body.user.username, 'traveler_01');
    assert.equal(body.token, undefined);
    assert.equal((await me()).status, 401);

    const duplicate = await post('/register', { username: 'traveler_01', password: 'other-pass' });
    assert.equal(duplicate.status, 409);
    assert.equal(((await duplicate.json()) as { error: { code: string } }).error.code, 'USERNAME_TAKEN');
    assert.equal(repo.userCount, 1);

    const wrong = await post('/login', { username: 'traveler_01', password: 'wrong-pass' });
    assert.equal(wrong.status, 401);
    assert.equal(((await wrong.json()) as { error: { code: string } }).error.code, 'INVALID_CREDENTIALS');
    const unknown = await post('/login', { username: 'nobody_here', password: 'whatever1' });
    assert.equal(((await unknown.json()) as { error: { code: string } }).error.code, 'INVALID_CREDENTIALS');

    const ok = await post('/login', { username: 'TRAVELER_01', password: 'secret-pass' });
    assert.equal(ok.status, 200);
    const session = (await ok.json()) as { token: string };
    assert.match(session.token, /^[A-Za-z0-9_-]{43}$/);
    assert.equal((await me(session.token)).status, 200);
    assert.equal((await me('not-a-token')).status, 401);

    assert.equal((await post('/logout', {}, session.token)).status, 204);
    const after = await me(session.token);
    assert.equal(after.status, 401);
    assert.equal(((await after.json()) as { error: { code: string } }).error.code, 'SESSION_INVALID');

    const again = await post('/login', { username: 'traveler_01', password: 'secret-pass' });
    const fresh = (await again.json()) as { token: string };
    const profile = (await (await me(fresh.token)).json()) as { user: { username: string } };
    assert.equal(profile.user.username, 'traveler_01');
  } finally {
    await app.close();
  }
});

test('concurrent duplicate registrations create exactly one account', async () => {
  const repo = new InMemoryAccountRepository();
  const { app, post } = await start(new AuthService(repo, Date.now, 30));
  try {
    const results = await Promise.all(
      [1, 2, 3].map(() => post('/register', { username: 'same_name', password: 'secret-pass' })),
    );
    assert.deepEqual(results.map((r) => r.status).sort(), [201, 409, 409]);
    assert.equal(repo.userCount, 1);
  } finally {
    await app.close();
  }
});

test('repeated wrong passwords are rate limited and expired sessions are rejected', async () => {
  let now = Date.parse('2026-12-18T00:00:00Z');
  const repo = new InMemoryAccountRepository();
  const service = new AuthService(repo, () => now, 1);
  const { app, post, me } = await start(service);
  try {
    await post('/register', { username: 'limit_me', password: 'secret-pass' });
    const { token } = (await (await post('/login', { username: 'limit_me', password: 'secret-pass' })).json()) as { token: string };
    for (let i = 0; i < 5; i++)
      assert.equal((await post('/login', { username: 'limit_me', password: 'bad-pass-' + i })).status, 401);
    const blocked = await post('/login', { username: 'limit_me', password: 'secret-pass' });
    assert.equal(blocked.status, 429);
    now += 16 * 60_000;
    assert.equal((await post('/login', { username: 'limit_me', password: 'secret-pass' })).status, 200);

    assert.equal((await me(token)).status, 200);
    now += 86_400_000;
    assert.equal((await me(token)).status, 401);
  } finally {
    await app.close();
  }
});

test('storage stores only token digests and unavailable storage answers 503', async () => {
  const repo = new InMemoryAccountRepository();
  const service = new AuthService(repo, Date.now, 30);
  await service.register({ username: 'digest_only', password: 'secret-pass' });
  const result = await service.login({ username: 'digest_only', password: 'secret-pass' }, 'test');
  assert.ok(await repo.findSession(tokenDigest(result.token)));
  assert.equal(await repo.findSession(result.token), null);

  const broken: AccountRepository = {
    createUser: async () => { throw new Error('ECONNREFUSED db password=hunter2'); },
    findByUsername: async () => { throw new Error('down'); },
    createSession: async () => { throw new Error('down'); },
    findSession: async () => { throw new Error('down'); },
    revokeSession: async () => { throw new Error('down'); },
  };
  for (const svc of [new AuthService(broken), new AuthService(null)]) {
    const { app, post } = await start(svc);
    try {
      const response = await post('/register', { username: 'any_name', password: 'secret-pass' });
      assert.equal(response.status, 503);
      const text = await response.text();
      assert.match(text, /AUTH_UNAVAILABLE/);
      assert.ok(!text.includes('hunter2'));
    } finally {
      await app.close();
    }
  }
});

test('account storage selection: memory only by explicit opt-in, MySQL with DATABASE_HOST, else unavailable', () => {
  const fakePool = (() => ({})) as never;
  assert.ok(accountRepository({ AUTH_STORAGE: 'memory', DATABASE_HOST: 'db' }, fakePool) instanceof InMemoryAccountRepository);
  assert.ok(accountRepository({ DATABASE_HOST: 'db' }, fakePool) instanceof MysqlAccountRepository);
  assert.equal(accountRepository({}, fakePool), null);
  assert.equal(accountRepository({ AUTH_STORAGE: 'mysql' }, fakePool), null);
  const failing = (() => { throw new Error('DATABASE_CONFIG_MISSING'); }) as never;
  assert.equal(accountRepository({ DATABASE_HOST: 'db' }, failing), null);
});
