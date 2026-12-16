import type { AiAdapter } from '../ai/provider/adapter';
import { GeminiProvider } from '../ai/provider/gemini.provider';
import { tokenPolicy, withTokenBudget } from '../ai/provider/token-budget';
/** Key alone never enables calls. Character guards are intentionally retired. */
export function configuredAdapter(env: NodeJS.ProcessEnv = process.env, dependencies: {
    provider?: AiAdapter;
    now?: () => number;
} = {}): AiAdapter | null {
    if (env.AI_ENABLED !== 'true' || env.AI_ACCOUNT_VERIFIED !== 'true' || env.AI_FREE_TIER_CONFIRMED !== 'true' || env.AI_PROVIDER !== 'gemini' || !env.AI_API_KEY?.trim() || !env.AI_MODEL?.trim())
        return null;
    const policy = tokenPolicy(env, 'gemini');
    const timeout = Number(env.AI_TIMEOUT_MS ?? 15000);
    if (!policy || !Number.isSafeInteger(timeout) || timeout < 1 || timeout > 15000)
        return null;
    const provider = dependencies.provider ?? new GeminiProvider({ apiKey: env.AI_API_KEY, model: env.AI_MODEL, timeoutMs: timeout, maxOutputTokens: policy.outputTokens });
    return withTokenBudget(provider, policy, dependencies.now);
}
