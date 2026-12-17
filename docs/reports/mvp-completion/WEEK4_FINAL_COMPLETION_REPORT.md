---
artifact: week4-final-completion-report
title: "AI Travel — Week 4 Final Completion & Week 5 Readiness Report"
date: 2026-12-17
initial_baseline: 60ac38153021da5c4e6a271f11d1b3dfca28bca5
final_code_baseline: fdeb424887e9cb290a1bb64604a0a3e03a594a35
pilot_baseline: d7bae11d7de91b672cca27d03fee31842d6aadfd
overall_status: COMPLETED_WITH_BLOCKERS
---

# Week 4 Final Completion & Week 5 Readiness Report

**Trạng thái tổng thể:** **`COMPLETED_WITH_BLOCKERS`**
*(Không tuyên bố `MVP_READY` hoặc `WEEK4_FULLY_COMPLETED` vì các Release Gate bắt buộc G1–G8 vẫn còn các hạng mục chờ merge chuỗi PR `#64–#73`, sign-off của M01/M02/M03/M08/M09/M10, quyền ghi MySQL 8, kiểm thử TalkBack thủ công, injection SQLite trên build debuggable và thiết bị iPhone/Android vật lý.)*

---

## 1. Executive Summary

Toàn bộ công việc kỹ thuật có thể tự chủ triển khai từ **Phase 1 → Phase 4** trên phạm vi **MVP Week 4 đã được PO phê duyệt** (ưu tiên `VI-1`, `VI-2`, kiểm chứng `VI-3`/`VI-4` hợp lệ theo `PO-2026-12-13-01/02`, tuyệt đối **không** thêm tính năng Post-MVP `FR-034–037` / Account / Sync / Chatbot và **không** phá vỡ giao diện MASTER V5) đã được hoàn thành, kiểm thử thực tế và đóng gói thành các nhánh/PR độc lập có bằng chứng truy xuất:

- **Phase 1 & Audit Remediation (PR #69, PR #70):** Hoàn tất đồng bộ 5 AC (`AC-036, 089, 092, 100, 109`), tách phạm vi audit (`32` MVP FR + `28` core US + `US-029` tách riêng khỏi Post-MVP), đồng bộ 8 case `PO-2026-12-07-01`, xử lý minh bạch `W4-002` `17` raw attempts và hash `CRLF/LF` trên `manifest-before.json` (`audit.mjs` giảm từ `22 FAIL` xuống còn đúng `5 FAIL` phụ thuộc PR #69 và PR #66 chưa merge; `audit.test.mjs` `3/3 PASS`).
- **Phase 2 Data, Domain & Backend Fixes (PR #71, PR #72):** Triển khai đủ `CONTRACT-01/02/03` (`parse.ts`, `@ai-travel/domain` `mapCandidateDaysToDomain`, `TravelService`, `foreign-poi-and-mapping.test.ts`), khôi phục `AC-089/092` (rename/delete với bảo vệ chuyến đang mở trên UI MASTER V5), xử lý `useDiscoveryCatalog` cache tránh refetch khi chuyển tab, `QA-W4-OBS-04` nhãn `"Dữ liệu mẫu"`, cập nhật `privacy.tsx` (`AC-100`). Toàn bộ automated suites trên `fdeb424` đều **PASS** (`domain 19/19`, `api 110/110`, `mobile test:week4 326/326`, `components 113/113`, `dataset:validate` `71` POIs PASS, web export PASS).
- **Phase 3 Real AI Pilot 12×3 (PR #73):** Khóa manifest `Catalog71 v2` (`lockHash=c0b479d...`) và chạy đủ **`36/36` live runs** trên `gemini-3.5-flash-lite` với `AI_SAMPLE_FALLBACK_ENABLED=false` (`34/36` matched `94.4%`, `0` safety failures, `0` fallback giả, `2` run fail-closed đúng hợp đồng do Gemini trả HTTP `503` hai lần).
- **Phase 4 Native Release APK QA (`D:\qa` trên `fdeb424`):** Build `com.aitravel.qa.standalone` (`67,275,686` bytes, SHA-256 `4FCCEDD...`), kiểm thử trực tiếp trên `emulator-5554` kết nối API/Gemini thật cho thấy `VI-1`, `VI-2`, `AC-089/092`, Offline Cold-Start (`TC-W4-084–086`), Tab Cache và Embedded Map + GPS đều chạy ổn định; xác định trung thực các blocker còn lại ở `run-as` non-debuggable APK, TalkBack full audio traversal và thiết bị vật lý.

---

## 2. Initial Baseline

| Thành phần | Giá trị quan sát ban đầu |
| --- | --- |
| **Workspace chính** | `D:\ai-travel-main` trên nhánh `main` (`60ac38153021da5c4e6a271f11d1b3dfca28bca5`) |
| **Open PRs trước triển khai bổ sung** | PR `#64`, `#65`, `#66` (chuỗi M10) và PR `#69` (`0684666` từ Phase 1.1) |
| **Open Issues** | `#35–#44` (`W4-01`..`W4-10`) |
| **Automated tests baseline `60ac381`** | Domain `16/16`, API `105/105` (mock), Mobile `test:week4` `320/320`, Components `111/111`, `audit.mjs` `706 PASS / 22 FAIL` |
| **Local WIP được bảo toàn tại `D:\ai-travel-main`** | `M apps/mobile/expo-env.d.ts`, `M docs/product/acceptance-criteria.md`, `UI_UX_REDESIGN_BRIEF.md`, `UI_UX_STITCH_SPEC.md`, `docs/ui-screenshots/`, `docs/ui-v5/`, `docs/reports/mvp-completion/PHASE_01*.md`, `stash@{0}`, `stash@{1}`, branch `backup/pre-mysql-20261216` (`7f5f5bc`) |

---

## 3. Final Baseline

| Thành phần | Trạng thái kết thúc |
| --- | --- |
| **`D:\ai-travel-main` (`main`)** | Giữ nguyên `60ac381` + toàn bộ file local/stash/backup nguyên vẹn (`git reset --hard`, `git clean`, `force push`, trực tiếp push `main` đều **KHÔNG** thực hiện) |
| **Isolated Worktrees đã tạo & giữ sạch** | `D:\ai-travel-wt\audit-remediation` (`18cb29a`, PR #70), `D:\ai-travel-wt\contract-domain` (`cc13a5b`, PR #71), `D:\ai-travel-wt\data-backend` (`fdeb424`, PR #72), `D:\ai-travel-wt\live-ai-pilot` (`d7bae11`, PR #73), `D:\qa` (`fdeb424` APK build workspace), `D:\ai-travel-wt\completion-report` (`docs/week4-completion-report`) |
| **Tình trạng `main` trên GitHub** | Chưa tự ý merge bất kỳ PR nào (`#64–#66`, `#69–#73` đều đang chờ merge theo đúng thẩm quyền PO/Owners) |

---

## 4. Phase 1–4 Completion Status

| Phase | Tên Phase | Trạng thái | Tóm tắt kết quả |
| --- | --- | :---: | --- |
| **Phase 1 / 1.1** | Documentation, AC Alignment & Audit Remediation | `COMPLETED_WITH_BLOCKERS` | 5 AC sync xong (PR #69); `audit.mjs` & `test-cases.md` đã khắc phục xong trong PR #70 (`722 PASS / 5 FAIL` chỉ còn chờ #69/#66); M10 #64–#66 vẫn chờ tác giả/PO |
| **Phase 2** | Data, Contract Code & Backend Validation | `COMPLETED_WITH_BLOCKERS` | `CONTRACT-01/02/03` + `AC-089/092` + MVP defect fixes đã code & PASS regression (PR #71, #72); còn chờ owner sign-off Contract §11, G1/AC-001 public release & MySQL importer credentials |
| **Phase 3** | Real AI Pilot (`12×3 = 36` Live Runs) | `COMPLETED_WITH_BLOCKERS` | Chạy đủ 36/36 live Gemini runs (`34/36` match, `0` safety fails, `0` fallback, PR #73); còn chờ M10/M08/M01 review & chốt threshold |
| **Phase 4** | Native APK, Offline & Accessibility QA | `COMPLETED_WITH_BLOCKERS` | Build Release APK thật + Pass E2E (`VI-1`, `VI-2`, `AC-089/092`), Offline cold-start, Map/GPS; còn `run-as` non-debuggable, TalkBack traversal thủ công & thiếu thiết bị thật |

---

## 5. Task Completion Matrix

Xem bảng chi tiết từng `Task ID` (`P0.01` → `FINAL`) cùng Dependency, Issue, AC, Commit, PR, Blocker và Next Action tại [MASTER_EXECUTION_TRACKER.md](MASTER_EXECUTION_TRACKER.md). Tóm tắt:
- **DONE / PASS (đã có bằng chứng trực tiếp):** `P0.01, P0.02, P2.04, P2.09, P3.01, P3.02, P3.03, P3.04, P3.05, P4.01, P4.02, P4.03, P4.04, P4.05, P4.08, P4.10, P4.11` (`17` tasks).
- **PENDING_MERGE / PENDING_REVIEW (đã code/test xong, chờ PR/Review):** `P1.01, P1.03, P1.04, P2.01, P2.02, P2.03, P2.07, P2.08, P3.06` (`9` tasks).
- **BLOCKED (vướng quyền/môi trường/dependency ngoài phạm vi):** `P1.02` (#64–#66), `P2.05` (G1/AC-001 public release), `P2.06` (MySQL importer write cred), `P4.06` (Release APK `run-as`), `P4.07` (TalkBack thủ công), `P4.09` (thiết bị Android/iPhone vật lý) (`6` tasks).

---

## 6. Contract Resolution (`Issue #37` — PR #71, `cc13a5b`)

Đã triển khai đủ 3 định hướng PO phê duyệt tại Phase 1.1 và ghi vào `docs/contracts/issue-37-contract-draft-v0.4.md` §11 (`PENDING M03/M08/M09 SIGN-OFF`):
1. **`CONTRACT-01` (`FOREIGN_POI_ID` 2 tầng):** Lớp Adapter (`response-schema.ts`) giữ schema `enum` + whitelist check → trả `SCHEMA_MISMATCH` để retry có giới hạn; lớp Domain/API (`validateItinerary` + `TravelService`) kiểm tra độc lập `FOREIGN_POI_ID` và `CANDIDATE_NOT_ELIGIBLE` cho mọi request bypass. Đã phủ bởi `apps/api/test/travel/foreign-poi-and-mapping.test.ts`.
2. **`CONTRACT-02` (`REFUSAL.reason` & Canonical Envelope):** Giữ wire schema Gemini `{ days, refusalReason }` normalize về `AiAdapterResult`; sửa `apps/api/src/ai/structured-output/parse.ts` dùng `!isNonEmptyString(parsed.reason)`; bổ sung đủ 8 nhóm unit tests trong `parse.test.ts` & `response-schema.test.ts`. Không thay đổi breaking HTTP API.
3. **`CONTRACT-03` (Shared Domain Mapping & Correlation):** Đưa hàm thuần `mapCandidateDaysToDomain()` vào `@ai-travel/domain` (`packages/domain/src/candidate-mapping.ts`), kiểm tra `tripDays` 1–3, `startDate` hợp lệ, thiếu/trùng/dư ngày, thứ tự tăng dần và tính `Day.date` qua boundary tháng/năm/năm nhuận; `TravelService` gọi trực tiếp. Correlation giữ ranh giới sạch: Backend (`requestId + payloadHash`), Mobile (`TravelApi + draftRevision/draftEpoch + AbortController`).

---

## 7. Backend Implementation

- **Endpoint & Service stability (`apps/api`):** Toàn bộ endpoint MVP (`/v1/catalog`, `/v1/itineraries/proposals`, `/v1/itineraries/checks`, `/v1/health`/readiness) đã được xác minh qua `110/110` API unit/integration tests, `36` live Gemini runs (Phase 3) và E2E từ Release APK thật (Phase 4).
- **Bảo vệ fail-closed:** `AI_SAMPLE_FALLBACK_ENABLED=false` không bao giờ tự rơi về mock khi Gemini HTTP `503`; cả đề xuất hợp lệ và bản sửa draft đều bắt buộc qua `validateItinerary` + `TravelService` mapping trước khi render hoặc confirm.

---

## 8. Dataset Validation (`Catalog71 v2` & `AC-001`)

- Chạy `corepack pnpm --filter @ai-travel/api dataset:validate ../../data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json` → **PASS** (`Dataset shape/provenance/hash valid. This does not verify source facts or rights.`).
- Chỉ số xác minh trực tiếp của `Catalog71 v2` (`manifestHash: 6e0474ad...`, policy `danang-hoian-v1`): **`71` POIs** (`40` Đà Nẵng, `31` Hội An), `71/71` coordinates, `71/71` hours (`1` verified / `70` estimated), `71/71` durations (`0` verified / `71` estimated), `71/71` `costCoverage=complete` (`1` verified / `70` estimated / `18` zero-cost ranges).
- **Giới hạn G1 còn mở:** `rightsStatus=approved`, nhưng **`publicReleaseApproved=false`** và image redistribution license chưa chốt; không tự nâng dữ liệu `estimated` thành `verified`.

---

## 9. Runtime Architecture

- **Kiến trúc MVP hiện tại được giữ ổn định:** API sử dụng `CATALOG_RELEASE_FILE` (`Catalog71 v2` JSON có `manifestHash` kiểm soát) làm nguồn runtime chính.
- **Kết quả kiểm tra MySQL 8.0.46 (`D:\AITravel\mysql8`, port `3307`, schema `ai_travel_dev`):** `readiness` **PASS**, bảng `schema_migrations` có `001_catalog`, `4` bảng đã tồn tại, `dataset_releases` có `0` rows. Tuy nhiên tài khoản `ai_travel_runtime@localhost` chỉ được cấp `GRANT SELECT`, dẫn tới `db:smoke --rollback-only` và `dataset:publish` bị chặn (`BLOCKED`) do thiếu credential importer có quyền ghi. Khuyến nghị PO giữ `CATALOG_RELEASE_FILE` v2 cho nghiệm thu Week 4/5 thay vì trì hoãn toàn MVP.

---

## 10. Real AI Pilot Results (`Phase 3` — PR #73, `d7bae11`)

Chi tiết đầy đủ tại [PHASE_03_REPORT.md](PHASE_03_REPORT.md). Số liệu tóm tắt từ `tests/ai-evaluation/pilot-runs/run-20261217-live/summary.json` và 36 JSON logs:
- **Lock Hash:** `c0b479d223aaa38587832ed62bd995a5022e31e8cb9f475c56a4dd47e99e0d7a` (`gemini-3.5-flash-lite`, `AI_SAMPLE_FALLBACK_ENABLED=false`).
- **Kết quả:** `36/36` completed; **`34/36` (`94.4%`)** matched expected (`28/30` `soft-warning` + `acceptableWithAck=true`, `6/6` `unknown` transport ở `EV-11/EV-12`); **`0` safety invariant failures**; **`0` algorithm fallback**.
- **Retries & Errors:** `43` HTTP requests; `9` `[PlannerRecovery]` events (`Gemini API returned HTTP 503`): `5` runs phục hồi ở attempt 2, `2` runs (`EV-06-run2`, `EV-07-run1`) cạn retry → fail-closed `AI_GENERATION_FAILED`.
- **Tokens & Latency (34 proposal thành công):** `656,486` prompt tokens + `14,462` output tokens; `23` distinct POIs; latency min `2,021 ms`, p50 `3,537 ms`, p95 `8,662 ms`, max `8,684 ms`.
- **EV-12 1-POI 3-day standalone check:** Model trả repeated-POI `CANDIDATE` → Validator Domain/API chặn đúng `DUPLICATE_POI`. `formalAcceptance = NOT_EVALUATED_NO_APPROVED_THRESHOLDS` chờ M10/M08/M01.

---

## 11. Native APK Results (`Phase 4` — Build `fdeb424` tại `D:\qa`)

Chi tiết đầy đủ tại [PHASE_04_REPORT.md](PHASE_04_REPORT.md).
- **Artifact:** `app-release.apk` (`67,275,686` bytes, SHA-256 `4FCCEDD166CCB48ACDF7F7A3D01553132DD0CC4E7D3047C569AC325153107CEF`, `com.aitravel.qa.standalone`).
- **Kết quả chạy trên `emulator-5554` với backend & Gemini thật:**
  - Cold start `4,940 ms`, `0` crash `logcat`, hiển thị đúng MASTER V5 và `71` POI; `EXPLORE_LOADING_SHOWN_ON_TAB_SWITCH: false`.
  - **VI-1:** Step 1 → Step 2 (`HAS_LEGACY_BASIS_TOGGLE: false`) → Step 3 (`Xe máy`) → Gemini (`2.5s`, `"Đề xuất bởi Gemini"`, `350.000 – 920.000 VND`) → bắt buộc ack → Timeline → Save (`"✓ Đã lưu trên thiết bị"`).
  - **VI-2:** Draft Editor sửa Act 1 `08:45`→`09:00` → `/v1/itineraries/checks` → nút confirm bị khóa đến khi tích ack → cập nhật `09:00` trên Timeline.
  - **Map & GPS:** `71/71` POI, GPS granted (`100 m`), GPS denied fallback + nút `"Mở cài đặt vị trí"`, `OFFLINE_MAP_ALIVE: true`.

---

## 12. Offline & Storage Results

- **Offline Cold-Start (`TC-W4-084–086`) trên Release APK:** Sau `am force-stop`, gỡ `adb reverse` và tắt Wi-Fi/Mobile Data, mở lạnh APK: màn Home hiển thị trạng thái lỗi tải & nút `"Thử lại"`, tab `Chuyến đi` giữ nguyên chuyến đã lưu (`"Da"`, `"Đề xuất bởi Gemini"`), mở Timeline offline hiển thị đầy đủ lịch trình (`09:00`). Khi khôi phục mạng và bấm `"Thử lại"`, `Home` tải lại catalog thật (`HOME_RECOVERED_LIVE: true`).
- **`AC-089/092` (Rename/Delete):** Đã phục hồi chọn lọc từ `backup/pre-mysql-20261216` trên giao diện V5; rename lưu bền qua restart, bảo vệ chuyến đang mở (`"Chuyến đang mở được bảo vệ"`), xóa chuyến inactive thành công (`DELETE_EMPTY_STATE: true`).
- **Giới hạn `P4.06`:** Release APK không bật `debuggable` nên `adb shell run-as com.aitravel.qa.standalone` bị Android chặn (`package not debuggable`), không bơm trực tiếp SQLite `0.1`/corruption vào `RKStorage` trên device; toàn bộ logic migration `0.1→0.2` & fault recovery đã pass trong Node suite `apps/mobile/tests/storage/tripStorage.test.mjs`.

---

## 13. Accessibility Results

- **Labels & Touch Targets:** `76/76` interactive nodes trên `6` màn hình được quét có accessibility label đầy đủ; `0` nút `<44dp` trong vùng nhìn (trừ `2` phần tử bị mép cuộn cắt bớt).
- **Dynamic Font Scaling `2.0x`:** Các màn hình chính render không chồng chữ khi tăng `font_scale=2.0`.
- **Keyboard/IME (`QA-W4-OBS-02`) & Layout:** Trên `1080×2400`, CTA Step 1 bị khuất dưới thanh bottom nav trước khi cuộn (`QA-APK-OBS-01`); icon status bar trắng trên nền sáng `#FAF7F0` (`QA-APK-OBS-02`).
- **TalkBack (`PARTIAL` / `BLOCKED`):** Bật được `TalkBackService` và hộp thoại xác nhận, nhưng công cụ tự động `uiautomator` bị treo khi TalkBack chiếm focus traversal → chưa hoàn thành kiểm thử nghe/vuốt thủ công bởi con người (`QA-APK-OBS-04`).

---

## 14. Acceptance Criteria Coverage

| Nhóm AC | Số lượng | Tình trạng Spec | Tình trạng Thực thi / Bằng chứng | Ghi chú |
| --- | :---: | --- | --- | --- |
| **111 AC gốc (đã đồng bộ 5 AC đợt 12/13)** | 111 | `111 SPECIFIED_LOGICAL` (`0` incomplete trong PR #69) | **Automated suites PASS** (`326` Week 4 + `113` components + `110` API + `19` Domain) | Chưa merge PR #66/#69/#70 nên `audit.mjs` trên #70 còn `5 FAIL` dependency |
| **Nhóm `PO-2026-12-07-01` (8 AC)** | 8 | Đồng bộ `test-cases.md` trong PR #70 | Logic & V5 UI đồng bộ | Đợi merge #70 sau #66 |
| **`AC-089`, `AC-092` (`VI-4` Should)** | 2 | `SPECIFIED_LOGICAL` (PR #69) | **PASS** (Unit/Component + Release APK emulator) | Trong PR #72 |
| **`AC-100` (`VI-4` Could)** | 1 | `SPECIFIED_LOGICAL` (PR #69) | **PARTIAL** (`privacy.tsx` cập nhật UI copy; `PD-02` retention chờ PO) | Trong PR #72 |
| **`US-029` / `AC-MAP-*` (Embedded Map)** | Nhóm riêng | Hợp thức hóa tách khỏi `28` core US trong PR #70 | **PASS** trên Unit tests & Release APK | Ngoài mẫu số `28` core US |

---

## 15. Release Gate Matrix (`G1`–`G8`, theo `docs/product/week-03-mvp-scope.md`)

| Gate | Yêu cầu chính thức tóm tắt | Liên quan AC / Issue | Owner | Bằng chứng hiện có | Commit | Status | Blocker còn lại |
| --- | --- | --- | --- | --- | --- | :---: | --- |
| **G1 Dataset readiness** | Manifest version/source/license, reviewed fields, 1/2/3 ngày, freshness/rights | AC-001, #35, #36 | M02/M08, M09, M10; M01 chốt | `Catalog71 v2` `dataset:validate` PASS (`71` POIs, `danang-hoian-v1`) | `fdeb424` | **BLOCKED** | `publicReleaseApproved=false`, image license `UNKNOWN`, `70/71` estimated |
| **G2 Real AI/backend** | NestJS gọi model thật, model/request identity, schema/whitelist/validator, retry/cancel, no key leak | AC-023–073, #37, #42, #43 | M09, M06/M07, M08/M10 | `CONTRACT-01/02/03` PR #71, `110/110` API tests, `36` live runs PR #73 | `cc13a5b` / `d7bae11` | **PENDING_REVIEW** | Merge #71–#73 + M03/M08/M09 sign-off Contract §11; MySQL runtime fallback quyết định từ PO |
| **G3 Quota/cost/privacy** | Model/RPM/TPM/RPD thật, token/cost đo được, no paid surprise, payload/retention | AC-100, #42, #43 | M09 + M01; M08 copy | Đo đủ `656,486` in / `14,462` out tokens qua 34 runs; `privacy.tsx` updated | `d7bae11` / `fdeb424` | **BLOCKED** | `PD-02` operational retention policy chưa chốt + HTTP 503 rate policy |
| **G4 Budget accuracy** | Đối soát ledger expected, unit/group/range/known-zero/unknown, tổng/ngày nhất quán | AC-038–048, #35, #36 | M02/M08, M10; M09 | Domain `19/19 PASS`, `danang-hoian-v1` check PASS trên live Gemini + APK | `fdeb424` | **PENDING_REVIEW** | Chờ PR #70/#71/#72 merge & human review trên `70/71` estimated cost items |
| **G5 Feasibility/AI quality** | Bộ case khóa trước chạy, independent validator, ghi failures/giới hạn, human fit rubric | AC-023–036, #42, #44 | M08/M09/M10; M01 accept | Locked manifest `c0b479d...`, `34/36` match, `0` safety fails | `d7bae11` | **BLOCKED** | `formalAcceptance=NOT_EVALUATED_NO_APPROVED_THRESHOLDS`, cần M10/M08/M01 review |
| **G6 Native/offline QA** | iPhone + Android mục tiêu, cold-start offline, storage, TalkBack/scaling/keyboard | AC-083–111, #39, #40, #44 | M06/M07/M09/M10 | Release APK E2E, Offline cold-start, Map/GPS, font 2.0x PASS trên `emulator-5554` | `fdeb424` | **BLOCKED** | Thiếu iPhone & Android vật lý, `run-as` non-debuggable (`P4.06`), TalkBack manual (`P4.07`), PR #64–#66/#70/#72 |
| **G7 Team capacity** | Availability, owner/reviewer, critical path, rehearsal date | #35–#44 | M01 điều phối | Execution tracker + Merge order đã chuẩn bị sẵn | `60ac381` | **PENDING_APPROVAL** | Thuộc điều phối nhân sự của M01/PO cho Week 5 |
| **G8 Demo readiness** | VI-1 & VI-2 chạy từ build/dataset pin thật, error/offline branches, runbook | All MVP AC | M01/M10 + owners | Đã chạy thực tế trên Release APK + API/Gemini thật (`fdeb424`) | `fdeb424` | **BLOCKED** | Phụ thuộc G1–G7 & merge tích hợp vào `main` |

---

## 16. Issues `#35–#44` Status (`W4-01`..`W4-10`)

*Lưu ý: Không tự ý đóng bất kỳ Issue nào theo quy tắc an toàn GitHub.*
- **`#35`–`#36` (Data / Catalog71 / Policy):** Code validator & data audit hoàn tất; giữ **OPEN** chờ G1/M02/M01 sign-off `AC-001`.
- **`#37` (Contract v0.4):** Code `CONTRACT-01/02/03` + doc §11 hoàn tất trong PR #71; giữ **OPEN** chờ M03/M08/M09 sign-off & merge.
- **`#38`–`#41` (UI V5 / Saved / Offline / A11y / Map):** MASTER V5 đã merge ở `#67`; `AC-089/092`, tab cache, `QA-W4-OBS-04`, `AC-100` ở PR #72; giữ **OPEN** chờ merge #72 và hoàn tất TalkBack/thiết bị vật lý.
- **`#42`–`#43` (AI Pilot / Backend / MySQL8):** Live AI Pilot `36` runs hoàn tất ở PR #73; MySQL8 schema verified nhưng write cred & human threshold review còn mở; giữ **OPEN**.
- **`#44` (M10 QA & Audit):** Chuỗi PR `#64 → #65 → #66` + PR `#70` (Audit Remediation) + Phase 4 APK QA đã xong phần kỹ thuật khả dụng; giữ **OPEN** chờ M10 tách skill #64 & PO merge.

---

## 17. Defects Fixed (trong Phase 1–4)

1. **`REFUSAL.reason` chấp nhận chuỗi rỗng/whitespace (`CONTRACT-02`):** Đã vá `parse.ts` dùng `!isNonEmptyString(parsed.reason)` + 8 nhóm test (PR #71).
2. **Thiếu test 2 tầng `FOREIGN_POI_ID` (`CONTRACT-01`):** Đã bổ sung regression tests ở `foreign-poi-and-mapping.test.ts` (PR #71).
3. **Logic `days[]` mapping trùng lặp giữa Mobile helper & `TravelService` (`CONTRACT-03`):** Đã chuẩn hóa vào `packages/domain/src/candidate-mapping.ts` và tích hợp `TravelService` (PR #71).
4. **Refetch `/v1/catalog` dư thừa mỗi lần chuyển tab sang Explore:** Đã thêm `discoveryCatalogCache.ts` + cập nhật `useDiscoveryCatalog.ts` + `discoveryCatalogCache.test.mjs` (PR #72, xác minh trên APK `EXPLORE_LOADING_SHOWN_ON_TAB_SWITCH: false`).
5. **`QA-W4-OBS-04` (thiếu nhãn phân biệt mock data trên V5):** Đã thêm `isMock` & badge `"Dữ liệu mẫu"` tại `DiscoveryCatalog.tsx` & `HeritageDetailScreen.tsx` (PR #72).
6. **`AC-089 / AC-092` (thiếu rename/delete trên MASTER V5):** Đã khôi phục chọn lọc từ `backup/pre-mysql-20261216` kèm bảo vệ active trip (PR #72).
7. **`AC-100` (Privacy copy trước AI):** Đã cập nhật `apps/mobile/src/app/privacy.tsx` (PR #72).
8. **`audit.mjs` & `test-cases.md` sai lệch scope/CRLF/`PO-2026-12-07-01`:** Đã đồng bộ 8 cases, tách `US-029` & Post-MVP, chuẩn hóa hash `CRLF/LF` trên text historical manifest trong PR #70.

---

## 18. Remaining Defects & Observations

- **`QA-APK-OBS-01` (`QA-W4-OBS-02` related):** Tại `1080×2400`, CTA `"Tiếp theo"` ở Planner Step 1 bị khuất dưới bottom nav trước khi cuộn.
- **`QA-APK-OBS-02` (Cosmetic):** Icon status bar Android màu trắng trên nền `#FAF7F0`.
- **`QA-APK-OBS-03` (`P4.06`):** Release APK không cho `adb shell run-as` kiểm tra trực tiếp file SQLite `RKStorage` (fixture `0.1`/corruption).
- **`QA-APK-OBS-04` (`P4.07`):** `uiautomator` treo khi bật `TalkBackService`, cần manual TalkBack QA.
- **L2 Upstream `HTTP 503` (2/36 run):** Cần giữ thông báo lỗi & manual retry rõ ràng khi Gemini lỗi 503 lặp lại.
- **`PD-02` Retention:** Copy thời gian lưu giữ vận hành phía server chưa có quyết định PO cuối.

---

## 19. Test Results Before / After

| Kiểm tra | Initial Baseline (`60ac381`) | Latest Observed After Edits | Ghi chú |
| --- | --- | --- | --- |
| `@ai-travel/domain test` | `16/16 PASS` | **`19/19 PASS`** (`0` fail) | Chạy trên `fdeb424` |
| `@ai-travel/api typecheck` | `PASS` | **`PASS`** (exit `0`) | Chạy trên `fdeb424` |
| `@ai-travel/api test` | `105/105 PASS` | **`110/110 PASS`** (`0` fail) | Mock/fixture adapter trên `fdeb424` |
| `@ai-travel/mobile typecheck` | `PASS` | **`PASS`** (exit `0`) | Chạy trên `fdeb424` |
| `@ai-travel/mobile test:week4` | `320/320 PASS` | **`326/326 PASS`** (`0` fail) | Chạy trên `fdeb424` |
| `@ai-travel/mobile components/*.test.mjs` | `111/111 PASS` | **`113/113 PASS`** (`0` fail) | Chạy trên `fdeb424` |
| `audit-lib` unit tests (`audit.test.mjs`) | Chưa có | **`3/3 PASS`** (`0` fail) | Chạy trên `18cb29a` |
| `tests/e2e/week4-audit/audit.mjs` | `706 PASS / 22 FAIL` | **`722 PASS / 5 FAIL`** (`1885` links) | Chạy trên `18cb29a`; 5 FAIL chỉ chờ PR #69 & #66 |
| `dataset:validate` (`Catalog71 v2`) | Chưa chạy ở baseline | **`PASS`** (`71` POIs) | Chạy trên `fdeb424` |
| Expo Web Export (`--platform web`) | — | **`PASS`** (`15` web bundles) | Chạy trên `fdeb424` |
| MySQL `db:smoke` / `dataset:publish` | Stopped | **`BLOCKED`** | `readiness` PASS (`3307`), thiếu quyền ghi importer |
| Live AI Pilot `12×3` | `0/36 NOT_RUN` | **`36/36 completed` (`34/36` match, `0` safety fails)** | PR #73 (`dab1460` → `d7bae11`) |
| Standalone Android Release APK QA | `NOT_RUN` | **Core E2E/Offline/Map `PASS`; `0.1` ADB / TalkBack / Physical `BLOCKED`** | `D:\qa` (`fdeb424`) trên `emulator-5554` |

---

## 20. Changed Files (Tổng hợp theo PR)

- **PR #69 (`0684666`):** `2` files (`docs/product/acceptance-criteria.md`, `docs/reports/mvp-completion/PHASE_01_REPORT.md`).
- **PR #70 (`18cb29a`, +376/-88):** `4` files (`docs/testing/week4/test-cases/test-cases.md`, `tests/e2e/week4-audit/audit-lib.mjs`, `audit.mjs`, `audit.test.mjs`).
- **PR #71 (`cc13a5b`, +672/-27):** `9` files (`docs/contracts/issue-37-contract-draft-v0.4.md`, `packages/domain/src/{candidate-mapping.ts,index.ts}`, `packages/domain/test/candidate-mapping.test.ts`, `apps/api/src/ai/structured-output/parse.ts`, `apps/api/src/travel/travel.service.ts`, `apps/api/test/{ai/parse.test.ts,ai/response-schema.test.ts,travel/foreign-poi-and-mapping.test.ts}`).
- **PR #72 (`fdeb424` trên `cc13a5b`, +622/-66):** `14` files (`packages/domain/src/core.ts`, `apps/mobile/src/{app/privacy.tsx,app/saved-trips.tsx,features/discovery/DiscoveryCatalog.tsx,features/discovery/HeritageDetailScreen.tsx,features/discovery/discoveryState.ts,features/saved-itinerary/SavedItineraryScreen.tsx,prototype/PrototypeProvider.tsx,prototype/discoveryCatalogCache.ts,prototype/useDiscoveryCatalog.ts,services/storage/tripStorageCore.ts}`, `apps/mobile/tests/{components/savedAndMockStatus.test.mjs,storage/discoveryCatalogCache.test.mjs,storage/tripStorage.test.mjs}`).
- **PR #73 (`d7bae11` trên `fdeb424`, +38,288):** `41` files (`tests/ai-evaluation/catalog71-v2-manifest.json`, `tests/ai-evaluation/pilot-runs/{preflight.json,pilot.lock.json}`, `tests/ai-evaluation/pilot-runs/run-20261217-live/{session.json,summary.json,EV-01-run1..EV-12-run3.json}`).
- **Docs PR (`docs/week4-completion-report`):** `5` files trong `docs/reports/mvp-completion/` (`MASTER_EXECUTION_TRACKER.md`, `PHASE_02_REPORT.md`, `PHASE_03_REPORT.md`, `PHASE_04_REPORT.md`, `WEEK4_FINAL_COMPLETION_REPORT.md`). *(Bảo toàn nguyên `PHASE_01_REPORT.md` và `PHASE_01_1_REPORT.md`.)*

---

## 21. Commit Hashes

- `60ac38153021da5c4e6a271f11d1b3dfca28bca5` — `main` & `origin/main` baseline
- `0684666fd38ef54620e0ec97f3661258088d9ac6` — `docs/mvp-phase-01-alignment` (**PR #69**)
- `18cb29a35b30fcf6829753869fca58b93c2f3d0b` — `fix/week4-audit-remediation` (**PR #70**)
- `cc13a5bebcbd81169d44c288e83ae92207c4e6e4` — `fix/week4-contract-domain` (**PR #71**)
- `fdeb424887e9cb290a1bb64604a0a3e03a594a35` — `fix/week4-data-backend` (**PR #72**, đồng thời là commit build APK tại `D:\qa`)
- `dab1460c46a407ae8e57f598aec9ab4348f20c25` → `d7bae11d7de91b672cca27d03fee31842d6aadfd` — `test/week4-live-ai-pilot` (**PR #73**)

---

## 22. Pull Request Links (Tất cả đang OPEN — chưa merge)

| PR | Branch (`head → base`) | Scope chính | URL |
| :---: | --- | --- | --- |
| **#64** | `test/week4-m10-native-storage` → `main` | M10 Native storage reruns (chờ tách skill) | https://github.com/AITravel-Team/ai-travel/pull/64 |
| **#65** | `chore/m10-qa-docs-to-tests-qa` → `test/week4-m10-native-storage` | Di chuyển `docs/testing` → `tests/qa` | https://github.com/AITravel-Team/ai-travel/pull/65 |
| **#66** | `test/m10-expected-po-20261213` → `chore/m10-qa-docs-to-tests-qa` | Expected 9 AC trên `test-cases.md` | https://github.com/AITravel-Team/ai-travel/pull/66 |
| **#69** | `docs/mvp-phase-01-alignment` → `main` | 5 AC + `PHASE_01_REPORT.md` | https://github.com/AITravel-Team/ai-travel/pull/69 |
| **#70** | `fix/week4-audit-remediation` → `main` | Audit remediation + 8 cases `PO-12-07` | https://github.com/AITravel-Team/ai-travel/pull/70 |
| **#71** | `fix/week4-contract-domain` → `main` | `CONTRACT-01/02/03` + Contract §11 | https://github.com/AITravel-Team/ai-travel/pull/71 |
| **#72** | `fix/week4-data-backend` → `fix/week4-contract-domain` | `AC-089/092`, Tab Cache, Mock Badge, `AC-100` | https://github.com/AITravel-Team/ai-travel/pull/72 |
| **#73** | `test/week4-live-ai-pilot` → `fix/week4-data-backend` | Live AI Pilot `12×3` (`36` JSON + lock) | https://github.com/AITravel-Team/ai-travel/pull/73 |
| **New** | `docs/week4-completion-report` → `main` | Tracker + Reports Phase 2–4 & Final | https://github.com/AITravel-Team/ai-travel/pull/new/docs/week4-completion-report *(hoặc PR số kế tiếp nếu tạo ngay)* |

---

## 23. Merge Order Khuyến nghị

1. **Nhánh Tài liệu & QA (Track A):**
   - Merge **PR #69** (`main`).
   - M10 (`diphuong103`) tách skill khỏi **PR #64** → Merge **PR #64** → rebase & merge **PR #65** → rebase & merge **PR #66**.
   - Rebase nhẹ **PR #70** (nếu #65 đã đổi đường dẫn `docs/testing/week4/test-cases/test-cases.md` → `tests/qa/week4/test-cases/test-cases.md`) rồi chạy lại `audit.mjs` (`0` FAIL kỳ vọng) → Merge **PR #70**.
2. **Nhánh Code & Live Pilot (Track B — có thể review/merge song song với Track A vì không đụng file QA docs):**
   - Sau khi M03/M08/M09 ký Contract §11 → Merge **PR #71**.
   - Retarget base **PR #72** về `main` → Merge **PR #72**.
   - Retarget base **PR #73** về `main` → Merge **PR #73**.
   - Merge PR **`docs/week4-completion-report`** sau cùng hoặc ngay sau khi chốt số PR.

---

## 24. Owner Review Requirements

- **M01 (PO):** Merge order (#69, #70, #71–#73), chốt ngoại lệ/tách skill #64, allowlist `tests/qa/week4/**` (#65), giữ `CATALOG_RELEASE_FILE` v2 cho MVP thay MySQL publish, quyết định `PD-02` retention (`AC-100`), và phê duyệt ngưỡng `formalAcceptance` Pilot AI.
- **M02:** Xác nhận rà soát `Catalog71 v2` (`70/71` estimated, image licenses, `publicReleaseApproved`).
- **M03 + M08 + M09:** Ký xác nhận `docs/contracts/issue-37-contract-draft-v0.4.md` §11 (`CONTRACT-01/02/03`) để mở đường đóng Issue #37 và merge PR #71.
- **M08 + M10:** Đánh giá chất lượng ngôn ngữ/rubric trên `36` live runs của PR #73 (đặc biệt 4 held-out cases `EV-04, EV-08, EV-11, EV-12`).
- **M06 / M07 / M10:** Thực hiện kiểm thử bổ sung trên build `debuggable` APK (SQLite `0.1` fault), TalkBack thủ công, và kiểm thử trên thiết bị thật Android/iPhone.

---

## 25. Remaining Blockers

1. Toàn bộ PR `#64–#66`, `#69–#73` chưa được merge vào `main`.
2. Contract v0.4 §11 chưa có sign-off chính thức của M03/M08/M09.
3. `Catalog71 v2` chưa có `publicReleaseApproved=true` và image license review hoàn tất (G1).
4. MySQL 8 thiếu credential ghi (`GRANT INSERT/UPDATE/DDL`) cho `dataset:publish` & `db:smoke` (`P2.06`).
5. `formalAcceptance` của Live Pilot 12×3 chưa có ngưỡng phê duyệt từ M10/M08/M01 (G5).
6. Thiếu Release/Debuggable inspection cho SQLite `0.1` on-device (`P4.06`), TalkBack nghe/vuốt thủ công (`P4.07`), và thiết bị thật iPhone/Android (`P4.09`).

---

## 26. Known Limitations

- Các API unit/integration tests (`110/110`) chạy với mocked provider; bằng chứng Gemini thật nằm tách bạch ở Phase 3 Pilot (`36` runs) và Phase 4 APK E2E.
- Do Gemini API thỉnh thoảng trả transient `HTTP 503` (`2/36` run cạn `2` attempt trong pilot), hành vi chuẩn trên mobile là giữ nguyên input và hiển thị nút thử lại thủ công (không fallback mock im lặng).
- `useOfflineStatus` hiện trả `false` trên React Native theo thiết kế sẵn có; offline vẫn được xác thực bằng hành vi thực tế khi mất mạng (lỗi catalog + bảo toàn dữ liệu `Saved`/`Timeline`).
- Lưu ý trong kiểm thử ADB: `adb shell input text` ngắt ở ký tự khoảng trắng nên rename trên emulator ghi `"Da"`; tên nhiều từ đã được bảo chứng bởi `tripStorage.test.mjs` và `savedAndMockStatus.test.mjs`.

---

## 27. Week 5 Readiness

- **Khả năng trình diễn / Rehearsal MVP trên bản tích hợp (`fdeb424` + API/Gemini thật):** **KỸ THUẬT SẴN SÀNG CÓ ĐIỀU KIỆN** — `VI-1`, `VI-2`, `AC-089/092`, Offline Cold-Start và Embedded Map đã chạy thực tế ổn định từ Standalone APK trên `emulator-5554`.
- **Chưa sẵn sàng đóng Week 4 chính thức (chưa đạt G1–G8):** Cần hoàn tất chuỗi merge `#64–#73`, sign-off của các owner, và bổ sung kiểm thử TalkBack + thiết bị thật trước buổi nghiệm thu Week 5.

---

## 28. Required PO Actions (Checklist Hành động ngay cho PO / M01)

1. Yêu cầu `diphuong103` tách `.agents/skills/ai-travel-mobile-qa/` khỏi **PR #64** theo hướng dẫn đã chuẩn bị tại `PHASE_01_1_REPORT.md` Mục 4.
2. Merge tuần tự **Track A:** **PR #69** → **PR #64** → **PR #65** → **PR #66** → rebase & merge **PR #70**.
3. Chỉ định **M03 / M08 / M09** review & ký `Issue #37` Contract §11 → Merge **PR #71** → **PR #72** → **PR #73** → PR **`docs/week4-completion-report`**.
4. Chốt quyết định PO cho: (a) giữ `CATALOG_RELEASE_FILE` v2 cho MVP hay cấp credential importer MySQL 8; (b) `PD-02` operational retention policy (`AC-100`); (c) phạm vi chấp nhận `G1` với `70/71` POI `estimated`; (d) chỉ định người kiểm thử TalkBack + thiết bị iPhone/Android thật trước G6/G8 Demo.
