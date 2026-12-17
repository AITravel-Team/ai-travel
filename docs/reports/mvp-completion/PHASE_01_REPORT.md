---
artifact: phase-01-report
phase: 1
title: "Phase 1 — Documentation & Contract Alignment"
date: 2026-12-17
baseline_commit: 60ac38153021da5c4e6a271f11d1b3dfca28bca5
status: completed_pending_po_decisions
---

# Phase 1 Report — Documentation & Contract Alignment

## 1. Executive Summary

Phase 1 đã hoàn thành toàn bộ công việc kiểm tra hiện trạng repository tại `main` (`60ac381`), đồng bộ 5 tiêu chí nghiệm thu còn thiếu (`AC-036`, `AC-089`, `AC-092`, `AC-100`, `AC-109`) trong `docs/product/acceptance-criteria.md` theo đúng các quyết định `PO-2026-12-13-01` và `PO-2026-12-13-02`, kiểm tra chéo chuỗi 3 PR QA đang mở (`#64 → #65 → #66`), và đối chiếu trực tiếp 3 điểm lệch giữa bản nháp `Contract v0.4` (`docs/contracts/issue-37-contract-draft-v0.4.md`) với mã nguồn thực tế trên `main`.

- **Đồng bộ AC:** Cả 5 AC (`AC-036`, `AC-089`, `AC-092`, `AC-100`, `AC-109`) đã chuyển từ `INCOMPLETE_EXPECTED` sang `SPECIFIED_LOGICAL`, khớp 100% câu chữ kỳ vọng (`Expected`) với PR #66 (`9/9` AC từng incomplete gồm cả 4 AC đợt `PO-2026-12-08-01` đều khớp `MATCH=true`).
- **Automated tests trên `main` (`60ac381`):** `@ai-travel/domain` (16/16 PASS), `@ai-travel/api` (`typecheck` PASS, 105/105 PASS), `@ai-travel/mobile` (`typecheck` PASS, `test:week4` 320/320 PASS, `tests/components/*.test.mjs` 111/111 PASS).
- **Chưa tự ý merge/chốt:** Không merge PR `#64–#66`, không đóng Issue `#35–#44`, và không tự ý chốt 3 điểm lệch kỹ thuật của Contract v0.4. Chuyển sang Phase 2 phụ thuộc vào các quyết định phê duyệt của PO/M01 và các owner liên quan tại Mục 9.

---

## 2. Repository Baseline

| Thành phần | Giá trị quan sát thực tế |
| --- | --- |
| **Nhánh hiện tại** | `main` |
| **Local `main` HEAD** | `60ac38153021da5c4e6a271f11d1b3dfca28bca5` (`Merge pull request #63 from AITravel-Team/docs/issue-37-contract-v0.4`) |
| **`origin/main` HEAD** | `60ac38153021da5c4e6a271f11d1b3dfca28bca5` (đồng bộ 100%) |
| **PR vừa merge trước Phase 1** | PR #67 (`feat/master-v5-ui` → `442a518`), PR #68 (`docs/account-sync-chat` → `1c08a77`), PR #63 (`docs/issue-37-contract-v0.4` → `60ac381`) |
| **Open PRs trên GitHub** | 3 PR còn mở: **#64**, **#65**, **#66** (cùng của `diphuong103`, xếp chồng) |
| **Open Issues trên GitHub** | 10 Issues Week 4 còn OPEN: **#35–#44** (`W4-01` .. `W4-10`) |
| **Trạng thái working tree trước Phase 1** | `M apps/mobile/expo-env.d.ts` (tự sinh); untracked: `UI_UX_REDESIGN_BRIEF.md`, `UI_UX_STITCH_SPEC.md`, `docs/ui-screenshots/` (29 files), `docs/ui-v5/` (277 files); backup stash `stash@{0}` (`pre-switch-backup-merged-v5`) |
| **Xác minh báo cáo review trước đó** | Chính xác với snapshot tại thời điểm kiểm tra; sau đó PR #63, #67, #68 đã được merge vào `main` (`60ac381`), nên hiện chỉ còn 3 Open PR (#64, #65, #66). |

---

## 3. Danh sách tài liệu và mã nguồn đã kiểm tra

### Tài liệu sản phẩm, thiết kế, contract & QA
- [README.md](../../../README.md)
- [docs/README.md](../../README.md)
- [docs/product/ai-context.md](../../product/ai-context.md)
- [docs/product/decision-log.md](../../product/decision-log.md) (`PO-2026-12-08-01`, `PO-2026-12-13-01`, `PO-2026-12-13-02`, `#account-chat-scope`)
- [docs/product/acceptance-criteria.md](../../product/acceptance-criteria.md)
- [docs/product/prd-functional-requirements.md](../../product/prd-functional-requirements.md)
- [docs/product/user-stories.md](../../product/user-stories.md)
- [docs/product/requirements-traceability.md](../../product/requirements-traceability.md)
- [docs/product/final-requirements-review.md](../../product/final-requirements-review.md)
- [docs/product/week-03-mvp-scope.md](../../product/week-03-mvp-scope.md)
- [docs/product/roadmap.md](../../product/roadmap.md)
- [docs/contracts/issue-37-contract-draft-v0.3.md](../../contracts/issue-37-contract-draft-v0.3.md)
- [docs/contracts/issue-37-contract-draft-v0.4.md](../../contracts/issue-37-contract-draft-v0.4.md)
- [docs/testing/week4/ac-001-review/README.md](../../testing/week4/ac-001-review/README.md)
- [docs/testing/week4/reports/qa-report.md](../../testing/week4/reports/qa-report.md)
- [docs/testing/week4/handoff/demo-checklist.md](../../testing/week4/handoff/demo-checklist.md)
- [docs/testing/week4/m06-status.md](../../testing/week4/m06-status.md), [m07-status.md](../../testing/week4/m07-status.md)
- [tests/e2e/week4-audit/audit.mjs](../../../tests/e2e/week4-audit/audit.mjs) (trên `main` và PR #66)
- `docs/testing/week4/test-cases/test-cases.md` (trên `main`) và `tests/qa/week4/test-cases/test-cases.md` (trên PR #66)

### Mã nguồn đối chiếu Contract v0.4
- [packages/domain/src/ai.ts](../../../packages/domain/src/ai.ts)
- [packages/domain/src/core.ts](../../../packages/domain/src/core.ts)
- [apps/api/src/ai/prompts/itinerary.prompt.ts](../../../apps/api/src/ai/prompts/itinerary.prompt.ts)
- [apps/api/src/ai/structured-output/response-schema.ts](../../../apps/api/src/ai/structured-output/response-schema.ts)
- [apps/api/src/ai/structured-output/parse.ts](../../../apps/api/src/ai/structured-output/parse.ts)
- [apps/api/src/travel/travel.service.ts](../../../apps/api/src/travel/travel.service.ts)
- [apps/api/src/travel/planner-validation.ts](../../../apps/api/src/travel/planner-validation.ts)
- [apps/mobile/src/features/itinerary/candidateMapping.ts](../../../apps/mobile/src/features/itinerary/candidateMapping.ts)
- [apps/mobile/src/features/itinerary/responseCorrelation.ts](../../../apps/mobile/src/features/itinerary/responseCorrelation.ts)

---

## 4. Acceptance Criteria Alignment (`PO-2026-12-13-01/02`)

Đã đồng bộ Given/When/Then và `Spec Readiness: SPECIFIED_LOGICAL` cho 5 AC trong [docs/product/acceptance-criteria.md](../../product/acceptance-criteria.md), bảo toàn nguyên phạm vi (Should/Could, VI-3/VI-4) và không tự đánh dấu execution PASS:

| AC ID | Nguồn PO | Story / FR / Feature / VI | QA Case / Issue | Trạng thái trước → sau | Khớp câu chữ `Expected` với PR #66 |
| --- | --- | --- | --- | --- | --- |
| **AC-036** | `PO-2026-12-13-02` | `US-009` / `FR-009` / `FEAT-07` / `VI-3` (Should) | `TC-W4-036` / `#42`, `#44` | `INCOMPLETE_EXPECTED` → `SPECIFIED_LOGICAL` (`NOT RUN`) | `MATCH=true` |
| **AC-089** | `PO-2026-12-13-01` | `US-021` / `FR-026` / `FEAT-23` / `VI-4` (Should) | `TC-W4-089` / `#40`, `#44` | `INCOMPLETE_EXPECTED` → `SPECIFIED_LOGICAL` (`NOT RUN`, chưa có code rename trên `main`) | `MATCH=true` |
| **AC-092** | `PO-2026-12-13-01` | `US-022` / `FR-027` / `FEAT-24` / `VI-4` (Should) | `TC-W4-092` / `#40`, `#44` | `INCOMPLETE_EXPECTED` → `SPECIFIED_LOGICAL` (`NOT RUN`, chưa có code delete trên `main`) | `MATCH=true` |
| **AC-100** | `PO-2026-12-13-02` | `US-025` / `FR-030` / `FEAT-28` / `VI-4` (Could) | `TC-W4-100` / `#40`, `#44` | `INCOMPLETE_EXPECTED` → `SPECIFIED_LOGICAL` (`NOT RUN`, PD-02 disclosure thực vẫn mở) | `MATCH=true` |
| **AC-109** | `PO-2026-12-13-02` | `US-028` / `FR-011` / `FEAT-19` / `VI-3` (Should) | `TC-W4-109` / `#43`, `#44` | `INCOMPLETE_EXPECTED` → `SPECIFIED_LOGICAL` (`NOT RUN`) | `MATCH=true` |

*Ghi chú traceability:* `AC-018`, `AC-022`, `AC-065`, `AC-083` (đợt `PO-2026-12-08-01`) cũng đã đối chiếu lại với PR #66: `4/4` khớp `MATCH=true`. Như vậy toàn bộ 111 AC gốc hiện đều đã có `SPECIFIED_LOGICAL` (0 `INCOMPLETE_EXPECTED` còn lại trong danh sách 111 AC). Lưu ý `decision-log.md` chưa có thẻ `<a id="po-2026-12-13-01">` / `<a id="po-2026-12-13-02">` nên link sử dụng heading slug `#po-2026-12-13-01--quản-lý-chuyến-đi-đã-lưu` và `#po-2026-12-13-02--độ-phù-hợp-lưu-trữ-và-chuyển-điểm` (khớp với PR #66).

---

## 5. PR Dependency Matrix (Open PRs: #64, #65, #66)

*Ghi chú trạng thái GitHub:* Sau khi PR #63, #67, #68 đã merge vào `main` (`60ac381`), trên GitHub hiện chỉ còn 3 Open PR xếp chồng của M10 (`diphuong103`).

| PR | Head → Base | Nội dung thay đổi | Dependency & Thứ tự | Conflict / Giao cắt với `main` (`60ac381`) | Kết quả CI / Test báo cáo | Vấn đề cần M01/PO quyết định & điều kiện merge |
| --- | --- | --- | --- | --- | --- | --- |
| **#64** | `test/week4-m10-native-storage` → `main` | 264 files (`+20070/-21`): evidence `W4-20261216-001/002`, sửa harness `tests/e2e/android-api37`, **thêm `.agents/skills/ai-travel-mobile-qa/` (10 files)** + `docs/testing/week4/qa-skill/`. Không sửa `apps/` hay `packages/`. | Độc lập, là gốc của chuỗi #64 → #65 → #66. | GitHub báo `UNKNOWN` do `main` vừa cập nhật `60ac381`, nhưng `git merge-tree` với `60ac381` không đụng file nào (`apps/`, `docs/contracts/`, `docs/product/` không giao cắt). | Automated trên base PR: domain 16/16, api 105/105, mobile 300/300 PASS; native storage rerun 3/3 PASS (warm); phát hiện `QA-W4-OBS-04` (TC-013-A37-02 FAIL). | **Điều kiện merge:** Issue #44 mục 10 ghi *"không cài thêm skill"*. **M01 cần quyết định:** (1) Chấp nhận ngoại lệ giữ `.agents/skills/ai-travel-mobile-qa/`, hoặc (2) Yêu cầu gỡ skill trước khi merge. **Khuyến nghị:** Chấp nhận ngoại lệ giữ skill nếu không đụng app code, hoặc tách xóa skill để bám chặt Issue #44. |
| **#65** | `chore/m10-qa-docs-to-tests-qa` → `test/week4-m10-native-storage` | 821 files (`+909/-886`): chuyển 763 file `docs/testing/` → `tests/qa/`, cập nhật 591 link tương đối ở 46 file (chạm `README.md`, `apps/*/README.md`, `docs/product/*`, `docs/architecture/*`, `docs/design/*`, `data/poi/*`), sửa script `audit.mjs`, `review-package.mjs`, `native_suite.py`. | **Phụ thuộc #64:** Phải merge #64 trước để base chuyển về `main`. | `MERGEABLE / CLEAN` trên #64. **Cảnh báo:** Có sửa link trong 4 file `docs/product/` (`acceptance-criteria.md`, `ai-context.md`, `decision-log.md`, `prd.md`) và xóa `docs/testing/week4/traceability/*.md` sang `tests/qa/`. Khi ghép cùng `60ac381` (có PR #68), không conflict dòng nhưng cần chạy lại `audit.mjs` sau khi merge. | `audit.mjs`: 715 PASS / 16 FAIL (không phát sinh FAIL mới); +43 link gãy chỉ nằm trong `tests/qa/w2-10` bị khóa sửa; `native_suite.py` `ast.parse` OK. | **Điều kiện merge:** (1) #64 đã merge; (2) **M01** duyệt đổi allowlist Issue #44 từ `docs/testing/week4/**` → `tests/qa/week4/**`; (3) Các owner xác nhận việc sửa link tương đối. |
| **#66** | `test/m10-expected-po-20261213` → `chore/m10-qa-docs-to-tests-qa` | 6 files (`+144/-131`): viết lại expected cho 9 AC trong `tests/qa/week4/test-cases/test-cases.md`, cập nhật traceability/coverage/qa-report/issues và `expectedIncomplete` trong `audit.mjs`. | **Phụ thuộc #65 (và gián tiếp #64):** Merge đúng thứ tự `#64 → #65 → #66`. | `MERGEABLE / CLEAN` trên #65. Tuy nhiên `docs/product/acceptance-criteria.md` vừa được Phase 1 đồng bộ cục bộ cho 5 AC còn lại; nếu commit bản đồng bộ Phase 1 lên `main` thì #66 sẽ giải quyết được các FAIL `expected preserved` (trừ nhóm `AC-001/019–021/038/046–048` nếu `test-cases.md` chưa khớp `PO-2026-12-07-01`). | `audit.mjs`: 715 PASS / 16 FAIL (5 FAIL có chủ đích ở `AC-036/089/092/100/109` do trước đó `acceptance-criteria.md` chưa đồng bộ). | **Điều kiện merge:** (1) `#64` và `#65` đã merge; (2) Push bản đồng bộ `acceptance-criteria.md` của Phase 1 lên `main` trước hoặc ngay cùng đợt; (3) Kiểm tra lại kết quả `audit.mjs` sau khi đồng bộ (lưu ý `audit.mjs` của #66 giữ `32 FR / 28 US` nên sẽ cần xử lý xung đột với `FR-034–037` / `US-029–036` vừa vào `main` qua #58/#68!). |

> **Phát hiện quan trọng trên `audit.mjs` sau khi `main` nhận PR #58 & #68:**
> `tests/e2e/week4-audit/audit.mjs` kiểm tra cứng `frDefinitions.length === 32 && storyDefinitions.length === 28` và `protectedFiles` theo `manifest-before.json` ngày 03/12/2026. Vì `main` hiện đã có `US-029` (Map PR #58) và bảng `FR-034–037` / `US-030–036` (PR #68) cũng như UI MASTER V5 (PR #67), nên sau khi merge `#64–#66` cần một PR dọn chuẩn `audit.mjs` (hoặc tái lập baseline manifest) thì `audit.mjs` mới phản ánh đúng hiện trạng `main`.

---

## 6. Contract Discrepancy Matrix — Issue #37 (`Contract v0.4` vs Code `main`)

### Điểm lệch 1: Ranh giới xử lý `FOREIGN_POI_ID`

| Hạng mục | Chi tiết |
| --- | --- |
| **Contract hiện hành** | `packages/domain/src/ai.ts` (L34) & Contract v0.3/v0.4 (§2.3, §3.2): `AiAdapterErrorCode` chỉ gồm `PARSE_ERROR`, `SCHEMA_MISMATCH`, `PROVIDER_FAILURE`; `FOREIGN_POI_ID` thuộc ranh giới M09 / Domain validation (`validateItinerary` trong `packages/domain/src/core.ts` L355 phát hard conflict `FOREIGN_POI_ID`). |
| **Implementation hiện hành** | Kiểm tra trùng ở **hai tầng**: (1) `apps/api/src/ai/structured-output/response-schema.ts` L18 ràng buộc `poiId.enum = request.poiWhitelist.map(...)` trong JSON Schema gửi Gemini **và** L31 hậu kiểm trong `parseProviderResponse()` trả `{ kind: 'ADAPTER_FAILURE', errorCode: 'SCHEMA_MISMATCH', message: 'FOREIGN_POI_ID: ...' }`; (2) `TravelService` (`travel.service.ts` L180–182) gọi `validatePlanner` (`FOREIGN_POI_ID`) và kiểm `CANDIDATE_NOT_ELIGIBLE`. Trong khi đó `parse.ts` không kiểm whitelist. |
| **Nguyên nhân sai lệch** | M08 bổ sung kiểm whitelist trực tiếp trong structured-output schema & `parseProviderResponse` để chặn Gemini bịa `poiId` ngay từ lớp provider và kích hoạt retry tự động, đi trước khi M03/M08/M09 chốt lại boundary với `parse.ts`. |
| **Ảnh hưởng** | **Backend:** Lỗi `FOREIGN_POI_ID` từ Gemini bị biến thành `ADAPTER_FAILURE/SCHEMA_MISMATCH` → kích hoạt retry và nếu hết retry sẽ trả HTTP `503 AI_GENERATION_FAILED` thay vì `200 outcome: 'blocked'` với hard conflict `FOREIGN_POI_ID`. **Domain:** Không nhận được `Candidate` để gắn mã lỗi domain khi `parseProviderResponse` chặn trước. **Mobile:** Thấy thông báo lỗi hệ thống/thử lại thay vì chi tiết `blocked` (nhưng tốt cho UX nếu retry tự sửa được). **QA:** Gây nhầm lẫn khi đối chiếu expected `FOREIGN_POI_ID` ở lớp API vs Adapter. |
| **Phương án sửa** | **Phương án A:** Giữ `enum` trong JSON Schema gửi Gemini (để giảm hallucination), bỏ check `FOREIGN_POI_ID` trong `parseProviderResponse` và giao hoàn toàn việc bắt `FOREIGN_POI_ID` cho `TravelService`/`validateItinerary` (`blocked`). **Phương án B (cập nhật Contract):** Giữ 2 tầng như code hiện tại (Adapter bắt `SCHEMA_MISMATCH/FOREIGN_POI_ID` để được retry trước khi fail, API/Domain vẫn giữ `validateItinerary` + `CANDIDATE_NOT_ELIGIBLE` làm lớp bảo vệ độc lập thứ hai cho mọi nguồn candidate/sample/check), và cập nhật Contract v0.4/v1.0 phản ánh đúng cơ chế 2 tầng này. |
| **Phương án khuyến nghị** | **Phương án B** — Giữ cả 2 lớp bảo vệ vì: (1) `enum` + retry khi model trả `FOREIGN_POI_ID` giúp phục hồi tốt hơn ở Pilot 12×3 thay vì trả `blocked` ngay ở lần 1; (2) Domain `validateItinerary` vẫn độc lập chặn tuyệt đối `FOREIGN_POI_ID` nếu dữ liệu đi qua đường khác (`check`, `sample`, `parse.ts`). |
| **Test cần bổ sung** | API integration test phân biệt: (a) model trả `poiId` ngoài whitelist → Adapter `SCHEMA_MISMATCH` kích hoạt retry → thành công hoặc `AI_GENERATION_FAILED`; (b) candidate bypass/check endpoint có `poiId` ngoài catalog/shortlist → `validateItinerary` trả hard conflict `FOREIGN_POI_ID` / `CANDIDATE_NOT_ELIGIBLE`. |
| **Thẩm quyền phê duyệt** | **M03**, **M08**, **M09** chốt ranh giới kỹ thuật; **M01** xác nhận hành vi hiển thị lỗi cho người dùng (`503` retry vs `blocked`). |

---

### Điểm lệch 2: Canonical response envelope và validation `REFUSAL.reason`

| Hạng mục | Chi tiết |
| --- | --- |
| **Contract hiện hành** | `packages/domain/src/ai.ts` (`AiAdapterResult`): union `{ kind: 'CANDIDATE', candidate }` \| `{ kind: 'REFUSAL', reason }` \| `{ kind: 'ADAPTER_FAILURE', ... }`. Contract v0.3 §2.4 & v0.4 §6.3 yêu cầu `REFUSAL.reason` là **non-empty string**. |
| **Implementation hiện hành** | (1) `itinerary.prompt.ts` (L62, L69) và `response-schema.ts` (L8–10) yêu cầu Gemini trả flat envelope `{ days, refusalReason }` (cấm `kind`/`candidate`), rồi `parseProviderResponse` bridge sang `AiAdapterResult`. (2) Trong `response-schema.ts` L40, `parseProviderResponse` chỉ nhận refusal khi `envelope.refusalReason.trim()` khác rỗng, nhưng schema không khai báo `minLength`. (3) Trong `parse.ts` (`parseModelOutput` L172), nhánh `{ kind: 'REFUSAL', reason }` chỉ kiểm `typeof parsed.reason !== 'string'` → **chấp nhận chuỗi rỗng `""` hoặc chỉ có khoảng trắng `"   "`**. |
| **Nguyên nhân sai lệch** | Gemini Structured Output ổn định hơn với flat object `{ days, refusalReason }` thay vì union `oneOf`, nên `response-schema.ts` tạo bridge sang `AiAdapterResult` mà `parse.ts` (được viết trước theo Draft v0.2) chưa được cập nhật check `.trim().length > 0`. |
| **Ảnh hưởng** | **Backend / AI Adapter:** Đường `parseModelOutput` trực tiếp có thể trả `REFUSAL` với `reason: ""`, làm `TravelService` trả `outcome: 'refusal', reason: ''`. **Mobile:** UI hiển thị banner từ chối không có nội dung giải thích. **Domain:** `AiRefusalResult` không bảo đảm invariant non-empty. **QA:** Chưa có unit test phủ case `reason: ""` hoặc `"   "`. |
| **Phương án sửa** | **Phương án A:** Giữ bridge `{ days, refusalReason }` làm provider wire schema và `AiAdapterResult` làm internal contract (chuẩn hóa trong Contract v0.4), đồng thời sửa `parse.ts` L172 từ `typeof parsed.reason !== 'string'` thành `!isNonEmptyString(parsed.reason)` (reject chuỗi rỗng/whitespace thành `SCHEMA_MISMATCH`). **Phương án B:** Bỏ bridge `{ days, refusalReason }`, đổi prompt/schema Gemini sang discriminated union `{ kind, ... }` khớp 1-1 với `parse.ts`. |
| **Phương án khuyến nghị** | **Phương án A** — Giữ flat provider envelope `{ days, refusalReason }` cho Gemini vì Gemini Structured Output hay lỗi với union schemas; ghi rõ trong Contract đây là provider wire envelope được normalize về `AiAdapterResult`, và **bắt buộc vá `parse.ts` dùng `!isNonEmptyString(parsed.reason)`**. |
| **Test cần bổ sung** | Thêm unit test trong `apps/api/test/ai/parse.test.ts` cho `parseModelOutput` với `reason: ""` và `reason: "   "` → phải trả `ADAPTER_FAILURE / SCHEMA_MISMATCH`; thêm test cho `parseProviderResponse` với `days: []` và `refusalReason: "   "` → phải trả `SCHEMA_MISMATCH` (không tạo candidate rỗng hoặc refusal rỗng). |
| **Thẩm quyền phê duyệt** | **M08** & **M03** (thống nhất parser/schema + `AiAdapterResult`); **M09** (xác nhận `TravelService` nhận `reason` non-empty). |

---

### Điểm lệch 3: Trách nhiệm của `mapCandidateToDomain()`, `responseCorrelation.ts` và `TravelService`

| Hạng mục | Chi tiết |
| --- | --- |
| **Contract hiện hành** | Contract v0.4 (§4, §7.5, §8) mô tả `mapCandidateToDomain()` và `responseCorrelation.ts` là shared M03 helpers chịu trách nhiệm chiếu Candidate → `Day[]` và kiểm soát stale/duplicate correlated responses. |
| **Implementation hiện hành** | Cả `mapCandidateToDomain()` (`apps/mobile/src/features/itinerary/candidateMapping.ts`) và `responseCorrelation.ts` (`apps/mobile/src/features/itinerary/responseCorrelation.ts`) **đều nằm trong `apps/mobile/`** (không nằm trong `packages/domain/`) và **chỉ có test unit gọi, không có production caller**. Thực tế production chạy như sau: (1) `TravelService` (`apps/api/src/travel/travel.service.ts` L148–172) tự chiếu inline `Candidate` → `Itinerary` (gán `dayIndex`, `date`, `randomUUID`, và enrich `name`, `durationMinutes`, `priceEstimate` từ `release.pois`), rồi gọi `validatePlanner` / `validateItinerary`; (2) `TravelService` tự quản lý cache idempotency theo `requestId + payloadHash` (100 entries, TTL 5 phút, `409`), còn Mobile dùng `TravelApi` (`requestId` + `sameTarget`) + `AbortController` + `draft.revision`/`draftEpoch`. Ngoài ra `CandidateMappingInput` yêu cầu `start: string \| null, end: string \| null` và luôn gán `duration/priceEstimate = null`, khác với nhu cầu enrich catalog ở `TravelService`. |
| **Nguyên nhân sai lệch** | Hai helper của M03 được viết ở giai đoạn đầu trong `apps/mobile/` trước khi tách workspace `packages/domain/` và trước khi M09 tích hợp backend API (`PR #57`), dẫn đến 2 cơ chế song song chưa hợp nhất. |
| **Ảnh hưởng** | **Domain / Backend:** Logic mapping ngày/range (`1–3` ngày, `dayNumber` không trùng/không thiếu, `addCalendarDays`) tồn tại ở cả `candidateMapping.ts` và `travel.service.ts` → nguy cơ lệch quy tắc nếu sau này sửa một nơi mà quên nơi kia. **Mobile:** Đang bundle 2 file helper chưa dùng trong `features/itinerary/`, dễ gây hiểu nhầm cho developer mới đọc codebase. **QA:** Audit/traceability tưởng helper M03 đang bảo vệ runtime API/app nhưng thực tế production chạy luồng khác. |
| **Phương án sửa** | **Phương án A (Hợp nhất vào `packages/domain`):** Chuyển `mapCandidateToDomain()` (mở rộng tùy chọn enrich `duration`/`priceEstimate`/`name` hoặc giữ bước map thuần trước bước enrich) sang `packages/domain/src/`, cho `TravelService` gọi trực tiếp; tương tự quyết định rõ `responseCorrelation.ts` dùng cho client draft-check hoặc bỏ khỏi scope API. **Phương án B (Hợp thức hóa phân tách):** Ghi nhận trong Contract v0.4 rằng `TravelService` sở hữu server-side projection + `requestId` idempotency, Mobile sở hữu `TravelApi` + `draftEpoch`/`AbortController`, còn `candidateMapping.ts` & `responseCorrelation.ts` là reference/legacy helpers (hoặc lưu giữ nếu Mobile không còn dùng trực tiếp Candidate). |
| **Phương án khuyến nghị** | **Phương án A nhẹ (cho `mapCandidateToDomain`) + Phương án B (cho `responseCorrelation`)**: Đưa logic kiểm tra `days[]` (`1..tripDays`, không trùng/thiếu ngày, `addDays`) vào một helper dùng chung trong `packages/domain` để `TravelService` gọi trực tiếp (tránh trùng lặp/trượt quy tắc khi AI trả thiếu ngày — hiện `TravelService` không chặn sớm thiếu ngày trước khi gọi `validatePlanner`); còn `responseCorrelation` giữ ranh giới rõ ràng: Backend dùng `requestId + payloadHash`, Mobile dùng `TravelApi` + `draftRevision/AbortController`. |
| **Test cần bổ sung** | Test ở `apps/api/test/travel/` kiểm tra trường hợp Gemini trả thiếu ngày (ví dụ chuyến 3 ngày nhưng trả 2 ngày) hoặc trùng `dayNumber` → bị chặn chuẩn xác; test đối chiếu `TravelService` dùng cùng quy tắc `Day.date` với `@ai-travel/domain`. |
| **Thẩm quyền phê duyệt** | **M03** & **M09** (chốt vị trí `packages/domain` vs `apps/api` và số phận 2 helper trong `apps/mobile`). |

---

## 7. Test Results (trên `main` `60ac381` + `acceptance-criteria.md` đã đồng bộ)

| Kiểm tra | Lệnh chạy | Kết quả | Chi tiết |
| --- | --- | --- | --- |
| **Domain unit tests** | `corepack pnpm --filter @ai-travel/domain test` | **PASS** | `16/16` pass, `0` fail, `0` skipped |
| **API typecheck** | `corepack pnpm --filter @ai-travel/api typecheck` | **PASS** | `tsc --noEmit -p tsconfig.json` exit `0` |
| **API tests** | `corepack pnpm --filter @ai-travel/api test` | **PASS** | `105/105` pass (`4` suites), `0` fail, `0` skipped *(dùng fixture/mock, không gọi AI thật)* |
| **Mobile typecheck** | `corepack pnpm --filter @ai-travel/mobile typecheck` | **PASS** | `tsc --noEmit` exit `0` |
| **Mobile Week 4 tests** | `corepack pnpm --filter @ai-travel/mobile test:week4` | **PASS** | `320/320` pass, `0` fail, `0` skipped |
| **Mobile component tests** | `node --experimental-strip-types --test apps/mobile/tests/components/*.test.mjs` | **PASS** | `111/111` pass, `0` fail, `0` skipped |
| **Git diff check** | `git diff --check -- docs/product/acceptance-criteria.md` | **PASS** | Exit `0`, không lỗi whitespace |
| **Cross-check AC vs PR #66** | Node script đối chiếu `**Then**` vs PR #66 `Expected` | **PASS** | `9/9` (`AC-018, 022, 036, 065, 083, 089, 092, 100, 109`) `MATCH=true` |
| **QA Audit Script (`main`)** | `node tests/e2e/week4-audit/audit.mjs <tmp-output.json>` *(đã xóa file tạm sau khi đọc)* | **FAIL** (`706 PASS / 22 FAIL`) | `1877` local links OK. 22 FAIL gồm: `nine incomplete AC unchanged` (do đã chốt xong 9/9 AC), `32 FR and 28 US` (do `main` đã có `US-029` và `FR-034–037`/`US-030–036`), `17` checks `expected preserved` (do `docs/testing/week4/test-cases/test-cases.md` trên `main` chưa có PR #66 và chưa đồng bộ `PO-2026-12-07-01`), và `2` checks `W4-002` / `protected originals` (do `manifest-before.json` ngày 03/12/2026 đã cũ so với `main` hiện tại). |
| **Live AI Pilot 12×3** | — | **NOT RUN** | Thuộc Phase 3 |
| **Native APK / Cold-start Offline / TalkBack** | — | **BLOCKED / NOT RUN** | Thuộc Phase 4 |

---

## 8. Blockers

1. **Chuỗi PR M10 (`#64 → #65 → #66`) chưa merge:** `docs/testing/week4/test-cases/test-cases.md` và `audit.mjs` trên `main` đang lệch với `acceptance-criteria.md` và cấu trúc `main` hiện hành.
2. **3 điểm lệch Contract v0.4 chưa chốt giữa M03 / M08 / M09:**
   - `FOREIGN_POI_ID` (Adapter vs M09).
   - `REFUSAL.reason` non-empty trong `parse.ts` & canonical envelope.
   - Hợp nhất `mapCandidateToDomain()` / xác định vai trò `responseCorrelation.ts` với `TravelService`.
3. **Rule cứng trong `audit.mjs` chưa cập nhật cho `main` mới:** `32 FR / 28 US`, `expectedIncomplete`, và `manifest-before.json` ngày 03/12.

---

## 9. Decisions Required (Cần PO / M01 và Owners phê duyệt trước khi đóng Phase 1 → sang Phase 2)

1. **[M01 / PO] Nghiệm thu đồng bộ 5 AC (`AC-036, 089, 092, 100, 109`):** Xác nhận giữ bản cập nhật [docs/product/acceptance-criteria.md](../../product/acceptance-criteria.md) hiện tại (và cho phép commit/PR lên `main`).
2. **[M01 / PO] Quyết định xử lý chuỗi PR M10 (`#64 → #65 → #66`):**
   - **PR #64:** Đồng ý giữ `.agents/skills/ai-travel-mobile-qa/` (ngoại lệ so với Issue #44 mục 10) hay yêu cầu gỡ bỏ? *(Khuyến nghị: đồng ý giữ để hợp thức hóa gate skill hoặc yêu cầu tách bỏ nếu muốn giữ kỷ luật nghiêm của Issue #44, sau đó merge #64).*
   - **PR #65:** Đồng ý mở rộng allowlist Issue #44 từ `docs/testing/week4/**` → `tests/qa/week4/**`? *(Khuyến nghị: Đồng ý → merge #65 sau #64).*
   - **PR #66:** Sau khi commit đồng bộ `acceptance-criteria.md` lên `main` và chốt hướng `audit.mjs` (`US-029` + `FR-034–037`/`US-030–036` + `PO-2026-12-07-01`), merge #66.
3. **[M03 + M08 + M09 + M01] Chốt 3 điểm lệch Contract Issue #37:**
   - **Điểm 1 (`FOREIGN_POI_ID`):** Chọn Phương án A (chỉ M09 bắt) hay **Phương án B (Khuyến nghị: giữ 2 lớp, Adapter bắt `SCHEMA_MISMATCH` để retry + Domain/API vẫn giữ `FOREIGN_POI_ID`/`CANDIDATE_NOT_ELIGIBLE`)**?
   - **Điểm 2 (Envelope & `REFUSAL.reason`):** Chọn **Phương án A (Khuyến nghị: giữ provider wire `{ days, refusalReason }` normalize về `AiAdapterResult`, và vá `parse.ts` từ chối `reason` rỗng/whitespace)** hay Phương án B?
   - **Điểm 3 (`mapCandidateToDomain` & `responseCorrelation`):** Chọn **Phương án A nhẹ (Khuyến nghị: đưa rule map/validate `days[]` vào `@ai-travel/domain` cho `TravelService` dùng chung, giữ tách ranh giới correlation giữa API/Mobile)** hay Phương án B?

---

## 10. Files Changed (Phạm vi Phase 1)

| File | Hành động | Mô tả |
| --- | --- | --- |
| [docs/product/acceptance-criteria.md](../../product/acceptance-criteria.md) | Modified | Đồng bộ `AC-036`, `AC-089`, `AC-092`, `AC-100`, `AC-109` theo `PO-2026-12-13-01/02` và cập nhật dòng tóm tắt đầu phần 111 AC. |
| [docs/reports/mvp-completion/PHASE_01_REPORT.md](PHASE_01_REPORT.md) | Created | Báo cáo kết quả Phase 1 này. |

*(Không chỉnh sửa code ứng dụng, không sửa `decision-log.md`, không chạm `apps/mobile/expo-env.d.ts`, `UI_UX_*`, `docs/ui-screenshots/`, `docs/ui-v5/`.)*

---

## 11. Remaining Risks

- **Lệch `audit.mjs` trên `main`:** Ngay cả khi merge PR #66, `audit.mjs` vẫn sẽ FAIL ở `32 FR / 28 US` (do `US-029` và bảng `FR-034–037`/`US-030–036`), `AC-001/019–021/038/046–048` (do `test-cases.md` chưa khớp hoàn toàn `PO-2026-12-07-01`), và `protected originals` (do `manifest-before.json` từ 03/12).
- **Chưa đồng bộ `poiId` hallucination / `REFUSAL.reason` rỗng:** Nếu chuyển sang Phase 3 (Pilot 12×3) trước khi vá `parse.ts` hoặc thống nhất hành vi retry `FOREIGN_POI_ID`, kết quả pilot sẽ khó phân loại lỗi sạch sẽ.
- **Chữ ký `AC-089/092`:** Tài liệu AC đã có expected chuẩn, nhưng code `rename`/`delete` vẫn chỉ nằm ở nhánh `backup/pre-mysql-20261216`, chưa tích hợp lên `main`.

---

## 12. Phase 1 Exit Criteria

| Tiêu chí | Trạng thái |
| --- | --- |
| Xác minh baseline `main` (`60ac381`), Open PRs (`#64–#66`), Open Issues (`#35–#44`) | **DONE** |
| Đồng bộ `AC-036`, `AC-089`, `AC-092`, `AC-100`, `AC-109` khớp `PO-2026-12-13-01/02` | **DONE** |
| Kiểm tra traceability giữa AC ↔ FR ↔ US ↔ Feature ↔ Issue ↔ QA Test Case | **DONE** |
| Review đầy đủ chuỗi PR #64 → #65 → #66 & ma trận phụ thuộc | **DONE** |
| Đối chiếu code với Contract v0.4 cho 3 điểm lệch và đề xuất phương án | **DONE** |
| Chạy toàn bộ test suite kiểm chứng trên baseline hiện tại | **DONE** (automated suites PASS; `audit.mjs` ghi nhận đúng 22 FAIL hiện hữu) |
| Phê duyệt của PO/M01 cho Mục 9 (để đẩy sync AC, xử lý #64–#66 và chốt hướng Contract) | **PENDING USER / PO APPROVAL** |

---

## 13. Phase 2 Readiness (`Data & Backend Validation`)

- **Trạng thái:** **BLOCKED_PENDING_PHASE_1_DECISIONS** (chỉ bắt đầu Phase 2 sau khi bạn phê duyệt các quyết định ở Mục 9).
- **Sẵn sàng kỹ thuật để bước vào Phase 2 ngay sau khi duyệt:**
  - `@ai-travel/domain` (16/16), `@ai-travel/api` (105/105), `@ai-travel/mobile` (320/320 + 111/111) đều PASS sạch trên `main` (`60ac381`).
  - Việc cần làm ngay khi vào Phase 2: chốt phương án Contract (#37), vá các điểm đã chốt (ví dụ `parse.ts` non-empty `REFUSAL.reason`), hoàn tất checklist `AC-001` cho `Catalog71 v2`, và xác nhận phương án dữ liệu (JSON release pin vs MySQL 8 publish).
