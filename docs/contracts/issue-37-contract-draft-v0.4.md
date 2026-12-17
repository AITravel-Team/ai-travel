---
status: draft
owner: M03
issue: "#37"
version: "0.4"
updated: 2026-12-16
---

# Issue #37 — Bản nháp Contract v0.4

> Snapshot audit 16/12/2026: GitHub `main` tại `d342ea6`; local worktree vẫn ở `5e6e141` và không được fetch/checkout trong tác vụ để bảo toàn thay đổi. Đối chiếu commit/PR, evidence hiện có và branch backup; không tự phê duyệt contract.

**Trạng thái: DRAFT — PENDING REVIEW**
**Phụ trách:** M03
**Issue:** #37 — W4-03: Domain Logic, Shared Types, State Contracts & Validation
**Phiên bản:** 0.4

Bản nháp này tách Product Approval, Artifact Location, Implementation Status và Verification Status. Đây không phải contract kỹ thuật đã được phê duyệt, không thay thế contract `Activity` hiện có và không tự chốt các chi tiết còn cần owner review.

M03 source head `8cf644d` đã merge qua [PR #49](https://github.com/AITravel-Team/ai-travel/pull/49); API integration PR #57 cũng đã merge. PR #53 (M06), #60 (M07), #61 (M02) và #62 (PO decisions) đều đã merge sau local baseline. Code và evidence status được tách riêng; việc merge không tự là nghiệm thu.

Đối chiếu theo GitHub main `d342ea60` ngày 16/12/2026; local checkout tại `5e6e141` được giữ nguyên. [PO-2026-12-02-01](../product/decision-log.md#po-2026-12-02-01) cấp quyền triển khai Week4 theo scope/dependencies; quyết định này không tự phê duyệt các schema còn pending.

## Truy vết và cơ sở nguồn

Hành vi sản phẩm được ràng buộc bởi D09/D13, PO-2026-11-21-01 và PO-2026-11-30-01/02. Các yêu cầu liên quan gồm FR-017 đến FR-021, US-014 đến US-017 và AC-056 đến AC-073. Yêu cầu nghiệp vụ được phê duyệt trong đúng phạm vi đã nêu; cách biểu diễn kỹ thuật chi tiết vẫn PENDING.

Các xác nhận và đề xuất M02/M06/M07/M08/M09 được ghi riêng theo trạng thái. Code/test evidence không tự biến thành contract approval; branch chưa merge không phải main integration.

## Đối chiếu branch, issue, PR và báo cáo — 16/12/2026

Đây là cập nhật **evidence/implementation status**, không phải quyết định phê duyệt contract:

- GitHub Issue [#37](https://github.com/AITravel-Team/ai-travel/issues/37) vẫn **OPEN / Todo**. PR #49/#50/#53/#57/#60/#61/#62 đã merge; merged PR, code test và product approval vẫn là các trục riêng.
- GitHub main `d342ea60` gồm PR #60 (M07), #61 (M02) và #62 (PO decision) sau base `5e6e141`. Local branch `feat/week4-m03-domain-logic` vẫn ở `5e6e141`; không đồng bộ worktree vì có dirty/untracked work.
- M03 `feat/week4-m03-domain-logic` `8cf644d` / PR #49; M08 `feat/week4-m08-adapter-skeleton` `57741ad` / PR #50; M09 foundation PR #56; API integration PR #57 (code `d3bc054`, merge `5ecc821`).
- M06 `feat/week4-m06-ds3-form` `c99b57b` / PR #53 merged; M07 `feat/week4-m07-itinerary-tests` `44da1336` / PR #60 merged; M02 `feat/week4-m02-poi-data-prep` `779297a9` / PR #61 merged (docs/evidence only); PO decisions `docs/po-decisions-20261213` `8144ca0` / PR #62 merged.
- M10 `M10-w4-10-issue-44` `9cc3347` / PR #51 merged; historical QA evidence is partial and scoped to older build. Current-main retest evidence is not established by that merge.
- `backup/pre-mysql-20261216` `7f5f5bc8` remains unmerged; its storage title/rename/delete code is **BRANCH-ONLY**. PO-2026-12-13-01/02 are no longer branch-only: PR #62 records them on main, including AC-109.
- Remote `43-w4-09-m09-backend-nestjs-mysql-api-orchestration-integration` remains `8cf7fc3` (older M05 merge, not a later M09 head); `feature/m03-flow-contracts-alignment` is `f6762ce`, `feature/m03-screen-contracts` `b7c43ef`. M10 QA branch/PR and PO decision branch/PR were also checked.
- PR #60's report: 7/7 screen tests, mobile test:week4 307/307, typecheck and Expo web export PASS at its branch head; browser UAT, native QA, device accessibility and DS3-P01 NOT RUN. M06's synced report: 300 tests PASS, typecheck FAIL outside M06; Issue #44 comments show older-build native cases only, not current-main acceptance.
- PR #61 and main POI handoff retain Catalog71 v2 evidence with 0/71 whole POIs verified, no approved mappings, rights/public-release gaps and AC-001 review open. PR #57 integration does not close these data gates.
- M08 reports 15/15 unit tests PASS and 36 live sandbox requests (33/36 parse/schema-valid); M10 confirms no independent raw-output rerun. EV-02 attempt 1 returned REFUSAL despite expected CANDIDATE. This is not AI-quality or pilot acceptance.

Kết luận trạng thái: các phần đã được triển khai, kiểm thử và tích hợp được ghi tách biệt theo từng evidence. Day-index/date và các quyết định PO nêu rõ bên dưới là **CONFIRMED**; envelope/whitelist boundary, data acceptance, durable lifecycle và native/UAT gates còn **PENDING/BLOCKED**. Tổng trạng thái giữ **DRAFT — PENDING REVIEW**.

## 1. Tóm tắt

- **CONFIRMED (M01 / main Decision Log):** Nhận lịch đề xuất và xác nhận áp dụng Draft là hai thao tác riêng; Save không thay acknowledgment. Tối đa một lần retry tự động cho lỗi tạm thời. PO-2026-12-13-02/AC-109 đã được ghi nhận trên main qua PR #62. Hành vi/AC mới vẫn cần PO review.
- **CONFIRMED:** `dayIndex = dayNumber` (1-based) và `Day.date = startDate + dayNumber - 1` theo ngày lịch; không mở lại hai quy tắc này.
- **IMPLEMENTED (M08):** Candidate type/parser và ba Adapter outcomes tồn tại. **TESTED:** M08 reports 15/15 unit tests PASS; 36 live requests là sandbox evidence, không phải AI-quality acceptance. **PENDING:** provider envelope và parser representations chưa thống nhất hoàn toàn.
- **IMPLEMENTED / INTEGRATED (M09 API):** `TravelService` mapping inline tạo Activity ID, `dayIndex`, `date`, enrich từ catalog và gọi validation; chưa gọi `mapCandidateToDomain()` M03. **TESTED:** API test evidence ở PR #57; không suy tích hợp helper.
- **PARTIAL (M02):** Catalog71 v2 có 71 ID ổn định trong phạm vi release; 0/71 POI verified toàn phần. Mapping, redistribution/image rights và AC-001 dataset review còn **BLOCKED**.
- **IMPLEMENTED (M06):** LocalRecord `0.2` strict read/write; recoverable-list giữ record lỗi và báo unreadable count. **PARTIAL:** presentation archive không lưu acknowledgment; reducer batch chỉ atomic trong memory, chưa có transaction persistence.
- **TESTED (M07 PR #60):** 7/7 component tests, 307/307 mobile tests, typecheck và Expo web export PASS trên branch head đã merge. Current-main native/browser UAT, thiết bị thật/accessibility và DS3-P01 vẫn **NOT RUN**.
- **PARTIAL (M09 lifecycle):** Mobile tạo `requestId`; API kiểm tra/echo, RAM cache 100 entries/5 phút. Runtime Gemini timeout 15 giây và một retry; mobile proposal timeout 70 giây. Durable idempotency/backend cancellation chưa có bằng chứng.
- Issue #37 vẫn **OPEN / Todo**; Contract vẫn **DRAFT — PENDING REVIEW**, không phải APPROVED hay nghiệm thu sản phẩm.

Các kiểm tra thuần hiện có (`HH:mm` nghiêm ngặt, `start < end`, chồng lấn và định danh giữa draft/check) có thể được giữ và kiểm thử độc lập. Điều này không có nghĩa contract, toàn bộ Issue #37 hoặc các tiêu chí chấp nhận đã READY/DONE.

## 2. Nội dung M08: xác nhận và đối chiếu implementation

### 2.1. Nhóm ngày trong kết quả tạo lịch

**CONFIRMED / IMPLEMENTED:** M08 shared type và prompt dùng `days[]`; mỗi day có `dayNumber` số nguyên từ 1 đến `tripDays` cùng `activities[]`. Candidate không tự sinh `date`, `Activity.id`, `duration` hoặc `priceEstimate`.

```text
days[]
  └── dayNumber: integer
      activities[]
```

Kết quả tạo lịch dùng `days[]`. Mỗi phần tử ngày có `dayNumber` bắt đầu từ 1 và không vượt quá số ngày người dùng đã nhập (MVP: 1–3 ngày). `dayNumber` nằm trên nhóm ngày, không lặp lại trên từng Activity.

### 2.2. Ba nhánh kết quả tạo lịch

**IMPLEMENTED (M08) / TESTED (M08 report 15/15 unit tests):** Phân biệt ba nhánh; không gộp Adapter outcome với API `ProposalResponse`. Report/test là evidence cho phạm vi Adapter, không tự phê duyệt payload chung.

| Nhánh | Ý nghĩa đã xác nhận | Ranh giới |
|---|---|---|
| `CANDIDATE` | Dữ liệu Candidate hợp lệ về hình thức; còn phải qua Domain/API validation. | `AiAdapterResult` có `kind: 'CANDIDATE'`, `candidate.days`; provider JSON hiện dùng envelope `{days, refusalReason}` rồi normalize. |
| `REFUSAL` | Model từ chối; không có Candidate/days. | Shared result có `reason: string`; provider envelope dùng `refusalReason`. Non-empty chưa được enforce đồng nhất ở mọi parser path. |
| `ADAPTER_FAILURE` | Lỗi kỹ thuật tại Adapter. | Mã hiện dùng: `PARSE_ERROR`, `SCHEMA_MISMATCH`, `PROVIDER_FAILURE`. `FOREIGN_POI_ID` bị kiểm tại một code path Adapter dù boundary dự kiến là M09. |

### 2.3. Danh tính POI tại Adapter

**BOUNDARY CONFIRMED IN PRINCIPLE; CURRENT IMPLEMENTATION PARTIAL / MISALIGNED**

- `parse.ts` giữ nguyên `poiId`, chỉ kiểm tra chuỗi không rỗng; parser thuần không gọi Catalog.
- `response-schema.ts` giới hạn `poiId` theo `request.poiWhitelist` trong schema và hậu kiểm Candidate, trả `ADAPTER_FAILURE/SCHEMA_MISMATCH` với `FOREIGN_POI_ID`.
- API/M09 cũng kiểm tra POI nằm trong shortlist/release và chặn POI ngoài tập đủ điều kiện.
- Vì vậy, implementation hiện có chặn ID sai ở cả Adapter path và API; điều này không đồng nhất với ranh giới đã xác nhận trước đây là `FOREIGN_POI_ID` thuộc M09/orchestration. Không đổi code trong task này.

**PENDING:** M03/M08/M09 thống nhất nơi sở hữu whitelist enforcement và mapping/error semantics; ghi nhận hai tầng kiểm tra hiện tại thay vì tuyên bố Adapter không kiểm whitelist.

### 2.4. `description` và `reason`

**CONFIRMED:** `description` và `reason` trên Candidate chỉ phục vụ hiển thị. Không dùng các trường này làm dữ liệu quyết định nghiệp vụ, làm căn cứ cho giá, giờ mở cửa hay tính khả thi di chuyển, hoặc thay thế kết quả Validation.

**CONFIRMED (M08):** `REFUSAL` không kèm Candidate/days; reason phải là non-empty string theo xác nhận M08. `Candidate.reason` là optional display text và không phải refusal reason.

**IMPLEMENTATION GAP:** `parse.ts` chỉ kiểm `typeof reason === 'string'`, nên chấp nhận `""`; `parseProviderResponse` chỉ tạo refusal khi `refusalReason.trim()` khác rỗng. Response schema khai báo `refusalReason` là string nhưng không đặt `minLength`. Không ghi rằng mọi đường parse đã enforce non-empty; đây là **PARTIAL / PENDING** để M08/M03 đồng bộ.

## 3. Ranh giới trách nhiệm M09 và các module

### 3.1. M09 — Orchestration và POI Catalog

**CONFIRMED (M09); API INTEGRATED:** M09 phụ trách orchestration và POI Catalog. `FOREIGN_POI_ID` thuộc phạm vi M09/orchestration. PR #57 đã nối API catalog lookup/whitelist và validation; code path block foreign IDs. Không bổ sung policy retry/recovery hoặc provenance acceptance từ code.

| Owner | Trách nhiệm |
|---|---|
| M01 | Product decisions, user-visible behavior và acceptance criteria |
| M02 | Catalog inventory, provenance, source/data evidence và handoff |
| M03 | Shared Domain types, rules, validation, Draft/ack/apply contracts |
| M06 | Mobile persistence/local record implementation |
| M07 | Mobile consumer/UI tests; không sở hữu Domain rules |
| M08 | Prompt, provider adapter, structured output/parser |
| M09 | API/orchestration, Catalog integration, API validation/request handling |
| M10 | Independent QA/evaluation evidence và device/UAT reporting |

Candidate từ Adapter chưa phải Domain object. Candidate phải qua mapping và Domain/API validation trước khi proposal/draft/check; Storage chỉ nhận Domain Itinerary. M03 validator không gọi model, API, lưu trữ hoặc điều hướng. `Activity.id` do hệ thống cấp, `poiId` giữ nguyên.

`packages/domain` chứa shared Domain/Adapter types và validators (M03 PR #49, M08 PR #50); API PR #57 dùng shared validation. M08 `types.ts` re-export từ `@ai-travel/domain`. Đây là **IMPLEMENTED / INTEGRATED** trên main, không phải phần PENDING package boundary.

**INTEGRATED (API) / PARTIAL (DATA):** PR #57 đã tích hợp Catalog Repository/API và validation. PR #61 (M02, head `779297a9`) đã merge vào main. Catalog71 v2 có 71 ID ổn định trong phạm vi release; không có mapping được duyệt sang bốn research ID/ba mobile fixture ID. Verification report: **0/71 whole POIs verified**; chỉ hai field của một museum source-verified. Tất cả 71 duration là estimated; 17 mức `0–0 VND` là `ASSUMED_FREE_NOT_CONFIRMED`; các giá trị này không phải confirmed-free. Quyền public release chưa được xác nhận, `rightsStatus=approved` không chứng minh redistribution rights; ảnh UNKNOWN, `publicReleaseApproved=false`. M02 dataset-evidence review cho AC-001 vẫn mở. Đây là evidence/data readiness, không phải dataset acceptance.

### 3.2. Ranh giới Adapter và `poiId`

| Module | Ranh giới |
|---|---|
| M08 parser | `parse.ts` giữ `poiId` và kiểm tra non-empty; `response-schema.ts` còn áp whitelist và phát `SCHEMA_MISMATCH/FOREIGN_POI_ID` |
| M09/API | Catalog/shortlist selection và độc lập validate foreign/ineligible IDs; giữ trách nhiệm API/orchestration |
| M03 | Validation Domain theo dữ liệu đầu vào và thông tin catalog đã được xác minh ở ranh giới phụ trách |
| M02 | Evidence/provenance, stable IDs trong release, field status, checked date/coverage; rights/release review chưa hoàn tất |

M02 handoff/provenance register là **READY-PREP**, không phải schema, seed hay rights approval. Cần ghi tách `estimated`, `unknown`, verified `known-zero`, và `N/A`; lưu unit, source, checked date, cost coverage và exclusions. `costCoverage.complete=true` không đồng nghĩa toàn bộ chi phí chuyến đi đã được bao phủ. Rights/public release và AC-001 còn **BLOCKED**. Mobile fixtures vẫn synthetic ([fixtures.ts](../../apps/mobile/src/mocks/fixtures.ts#L2)).

### 3.3. Danh tính `Activity.id` và `poiId`

**CONFIRMED:** Hệ thống cấp `Activity.id`, dùng để định danh một Activity trong itinerary. `poiId` định danh địa điểm mà Activity tham chiếu; hai trường có mục đích khác nhau.

- Không dùng `poiId` thay `Activity.id`.
- Candidate không nhận `Activity.id` do model tự sinh; hệ thống phải cấp ID khi mapping sang Domain.
- Domain `Activity` và Persistence Contract giữ riêng cả `id` và `poiId`.

### 3.4. Apply Boundary và tính nguyên tử của batch

**CONFIRMED (M09):** Apply Boundary phải kiểm tra Draft, Draft revision và check result trước khi áp dụng. Batch apply có tính nguyên tử: áp dụng toàn bộ hoặc không áp dụng phần nào; không ghi nhận trạng thái một phần.

Quy định này mô tả kết quả bắt buộc ở Apply Boundary, không chỉ định transaction, database implementation hoặc payload cụ thể.

## 4. Đối chiếu `days[]` với `Draft.proposedDays`

Kiểu dữ liệu Domain hiện tại là `Draft.proposedDays: Day[]`. `Day` có `dayIndex`, `date` và `activities`; `Itinerary.days` cũng dùng `Day[]` ([types.ts](../../apps/mobile/src/contracts/types.ts#L58), [types.ts](../../apps/mobile/src/contracts/types.ts#L64)). Candidate và Domain vẫn là hai shape khác nhau, nhưng API đã map giữa chúng trong PR #57.

| Candidate M08 | Domain hiện tại | Trạng thái |
|---|---|---|
| `days[]` | `Day[]` | Cùng khái niệm nhóm ngày |
| `dayNumber` | `Day.dayIndex` | **CONFIRMED:** 1-based; `dayIndex = dayNumber`, không trừ 1. M03 helper có tests; API mapping đã tích hợp |
| `activities[]` | `Day.activities: Activity[]` | M08 parser tạo Candidate; API tạo Activity Domain và ID riêng. API không gọi `mapCandidateToDomain` |
| Candidate có `dayNumber`, không có `date` | `Day.date: string` | **CONFIRMED:** API tạo `YYYY-MM-DD` từ `startDate + dayNumber - 1`; shared validator kiểm tra ngày/count |

`mapCandidateToDomain` vẫn là helper thuần M03 có test nhưng không có caller ngoài test. API `TravelService` đã làm phép chiếu tương đương inline trong luồng tích hợp: tạo `dayIndex`/`date`, cấp Activity ID, tra tên/duration từ release, derive price từ cost ledger và gọi `validatePlanner` → `validateItinerary`. Vì vậy, mapping/validation behavior đã **INTEGRATED IN API**, còn tái sử dụng đúng helper M03 vẫn **NOT INTEGRATED**. Không cast Candidate trực tiếp thành `Day[]`; Storage không tự ánh xạ Candidate.

`TripInput.startDate` là chuỗi ([types.ts](../../apps/mobile/src/contracts/types.ts#L17-L26)). Storage chỉ kiểm tra dayIndex hữu hạn/date string ([tripStorageCore.ts](../../apps/mobile/src/services/storage/tripStorageCore.ts#L111-L120)); quy tắc mapping đã xác nhận không phụ thuộc việc Storage tự validate lại.

M08 shared type/parser và API DTO có code/tests. `ProposalResponse` (`outcome: refusal | blocked | proposal`) là API envelope, còn `AiAdapterResult.kind` là adapter result; không nhập làm một. M03 tests bao phủ range, duplicate/missing day và IDs; API yêu cầu đủ ngày, đúng thứ tự/range và mỗi ngày có activities. API map inline; shared M03 helper chưa có caller.

Nếu đổi cấu trúc Domain, reducer, validator, màn hình sửa draft, các thành phần sử dụng itinerary và schema bản ghi cục bộ sẽ bị ảnh hưởng. Reducer hiện sao chép `currentItinerary.days` vào draft rồi áp dụng `proposedDays` về `Itinerary.days` ([itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L70), [itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L212)). Màn hình sửa draft và lưu trữ đang sử dụng `Day.dayIndex`/`Day.date` ([SC04_DraftEditingView.tsx](../../apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx#L27), [tripStorageCore.ts](../../apps/mobile/src/services/storage/tripStorageCore.ts#L113)).

## 5. Candidate Activity và khả năng tương thích

Contract `Activity` hiện tại có các trường bắt buộc `id`, `name`, `poiId`, `start`, `end`, `duration`, `travelEstimate` và `priceEstimate` ([types.ts](../../apps/mobile/src/contracts/types.ts#L47)). `start`, `end` và các estimate có thể là `null`. Tên trường domain hiện tại được giữ nguyên.

| Trường/khái niệm | Contract hiện tại và nội dung M08 | Trạng thái |
|---|---|---|
| `Activity.id` | Hệ thống cấp ID, khác `poiId`. | **IMPLEMENTED / TESTED:** M03 mapper nhận callback; API tích hợp cấp `randomUUID`. API chưa gọi mapper M03 |
| `Activity.poiId` | Candidate/Adapter giữ nguyên ID; Catalog check thuộc orchestration. | **IMPLEMENTED / TESTED:** API kiểm whitelist và validator chặn `FOREIGN_POI_ID`; mapping research/mock-to-Catalog71 vẫn chưa được duyệt |
| `name` | Candidate name bắt buộc; Domain name bắt buộc. | **IMPLEMENTED / TESTED:** Adapter parser yêu cầu non-empty string; API dùng tên từ Catalog khi match, nếu không match thì giữ output tạm thời nhưng validation chặn foreign ID |
| `start`, `end` | Candidate adapter yêu cầu chuỗi `HH:mm`; Domain type cho phép null. | **IMPLEMENTED / TESTED** ở M08 parser/API response và domain validation; null/invalid bị chặn ở validation. Không đổi nullable Domain type chỉ từ Candidate schema |
| `duration`, `travelEstimate`, `priceEstimate` | Không phải Candidate fields; Domain giữ nullable number. | **PARTIAL / INTEGRATED:** duration lấy từ Catalog71, nhưng cả 71 record đều estimated (unit: minutes). Activity `travelEstimate` hiện null; planner tạo cảnh báo riêng từ tọa độ bằng Haversine heuristic, transport speed và 10-minute buffer (PO-2026-12-13-02 / AC-109 confirmed on main); đây không phải route estimate hay persisted `travelEstimate`. Price được derive từ cost items chỉ khi toàn bộ dùng basis `person`; khi đủ điều kiện, high estimate × traveler count, nếu không thì null. Catalog có 17 `0–0 VND` `ASSUMED_FREE_NOT_CONFIRMED`; không coi là verified zero. Phân biệt estimated / unknown / known-zero / N/A và ghi unit, source, checked date, coverage, exclusions; semantics/policy còn PENDING M02/M03/M09/M01 |
| `description`, `reason` | Optional trên Candidate shared type/parser; chỉ hiển thị. `REFUSAL.reason` là string bắt buộc và không kèm Candidate. | **IMPLEMENTED IN CODE; PENDING CONTRACT REVIEW:** Candidate fields optional, không có trong prompt schema hiện dùng; không map vào Domain Activity |
| `date` | Candidate chỉ có `dayNumber`; API tạo `Day.date` từ `startDate` theo calendar-day offset. | **INTEGRATED / TESTED** qua API mapping và `validateItinerary`; date-only semantics, timezone policy ngoài calendar day vẫn cần review |
| `dayNumber` | Candidate ngày 1-based; Domain `dayIndex` 1-based. | **INTEGRATED / TESTED** trong API; strict M03 mapper vẫn chưa được gọi |

`CandidateMappingInput` là projection nội bộ M03, không phải wire schema. `CandidateActivity` M08 code yêu cầu `poiId`, `name`, `start`, `end` string; `description`/`reason` optional. Parser kiểm tra `HH:mm`, name/poiId non-empty; Candidate không có Activity ID hoặc estimate. Domain vẫn cho phép null ở start/end và estimate. Không đổi tính nullable của Domain từ Candidate schema. Adapter không tra catalog; API resolve tên/estimate và validator xử lý ID ngoài whitelist.

Không dùng `poiId` thay `Activity.id`; không đổi `start`/`end` thành tên khác; không tự thêm/bỏ trường bắt buộc khi chưa được các bên phụ trách đánh giá. Không ánh xạ `description`/`reason` thành giá trị ước tính, dữ liệu nghiệp vụ hoặc bằng chứng Validation.

### 5.2. Persistence Contract theo M06

**IMPLEMENTED (main) / TESTED (M06 storage tests):** `SCHEMA_VERSION = "0.2"`; `LocalRecord` gồm `schemaVersion`, `itinerary`, `savedAt`, `saveStatus`. Storage serialize trực tiếp Domain `Itinerary`, không map Candidate. Strict read từ chối schema không hỗ trợ, không tự migrate, xóa hoặc ghi đè record lỗi. `listRecoverable` có thể trả record đọc được cùng `unreadableCount`, nhưng không sửa record không đọc được.

| Thực thể | Trường và kiểu hiện hành |
|---|---|
| `Day` | `dayIndex: number`, `date: string` |
| `Activity` | `id: string`, `name: string`, `poiId: string`, `start: string \| null`, `end: string \| null`, `duration: number \| null`, `travelEstimate: number \| null`, `priceEstimate: number \| null` |
| `LocalRecord` (main) | `schemaVersion: "0.2"`, `itinerary`, `savedAt`, `saveStatus` |

`Activity.id` và `poiId` riêng biệt; unknown numeric values dùng null, không đổi thành 0. Draft và acknowledgment không được khôi phục từ LocalRecord. Presentation archive lưu ValidationResult gắn snapshot hash; đây không phải toàn bộ check state và không khôi phục acknowledgment. `CONFIRM_BATCH` chỉ atomic trong reducer/in-memory; chưa có persistence transaction all-or-nothing. (Nguồn: [types.ts](../../apps/mobile/src/contracts/types.ts#L47-L83), [tripStorageCore.ts](../../apps/mobile/src/services/storage/tripStorageCore.ts#L15-L16), [tripPresentationCore.ts](../../apps/mobile/src/services/storage/tripPresentationCore.ts).)

**BRANCH-ONLY:** `backup/pre-mysql-20261216` tại `7f5f5bc8` có `title`, rename/delete. Policy user-visible rename/delete đã được ghi nhận trên main qua PO-2026-12-13-01, nhưng implementation/schema `title` chưa tích hợp vào main; không khẳng định tương thích schema 0.2 và không tự thiết kế migration. PO-2026-12-13-02 / AC-109 cũng đã được PO xác nhận trên main qua PR #62; đó là estimate/buffer policy, không phải phê duyệt LocalRecord. Không suy diễn thêm thay đổi schema hoặc migration 0.1.

## 6. Kết quả Adapter: Candidate, lỗi và `REFUSAL`

### 6.1. Đầu ra có cấu trúc của Candidate

**IMPLEMENTED / TESTED (M08):** Adapter Candidate có `days[]`; mỗi ngày có `dayNumber` và `activities[]`; CandidateActivity bắt buộc `poiId`, `name`, `start`, `end`, optional `description`, `reason`. `dayNumber` là integer dương không vượt `tripDays`; Candidate không sinh date, Activity ID, duration hay price estimate.

**Envelope thực tế trên Gemini provider path:** `itinerary.prompt.ts` và `response-schema.ts` yêu cầu provider JSON `{ days, refusalReason }`; provider gọi `parseProviderResponse`, chuyển dữ liệu thành internal `AiAdapterResult` union. `parse.ts` shared parser đồng thời chấp nhận `{ kind: 'REFUSAL', reason }` hoặc `{ days }`. Vì vậy provider path hiện chạy qua envelope `{days, refusalReason}`, nhưng parser/API boundary còn chấp nhận shape khác; đây là implementation bridge, không phải owner agreement về canonical envelope.

API wrapper `ProposalResponse` (`outcome: refusal|blocked|proposal`) khác Adapter `AiAdapterResult` (`kind: CANDIDATE|REFUSAL|ADAPTER_FAILURE`). API PR #57 đã map inline và validate; không gọi M03 `mapCandidateToDomain`.

**PENDING (M03/M08/M09):** Chốt canonical adapter envelope, bridge compatibility, field requiredness xuyên provider/parser/API, và vị trí whitelist/FOREIGN_POI_ID. Không tự chọn contract mới từ code shape.

### 6.2. `ADAPTER_FAILURE`

**CONFIRMED (M08):** `ADAPTER_FAILURE` là nhánh lỗi kỹ thuật với các mã `PARSE_ERROR`, `SCHEMA_MISMATCH`, `PROVIDER_FAILURE`. Không thêm error code.

**IMPLEMENTATION MISMATCH:** `response-schema.ts` kiểm `request.poiWhitelist` và có thể trả `SCHEMA_MISMATCH/FOREIGN_POI_ID` trong Adapter; API cũng thực hiện eligibility/catalog validation. Ranh giới dự kiến đặt `FOREIGN_POI_ID` ở M09/orchestration. Việc chuyển tầng hoặc chuẩn hóa error code cần **PENDING M03/M08/M09**, không đổi cách mô tả thành “chỉ thuộc M09” khi code còn kiểm tra Adapter.

### 6.3. `REFUSAL`

**CONFIRMED (M08):** `REFUSAL` từ chối tạo Candidate, phải có non-empty `reason`, không kèm Candidate/days và không phải lỗi kỹ thuật.

`response-schema.ts` khai báo `refusalReason` là string; `parseProviderResponse` chỉ nhận refusal khi trimmed reason không rỗng. Tuy nhiên direct `parse.ts` path chỉ kiểm `typeof reason === 'string'`, do đó chấp nhận chuỗi rỗng; schema không đặt `minLength`. Kết luận: **PARTIAL / TESTED WITH GAP / PENDING**; không tuyên bố đã enforce non-empty đồng nhất. `Candidate.reason` là field optional, khác refusal reason.

### 6.4. Adapter evaluation evidence và giới hạn

M08 owner report ghi **15/15 unit tests PASS** và 36 live sandbox requests; 33/36 parse/schema hợp lệ. Đây là Adapter/parser evidence, không phải quality acceptance. M10 chưa chạy lại raw output độc lập; manifest được ghi `SYNTHETIC_UNVERIFIED`, và EV-02 có một lần `REFUSAL` dù expected là `CANDIDATE`. M10 pilot 12×3 đang **BLOCKED-EVAL** chờ manifest được duyệt, Catalog/data evidence M02, hash/version cố định và ngưỡng M01. Không gộp các số này thành AI quality PASS, UAT hoặc pilot acceptance.

## 7. Validation Domain và vòng đời

### 7.1. Phần đã triển khai

[`validation.ts`](../../apps/mobile/src/features/itinerary/validation.ts#L8-L34) hiện:

- Phân tích `HH:mm` nghiêm ngặt; giá trị null hoặc sai định dạng trở thành xung đột mức cứng về thời gian.
- Xem `start >= end` là xung đột mức cứng ([validation.ts](../../apps/mobile/src/features/itinerary/validation.ts#L119)).
- Phát hiện khoảng thời gian chồng lấn trong cùng một ngày; hai khoảng kề nhau không bị xem là chồng lấn theo phép so sánh hiện tại ([validation.ts](../../apps/mobile/src/features/itinerary/validation.ts#L140)).
- Kiểm tra ngày `YYYY-MM-DD` là ngày lịch thực tế; kiểm tra `expectedDayCount` hợp lệ và `dayIndex` liên tục, đúng thứ tự, không trùng/thiếu trong phạm vi chuyến đi.
- Trả về check gắn với draft ID và revision được truyền vào ([validation.ts](../../apps/mobile/src/features/itinerary/validation.ts#L175)).
- Không gọi AI, API, lưu trữ hoặc điều hướng.

Đây là validator thuần phía mobile, không gọi AI/API/catalog và không tự đối chiếu ngày với `TripInput.startDate`. API main đã tích hợp validator shared `validateItinerary` qua `validatePlanner`: kiểm tra `Day.date === addDays(startDate, dayIndex - 1)`, đủ ngày, ID, giờ, opening hours, duration và cost ledger; `planner-validation.ts` bổ sung duplicate-POI, cost policy, relation checks và ước tính khoảng di chuyển. Không nhầm phạm vi của validator mobile với API.

### 7.2. Confirmation gate và Reducer hiện có

- `confirmationGate.ts` kiểm tra draft ID/revision; với server validation, `canAccept` còn kiểm tra target/hash/dataset/check ID, required checks, cost ledger và acknowledgment trước khi nhận soft-only ([confirmationGate.ts](../../apps/mobile/src/features/itinerary/confirmationGate.ts#L68-L160), [core.ts](../../packages/domain/src/core.ts#L487)).
- `itineraryReducer.ts` tăng revision khi trường có thể chỉnh sửa thực sự thay đổi, xóa kết quả check trước đó, từ chối áp dụng nếu gate không đạt và cập nhật toàn bộ `proposedDays` trong một lần chuyển trạng thái của Reducer ([itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L82-L163), [itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L192-L212)).
- `CONFIRM_BATCH` cập nhật toàn bộ `days` trong một reducer transition và giữ `serverReceipt` trong state; đây là **atomic in-memory apply**, không phải durable transaction. `LocalRecord` schema 0.2 không lưu Draft, check hoặc acknowledgment.
- `serverAck.test.mjs` kiểm tra soft acknowledgment, check mới vô hiệu ack cũ, hard/unknown vẫn chặn. PR #60 đã merge; report ghi 7/7 component tests, 307/307 Week4 tests, typecheck và Expo web export PASS trên branch report. Đây không phải native/browser UAT hay durable atomicity evidence.

### 7.3. Xác nhận rõ ràng và vòng đời

Xác nhận initial proposal ở SC-03 khác Draft Soft Acknowledgment ở SC-05; Save không đồng nghĩa acknowledgment. Shared domain code hiện có `Acknowledgment extends Target { checkId }`; `canAccept` yêu cầu cùng target identity/hash/dataset/revision và đúng check ID. Proposal ack và draft ack được tạo riêng trong mobile; edit xóa check cũ, check ID mới làm ack cũ mất hiệu lực. Hard/error/unknown/required-check hoặc incomplete cost ledger không thể được ack để vượt qua.

**IMPLEMENTED / TESTED WITH LIMITS:** Live server-validation path và UI gate yêu cầu click ack trước confirm; reducer áp dụng guard lần nữa. M07 report sau PR #60 merged bao phủ reducer, validation, acknowledgment gate và component; không chứng minh native/browser UAT. Legacy/mock `MockCheck` không có `serverValidation` giữ đường gate cũ, nên không suy rằng mọi mock flow cưỡng chế cùng server contract. Không có API acknowledgment endpoint; acknowledgment không được lưu trong LocalRecord, còn `serverReceipt` chỉ là in-memory state. Presentation archive không khôi phục quyền xác nhận.

**PENDING REVIEW:** Owner agreement về canonical payload/lifecycle, phạm vi server-side enforcement và persistence. Code representation hiện có là evidence, không tự phê duyệt toàn bộ contract.

### 7.4. Request Lifecycle

**IMPLEMENTED IN CURRENT API, NOT FULLY CONTRACTED:**

- `requestId` được tạo ở mobile caller và gửi trong ProposalRequest/CheckRequest; API echo lại trong response. Điều này khác với draft trước đây mô tả M09 tự tạo request ID; cần owner xác nhận trách nhiệm identity, không sửa product policy bằng suy luận từ code.
- `TravelApi` từ chối response có `requestId` hoặc target không khớp. Proposal/check DTO/API response có requestId; check còn mang targetKind/targetId/revision/baseItineraryId/snapshotHash/datasetVersion/checkId.
- `TravelService` dùng in-memory cache theo requestId + payload hash: cùng ID/payload hoàn tất thì replay result; payload khác cùng ID trả 409; request trùng đang chạy bị conflict. Cache tối đa 100 entries, TTL 5 phút; main cleanup khi có request tiếp theo. Không bảo đảm qua process restart hoặc nhiều API instance.
- API runtime có tối đa **một** retry cho lỗi tạm thời trong single-provider path (`maxRetries: 1`); refusal không retry. Gemini timeout mặc định 15 giây và config bị giới hạn tối đa 15 giây mỗi lần gọi; mobile proposal request timeout là 70 giây. Sample algorithm fallback chỉ bật tường minh qua environment config và được đánh dấu; không phải silent mock fallback.
- Mobile dùng `AbortController` và stale/late response guard để ngừng chờ/loại kết quả cũ ở client. Việc abort không chứng minh API/provider đã dừng xử lý; API generation path không propagate cancellation signal đến provider. Không tuyên bố backend cancellation hoặc exactly-once.

PO-2026-12-13-02 và AC-109 đã được PO xác nhận và đưa lên main qua PR #62; nội dung này không mở lại. Product policy cho phép retry tự động tối đa một lần đối với lỗi tạm thời. Tuy nhiên `AiGenerateRequest` chưa mang requestId/idempotencyKey/timeout/retry policy; cache không bền vững qua restart; timeout boundary/deadline/backoff/cancel/provider-attempt semantics cần M03/M08/M09 thống nhất. Các thay đổi user-visible/AC cần M01 review. **PARTIAL / TESTED IN SCOPE; cross-layer technical contract PENDING.**

### 7.5. Response Correlation core thuộc M03

`responseCorrelation.ts` là helper thuần M03 có test cho pending request, requestId/draftId/revision, duplicate và apply callback throw; **không có production consumer**, vì vậy **IMPLEMENTED / TESTED, NOT INTEGRATED**. Tách biệt với helper này, API/mobile flow đã tích hợp correlation riêng: TravelApi so `requestId` và target; generation chỉ nhận kết quả của active request; draft check dùng epoch + draft ID/revision trước khi dispatch. Không có processed-request set dùng chung; helper M03 vẫn chưa bảo vệ API/app.

Timeout, retry, cancellation sau server work và exactly-once không được suy ra từ ID matching/AbortController. Cross-layer lifecycle contract vẫn cần review.

## 8. Ma trận trạng thái, evidence và câu hỏi mở

| Chủ đề | Trạng thái | Evidence / vị trí | Owner | Dependency / câu hỏi còn mở |
|---|---|---|---|---|
| Candidate schema và ba Adapter outcomes | **IMPLEMENTED / TESTED; PENDING** | M08 PR #50 merged; `packages/domain` types; [parse.ts](../../apps/api/src/ai/structured-output/parse.ts), [response-schema.ts](../../apps/api/src/ai/structured-output/response-schema.ts); M08 report 15/15 | M08, M03 | Canonical provider/parser envelope; phân biệt adapter result với API `ProposalResponse` |
| `REFUSAL.reason` non-empty | **PARTIAL / PENDING** | `parse.ts` accepts empty string; provider path trims; schema does not declare `minLength` | M08, M03 | Enforce non-empty consistently and add matching tests |
| Whitelist / `FOREIGN_POI_ID` | **IMPLEMENTED AT TWO LAYERS / PENDING BOUNDARY** | `response-schema.ts` checks `request.poiWhitelist`; PR #57 API also checks Catalog/eligibility | M03, M08, M09 | Decide canonical owner/error classification; do not remove either check without agreement |
| Candidate → Domain mapping | **INTEGRATED / TESTED IN API; HELPER NOT INTEGRATED** | PR #57 merged; `TravelService` inline mapping; M03 mapper tests, no production caller | M03, M09 | Reuse `mapCandidateToDomain()` or retain API projection; maintain single-source rules |
| Activity fields / requiredness | **IMPLEMENTED; CONTRACT PENDING** | M08 Candidate parser/schema; `packages/domain` Activity; API mapping | M03, M08, M09 | Confirm optional display fields cross-boundary; preserve nullable Domain estimates |
| `dayIndex` and `Day.date` | **CONFIRMED / INTEGRATED / TESTED** | M01/owner confirmation; M03 mapping tests; API assigns 1-based `dayIndex`, startDate-derived date and validates | M03, M09 | No reopening of `dayIndex = dayNumber` or `Day.date`; do not infer timezone policy beyond date-only calendar arithmetic |
| POI Catalog / IDs / release data | **API INTEGRATED; DATA ACCEPTANCE BLOCKED** | PR #57 integration; PR #61 merged; Catalog71 v2 71 IDs, 0/71 fully verified, no approved research/mock mapping | M02, M09, M01 | AC-001 dataset review, rights/public release, images, compatibility mappings |
| Duration / travel / price evidence | **PARTIAL** | Catalog duration all estimated; travelEstimate null; conditional price derivation; 17 zero ranges assumed-free | M02, M03, M09, M01 | Unit/source/checked date/coverage/exclusions and semantics for estimated, unknown, known-zero, N/A |
| Domain validation | **IMPLEMENTED / TESTED / INTEGRATED** | M03 validators/tests; PR #57 API `validatePlanner` + `validateItinerary`; mobile validator narrower | M03, M09 | Maintain clear API vs mobile validation scope |
| Response correlation / stale results | **INTEGRATED IN CLIENT/API; M03 HELPER NOT INTEGRATED** | `TravelApi` requestId/target checks; active-request and draft epoch guards; `responseCorrelation.ts` unit tests only | M03, M09 | Shared lifecycle, duplicate/late response and cancellation semantics |
| Soft acknowledgment / Draft lifecycle | **IMPLEMENTED / TESTED WITH LIMITS** | `confirmationGate.ts`, reducer, `serverAck.test.mjs`, PR #60 merged; two separate ack interactions; Save is not acknowledgment | M01, M03, M07, M09 | Server enforcement and lifecycle payload remain technical contract; no ack endpoint/persistence |
| Retry / timeout / idempotency / cancel | **PARTIAL / TESTED IN SCOPE** | PO-2026-12-13-02 + AC-109 confirmed on main via PR #62; API one retry, Gemini 15s/call, mobile 70s, RAM cache 100/5min | M01, M03, M08, M09 | Durable/multi-instance idempotency, deadline/backoff, propagated cancellation and stale response agreement |
| LocalRecord schema 0.2 | **IMPLEMENTED / TESTED ON MAIN** | M06 source/tests; `SCHEMA_VERSION = "0.2"`; strict read; `listRecoverable` reports unreadables without mutation | M03, M06 | No automatic migration; define any future schema change before implementation |
| Draft/ack persistence and presentation archive | **PARTIAL** | Draft/ack not restored; archive stores ValidationResult + snapshot hash, not all check state/ack | M03, M06 | Decide whether any state should survive restart and its consistency rules |
| Atomic Apply | **IN-MEMORY IMPLEMENTED; DURABLE PENDING/BLOCKED** | Reducer `CONFIRM_BATCH`; no all-or-nothing storage transaction | M03, M06, M09 | Define persistence failure/recovery semantics before claiming durable atomicity |
| Title/rename/delete implementation | **BRANCH-ONLY** | `backup/pre-mysql-20261216` `7f5f5bc8`; not in main | M03, M06 | PO policy is confirmed separately; integrate schema/code only after compatibility/version review |
| QA / acceptance | **TESTED IN REPORTED SCOPE; UAT NOT RUN** | PR #60: 7/7 component, 307/307 Week4, typecheck, Expo web export PASS; native/browser/accessibility and DS3-P01 NOT RUN | M07, M10 | No durable atomicity test; do not interpret suite totals as system acceptance |
| AI evaluation / pilot | **BLOCKED-EVAL** | M08 36 sandbox requests (33 parse/schema valid); M10 manifest `SYNTHETIC_UNVERIFIED`, EV-02 refusal mismatch | M08, M10, M02, M01 | Approved manifest/raw rerun, dataset evidence, fixed hashes/versions and PO thresholds |
| Contract approval / Issue #37 closure | **PENDING** | Issue #37 remains OPEN; no approval evidenced by code/test/merge | M01 and relevant owners | Review this draft; keep status `DRAFT — PENDING REVIEW` |

`IMPLEMENTED`, `TESTED`, `INTEGRATED` and `CONFIRMED` describe distinct evidence dimensions. Merged implementation and passing tests do not imply product acceptance, UAT, release readiness or Contract approval.

## 9. Snapshot QA và branch evidence

| Evidence | Status and scope |
|---|---|
| Git snapshot | GitHub `main` at `d342ea60`; local checkout `feat/week4-m03-domain-logic` at `5e6e141`. Local checkout was not moved or overwritten. |
| M03/M08/API | PR #49, #50 and #57 merged. API integrated mapping/validation inline; M03 `mapCandidateToDomain` and `responseCorrelation.ts` remain without production callers. |
| M02 | PR #61 merged; Catalog71 v2 evidence is present on main, but 0/71 whole records fully verified, public release and AC-001 evidence review remain open. |
| M06 | PR #53 merged; main LocalRecord schema is 0.2. Reported 300 tests pass in M06 scope; its report notes a typecheck failure outside M06 and native/offline QA NOT RUN. This is not a current full-repository verification result. |
| M07 | PR #60 merged; report records 7/7 added component tests, 307/307 Week4 tests, typecheck and Expo web export PASS at report head `44da1336`. Native/browser UAT, real-device accessibility and DS3-P01 remain NOT RUN. |
| M10 | Older native evidence used build `e627987`: 41 PASS, 1 FAIL, 2 NOT RUN. It is partial evidence for that build, not current-main UAT. Current evaluation remains BLOCKED-EVAL as described in §6.4. |
| PO decisions | PO-2026-12-13-02 and AC-109 are on main through PR #62. PO confirmation is not test evidence; timeout/idempotency/cancellation/stale-response technical details remain for M03/M08/M09. |
| Backup branch | `backup/pre-mysql-20261216` at `7f5f5bc8` contains title/rename/delete code; branch-only, not main. Its existence does not make the feature integrated. |

## 10. Kết luận và readiness

- **CONFIRMED:** 1-based `dayIndex = dayNumber`; `Day.date` is derived from trip start date by calendar-day offset; initial schedule confirmation and applying-Draft acknowledgment are separate actions; Save is not acknowledgment; retry is at most once for transient errors.
- **INTEGRATED:** API proposal/check path, Catalog lookup/eligibility validation, Candidate projection, Domain validation and requestId echo/correlation.
- **IMPLEMENTED / TESTED WITH LIMITS:** shared Domain/Adapter types, validation, mobile reducer/acknowledgment gate and LocalRecord 0.2 strict read/write.
- **PARTIAL / PENDING:** Adapter canonical envelope, refusal non-empty enforcement across paths, whitelist boundary, estimate semantics, durable/multi-instance idempotency, backend cancellation, shared M03 helper adoption, durable atomic apply.
- **BLOCKED:** Catalog public-release/rights and AC-001 dataset evidence; M10 pilot pending approved manifest/data/version/thresholds; native/browser/accessibility UAT and DS3-P01 remain NOT RUN.

Contract remains **DRAFT — PENDING REVIEW**. This document does not mark Issue #37 complete, approve the Contract, or declare product/UAT/release acceptance.

## 11. Cập nhật đồng bộ theo định hướng PO Phase 1.1 (`CONTRACT-01..03`) — Pending M03/M08/M09 Signoff

> Mục này ghi nhận phần triển khai kỹ thuật và kiểm thử trên nhánh `fix/week4-contract-domain` theo định hướng đã được PO/M01 phê duyệt tại Phase 1.1; giữ nguyên trạng thái **PENDING M03/M08/M09 OWNER REVIEW** trước khi đóng Issue #37.

### 11.1. `CONTRACT-01` — Ranh giới 2 tầng cho `FOREIGN_POI_ID`

- **Adapter / Provider (`response-schema.ts`):** Giữ kiểm tra structured-output schema (`enum: request.poiWhitelist`) và hậu kiểm `parseProviderResponse`, phát `ADAPTER_FAILURE` với `errorCode: 'SCHEMA_MISMATCH'` và `message` bắt đầu bằng `FOREIGN_POI_ID:` khi model phát ID ngoài whitelist; đây là lỗi có thể retry hữu hạn (`TravelService` thực hiện tối đa `maxRetries: 1` ở single-provider mode hoặc bước retry hữu hạn của `providerChain`).
- **Domain / API (`validateItinerary` + `TravelService`):** Giữ kiểm tra độc lập ngay cả khi Adapter bị bypass: `validateItinerary` phát `FOREIGN_POI_ID` (`severity: 'hard'`) cho POI ngoài catalog release; `TravelService` phát `CANDIDATE_NOT_ELIGIBLE` (`severity: 'hard'`) cho POI ngoài shortlist đủ điều kiện (`selected`). Cả hai đều chặn proposal thành `outcome: 'blocked'` và `canAccept() === false`.
- **Public HTTP Compatibility:** Không thay đổi shape của `ProposalResponse` (`refusal | blocked | proposal`).

### 11.2. `CONTRACT-02` — Canonical Envelope & `REFUSAL.reason`

- **Provider Wire Envelope:** Tiếp tục giữ wire envelope `{ days, refusalReason }` trên đường gọi Gemini, và normalize thành `AiAdapterResult` (`CANDIDATE | REFUSAL | ADAPTER_FAILURE`) trước khi lên `TravelService`.
- **Enforce `REFUSAL.reason` non-empty đồng nhất:** `apps/api/src/ai/structured-output/parse.ts` (`parseModelOutput` / `parseCandidateItinerary`) đã kiểm `!isNonEmptyString(parsed.reason)` → trả `ADAPTER_FAILURE / SCHEMA_MISMATCH` cho chuỗi rỗng, chuỗi chỉ chứa khoảng trắng, sai kiểu dữ liệu hoặc thiếu `reason`. `parseProviderResponse` tiếp tục từ chối `{ days: [], refusalReason: "" | "   " }` và envelope sai cấu trúc.
- **Public HTTP Compatibility:** `ProposalResponse` với `outcome: 'refusal'` vẫn giữ `{ requestId, outcome: 'refusal', reason }`, không breaking.

### 11.3. `CONTRACT-03` — Shared Domain `days[]` Mapping & Correlation Boundary

- **`@ai-travel/domain` (`mapCandidateDaysToDomain`):** Tập trung toàn bộ quy tắc chiếu `days[]` dùng chung vào `packages/domain/src/candidate-mapping.ts`: kiểm tra `startDate` hợp lệ, `numberOfDays` trong `1..3`, `dayNumber` nguyên trong `1..tripDays`, không thiếu/trùng/thừa ngày, sắp xếp xác định theo `dayNumber` tăng dần, và tính `Day.date = addDays(startDate, dayNumber - 1)` theo lịch (kể cả biên tháng/năm/năm nhuận).
- **Ranh giới Orchestration (`TravelService`):** `TravelService` gọi trực tiếp `mapCandidateDaysToDomain` thay cho logic inline cũ, đồng thời giữ orchestration (`randomUUID()`, làm giàu tên/duration/price từ catalog) tại tầng Service; không đưa HTTP, DB, UI hay network lifecycle vào `@ai-travel/domain`.
- **Ranh giới Correlation & Legacy Mobile Helpers:** Giữ nguyên phân tách: API dùng `requestId + payloadHash` (RAM cache), Mobile dùng `TravelApi` (`requestId`/target) + `draftRevision`/`draftEpoch` + `AbortController`. Giữ nguyên `apps/mobile/src/features/itinerary/candidateMapping.ts`, `responseCorrelation.ts` (0 production callers) và `calendarDate.ts` (được `validation.ts` sử dụng) theo yêu cầu kiểm tra caller trước khi dọn.

### 11.4. Review Signoff Matrix (`CONTRACT-01..03`)

| Owner | Phạm vi cần review | Trạng thái ký duyệt |
| --- | --- | --- |
| **M03** | `packages/domain/src/candidate-mapping.ts` (`mapCandidateDaysToDomain`), giữ ranh giới thuần Domain & `FOREIGN_POI_ID` | **PENDING_REVIEW** |
| **M08** | `parse.ts` (`REFUSAL.reason` non-empty), `response-schema.ts` wire envelope & retry semantics | **PENDING_REVIEW** |
| **M09** | `TravelService` tích hợp `mapCandidateDaysToDomain`, `CANDIDATE_NOT_ELIGIBLE`, API correlation & HTTP compatibility | **PENDING_REVIEW** |
