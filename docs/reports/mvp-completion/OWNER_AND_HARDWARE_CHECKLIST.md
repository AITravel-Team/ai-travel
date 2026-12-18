---
artifact: owner-and-hardware-checklist
title: "AI Travel — Owner Approvals & Physical Hardware QA Checklist (b819a70)"
date: 2026-12-18
baseline_commit: b819a70734a78821e73a06c3669792c02636f47b
status: PENDING_HUMAN_EXECUTION
---

# Owner Approvals & Physical Hardware QA Checklist (`b819a70`)

> Tài liệu này tổng hợp toàn bộ các hạng mục **chỉ con người / owner / thiết bị vật lý** mới có quyền và điều kiện hoàn tất để chuyển dự án từ trạng thái **`DEMO_READY / COMPLETED_WITH_BLOCKERS`** sang **`RELEASE_READY`**. Không tự ký thay owner và không giả lập bằng chứng thiết bị thật.

## 1. Issue #37 — API Contract v0.4 Sign-Off (`M03`, `M08`, `M09`)

Tham chiếu: [`docs/contracts/issue-37-contract-draft-v0.4.md`](../../contracts/issue-37-contract-draft-v0.4.md) §11, [`API_CONTRACT_REVIEW_REPORT.md`](API_CONTRACT_REVIEW_REPORT.md), GitHub Issue `#37` (hiện **OPEN**).

- [ ] **M03 (Domain & Mapping):** Xác nhận `packages/domain/src/candidate-mapping.ts` (`mapCandidateDaysToDomain`), giữ ranh giới thuần Domain (không HTTP/DB/UI), giữ kiểm tra độc lập `FOREIGN_POI_ID`, và đồng ý phạm vi validation API vs Mobile.
- [ ] **M08 (AI Adapter & Envelope):** Xác nhận `apps/api/src/ai/structured-output/parse.ts` kiểm tra `REFUSAL.reason` là non-empty string trên cả `parseModelOutput` và `parseProviderResponse`, wire envelope `{ days, refusalReason }`, `response-schema.ts` whitelist + bounded retry (`maxRetries: 1`).
- [ ] **M09 (Backend Orchestration):** Xác nhận `TravelService` gọi `mapCandidateDaysToDomain`, `CANDIDATE_NOT_ELIGIBLE`, `ContentController` sử dụng `apiError(404/503)` (`CONTENT_UNAVAILABLE`), API correlation (`requestId + payloadHash`), và tính tương thích HTTP không breaking.
- [ ] **Đóng Issue #37:** Chỉ đóng Issue `#37` sau khi cả `M03`, `M08`, `M09` đã ghi nhận sign-off trên §11 của `issue-37-contract-draft-v0.4.md`.

## 2. Gate G5 — `AC-036` & Gemini Pilot Formal Acceptance (`M08`, `M10`, `M01`)

Tham chiếu: [`GEMINI_RELIABILITY_REPORT.md`](GEMINI_RELIABILITY_REPORT.md), [`AC036_ACCEPTANCE_REPORT.md`](AC036_ACCEPTANCE_REPORT.md), bundle khóa tại `D:\ai-travel-wt\pilot-20261218-v2` (`lockHash`: `2b8d20c6c18f443acb90f1f615b34e9695ce76a22662f25ded0b207020f4e016`).

- [ ] **M08 / M10:** Đối soát độc lập 36 lượt chạy live Gemini trên `pilot-20261218-v2` (`36/36` hoàn thành, `0` lỗi, `0` safety failures, `AC-036 = 30/30 = 100%`, mean match ratio `92.98%`, `6` lượt `EV-11`/`EV-12` ở `unknown` tách riêng khỏi mẫu số `AC-036`).
- [ ] **M01 (PO):** Phê duyệt threshold chính thức (`thresholdPerTrip = 0.50`, `target = 0.80`) để chuyển `formalAcceptance` từ `NOT_EVALUATED_NO_APPROVED_THRESHOLDS` sang `APPROVED` cho Gate `G5`.

## 3. Gate G1 & G3 — Dữ liệu, Bản quyền Ảnh & Chính sách `PD-02` (`M02`, `M01`)

Tham chiếu: `data/poi/verification-20261211/verification-report.json`, `source-evidence.json`, `apps/mobile/src/app/privacy.tsx`.

- [ ] **M02 / M01 (`G1` — `AC-001`):** Rà soát quyền sử dụng & phân phối công khai cho `71` POI trong `Catalog71 v2` (`0/71` whole POIs verified, `17` `ASSUMED_FREE_NOT_CONFIRMED`, `imageLicenseVerified=false`, `publicReleaseApproved=false`) trước khi phát hành ngoài nội bộ QA/Demo.
- [ ] **M01 (`G3` — `AC-100` / `PD-02`):** Phê duyệt chính sách vận hành lưu trữ log tối thiểu và vòng đời xóa dữ liệu vận hành theo `PD-02`.
- [ ] **M02 / M08 / M10 (`G4`):** Spot-check độc lập đối chiếu CostLedger (`trip-cost-policy.danang-hoian.v1.json`) với `totalLowVnd` / `totalHighVnd` và `knownLowVnd` / `knownHighVnd`.

## 4. Gate G6 — Thiết bị Vật lý, TalkBack Con người & GPS/Maps Thực tế (`M10`, `M06`)

Tham chiếu: [`FULL_E2E_TEST_REPORT.md`](FULL_E2E_TEST_REPORT.md), [`ACCESSIBILITY_OFFLINE_REPORT.md`](ACCESSIBILITY_OFFLINE_REPORT.md).

- [ ] **Android vật lý:** Cài đặt và chạy smoke/E2E trên ít nhất 1 thiết bị Android thật (Home, Explore + `FEAT-04`/`FEAT-05`, Planner `VI-1`, Draft `VI-2` + `FEAT-16`, Offline cold-start, Map).
- [ ] **iPhone (iOS):** Build/chạy và kiểm thử luồng lõi + Embedded Map + Offline trên iPhone thật.
- [ ] **Human Audible TalkBack (`AC-111`, `AC-MAP-028`):** Bật TalkBack và người kiểm thử nghe/vuốt thủ công qua 6 màn hình chính (Home, Explore, Planner Step 1–3, Proposal/Timeline, Draft Editor + Modal thay thế POI 1:1, Saved Trips) để xác nhận thứ tự focus, modal trap, thông báo lỗi và khả năng thao tác bằng cử chỉ (tránh phụ thuộc `uiautomator` bị treo khi TalkBack chạy).
- [ ] **Real GPS & External Maps (`AC-095/096`, `AC-MAP-019/033/035/041`):** Kiểm thử nhận fix GPS thật ngoài trời/emulator có Play Services FusedLocation, từ chối quyền -> mở Settings -> quay lại, và mở ứng dụng Google Maps / Apple Maps bên ngoài giữ nguyên lịch hiện hành.
- [ ] **Debuggable Storage Probe (tùy chọn nếu M06 yêu cầu trên `b819a70`):** Build profile `debuggable` riêng để kiểm tra trực tiếp `run-as` với fixture SQLite `0.1` / JSON hỏng trên thiết bị (đã pass 35/35 ở Node `tripStorage.test.mjs`).
