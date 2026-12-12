import {
  canonicalJson,
  isRecord,
  sameTarget,
  assertCatalogPois,
  validationResultValid,
  proposalResponseValid,
  type ProposalResponse,
  type Itinerary,
  type TripInput,
  type Target,
  type ValidationResult,
  type ValidationSummary,
} from '@ai-travel/domain';
export type { ProposalResponse } from '@ai-travel/domain';
export class TravelApiError extends Error {
  readonly code: string;
  constructor(code: string) {
    super(code);
    this.code = code;
  }
}
function catalogShape(p: unknown): boolean {
  try {
    assertCatalogPois([p]);
    return true;
  } catch {
    return false;
  }
}
export class TravelApi {
  private readonly base: string;
  private readonly digest: (text: string) => Promise<string>;
  private readonly fetcher: typeof fetch;
  constructor(
    base: string,
    digest: (text: string) => Promise<string>,
    fetcher: typeof fetch = (input, init) => fetch(input, init),
  ) {
    this.base = base;
    this.digest = digest;
    this.fetcher = fetcher;
    if (!/^https?:\/\//.test(base)) throw new TravelApiError('API_URL_INVALID');
  }
  hash(snapshot: Itinerary): Promise<string> {
    return this.digest(canonicalJson(snapshot));
  }
  async datasetVersion(signal?: AbortSignal): Promise<string> {
    const catalog = await this.json('/catalog?limit=1', undefined, signal);
    if (!isRecord(catalog) || typeof catalog.datasetVersion !== 'string')
      throw new TravelApiError('RESPONSE_INVALID');
    return catalog.datasetVersion;
  }
  async catalogItems(signal?: AbortSignal): Promise<import('@ai-travel/domain').CatalogPoi[]> {
    const items: import('@ai-travel/domain').CatalogPoi[] = [];
    let cursor: string | null = null,
      version: string | undefined;
    do {
      const value = await this.json(
        '/catalog?limit=50' +
          (version ? '&datasetVersion=' + encodeURIComponent(version) : '') +
          (cursor ? '&cursor=' + encodeURIComponent(cursor) : ''),
        undefined,
        signal,
      );
      if (
        !isRecord(value) ||
        typeof value.datasetVersion !== 'string' ||
        (version && value.datasetVersion !== version) ||
        !Array.isArray(value.items) ||
        (value.nextCursor !== null && typeof value.nextCursor !== 'string') ||
        !value.items.every(catalogShape)
      )
        throw new TravelApiError('RESPONSE_INVALID');
      version = value.datasetVersion;
      const next = value.nextCursor as string | null;
      if (next !== null && (!/^\d+$/.test(next) || Number(next) <= Number(cursor ?? 0) || Number(next) > 500 || value.items.length === 0))
        throw new TravelApiError('RESPONSE_INVALID');
      items.push(...(value.items as import('@ai-travel/domain').CatalogPoi[]));
      cursor = next;
      if (items.length > 500) throw new TravelApiError('RESPONSE_INVALID');
    } while (cursor !== null);
    if (new Set(items.map((p) => p.id)).size !== items.length)
      throw new TravelApiError('RESPONSE_INVALID');
    return items;
  }
  private async json(path: string, body?: unknown, signal?: AbortSignal): Promise<unknown> {
    if (signal?.aborted) throw new TravelApiError('REQUEST_CANCELLED');
    const controller = new AbortController(),
      timer = setTimeout(() => controller.abort(), path === '/itineraries/proposals' ? 70000 : 20000);
    const abort = () => controller.abort();
    signal?.addEventListener('abort', abort, { once: true });
    if (signal?.aborted) controller.abort();
    try {
      const response = await this.fetcher(this.base.replace(/\/$/, '') + '/v1' + path, {
        method: body === undefined ? 'GET' : 'POST',
        signal: controller.signal,
        headers: { 'Content-Type': 'application/json' },
        ...(body === undefined ? {} : { body: JSON.stringify(body) }),
      });
      const value: unknown = await response.json();
      // A transport/test adapter can resolve after cancellation. Never accept that result.
      if (signal?.aborted) throw new TravelApiError('REQUEST_CANCELLED');
      if (controller.signal.aborted) throw new TravelApiError('NETWORK_OR_TIMEOUT');
      if (!response.ok)
        throw new TravelApiError(
          isRecord(value) && isRecord(value.error) && typeof value.error.code === 'string'
            ? value.error.code
            : 'API_UNAVAILABLE',
        );
      return value;
    } catch (e) {
      if (e instanceof TravelApiError) throw e;
      throw new TravelApiError(signal?.aborted ? 'REQUEST_CANCELLED' : 'NETWORK_OR_TIMEOUT');
    } finally {
      clearTimeout(timer);
      signal?.removeEventListener('abort', abort);
    }
  }
  async propose(
    requestId: string,
    tripInput: TripInput,
    signal?: AbortSignal,
  ): Promise<ProposalResponse> {
    const inputSnapshot: TripInput = JSON.parse(JSON.stringify(tripInput));
    const catalog = await this.json('/catalog?limit=1', undefined, signal);
    if (!isRecord(catalog) || typeof catalog.datasetVersion !== 'string')
      throw new TravelApiError('RESPONSE_INVALID');
    const value = await this.json(
      '/itineraries/proposals',
      { requestId, datasetVersion: catalog.datasetVersion, tripInput: inputSnapshot },
      signal,
    );
    if (!isRecord(value) || value.requestId !== requestId)
      throw new TravelApiError('RESPONSE_MISMATCH');
    if (!proposalResponseValid(value)) throw new TravelApiError('RESPONSE_INVALID');
    if (value.outcome === 'refusal') return value;
    if (value.outcome === 'blocked') {
      if (value.datasetVersion !== catalog.datasetVersion)
        throw new TravelApiError('RESPONSE_MISMATCH');
      return value;
    }
    if (value.validation.datasetVersion !== catalog.datasetVersion)
      throw new TravelApiError('RESPONSE_MISMATCH');
    const itinerary = value.itinerary as unknown as Itinerary;
    if (
      canonicalJson(itinerary.inputSnapshot) !== canonicalJson(inputSnapshot) ||
      (await this.hash(itinerary)) !== value.validation.snapshotHash
    )
      throw new TravelApiError('RESPONSE_MISMATCH');
    return value as unknown as ProposalResponse;
  }
  async check(
    requestId: string,
    itinerary: Itinerary,
    target: Omit<Target, 'snapshotHash'>,
    signal?: AbortSignal,
  ): Promise<ValidationResult> {
    const snapshot = JSON.parse(JSON.stringify(itinerary)) as Itinerary;
    const identity: Target = { ...target, snapshotHash: await this.hash(snapshot) };
    const value = await this.json(
      '/itineraries/checks',
      { requestId, ...identity, itinerary: snapshot },
      signal,
    );
    if (
      !validationResultValid(value) ||
      !isRecord(value) ||
      value.requestId !== requestId ||
      !sameTarget(identity, value)
    )
      throw new TravelApiError('RESPONSE_MISMATCH');
    return value;
  }
}
export function travelErrorMessage(error: unknown): string {
  const code = error instanceof TravelApiError ? error.code : '';
  if (code === 'INPUT_INVALID' || code === 'DATE_IN_PAST')
    return 'Thông tin chuyến đi chưa hợp lệ. Hãy kiểm tra ngày khởi hành và các trường bắt buộc.';
  if (code.startsWith('DATASET'))
    return 'Chưa có bộ dữ liệu được phát hành phù hợp. Thông tin chuyến đi của bạn được giữ lại.';
  if (code === 'AI_DISABLED_OR_UNCONFIGURED')
    return 'Dịch vụ tạo lịch chưa được kích hoạt. Bạn có thể quay lại hoặc thử sau.';
  if (code === 'AI_BUSY' || code === 'REQUEST_IN_PROGRESS')
    return 'Dịch vụ đang xử lý yêu cầu khác. Hãy thử lại sau.';
  if (code === 'AI_QUOTA_LIMIT')
    return 'Đã đạt giới hạn tạo lịch hiện tại. Hãy thử lại sau; thông tin chuyến đi vẫn được giữ lại.';
  if (code === 'AI_INPUT_LIMIT')
    return 'Yêu cầu đang vượt giới hạn xử lý. Hãy rút gọn thông tin tùy chọn rồi thử lại.';
  if (code === 'AI_GENERATION_FAILED')
    return 'Dịch vụ AI chưa trả được lịch trình hợp lệ. Hãy thử lại sau; thông tin chuyến đi và lịch đã lưu vẫn được giữ nguyên.';
  if (code === 'RESPONSE_MISMATCH' || code === 'RESPONSE_INVALID')
    return 'Kết quả chưa đủ điều kiện sử dụng. Lịch trình hiện tại được giữ nguyên.';
  return 'Chưa thể kết nối hoặc hoàn tất yêu cầu. Hãy kiểm tra mạng và thử lại; lịch đã lưu vẫn được giữ nguyên.';
}
export function blockedProposalMessage(validation: ValidationSummary): string {
  if (validation.status === 'error')
    return 'Chưa thể hoàn tất kiểm tra lịch trình. Thông tin chuyến đi được giữ lại; hãy thử lại sau.';
  const codes = new Set(validation.requiredChecks.map((check) => check.code));
  const gaps: string[] = [];
  if (codes.has('OPENING_UNKNOWN')) gaps.push('giờ mở cửa');
  if (codes.has('DURATION_UNKNOWN')) gaps.push('thời lượng tham quan');
  if (codes.has('REQUIRED_COST_UNKNOWN')) gaps.push('chi phí dự toán');
  if (gaps.length)
    return `Chưa đủ thông tin có nguồn về ${gaps.join(', ')} để sử dụng lịch trình. Thông tin chuyến đi được giữ lại.`;
  if (validation.status === 'hard')
    return 'Lịch trình chưa đáp ứng các ràng buộc bắt buộc. Bạn có thể quay lại chỉnh thông tin hoặc tạo lại; lịch đã lưu không bị thay đổi.';
  return 'Chưa đủ dữ liệu để sử dụng lịch trình. Thông tin chuyến đi được giữ lại.';
}
