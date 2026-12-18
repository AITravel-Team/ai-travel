import test from 'node:test';
import assert from 'node:assert/strict';
import { ApiRequestError } from '../../src/services/apiRequest.ts';
import {
  AuthApi,
  authErrorMessage,
  validateCredentials,
} from '../../src/services/authApi.ts';
import { ChatApi, chatErrorMessage, historyForRequest } from '../../src/services/chatApi.ts';
import {
  decodeStoredSession,
  encodeStoredSession,
  restoreSession,
} from '../../src/services/auth/sessionCore.ts';

const TOKEN = 'a'.repeat(43);
const json = (body, status = 200) => new Response(JSON.stringify(body), { status });
const recorder = (responder) => {
  const calls = [];
  const fetcher = async (url, init) => {
    calls.push({ url: String(url), init, body: init?.body ? JSON.parse(init.body) : undefined });
    return responder(String(url), init);
  };
  return { calls, fetcher };
};

test('client credential rules mirror the API and explain each field in Vietnamese', () => {
  assert.deepEqual(validateCredentials(' Minh.Tran ', '12345678', '12345678'), {});
  const errors = validateCredentials('ab', '123', 'xyz');
  assert.match(errors.username, /3–32 ký tự/);
  assert.match(errors.password, /8–72 ký tự/);
  assert.match(errors.confirm, /chưa khớp/);
  assert.match(validateCredentials('', '').username, /Hãy nhập/);
  assert.equal(validateCredentials('valid_name', '12345678').confirm, undefined);
});

test('register normalizes username, returns the session and maps API errors', async () => {
  const ok = recorder(() => json({ token: TOKEN, user: { username: 'minh.tran' } }, 201));
  const api = new AuthApi('http://localhost:3000/', ok.fetcher);
  assert.deepEqual(await api.register(' Minh.Tran ', 'secret-pass'), { token: TOKEN, username: 'minh.tran' });
  assert.equal(ok.calls[0].url, 'http://localhost:3000/v1/auth/register');
  assert.deepEqual(ok.calls[0].body, { username: 'minh.tran', password: 'secret-pass' });

  const taken = new AuthApi('http://h', async () => json({ error: { code: 'USERNAME_TAKEN' } }, 409));
  await assert.rejects(taken.register('minh', 'secret-pass'), (e) => {
    assert.ok(e instanceof ApiRequestError);
    assert.equal(e.code, 'USERNAME_TAKEN');
    assert.match(authErrorMessage(e), /đã có người dùng/);
    return true;
  });
  const malformed = new AuthApi('http://h', async () => json({ token: 'short', user: { username: 'x' } }));
  await assert.rejects(malformed.login('minh', 'secret-pass'), /RESPONSE_INVALID/);
  assert.match(authErrorMessage(new ApiRequestError('INVALID_CREDENTIALS', 401)), /chưa đúng/);
  assert.match(authErrorMessage(new ApiRequestError('AUTH_RATE_LIMIT', 429)), /15 phút/);
  assert.match(authErrorMessage(new Error('boom')), /kiểm tra mạng/);
  assert.throws(() => new AuthApi('ftp://h'), /API_URL_INVALID/);
});

test('authenticated calls send the bearer token; logout accepts an empty 204 body', async () => {
  const r = recorder((url) =>
    url.endsWith('/me') ? json({ user: { username: 'minh' } }) : new Response(null, { status: 204 }),
  );
  const api = new AuthApi('http://h', r.fetcher);
  assert.equal(await api.me(TOKEN), 'minh');
  await api.logout(TOKEN);
  assert.equal(r.calls[0].init.headers.Authorization, 'Bearer ' + TOKEN);
  assert.equal(r.calls[1].init.method, 'POST');
});

test('restoring a session: none → guest, invalid → guest and cleared, offline → kept unverified (AC-114)', async () => {
  const memory = (initial) => {
    let value = initial;
    return {
      store: {
        read: async () => value,
        write: async (v) => { value = v; },
        clear: async () => { value = null; },
      },
      get value() { return value; },
    };
  };
  const empty = memory(null);
  assert.deepEqual(await restoreSession(empty.store, async () => 'x'), { status: 'guest' });

  const stored = encodeStoredSession(TOKEN, 'minh');
  assert.deepEqual(decodeStoredSession(stored), { token: TOKEN, username: 'minh' });
  assert.equal(decodeStoredSession('{bad json'), null);

  const valid = memory(stored);
  assert.deepEqual(await restoreSession(valid.store, async () => 'minh'), {
    status: 'signedIn', username: 'minh', token: TOKEN, verified: true,
  });

  const expired = memory(stored);
  const state = await restoreSession(expired.store, async () => {
    throw new ApiRequestError('SESSION_INVALID', 401);
  });
  assert.deepEqual(state, { status: 'guest' });
  assert.equal(expired.value, null);

  const offline = memory(stored);
  const kept = await restoreSession(offline.store, async () => {
    throw new ApiRequestError('NETWORK_OR_TIMEOUT');
  });
  assert.deepEqual(kept, { status: 'signedIn', username: 'minh', token: TOKEN, verified: false });
  assert.equal(offline.value, stored);
});

test('chat sends bounded history with token and validates the answer', async () => {
  const r = recorder((_, init) => {
    const body = JSON.parse(init.body);
    return json({
      requestId: body.requestId,
      answer: 'Chưa có dữ liệu giờ mở cửa.',
      referencedPoiIds: ['poi-1'],
      dataGaps: ['giờ mở cửa'],
      datasetVersion: 'r1',
    });
  });
  const api = new ChatApi('http://h', r.fetcher);
  const turns = Array.from({ length: 13 }, (_, i) => ({ role: i % 2 ? 'model' : 'user', text: 'm' + i }));
  const answer = await api.send(TOKEN, 'req-1', turns, 'poi-1');
  assert.equal(answer.dataGaps[0], 'giờ mở cửa');
  const sent = r.calls[0].body;
  assert.equal(r.calls[0].url, 'http://h/v1/chat/messages');
  assert.equal(r.calls[0].init.headers.Authorization, 'Bearer ' + TOKEN);
  assert.equal(sent.poiId, 'poi-1');
  assert.ok(sent.messages.length <= 10);
  assert.equal(sent.messages[0].role, 'user');
  assert.equal(sent.messages.at(-1).text, 'm12');

  const mismatch = new ChatApi('http://h', async () =>
    json({ requestId: 'other', answer: 'x', referencedPoiIds: [], dataGaps: [], datasetVersion: 'r' }),
  );
  await assert.rejects(mismatch.send(TOKEN, 'req-2', [{ role: 'user', text: 'q' }]), /RESPONSE_INVALID/);
  await assert.rejects(api.send(TOKEN, 'req-3', [{ role: 'model', text: 'q' }]), /INPUT_INVALID/);
  assert.deepEqual(historyForRequest([{ role: 'model', text: 'a' }]), []);
});

test('chat cancellation and late responses are never accepted; errors read in Vietnamese', async () => {
  const controller = new AbortController();
  const api = new ChatApi('http://h', async () => {
    controller.abort();
    return json({ requestId: 'r', answer: 'late', referencedPoiIds: [], dataGaps: [], datasetVersion: 'v' });
  });
  await assert.rejects(api.send(TOKEN, 'r', [{ role: 'user', text: 'q' }], undefined, controller.signal), /REQUEST_CANCELLED/);

  const quota = new ChatApi('http://h', async () => json({ error: { code: 'AI_QUOTA_LIMIT' } }, 429));
  await assert.rejects(quota.send(TOKEN, 'r', [{ role: 'user', text: 'q' }]), (e) => {
    assert.match(chatErrorMessage(e), /giới hạn lượt hỏi/);
    return true;
  });
  assert.match(chatErrorMessage(new ApiRequestError('AI_DISABLED_OR_UNCONFIGURED', 503)), /chưa được bật/);
  assert.match(chatErrorMessage(new ApiRequestError('SESSION_INVALID', 401)), /đăng nhập lại/);
  assert.match(chatErrorMessage(new ApiRequestError('NETWORK_OR_TIMEOUT')), /kiểm tra mạng/);
});
