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
import { loadEditorialFile, matchEditorial, parseEditorial } from '../../src/chat/poi-editorial';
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
  const first: CatalogPoi = {
    ...base.pois[0]!,
    costCoverage: { ...base.pois[0]!.costCoverage, excluded: ['Ăn uống', 'di chuyển'] },
  };
  return { ...base, pois: [first, sparse] };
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
  const { token } = await auth.register({ username: 'chat_user', password: 'secret-pass' });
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
  assert.match(prompt, /ĐỊA ĐIỂM NGƯỜI DÙNG ĐANG XEM \(chi tiết đầy đủ\):\n- id=sparse-02/);
  assert.match(prompt, /chưa có dữ liệu giờ mở cửa/);
  assert.match(prompt, /chưa có dữ liệu chi phí/);
  assert.match(prompt, /chưa rõ: vé vào cổng/);
  assert.match(prompt, /hằng ngày 08:00–18:00 \(đã xác minh\)/);
  assert.match(prompt, /Không tự cho là miễn phí/);
});

test('prompt sends duration and cost exclusions for every POI, not only the focused one', () => {
  const r = release();
  for (const focus of [null, r.pois[1]!]) {
    const prompt = buildChatSystemInstruction(r.pois, focus);
    const other = prompt.slice(prompt.indexOf('- id=' + r.pois[0]!.id));
    assert.match(other, /thời lượng tham quan: khoảng 30 phút \(đã xác minh\)/);
    assert.match(other, /không gồm: Ăn uống, di chuyển/);
    assert.match(prompt, /chưa có dữ liệu thời lượng/);
  }
  const prompt = buildChatSystemInstruction(r.pois, null);
  assert.match(prompt, /Lưu ý: chi phí trên chưa gồm/);
  assert.match(prompt, /Chỉ khi câu trả lời CÓ nêu chi phí/);
  assert.match(prompt, /KHÔNG dùng Markdown/);
});

test('prompt asks for direct, question-scoped answers and "khoảng" instead of "(ước lượng)" tags', () => {
  const r = release();
  const prompt = buildChatSystemInstruction(r.pois, null);
  assert.match(prompt, /Trả lời thẳng vào câu hỏi ngay ở câu đầu tiên/);
  assert.match(prompt, /Hỏi giờ mở cửa thì chỉ nói giờ/);
  assert.match(prompt, /KHÔNG viết thêm chữ "\(ước lượng\)"/);
  assert.match(prompt, /Giá trị ghi "chưa xác minh": thêm "\(chưa xác minh\)"/);
});

test('free (0 VND) cost items are labelled as free for the model', () => {
  const r = release();
  const base = r.pois[0]!;
  const free = {
    ...base,
    id: 'free-01',
    costItems: [{ ...base.costItems[0]!, lowVnd: 0, highVnd: 0 }],
  };
  const prompt = buildChatSystemInstruction([free], null);
  assert.match(prompt, /0 VND \(miễn phí\)\/người/);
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

test('prompt scope is travel topics only; non-catalog travel questions are still answered', () => {
  const r = release();
  const prompt = buildChatSystemInstruction(r.pois, null);
  assert.match(prompt, /CHỈ trả lời câu hỏi về du lịch hoặc liên quan đến du lịch/);
  assert.match(prompt, /giá cả và chi phí, giờ mở cửa/);
  assert.match(prompt, /Câu hỏi không liên quan du lịch .*lịch sự từ chối/);
  assert.match(prompt, /không có trong catalog: vẫn trả lời bằng hiểu biết của bạn/);
  assert.doesNotMatch(prompt, /Chỉ dùng thông tin về địa điểm trong DỮ LIỆU CATALOG/);
});

test('editorial content is parsed, matched by id AND name, and rendered into the catalog block', () => {
  const r = release();
  const parsed = parseEditorial({
    pois: [
      { id: r.pois[0]!.id, name: r.pois[0]!.name, summary: 'Tóm tắt điểm 1.', address: 'Số 1, Hội An',
        highlights: ['Điểm nhấn A'], experiences: [], visitNotes: null },
      { id: 'sparse-02', name: 'Tên khác hẳn', summary: 'Không được gắn nhầm' },
      { id: 'empty', name: 'x', summary: null, address: null, highlights: [] },
    ],
  });
  assert.equal(parsed.has('empty'), false);
  const editorial = matchEditorial(parsed, r.pois);
  assert.deepEqual([...editorial.keys()], [r.pois[0]!.id], 'name mismatch is never attached');

  const prompt = buildChatSystemInstruction(r.pois, r.pois[0]!, { editorial });
  assert.match(prompt, /giới thiệu: Tóm tắt điểm 1\./);
  assert.match(prompt, /địa chỉ tham khảo: Số 1, Hội An/);
  assert.match(prompt, /điểm nổi bật: Điểm nhấn A/);
  assert.doesNotMatch(prompt, /Không được gắn nhầm/);
  // Static catalog first, question-specific focus last (keeps the long prefix cacheable).
  assert.ok(prompt.indexOf('DỮ LIỆU CATALOG') < prompt.indexOf('ĐỊA ĐIỂM NGƯỜI DÙNG ĐANG XEM'));
});

test('real editorial handoff covers every published catalog POI', () => {
  const editorial = loadEditorialFile('../../data/poi/handoff/poi-71-editorial-completed.json');
  assert.equal(editorial.size, 71);
  assert.equal(loadEditorialFile('missing-file.json').size, 0, 'missing file degrades to catalog facts only');
});

test('transient Gemini 5xx (e.g. 503 overloaded) is retried; 429 and persistent failures are not hidden', async () => {
  const ok = { candidates: [{ finishReason: 'STOP', content: { parts: [{ text: JSON.stringify({ answer: 'Lịch trình Hội An', referencedPoiIds: [], dataGaps: [] }) }] } }] };
  const scripted = (statuses: number[]) => {
    let calls = 0;
    const fetchFn: typeof fetch = async () => {
      const status = statuses[Math.min(calls++, statuses.length - 1)]!;
      return new Response(status === 200 ? JSON.stringify(ok) : '{"error":{"status":"UNAVAILABLE"}}', { status });
    };
    return { fetchFn, calls: () => calls };
  };
  const make = (s: ReturnType<typeof scripted>) =>
    new GeminiChatProvider({ apiKey: 'k', model: 'm', fetchFn: s.fetchFn, retryBackoffMs: [1, 1] });
  const turns = [{ role: 'user' as const, text: 'Gợi ý lịch trình 1 ngày ở Hội An' }];

  const flaky = scripted([503, 200]);
  const recovered = await make(flaky).answer({ systemInstruction: 's', turns });
  assert.equal(recovered.ok, true);
  assert.equal(flaky.calls(), 2);

  const down = scripted([503]);
  const failed = await make(down).answer({ systemInstruction: 's', turns });
  assert.deepEqual([failed.ok, !failed.ok && failed.code], [false, 'PROVIDER_FAILURE']);
  assert.equal(down.calls(), 3, 'one call plus two retries, then give up');

  const limited = scripted([429]);
  const rate = await make(limited).answer({ systemInstruction: 's', turns });
  assert.deepEqual([rate.ok, !rate.ok && rate.code], [false, 'PROVIDER_RATE_LIMIT']);
  assert.equal(limited.calls(), 1, 'rate limits are never retried');
});

test('chat service preloads the catalog block at warm-up and reuses it for every question', async () => {
  const gemini = fakeGemini({ answer: 'ok', referencedPoiIds: [], dataGaps: [] });
  const provider = new GeminiChatProvider({ apiKey: 'k', model: 'm', fetchFn: gemini.fetchFn });
  const r = release();
  const editorial = parseEditorial({ pois: [{ id: r.pois[0]!.id, name: r.pois[0]!.name, summary: 'Nạp sẵn' }] });
  const limits = { dailyPerUser: 9, requestsPerMinute: 9, dailyRequests: 9 };
  const service = new ChatService(catalog, provider, limits, Date.now, editorial);
  const knowledge = () => (service as unknown as { knowledge?: object }).knowledge;

  await service.warm();
  const preloaded = knowledge();
  assert.ok(preloaded, 'warm() preloads before the first question');
  await service.ask('u1', ask('Có gì hay?') as never);
  await service.ask('u1', ask('Còn gì nữa?') as never);
  assert.equal(knowledge(), preloaded, 'same preloaded block reused, not rebuilt per request');
  assert.equal(gemini.calls.length, 2);
  for (const call of gemini.calls) assert.match(call.body.system_instruction.parts[0].text, /giới thiệu: Nạp sẵn/);
});
