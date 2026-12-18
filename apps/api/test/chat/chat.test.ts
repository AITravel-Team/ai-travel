import 'reflect-metadata';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { Module } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import type { CatalogPoi } from '@ai-travel/domain';
import { AuthGuard } from '../../src/auth/auth.guard';
import { AuthService } from '../../src/auth/auth.service';
import { InMemoryAccountRepository } from '../../src/auth/account-repository';
import { buildChatSystemInstruction } from '../../src/ai/prompts/chat.prompt';
import { GeminiChatProvider, type ChatProvider } from '../../src/ai/provider/gemini-chat.provider';
import { ChatController } from '../../src/chat/chat.controller';
import {
  ChatService,
  configuredChatProvider,
  parseChatRequest,
  type CatalogSource,
} from '../../src/chat/chat.service';
import { ApiExceptionFilter } from '../../src/travel/api-exception.filter';
import { testRelease } from '../travel/fixtures';

function release() {
  const base = testRelease();
  const sparse: CatalogPoi = {
    ...base.pois[0]!,
    id: 'sparse-02',
    name: 'Điểm thiếu dữ liệu',
    hours: null,
    costItems: [],
    durationMinutes: null,
    durationEvidence: null,
    costCoverage: { ...base.pois[0]!.costCoverage, complete: false, included: [], unknown: ['vé vào cổng'] },
  };
  return { ...base, pois: [base.pois[0]!, sparse] };
}
const catalog: CatalogSource = { catalog: async () => release() };

function fakeGemini(answer: unknown, status = 200) {
  const calls: { url: string; body: any; headers: Record<string, string> }[] = [];
  const fetchFn: typeof fetch = async (url, init) => {
    calls.push({ url: String(url), body: JSON.parse(String(init?.body)), headers: init?.headers as Record<string, string> });
    return new Response(
      JSON.stringify({ candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify(answer) }] } }] }),
      { status },
    );
  };
  return { fetchFn, calls };
}

async function start(chat: ChatService) {
  const repo = new InMemoryAccountRepository();
  const auth = new AuthService(repo, Date.now, 30);
  await auth.register({ username: 'chat_user', password: 'secret-pass' });
  const { token } = await auth.login({ username: 'chat_user', password: 'secret-pass' }, 'chat-test');
  class Root {}
  Module({
    controllers: [ChatController],
    providers: [{ provide: AuthService, useValue: auth }, AuthGuard, { provide: ChatService, useValue: chat }],
  })(Root);
  const app = await NestFactory.create(Root, { logger: false });
  app.useGlobalFilters(new ApiExceptionFilter());
  await app.listen(0, '127.0.0.1');
  const url = (await app.getUrl()) + '/v1/chat/messages';
  const send = (body: unknown, auth: string | null = token) =>
    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', ...(auth ? { Authorization: 'Bearer ' + auth } : {}) },
      body: JSON.stringify(body),
    });
  return { app, send };
}

const ask = (text: string, poiId?: string) => ({
  requestId: 'req-1',
  ...(poiId ? { poiId } : {}),
  messages: [{ role: 'user', text }],
});

test('chat request validation bounds turns, roles and text', () => {
  assert.ok(parseChatRequest(ask('Giờ mở cửa?')));
  assert.equal(parseChatRequest({ requestId: 'r', messages: [] }), null);
  assert.equal(parseChatRequest({ requestId: 'r', messages: [{ role: 'model', text: 'hi' }] }), null);
  assert.equal(parseChatRequest({ requestId: 'r', messages: [{ role: 'user', text: 'x'.repeat(1001) }] }), null);
  assert.equal(parseChatRequest({ requestId: 'r', messages: [{ role: 'system', text: 'hi' }] }), null);
  const tooMany = Array.from({ length: 11 }, (_, i) => ({ role: i % 2 ? 'model' : 'user', text: 'a' }));
  assert.equal(parseChatRequest({ requestId: 'r', messages: tooMany }), null);
});

test('provider is disabled unless every explicit AI gate is set', () => {
  const env = {
    AI_ENABLED: 'true', AI_ACCOUNT_VERIFIED: 'true', AI_FREE_TIER_CONFIRMED: 'true',
    AI_PROVIDER: 'gemini', AI_API_KEY: 'k', AI_MODEL: 'gemini-test',
  };
  assert.ok(configuredChatProvider(env));
  assert.equal(configuredChatProvider({ ...env, AI_FREE_TIER_CONFIRMED: 'false' }), null);
  assert.equal(configuredChatProvider({ ...env, AI_API_KEY: ' ' }), null);
  assert.equal(configuredChatProvider({ ...env, CHAT_MODEL: 'chat-model' })?.model, 'chat-model');
});

test('prompt marks missing and estimated data instead of inventing it (AC-120)', () => {
  const r = release();
  const prompt = buildChatSystemInstruction(r.pois, r.pois[1]!);
  assert.match(prompt, /ĐỊA ĐIỂM NGƯỜI DÙNG ĐANG XEM:\n- id=sparse-02/);
  assert.match(prompt, /chưa có dữ liệu giờ mở cửa/);
  assert.match(prompt, /chưa có dữ liệu chi phí/);
  assert.match(prompt, /chưa rõ: vé vào cổng/);
  assert.match(prompt, /hằng ngày 08:00–18:00 \(đã xác minh\)/);
  assert.match(prompt, /Không tự cho là miễn phí/);
});

test('authenticated chat answers with catalog-only references and no user identity sent', async () => {
  const gemini = fakeGemini({
    answer: 'Chưa có dữ liệu giờ mở cửa của điểm này.',
    referencedPoiIds: ['sparse-02', 'foreign-poi'],
    dataGaps: ['giờ mở cửa'],
  });
  const provider = new GeminiChatProvider({ apiKey: 'test-key', model: 'gemini-test', fetchFn: gemini.fetchFn });
  const { app, send } = await start(new ChatService(catalog, provider));
  try {
    assert.equal((await send(ask('Giờ mở cửa?', 'sparse-02'), null)).status, 401);
    const response = await send(ask('Giờ mở cửa?', 'sparse-02'));
    assert.equal(response.status, 200);
    const body = (await response.json()) as Record<string, unknown>;
    assert.deepEqual(body, {
      requestId: 'req-1',
      answer: 'Chưa có dữ liệu giờ mở cửa của điểm này.',
      referencedPoiIds: ['sparse-02'],
      dataGaps: ['giờ mở cửa'],
      datasetVersion: 'test-release',
    });
    assert.equal(gemini.calls.length, 1);
    const sent = JSON.stringify(gemini.calls[0]!.body);
    assert.ok(!sent.includes('chat_user'));
    assert.equal(gemini.calls[0]!.headers['x-goog-api-key'], 'test-key');
    assert.match(gemini.calls[0]!.url, /gemini-test:generateContent$/);
    assert.equal((await send(ask('?', 'missing-poi'))).status, 404);
    assert.equal((await send({ requestId: 'r', messages: [] })).status, 422);
  } finally {
    await app.close();
  }
});

test('disabled AI, provider errors and quota return controlled errors', async () => {
  const disabled = await start(new ChatService(catalog, null));
  try {
    const r = await disabled.send(ask('Xin chào'));
    assert.equal(r.status, 503);
    assert.match(await r.text(), /AI_DISABLED_OR_UNCONFIGURED/);
  } finally {
    await disabled.app.close();
  }

  const failing: ChatProvider = { model: 'm', answer: async () => ({ ok: false, code: 'OUTPUT_INVALID', latencyMs: 1 }) };
  const broken = await start(new ChatService(catalog, failing));
  try {
    const r = await broken.send(ask('Xin chào'));
    assert.equal(r.status, 502);
    assert.match(await r.text(), /AI_CHAT_FAILED/);
  } finally {
    await broken.app.close();
  }

  const rate = fakeGemini({}, 429);
  const limited = await start(new ChatService(catalog, new GeminiChatProvider({ apiKey: 'k', model: 'm', fetchFn: rate.fetchFn })));
  try {
    assert.equal((await limited.send(ask('Xin chào'))).status, 429);
  } finally {
    await limited.app.close();
  }

  const okProvider: ChatProvider = {
    model: 'm',
    answer: async () => ({ ok: true, latencyMs: 1, value: { answer: 'Được', referencedPoiIds: [], dataGaps: [] } }),
  };
  const quota = await start(new ChatService(catalog, okProvider, { dailyPerUser: 2, requestsPerMinute: 10, dailyRequests: 100 }));
  try {
    assert.equal((await quota.send(ask('1'))).status, 200);
    assert.equal((await quota.send(ask('2'))).status, 200);
    const third = await quota.send(ask('3'));
    assert.equal(third.status, 429);
    assert.match(await third.text(), /AI_QUOTA_LIMIT/);
  } finally {
    await quota.app.close();
  }
});

test('malformed Gemini output is rejected rather than shown', async () => {
  const bad = fakeGemini({ answer: '', referencedPoiIds: [], dataGaps: [] });
  const provider = new GeminiChatProvider({ apiKey: 'k', model: 'm', fetchFn: bad.fetchFn });
  const result = await provider.answer({ systemInstruction: 's', turns: [{ role: 'user', text: 'q' }] });
  assert.deepEqual(result.ok, false);
});
