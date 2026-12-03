/**
 * DRAFT — theo Contract Draft v0.2 (PENDING REVIEW)
 *
 * Nguồn tham chiếu:
 * - Contract Draft v0.2 (origin/feat/week4-m03-domain-logic:docs/contracts/issue-37-contract-draft-v0.2.md, commit bb23c82)
 * - docs/product/acceptance-criteria.md: AC-023..AC-033 (L395-L562)
 * - docs/product/decision-log.md: P02 (L531), Q05 (L656), PO-2026-11-21-01 (L341-L363), PO-2026-12-02-01 (L679-L690)
 * - apps/mobile/src/contracts/types.ts: Activity (L47-L56), Day (L58-L62)
 *
 * Các mục PENDING (chưa tự chốt, không triển khai ngoài phạm vi CONFIRMED):
 * - `date` (Day.date): nguồn và quy tắc ánh xạ ngày — PENDING REVIEW (draft v0.2 L40, L137-L142, L159, L239, L263)
 * - `Activity.id`: quyền cấp phát / nguồn sinh Activity.id cho candidate — PENDING (draft v0.2 L35, L116-L120, L153, L240)
 * - `wrapper` (adapter result envelope): cấu trúc bọc kết quả chính thức — PENDING (draft v0.2 L40, L65-L67, L186, L196, L244, L261)
 * - `dạng reason` / tính bắt buộc của `reason` (REFUSAL & candidate) — PENDING (draft v0.2 mục 8-10: L66, L80-L82, L158, L194-L196, L244)
 * - Các trường giá/ước lượng (`priceEstimate`, `duration`, `travelEstimate`): thuộc domain/M02/M09 — PENDING (draft v0.2 L157, L241, L267)
 */

/**
 * Tên field số thứ tự ngày trong candidate output được đặt tại MỘT chỗ duy nhất
 * để dễ đồng bộ khi M03/M08/M09 chốt contract cuối cùng.
 */
export const CANDIDATE_DAY_NUMBER_FIELD = 'dayNumber' as const;
export type CandidateDayNumberField = typeof CANDIDATE_DAY_NUMBER_FIELD;

/**
 * Một hoạt động do model đề xuất trong nhánh candidate (chỉ gồm các trường hình thức đã xác nhận).
 * Không chứa `Activity.id`, `date`, giá, `duration`, hay `travelEstimate`.
 * `description` và `reason` chỉ là văn bản hiển thị, không phải bằng chứng nghiệp vụ.
 */
export interface CandidateActivity {
  poiId: string;
  name: string;
  start: string;
  end: string;
  // tính bắt buộc PENDING theo draft v0.2 mục 8-10 (L136, L209)
  description?: string;
  reason?: string;
}

/**
 * Nhóm hoạt động theo ngày trong candidate output (`dayNumber` bắt đầu từ 1).
 */
export interface CandidateDay {
  [CANDIDATE_DAY_NUMBER_FIELD]: number;
  activities: CandidateActivity[];
}

export interface CandidateItinerary {
  days: CandidateDay[];
}

/**
 * Mã lỗi kỹ thuật của AI adapter theo Contract Draft v0.2 (L37, L67, L190, L259).
 * Không bao gồm `FOREIGN_POI_ID` (thuộc ranh giới catalog/orchestration của M09, L33, L75-L76, L94).
 */
export type AiAdapterErrorCode =
  | 'PARSE_ERROR'
  | 'SCHEMA_MISMATCH'
  | 'PROVIDER_FAILURE';

/**
 * Nhánh 1: Kết quả đề xuất lịch trình hợp lệ về mặt hình thức.
 * Wrapper `kind` mang tính DRAFT (PENDING REVIEW theo draft v0.2 L186, L196, L244, L261).
 */
export interface AiCandidateResult {
  kind: 'CANDIDATE';
  candidate: CandidateItinerary;
}

/**
 * Nhánh 2: Model từ chối (abstain/refusal) khi thiếu dữ liệu hoặc không đáp ứng ràng buộc.
 * Không kèm `candidate` (draft v0.2 L66, L82, L194-L196).
 */
export interface AiRefusalResult {
  kind: 'REFUSAL';
  // tính bắt buộc PENDING theo draft v0.2 mục 8-10 (L82, L196, L244, L261)
  reason?: string;
}

/**
 * Nhánh 3: Lỗi kỹ thuật tại adapter (parse, schema hoặc provider).
 */
export interface AiFailureResult {
  kind: 'ADAPTER_FAILURE';
  errorCode: AiAdapterErrorCode;
  message: string;
}

export type AiAdapterResult =
  | AiCandidateResult
  | AiRefusalResult
  | AiFailureResult;
