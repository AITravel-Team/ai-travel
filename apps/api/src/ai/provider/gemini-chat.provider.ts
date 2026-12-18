import { chatResponseSchema, type ChatTurn } from '../prompts/chat.prompt';

const GEMINI_API_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

export interface ChatProviderRequest {
  systemInstruction: string;
  turns: readonly ChatTurn[];
}
export interface ChatProviderAnswer {
  answer: string;
  referencedPoiIds: string[];
  dataGaps: string[];
}
export type ChatProviderResult =
  | { ok: true; value: ChatProviderAnswer; latencyMs: number; usage?: unknown }
  | { ok: false; code: 'PROVIDER_FAILURE' | 'PROVIDER_RATE_LIMIT' | 'OUTPUT_INVALID'; latencyMs: number };

export interface ChatProvider {
  readonly model: string;
  answer(request: ChatProviderRequest, signal?: AbortSignal): Promise<ChatProviderResult>;
}

export interface GeminiChatOptions {
  apiKey: string;
  model: string;
  timeoutMs?: number;
  maxOutputTokens?: number;
  fetchFn?: typeof fetch;
  /** Waits before each retry of a transient 5xx; its length is the retry count. */
  retryBackoffMs?: readonly number[];
}

const TRANSIENT_STATUS = new Set([500, 502, 503, 504]);
const sleep = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    if (signal.aborted) return reject(new Error('aborted'));
    const timer = setTimeout(resolve, ms);
    signal.addEventListener('abort', () => (clearTimeout(timer), reject(new Error('aborted'))), { once: true });
  });

function parseAnswer(raw: string): ChatProviderAnswer | null {
  let value: unknown;
  try {
    value = JSON.parse(raw);
  } catch {
    return null;
  }
  if (typeof value !== 'object' || value === null) return null;
  const v = value as Record<string, unknown>;
  const strings = (x: unknown) => Array.isArray(x) && x.every((s) => typeof s === 'string');
  if (typeof v.answer !== 'string' || !v.answer.trim() || !strings(v.referencedPoiIds) || !strings(v.dataGaps))
    return null;
  return {
    answer: v.answer.trim().slice(0, 4000),
    referencedPoiIds: (v.referencedPoiIds as string[]).slice(0, 20),
    dataGaps: (v.dataGaps as string[]).map((s) => s.trim()).filter(Boolean).slice(0, 10),
  };
}

/** Gemini Developer API chat call. Errors never echo provider bodies, keys or user text. */
export class GeminiChatProvider implements ChatProvider {
  readonly model: string;
  private readonly apiKey: string;
  private readonly timeoutMs: number;
  private readonly maxOutputTokens: number;
  private readonly fetchFn: typeof fetch;
  private readonly retryBackoffMs: readonly number[];
  constructor(options: GeminiChatOptions) {
    this.apiKey = options.apiKey;
    this.model = options.model;
    this.timeoutMs = options.timeoutMs ?? 15_000;
    this.maxOutputTokens = options.maxOutputTokens ?? 1024;
    this.fetchFn = options.fetchFn ?? fetch;
    this.retryBackoffMs = options.retryBackoffMs ?? [600, 1500];
  }

  async answer(request: ChatProviderRequest, signal?: AbortSignal): Promise<ChatProviderResult> {
    const startedAt = Date.now();
    const elapsed = () => Date.now() - startedAt;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);
    const abort = () => controller.abort();
    signal?.addEventListener('abort', abort, { once: true });
    const body = JSON.stringify({
      system_instruction: { parts: [{ text: request.systemInstruction }] },
      contents: request.turns.map((t) => ({ role: t.role, parts: [{ text: t.text }] })),
      generationConfig: {
        response_mime_type: 'application/json',
        response_json_schema: chatResponseSchema,
        maxOutputTokens: this.maxOutputTokens,
        temperature: 0.3,
      },
    });
    const send = () =>
      this.fetchFn(`${GEMINI_API_BASE_URL}/${encodeURIComponent(this.model)}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': this.apiKey },
        signal: controller.signal,
        body,
      });
    try {
      let response = await send();
      // Gemini intermittently answers 5xx (e.g. 503 UNAVAILABLE when overloaded). Retry those
      // transient errors a couple of times inside the same overall timeout; never retry 429/4xx.
      for (const backoffMs of this.retryBackoffMs) {
        if (!TRANSIENT_STATUS.has(response.status)) break;
        if (elapsed() + backoffMs >= this.timeoutMs) break;
        await response.body?.cancel().catch(() => undefined);
        await sleep(backoffMs, controller.signal);
        response = await send();
      }
      if (response.status === 429) return { ok: false, code: 'PROVIDER_RATE_LIMIT', latencyMs: elapsed() };
      if (!response.ok) return { ok: false, code: 'PROVIDER_FAILURE', latencyMs: elapsed() };
      const payload = (await response.json()) as {
        candidates?: { finishReason?: string; content?: { parts?: { text?: string }[] } }[];
        usageMetadata?: unknown;
      };
      const candidate = payload.candidates?.[0];
      if (!candidate || candidate.finishReason === 'MAX_TOKENS' || candidate.finishReason === 'SAFETY')
        return { ok: false, code: 'OUTPUT_INVALID', latencyMs: elapsed() };
      const raw = (candidate.content?.parts ?? [])
        .map((p) => (typeof p.text === 'string' ? p.text : ''))
        .join('')
        .trim();
      const value = parseAnswer(raw);
      if (!value) return { ok: false, code: 'OUTPUT_INVALID', latencyMs: elapsed() };
      return { ok: true, value, latencyMs: elapsed(), usage: payload.usageMetadata };
    } catch {
      return { ok: false, code: 'PROVIDER_FAILURE', latencyMs: elapsed() };
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
    }
  }
}
