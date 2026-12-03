/**
 * DRAFT — theo Contract Draft v0.2 (PENDING REVIEW)
 *
 * Nguồn tham chiếu:
 * - Contract Draft v0.2 (origin/feat/week4-m03-domain-logic:docs/contracts/issue-37-contract-draft-v0.2.md, commit 284734e864cf79f41f31a82910c6f9c80bad9cc2)
 * - docs/product/acceptance-criteria.md: AC-023..AC-033 (L395-L562)
 * - docs/product/decision-log.md: P02 (L531), Q05 (L656), PO-2026-11-21-01 (L341-L363), PO-2026-12-02-01 (L679-L690)
 * - apps/mobile/src/contracts/types.ts: Activity (L47-L56), Day (L58-L62)
 *
 * Các mục PENDING (chưa tự chốt, không triển khai ngoài phạm vi CONFIRMED):
 * - `date` (Day.date): nguồn và quy tắc ánh xạ ngày — PENDING (draft v0.2 L34, L117-L121, L137, L196, L212)
 * - `Activity.id`: quyền cấp phát / nguồn sinh Activity.id cho candidate — PENDING (draft v0.2 L34, L131, L197, L210)
 * - `wrapper` (adapter result envelope): cấu trúc bọc kết quả chính thức — PENDING (draft v0.2 L34, L150, L201, L217)
 * - `dạng reason` / tính bắt buộc của `reason` (REFUSAL & candidate) — PENDING (draft v0.2 mục 8-10: L60, L76, L136, L160, L201, L209, L217)
 * - Các trường giá/ước lượng (`priceEstimate`, `duration`, `travelEstimate`): thuộc domain/M02/M09 — PENDING (draft v0.2 L135, L198, L213)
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
 * Mã lỗi kỹ thuật của AI adapter theo Contract Draft v0.2 (L61, L154).
 * Không bao gồm `FOREIGN_POI_ID` (thuộc ranh giới catalog/orchestration của M09, L31, L70).
 */
export type AiAdapterErrorCode =
  | 'PARSE_ERROR'
  | 'SCHEMA_MISMATCH'
  | 'PROVIDER_FAILURE';

/**
 * Nhánh 1: Kết quả đề xuất lịch trình hợp lệ về mặt hình thức.
 * Wrapper `kind` mang tính DRAFT (PENDING REVIEW theo draft v0.2 L150, L201, L217).
 */
export interface AiCandidateResult {
  kind: 'CANDIDATE';
  candidate: CandidateItinerary;
}

/**
 * Nhánh 2: Model từ chối (abstain/refusal) khi thiếu dữ liệu hoặc không đáp ứng ràng buộc.
 * Không kèm `candidate` (draft v0.2 L60, L158-L160).
 */
export interface AiRefusalResult {
  kind: 'REFUSAL';
  // tính bắt buộc PENDING theo draft v0.2 mục 8-10 (L160, L201, L217)
  reason?: string;
}

/**
 * Nhánh 3: Lỗi kỹ thuật tại adapter (parse, schema hoặc provider).
 */
export interface AiFailureResult {
  kind: 'FAILURE';
  errorCode: AiAdapterErrorCode;
  message: string;
}

export type AiAdapterResult =
  | AiCandidateResult
  | AiRefusalResult
  | AiFailureResult;
