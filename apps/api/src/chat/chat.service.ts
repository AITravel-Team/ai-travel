import { isRecord, type CatalogPoi } from '@ai-travel/domain';
import {
  buildCatalogBlock,
  buildChatSystemInstruction,
  type ChatTurn,
  type PoiEditorial,
} from '../ai/prompts/chat.prompt';
import { matchEditorial } from './poi-editorial';
import { GeminiChatProvider, type ChatProvider } from '../ai/provider/gemini-chat.provider';
import { apiError } from '../travel/travel.service';

export const MAX_TURNS = 10;
export const MAX_TURN_CHARS = 1000;

export interface ChatRequest {
  requestId: string;
  poiId?: string;
  messages: ChatTurn[];
}
export interface ChatResponse {
  requestId: string;
  answer: string;
  referencedPoiIds: string[];
  dataGaps: string[];
  datasetVersion: string;
}
export interface ChatLimits {
  dailyPerUser: number;
  requestsPerMinute: number;
  dailyRequests: number;
}
export interface CatalogSource {
  catalog(version?: string): Promise<{ releaseId: string; pois: CatalogPoi[] }>;
}

const positive = (value: string | undefined, fallback: number) => {
  const n = Number(value ?? fallback);
  return Number.isSafeInteger(n) && n > 0 ? n : fallback;
};

export function chatLimits(env: NodeJS.ProcessEnv = process.env): ChatLimits {
  return {
    dailyPerUser: positive(env.CHAT_DAILY_LIMIT_PER_USER, 30),
    requestsPerMinute: positive(env.CHAT_REQUESTS_PER_MINUTE, 10),
    dailyRequests: positive(env.CHAT_DAILY_REQUEST_LIMIT, 200),
  };
}

/** Same explicit opt-in gates as the planner: a key alone never enables calls. */
export function configuredChatProvider(
  env: NodeJS.ProcessEnv = process.env,
  fetchFn?: typeof fetch,
): ChatProvider | null {
  const model = (env.CHAT_MODEL?.trim() || env.AI_MODEL?.trim()) ?? '';
  if (
    env.AI_ENABLED !== 'true' ||
    env.AI_ACCOUNT_VERIFIED !== 'true' ||
    env.AI_FREE_TIER_CONFIRMED !== 'true' ||
    env.AI_PROVIDER !== 'gemini' ||
    !env.AI_API_KEY?.trim() ||
    !model
  )
    return null;
  const timeoutMs = Number(env.AI_TIMEOUT_MS ?? 15000);
  if (!Number.isSafeInteger(timeoutMs) || timeoutMs < 1 || timeoutMs > 30000) return null;
  return new GeminiChatProvider({
    apiKey: env.AI_API_KEY.trim(),
    model,
    timeoutMs,
    maxOutputTokens: positive(env.CHAT_OUTPUT_TOKEN_CAP, 1024),
    ...(fetchFn ? { fetchFn } : {}),
  });
}

export function parseChatRequest(body: unknown): ChatRequest | null {
  if (!isRecord(body) || Object.keys(body).some((k) => !['requestId', 'poiId', 'messages'].includes(k)))
    return null;
  if (typeof body.requestId !== 'string' || !/^[A-Za-z0-9_-]{1,100}$/.test(body.requestId)) return null;
  if (body.poiId !== undefined && (typeof body.poiId !== 'string' || !/^[A-Za-z0-9_-]{1,64}$/.test(body.poiId)))
    return null;
  if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > MAX_TURNS) return null;
  const messages: ChatTurn[] = [];
  for (const m of body.messages) {
    if (!isRecord(m) || Object.keys(m).some((k) => k !== 'role' && k !== 'text')) return null;
    if ((m.role !== 'user' && m.role !== 'model') || typeof m.text !== 'string') return null;
    const text = m.text.trim();
    if (!text || text.length > MAX_TURN_CHARS) return null;
    messages.push({ role: m.role, text });
  }
  if (messages[messages.length - 1]!.role !== 'user' || messages[0]!.role !== 'user') return null;
  return {
    requestId: body.requestId,
    ...(body.poiId === undefined ? {} : { poiId: body.poiId as string }),
    messages,
  };
}

const vnDay = (ms: number) =>
  new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Ho_Chi_Minh' }).format(ms);

/** Stateless Q&A over the published catalog. No chat text is stored or logged. */
export class ChatService {
  private readonly inFlight = new Set<string>();
  private readonly perUser = new Map<string, number>();
  private calls: number[] = [];
  /** Catalog block rendered once per release and reused for every question. */
  private knowledge?: {
    releaseId: string;
    pois: CatalogPoi[];
    catalogBlock: string;
    editorial: ReadonlyMap<string, PoiEditorial>;
  };
  constructor(
    private readonly catalog: CatalogSource,
    private readonly provider: ChatProvider | null,
    private readonly limits: ChatLimits = chatLimits(),
    private readonly now: () => number = Date.now,
    private readonly editorial: ReadonlyMap<string, PoiEditorial & { name?: string }> = new Map(),
  ) {}

  /** Preloads POI facts + editorial content into the reusable prompt block. */
  private async preloaded() {
    const release = await this.catalog.catalog();
    if (this.knowledge?.releaseId === release.releaseId) return this.knowledge;
    const editorial = matchEditorial(this.editorial, release.pois);
    this.knowledge = {
      releaseId: release.releaseId,
      pois: release.pois,
      catalogBlock: buildCatalogBlock(release.pois, editorial),
      editorial,
    };
    return this.knowledge;
  }

  /** Called at startup so the first question does not pay the preload cost. Never throws. */
  async warm(): Promise<void> {
    if (!this.provider) return;
    try {
      const k = await this.preloaded();
      console.info('[ChatKnowledge] preloaded', {
        releaseId: k.releaseId,
        pois: k.pois.length,
        withEditorial: k.editorial.size,
      });
    } catch {
      console.warn('[ChatKnowledge] catalog unavailable at startup; will retry on first question');
    }
  }

  private reserve(userId: string): void {
    const time = this.now();
    const day = vnDay(time);
    for (const key of this.perUser.keys()) if (!key.endsWith('|' + day)) this.perUser.delete(key);
    this.calls = this.calls.filter((t) => time - t < 86_400_000);
    const userKey = userId + '|' + day;
    const used = this.perUser.get(userKey) ?? 0;
    if (used >= this.limits.dailyPerUser || this.calls.length >= this.limits.dailyRequests)
      apiError(429, 'AI_QUOTA_LIMIT');
    if (this.calls.filter((t) => time - t < 60_000).length >= this.limits.requestsPerMinute)
      apiError(429, 'AI_QUOTA_LIMIT', true);
    // Charge before the call: failed provider requests still consume free-tier quota.
    this.perUser.set(userKey, used + 1);
    this.calls.push(time);
  }

  async ask(userId: string, request: ChatRequest): Promise<ChatResponse> {
    if (!this.provider) apiError(503, 'AI_DISABLED_OR_UNCONFIGURED');
    if (this.inFlight.has(userId)) apiError(409, 'REQUEST_IN_PROGRESS', true);
    this.inFlight.add(userId);
    try {
      const release = await this.preloaded();
      const focus = request.poiId ? release.pois.find((p) => p.id === request.poiId) ?? null : null;
      if (request.poiId && !focus) apiError(404, 'POI_NOT_FOUND');
      this.reserve(userId);
      const result = await this.provider.answer({
        systemInstruction: buildChatSystemInstruction(release.pois, focus, {
          catalogBlock: release.catalogBlock,
          editorial: release.editorial,
        }),
        turns: request.messages,
      });
      console.info('[ChatUsage]', {
        provider: 'gemini',
        model: this.provider.model,
        latencyMs: result.latencyMs,
        outcome: result.ok ? 'ok' : result.code,
        usage: result.ok ? (result.usage ?? null) : null,
      });
      if (!result.ok) {
        if (result.code === 'PROVIDER_RATE_LIMIT') apiError(429, 'AI_QUOTA_LIMIT', true);
        apiError(502, 'AI_CHAT_FAILED', true);
      }
      const ids = new Set(release.pois.map((p) => p.id));
      return {
        requestId: request.requestId,
        answer: result.value.answer,
        referencedPoiIds: [...new Set(result.value.referencedPoiIds.filter((id) => ids.has(id)))],
        dataGaps: result.value.dataGaps,
        datasetVersion: release.releaseId,
      };
    } finally {
      this.inFlight.delete(userId);
    }
  }
}
