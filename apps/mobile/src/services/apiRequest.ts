/** Minimal JSON transport shared by account and assistant clients. No server internals imported. */
export class ApiRequestError extends Error {
  readonly code: string;
  readonly status: number;
  constructor(code: string, status = 0) {
    super(code);
    this.code = code;
    this.status = status;
  }
}

export interface RequestOptions {
  method?: 'GET' | 'POST';
  body?: unknown;
  token?: string | null;
  timeoutMs?: number;
  signal?: AbortSignal;
}

export type Fetcher = typeof fetch;

export function normalizeBaseUrl(base: string): string {
  const trimmed = base.trim();
  if (!/^https?:\/\//.test(trimmed)) throw new ApiRequestError('API_URL_INVALID');
  return trimmed.replace(/\/$/, '');
}

const isRecord = (v: unknown): v is Record<string, unknown> =>
  typeof v === 'object' && v !== null && !Array.isArray(v);

export async function requestJson(
  fetcher: Fetcher,
  url: string,
  { method = 'GET', body, token, timeoutMs = 20000, signal }: RequestOptions = {},
): Promise<unknown> {
  if (signal?.aborted) throw new ApiRequestError('REQUEST_CANCELLED');
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  const abort = () => controller.abort();
  signal?.addEventListener('abort', abort, { once: true });
  try {
    const response = await fetcher(url, {
      method,
      signal: controller.signal,
      headers: {
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
        ...(token ? { Authorization: 'Bearer ' + token } : {}),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
    const text = await response.text();
    // A transport can resolve after cancellation; never accept that result.
    if (signal?.aborted) throw new ApiRequestError('REQUEST_CANCELLED');
    if (controller.signal.aborted) throw new ApiRequestError('NETWORK_OR_TIMEOUT');
    let value: unknown = null;
    if (text) {
      try {
        value = JSON.parse(text);
      } catch {
        throw new ApiRequestError(response.ok ? 'RESPONSE_INVALID' : 'API_UNAVAILABLE', response.status);
      }
    }
    if (!response.ok) {
      const code =
        isRecord(value) && isRecord(value.error) && typeof value.error.code === 'string'
          ? value.error.code
          : 'API_UNAVAILABLE';
      throw new ApiRequestError(code, response.status);
    }
    return value;
  } catch (error) {
    if (error instanceof ApiRequestError) throw error;
    throw new ApiRequestError(signal?.aborted ? 'REQUEST_CANCELLED' : 'NETWORK_OR_TIMEOUT');
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener('abort', abort);
  }
}
