/** Shared M08 candidate output representation; PO-2026-12-04-01 local integration. Provider output never supplies verified facts. */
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
export type AiAdapterErrorCode = 'PARSE_ERROR' | 'SCHEMA_MISMATCH' | 'PROVIDER_FAILURE';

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
  // Contract v0.3 §2.4 confirms REFUSAL reason is required; wrapper remains draft.
  reason: string;
}

/**
 * Nhánh 3: Lỗi kỹ thuật tại adapter (parse, schema hoặc provider).
 */
export interface AiFailureResult {
  kind: 'ADAPTER_FAILURE';
  errorCode: AiAdapterErrorCode;
  message: string;
}

export type AiAdapterResult = AiCandidateResult | AiRefusalResult | AiFailureResult;
