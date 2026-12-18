import { ApiRequestError, normalizeBaseUrl, requestJson, type Fetcher } from './apiRequest.ts';

export interface ChatTurn {
  role: 'user' | 'model';
  text: string;
}
export interface ChatAnswer {
  answer: string;
  referencedPoiIds: string[];
  dataGaps: string[];
  datasetVersion: string;
}

export const CHAT_MAX_TURNS = 10;
export const CHAT_MAX_CHARS = 1000;

/** Keeps the newest turns within the API bound, always starting with a user turn. */
export function historyForRequest(turns: readonly ChatTurn[]): ChatTurn[] {
  const recent = turns.slice(-CHAT_MAX_TURNS);
  const start = recent.findIndex((t) => t.role === 'user');
  return start < 0 ? [] : recent.slice(start);
}

export class ChatApi {
  private readonly url: string;
  private readonly fetcher: Fetcher;
  constructor(base: string, fetcher: Fetcher = (input, init) => fetch(input, init)) {
    this.url = normalizeBaseUrl(base) + '/v1/chat/messages';
    this.fetcher = fetcher;
  }
  async send(
    token: string,
    requestId: string,
    turns: readonly ChatTurn[],
    poiId?: string,
    signal?: AbortSignal,
  ): Promise<ChatAnswer> {
    const messages = historyForRequest(turns);
    if (!messages.length || messages[messages.length - 1]!.role !== 'user')
      throw new ApiRequestError('INPUT_INVALID');
    const value = (await requestJson(this.fetcher, this.url, {
      method: 'POST',
      token,
      timeoutMs: 30000,
      signal,
      body: { requestId, ...(poiId ? { poiId } : {}), messages },
    })) as Record<string, unknown> | null;
    const strings = (x: unknown): x is string[] =>
      Array.isArray(x) && x.every((s) => typeof s === 'string');
    if (
      !value ||
      value.requestId !== requestId ||
      typeof value.answer !== 'string' ||
      !value.answer.trim() ||
      !strings(value.referencedPoiIds) ||
      !strings(value.dataGaps) ||
      typeof value.datasetVersion !== 'string'
    )
      throw new ApiRequestError('RESPONSE_INVALID');
    return {
      answer: value.answer,
      referencedPoiIds: value.referencedPoiIds,
      dataGaps: value.dataGaps,
      datasetVersion: value.datasetVersion,
    };
  }
}

export function chatErrorMessage(error: unknown): string {
  const code = error instanceof ApiRequestError ? error.code : '';
  if (code === 'SESSION_INVALID') return 'Phiên đăng nhập đã hết hạn. Hãy đăng nhập lại để tiếp tục hỏi.';
  if (code === 'AI_DISABLED_OR_UNCONFIGURED') return 'Trợ lý AI chưa được bật trên máy chủ.';
  if (code === 'AI_QUOTA_LIMIT') return 'Trợ lý đã đạt giới hạn lượt hỏi hiện tại. Hãy thử lại sau.';
  if (code === 'REQUEST_IN_PROGRESS') return 'Trợ lý đang trả lời câu hỏi trước. Hãy đợi một chút.';
  if (code === 'POI_NOT_FOUND') return 'Không tìm thấy địa điểm này trong dữ liệu hiện tại.';
  if (code === 'AI_CHAT_FAILED' || code === 'RESPONSE_INVALID')
    return 'Trợ lý chưa trả lời được. Hãy thử lại.';
  if (code === 'INPUT_INVALID') return `Câu hỏi cần có nội dung và tối đa ${CHAT_MAX_CHARS} ký tự.`;
  if (code.startsWith('DATASET') || code === 'CATALOG_UNAVAILABLE')
    return 'Dữ liệu địa điểm chưa sẵn sàng. Hãy thử lại sau.';
  if (code === 'REQUEST_CANCELLED') return 'Đã hủy câu hỏi.';
  return 'Chưa kết nối được máy chủ. Hãy kiểm tra mạng và thử lại.';
}
