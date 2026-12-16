/**
 * DRAFT — theo Contract Draft v0.2 (PENDING REVIEW)
 *
 * Nguồn tham chiếu:
 * - Contract Draft v0.2 (origin/feat/week4-m03-domain-logic:docs/contracts/issue-37-contract-draft-v0.2.md, commit bb23c82)
 * - docs/product/decision-log.md: P02 (L531), Q05 (L656)
 * - docs/product/acceptance-criteria.md: AC-023..AC-033 (L395-L562)
 *
 * Lưu ý ranh giới (bb23c82 L229-L233):
 * - Gemini Developer API là ứng viên thử nghiệm ưu tiên khi khả dụng (Q05 vẫn PENDING).
 * - Adapter không tự tạo `requestId`, không tự quyết định retry, không tra catalog (`FOREIGN_POI_ID` thuộc M09).
 * - Mọi lỗi mạng, timeout (mặc định 15s), hoặc HTTP/provider error trả về `ADAPTER_FAILURE` (`PROVIDER_FAILURE`), tuyệt đối không fallback mock ngầm.
 */

import { buildItineraryPrompt } from '../prompts/itinerary.prompt';
import { itineraryResponseSchema, parseProviderResponse } from '../structured-output/response-schema';
import type { AiAdapterResult } from '../structured-output/types';
import { createProviderFailure, type AiAdapter, type AiGenerateRequest } from './adapter';

// Experimental sandbox defaults only; not an approved production provider/model/timeout policy.
const DEFAULT_GEMINI_MODEL = 'gemini-3.5-flash-lite';
const DEFAULT_TIMEOUT_MS = 15_000;
const GEMINI_API_BASE_URL = 'https://generativelanguage.googleapis.com/v1beta/models';

export interface GeminiProviderOptions {
  apiKey?: string;
  model?: string;
  timeoutMs?: number;
  fetchFn?: typeof fetch;
  maxOutputTokens?: number;
}

export interface GeminiUsageMetadata {
  promptTokenCount?: number;
  candidatesTokenCount?: number;
  totalTokenCount?: number;
}

export interface GeminiGenerateTelemetry {
  result: AiAdapterResult;
  model: string;
  latencyMs: number;
  usage?: GeminiUsageMetadata;
}

interface GeminiApiResponse {
  candidates?: Array<{
    finishReason?: string;
    content?: {
      parts?: Array<{
        text?: string;
      }>;
    };
  }>;
  usageMetadata?: GeminiUsageMetadata;
  error?: {
    message?: string;
    code?: number;
  };
}

export class GeminiProvider implements AiAdapter {
  private readonly maxOutputTokens?: number;
  private readonly apiKey?: string;
  private readonly model: string;
  private readonly timeoutMs: number;
  private readonly fetchFn: typeof fetch;

  constructor(options: GeminiProviderOptions = {}) {
    this.maxOutputTokens = options.maxOutputTokens;
    this.apiKey = options.apiKey;
    this.model = options.model ?? DEFAULT_GEMINI_MODEL;
    this.timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;
    this.fetchFn = options.fetchFn ?? fetch;
  }

  async countInputTokens(request:AiGenerateRequest):Promise<{tokens:number;method:string}>{
    const apiKey=(this.apiKey??process.env.GEMINI_API_KEY??'').trim();
    const prompt=buildItineraryPrompt(request);
    const response=await this.fetchFn(`${GEMINI_API_BASE_URL}/${encodeURIComponent(this.model)}:countTokens`,{
      method:'POST',headers:{'Content-Type':'application/json','x-goog-api-key':apiKey},signal:AbortSignal.timeout(this.timeoutMs),
      body:JSON.stringify({generateContentRequest:{model:`models/${this.model}`,systemInstruction:{parts:[{text:prompt.systemInstruction}]},contents:[{role:'user',parts:[{text:prompt.userPrompt}]}],generationConfig:{responseMimeType:'application/json',responseJsonSchema:itineraryResponseSchema(request)}}})
    });
    if(!response.ok)throw Error('TOKEN_COUNT_HTTP_'+response.status);
    const body=await response.json() as {totalTokens?:number};
    if(!Number.isSafeInteger(body.totalTokens)||body.totalTokens!<0)throw Error('TOKEN_COUNT_INVALID');
    return {tokens:body.totalTokens!,method:'gemini_countTokens'};
  }

  async generate(request: AiGenerateRequest): Promise<AiAdapterResult> {
    const telemetry = await this.generateWithTelemetry(request);
    console.info('[PlannerUsage]',{provider:'gemini',model:telemetry.model,latencyMs:telemetry.latencyMs,usage:telemetry.usage??null});
    return telemetry.result;
  }

  async generateWithTelemetry(request: AiGenerateRequest): Promise<GeminiGenerateTelemetry> {
    const startedAt = Date.now();
    const apiKey = (this.apiKey ?? process.env.GEMINI_API_KEY ?? '').trim();

    if (!apiKey) {
      return {
        result: createProviderFailure('Missing GEMINI_API_KEY environment variable.'),
        model: this.model,
        latencyMs: Date.now() - startedAt,
      };
    }

    const { systemInstruction, userPrompt } = buildItineraryPrompt(request);
    const endpoint = `${GEMINI_API_BASE_URL}/${encodeURIComponent(this.model)}:generateContent`;

    const controller = new AbortController();
    const timer = setTimeout(() => {
      controller.abort();
    }, this.timeoutMs);

    try {
      const response = await this.fetchFn(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': apiKey,
        },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemInstruction }],
          },
          contents: [
            {
              role: 'user',
              parts: [{ text: userPrompt }],
            },
          ],
          generationConfig: {
            response_mime_type: 'application/json',
            response_json_schema: itineraryResponseSchema(request),
            ...(this.maxOutputTokens ? { maxOutputTokens: this.maxOutputTokens } : {}),
          },
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        // Do not expose provider body; it can echo submitted data or credentials.
        return {
          result: createProviderFailure(`Gemini API returned HTTP ${response.status}`),
          model: this.model,
          latencyMs: Date.now() - startedAt,
        };
      }

      const payload = (await response.json()) as GeminiApiResponse;
      if (payload.error?.message) {
        return {
          result: createProviderFailure('Gemini API returned an error.'),
          model: this.model,
          latencyMs: Date.now() - startedAt,
          usage: payload.usageMetadata,
        };
      }

      const parts = payload.candidates?.[0]?.content?.parts ?? [];
      if (payload.candidates?.[0]?.finishReason === 'MAX_TOKENS') return {
        result: createProviderFailure('GEMINI_OUTPUT_TRUNCATED'), model:this.model,
        latencyMs:Date.now()-startedAt, usage:payload.usageMetadata,
      };
      const rawText = parts
        .map((part) => (typeof part.text === 'string' ? part.text : ''))
        .join('')
        .trim();

      if (!rawText) {
        return {
          result: createProviderFailure('Gemini API returned empty candidate text.'),
          model: this.model,
          latencyMs: Date.now() - startedAt,
          usage: payload.usageMetadata,
        };
      }

      const result = parseProviderResponse(rawText, request);

      return {
        result,
        model: this.model,
        latencyMs: Date.now() - startedAt,
        usage: payload.usageMetadata,
      };
    } catch (error) {
      const isAbort =
        error instanceof Error && (error.name === 'AbortError' || error.name === 'TimeoutError');
      const message = isAbort
        ? `Gemini API request timed out after ${this.timeoutMs}ms.`
        : 'Gemini API network error.';

      return {
        result: createProviderFailure(message),
        model: this.model,
        latencyMs: Date.now() - startedAt,
      };
    } finally {
      clearTimeout(timer);
    }
  }
}
