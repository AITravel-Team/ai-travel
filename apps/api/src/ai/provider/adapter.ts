/**
 * DRAFT — theo Contract Draft v0.2 (PENDING REVIEW)
 *
 * Nguồn tham chiếu:
 * - Contract Draft v0.2 (origin/feat/week4-m03-domain-logic:docs/contracts/issue-37-contract-draft-v0.2.md, commit bb23c82)
 * - docs/product/acceptance-criteria.md: AC-023..AC-033 (L395-L562)
 * - docs/product/decision-log.md: P02 (L531), Q05 (L656), PO-2026-11-20-02 (L330), PO-2026-12-02-01 (L679-L690)
 *
 * Các mục PENDING (chưa tự chốt, không triển khai ngoài phạm vi CONFIRMED):
 * - `date` (Day.date): nguồn và quy tắc ánh xạ ngày — PENDING REVIEW (draft v0.2 L40, L137-L142, L159, L239, L263)
 * - `Activity.id`: quyền cấp phát / nguồn sinh Activity.id cho candidate — PENDING (draft v0.2 L35, L116-L120, L153, L240)
 * - `wrapper` (adapter result envelope): cấu trúc bọc kết quả chính thức — PENDING (draft v0.2 L40, L65-L67, L186, L196, L244, L261)
 * - Current Contract v0.3 §2.4: REFUSAL.reason required; Candidate reason requiredness and API wrapper remain pending.
 */

import type { AiAdapterResult, AiFailureResult } from '../structured-output/types';

/**
 * POI đã được kiểm tra/cung cấp từ catalog whitelist để truyền vào AI adapter.
 * Adapter không tự tra cứu catalog hay xác nhận `FOREIGN_POI_ID` (thuộc M09, draft v0.2 L33, L75-L76, L88, L108, L190, L247).
 */
export interface WhitelistPoi {
  visitWindows?: Readonly<Record<string,readonly string[]>>;
  category?: string | null;
  address?: string | null;
  operatingStatus?: string;
  constraints?: readonly string[];
  relations?: readonly {parentId:string; childId:string; admission:string; status:string}[];
  dataStatus?: {duration:string; hours:string; costs:readonly string[]; coverage:string; editorial:string; address:string; relations:string};
  coordinates?: { lat: number; lng: number } | null;
  durationMinutes?: number | null;
  costs?: readonly {
    lowVnd: number;
    highVnd: number;
    basis: string;
    quantity?: number;
    maxGroupSize?: number;
  }[];
  costCoverage?: {
    included: readonly string[];
    excluded: readonly string[];
    unknown: readonly string[];
  };
  poiId: string;
  name: string;
  region?: string;
  tags?: readonly string[];
  openingHours?: string | null;
  description?: string | null;
}

/**
 * Đầu vào logic đã được kiểm tra ở tầng trước khi gọi AI adapter.
 * Không chứa PII (email, số điện thoại, tên người dùng, token) theo P02 (decision-log.md L531).
 */
export interface ValidatedTripInput {
  additionalCostEstimate?: {lowGroupTotalVnd:number|null;highGroupTotalVnd:number|null;status:'estimated'|'verified'|'unknown'};
  startDate?: string;
  region: string;
  tripDays: number;
  travelerCount: number;
  budgetGroupTotalVnd: number;
  optionalPreferences?: readonly string[];
  transport?: string;
  startAnchor?: string;
}

export interface AiGenerateRequest {
  contextMode?: "full" | "compact";
  /** Controlled validation codes from the previous attempt; no raw model text. */
  retryFeedback?: readonly string[];
  input: ValidatedTripInput;
  preferredPoiIds?: readonly string[];
  poiWhitelist: readonly WhitelistPoi[];
  // TODO(M09): Bổ sung `requestId` / `idempotencyKey` sau khi M09 chốt request identity & chống late response
  // (nguồn: docs/product/decision-log.md PO-2026-11-20-02 L330; docs/product/acceptance-criteria.md AC-029, AC-033 L489-L562).
  // TODO(M09): Bổ sung `timeoutMs` / `maxAutoRetries` (tối đa 1 auto-retry theo P02 L531, AC-030 L504-L517) khi M09 chốt orchestration policy.
}

/**
 * Helper chuẩn hóa nhánh lỗi provider.
 * Không được dùng silent mock fallback khi provider lỗi (AC-030 L512; decision-log.md P02 L531).
 */
export function createProviderFailure(message: string): AiFailureResult {
  return {
    kind: 'ADAPTER_FAILURE',
    errorCode: 'PROVIDER_FAILURE',
    message,
  };
}

/**
 * Interface trừu tượng cho AI provider adapter (M08).
 * Không gắn cứng provider/model cụ thể (Q05 PENDING, decision-log.md L656).
 * Mọi lỗi từ provider phải trả về `{ kind: 'ADAPTER_FAILURE', errorCode: 'PROVIDER_FAILURE', message }` —
 * tuyệt đối không fallback ngầm sang dữ liệu mock.
 */
export interface AiAdapter {
  /** Optional internal telemetry for reconciling local budget reservations. No public API fields. */
  generateWithTelemetry?(request: AiGenerateRequest): Promise<{
    result: AiAdapterResult; model: string; latencyMs: number;
    usage?: {promptTokenCount?: number; candidatesTokenCount?: number; totalTokenCount?: number};
  }>;

  countInputTokens?(request: AiGenerateRequest): Promise<{tokens:number;method:string}>;
  generate(request: AiGenerateRequest): Promise<AiAdapterResult>;
}
