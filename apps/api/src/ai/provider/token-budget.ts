import { getEncoding } from 'js-tiktoken';
import { buildItineraryPrompt } from '../prompts/itinerary.prompt';
import { itineraryResponseSchema } from '../structured-output/response-schema';
import { createProviderFailure, type AiAdapter, type AiGenerateRequest } from './adapter';
export interface TokenPolicy {
    provider: 'gemini' | 'groq';
    model: string;
    contextTokens: number;
    inputTokens: number;
    outputTokens: number;
    safetyTokens: number;
    tokensPerMinute: number;
    dailyTokens: number;
    rpm: number;
    dailyRequests: number;
}
const encoding = getEncoding('o200k_base');
/** Local estimate, NOT Gemini's tokenizer or an exact GPT-OSS Harmony count. Includes schema/framing and a safety multiplier. */
export function estimateInputTokens(request: AiGenerateRequest): number {
    const prompt = buildItineraryPrompt(request);
    return Math.ceil(encoding.encode(prompt.systemInstruction + '\n' + prompt.userPrompt + JSON.stringify(itineraryResponseSchema(request))).length * 1.2) + 128;
}
export const compactRequest = (request: AiGenerateRequest): AiGenerateRequest => ({ ...request, contextMode: 'compact' });
export function tokenPolicy(env: NodeJS.ProcessEnv, provider: 'gemini' | 'groq'): TokenPolicy | null {
    const prefix = provider === 'gemini' ? 'AI' : 'GROQ';
    const model = env[prefix + '_MODEL'] ?? '';
    // These defaults are model-specific; unknown models require explicit limits.
    const known = provider === 'gemini' && ['gemini-3.5-flash-lite', 'gemini-3.1-flash-lite'].includes(model) ? 1048576 : provider === 'groq' && model === 'openai/gpt-oss-120b' ? 131072 : 0;
    const contextTokens = Number(env[prefix + '_MODEL_CONTEXT_TOKENS'] ?? known);
    const policy: TokenPolicy = { provider, model, contextTokens, inputTokens: Number(env[prefix + '_INPUT_TOKEN_BUDGET'] ?? (provider === 'gemini' ? 65536 : 24000)), outputTokens: Number(env[prefix + '_OUTPUT_TOKEN_CAP']), safetyTokens: Number(env[prefix + '_TOKEN_SAFETY_MARGIN'] ?? 512), tokensPerMinute: Number(env[prefix + '_TOKENS_PER_MINUTE'] ?? (provider === 'gemini' ? 250000 : 8000)), dailyTokens: Number(env[prefix + '_DAILY_TOKEN_LIMIT'] ?? (provider === 'gemini' ? 1000000 : 200000)), rpm: Number(env[prefix + '_REQUESTS_PER_MINUTE']), dailyRequests: Number(env[prefix + '_DAILY_REQUEST_LIMIT']) };
    return Object.values(policy).filter(v => typeof v === 'number').every(v => Number.isSafeInteger(v) && v > 0) && policy.outputTokens + policy.safetyTokens < policy.contextTokens ? policy : null;
}
/** No POI slicing: compact only removes non-operational prose and uses reversible dictionaries. */
export function withTokenBudget(provider: AiAdapter, policy: TokenPolicy, now: () => number = Date.now): AiAdapter {
    let calls: {
        at: number;
        reserved: number;
        charged: number;
    }[] = [];
    const count = async (request: AiGenerateRequest) => provider.countInputTokens ? provider.countInputTokens(request) : { tokens: estimateInputTokens(request), method: 'o200k_base_estimate_20pct_margin' };
    return { async generate(request) {
            const time = now();
            calls = calls.filter(c => time - c.at < 86400000);
            const quota = () => ({dailyRequestsUsed: calls.length, dailyRequestLimit: policy.dailyRequests, dailyTokensCharged: calls.reduce((n,c)=>n+c.charged,0), dailyTokenLimit: policy.dailyTokens});
            const exhausted = () => calls.length >= policy.dailyRequests ? 'DAILY_REQUEST_LIMIT' : calls.reduce((n,c)=>n+c.charged,0) >= policy.dailyTokens ? 'DAILY_TOKEN_LIMIT' : null;
            const limit = exhausted();
            if (limit) {console.info('[PlannerQuota]', {...quota(), blocked: limit}); return createProviderFailure(limit);}
            const ceiling = Math.min(policy.inputTokens, policy.contextTokens - policy.outputTokens - policy.safetyTokens, policy.tokensPerMinute - policy.outputTokens - policy.safetyTokens);
            let prepared = request;
            let measured;
            try {
                measured = await count(prepared);
                if (measured.tokens > ceiling) {
                    prepared = compactRequest(request);
                    measured = await count(prepared);
                }
            }
            catch {
                return createProviderFailure('TOKEN_COUNT_UNAVAILABLE');
            }
            const reserved = measured.tokens + policy.outputTokens + policy.safetyTokens;
            console.info('[PlannerTokens]', { provider: policy.provider, model: policy.model, candidateCount: prepared.poiWhitelist.length, mode: prepared.contextMode ?? 'full', inputTokens: measured.tokens, countMethod: measured.method, inputBudget: ceiling, reservedTokens: reserved });
            if (!Number.isSafeInteger(measured.tokens) || measured.tokens < 0 || measured.tokens > ceiling)
                return createProviderFailure('TOKEN_BUDGET_EXCEEDED');
            const minute = calls.filter(c => time - c.at < 60000);
            if (minute.length >= policy.rpm || minute.reduce((n, c) => n + c.reserved, 0) + reserved > policy.tokensPerMinute)
                return createProviderFailure('RATE_LIMIT');
            const dailyLimit = calls.length >= policy.dailyRequests ? 'DAILY_REQUEST_LIMIT' : calls.reduce((n,c)=>n+c.charged,0) + reserved > policy.dailyTokens ? 'DAILY_TOKEN_LIMIT' : null;
            if (dailyLimit) {console.info('[PlannerQuota]', {...quota(), blocked: dailyLimit}); return createProviderFailure(dailyLimit);}
            const entry = {at: now(), reserved, charged: reserved};
            calls.push(entry);
            if (!provider.generateWithTelemetry) return provider.generate(prepared);
            const telemetry = await provider.generateWithTelemetry(prepared);
            console.info('[PlannerUsage]', {provider: policy.provider, model: telemetry.model, latencyMs: telemetry.latencyMs, usage: telemetry.usage ?? null});
            const usage = telemetry.usage;
            // Reconcile only authoritative, internally consistent usage. Failed/unknown
            // requests retain their full reservation; never refund requests or reset quota.
            if (usage && Number.isSafeInteger(usage.totalTokenCount) && Number.isSafeInteger(usage.promptTokenCount) &&
                usage.promptTokenCount! >= measured.tokens && usage.totalTokenCount! >= usage.promptTokenCount! &&
                (usage.candidatesTokenCount === undefined || (Number.isSafeInteger(usage.candidatesTokenCount) && usage.candidatesTokenCount >= 0 && usage.totalTokenCount! >= usage.promptTokenCount! + usage.candidatesTokenCount))) {
                entry.charged = usage.totalTokenCount!;
            }
            console.info('[PlannerQuota]', {...quota(), reservedTokens: reserved, chargedTokens: entry.charged, usageReconciled: entry.charged !== reserved});
            return telemetry.result;
        } };
}
