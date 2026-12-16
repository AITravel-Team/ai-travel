---
status: draft
updated: 2026-12-16
task: W4-07
owner: M07
review_status: pending
---

# W4-07 / M07 — Báo cáo triển khai & bằng chứng hiện trạng

Đây là báo cáo bàn giao triển khai cho [Issue #41 (W4-07)](https://github.com/AITravel-Team/ai-travel/issues/41), không phải xác nhận nghiệm thu PO/QA hoặc tuyên bố toàn bộ Issue đã hoàn thành. Tài liệu ghi nhận phần việc thực hiện trên nhánh `feat/week4-m07-prep` (đã merge `origin/main` tại `8cf7fc3`, bao gồm PR #52 M04 theme DS3 và PR #54 M05 shared components DS3).

## Phạm vi yêu cầu & giới hạn

- **Nguồn nghiệp vụ:** D02, D05, D06, D09, D10, D12, D13; PO-2026-11-20-01/02, PO-2026-11-21-01, PO-2026-12-01-03/05, PO-2026-12-02-01.
- **FR / US / AC liên quan:** FR-002, FR-003, FR-004, FR-007, FR-009, FR-012–FR-021, FR-023, FR-032; US-010–US-017; AC-037–AC-073, AC-110; VI-1/VI-2 (ngân sách chi tiết VI-3 có điều kiện).
- **Ranh giới không vượt phạm vi:** Giữ Đà Nẵng–Hội An 1–3 ngày, không bản đồ nhúng, không thêm/xóa/kéo thả hoặc đổi `poiId`/POI gốc, không tự tạo soft taxonomy mới, không tự gắn state/UI Soft Acknowledgment khi M03/M09/M01 chưa chốt schema, không tự sửa `validation.ts`, `confirmationGate.ts`, `itineraryReducer.ts` (M03 sở hữu), `PrototypeProvider.tsx` (M09 sở hữu), `theme/index.ts` (M04 sở hữu) hay `components/ui/*` (M05 sở hữu).

## Các phần đã hoàn thành trong phạm vi độc lập

1. **Audit PR31 → PR30 (`READY-PREP`):**
   - Kiểm tra trực tiếp phần tích hợp M07 từ PR #30 trên `main`: giữ nguyên `24` unit tests tại [confirmationGate.test.mjs](../../../apps/mobile/tests/itinerary/confirmationGate.test.mjs) và [itineraryReducer.test.mjs](../../../apps/mobile/tests/itinerary/itineraryReducer.test.mjs) cùng các bản sửa `HH:mm` nghiêm ngặt (`validation.ts`) và giữ bản nháp khi `START_EDITING` (`itineraryReducer.ts`). Không merge lại PR cũ.
2. **Hoàn thiện trình bày, bảo vệ giao diện và chuyển đổi sang DS3 Electric Getaway trong allowlist `features/itinerary`:**
   - Thêm [itineraryViewModel.ts](../../../apps/mobile/src/features/itinerary/itineraryViewModel.ts): tách helper thuần cho giới hạn 1–3 ngày (`getVisibleTimelineDays`), tách ngân sách nhập với ước tính hoạt động mẫu và phạm vi chi phí (`getTimelineBudgetDisplay` — tách riêng `unknown`/`null` với `0` VND theo AC-038, AC-042; khi chưa có `coverage` từ hợp đồng thì hiển thị chưa xác định thay vì khẳng định mặc định), kiểm tra định dạng `HH:mm` nghiêm ngặt trên giá trị gốc (không tự `trim()`) và thứ tự giờ trên form (`getActivityTimeValidation`), và tiêu đề/mô tả trạng thái Review không lộ mã kỹ thuật (`getReviewHeaderStatus`).
   - Cập nhật [SC03_TimelineView.tsx](../../../apps/mobile/src/features/itinerary/SC03_TimelineView.tsx): chuyển từ legacy `theme` sang `semanticTheme` + `useComponentTypography()`, dùng bề mặt DS3 cho thẻ ngân sách (`surface.default`, `border.subtle`, `radius.media`, `spacing.lg`, `action.primary`), cảnh báo giá `unknown` theo chuẩn DS3 (`feedback.unknown.surface`, `feedback.unknown.foreground`, `borderStyle: 'dashed'`, nhãn `?` tường minh), ghi rõ tổng ước tính mẫu chỉ là số liệu tham khảo chưa xác minh và chưa chốt đơn vị, giới hạn 1–3 ngày, xử lý trạng thái rỗng bằng `FeedbackBanner`.
   - Cập nhật [SC04_DraftEditingView.tsx](../../../apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx): chuyển sang `semanticTheme` + `useComponentTypography()`, gom mỗi hoạt động chỉnh sửa vào card DS3 (`surface.default`, `border.subtle`, `radius.media`, `spacing.lg`), cho phép dòng giờ `Bắt đầu` / `Kết thúc` tự xuống dòng (`flexWrap: 'wrap'`, `minWidth: 120`), giữ báo lỗi/hướng dẫn `HH:mm` và giờ kết thúc sau giờ bắt đầu, giữ nguyên điều kiện chuyển `SC-05` để kiểm thử luồng chặn hard conflict, xử lý trạng thái ngày rỗng và nêu rõ giữ nguyên địa điểm gốc.
   - Cập nhật [SC05_ReviewConfirmationView.tsx](../../../apps/mobile/src/features/itinerary/SC05_ReviewConfirmationView.tsx): sử dụng `getReviewHeaderStatus` + `canConfirmDraft` cùng các component DS3 từ M05 (`PrototypeLayout`, `ReviewConfirmationActions`, `ReviewConfirmationPanel`) để phân biệt rõ checking, stale/wrong draft, error/unknown, hard và soft-only mà không hardcode `canConfirm`.
   - Cập nhật [ItineraryModule.tsx](../../../apps/mobile/src/features/itinerary/ItineraryModule.tsx) & [index.ts](../../../apps/mobile/src/features/itinerary/index.ts): chuyển hộp thoại xác nhận bỏ nháp (`Modal`) sang DS3 (`semanticTheme` + `useComponentTypography()`, `surface.default`, `border.subtle`, `radius.readingSurface`, `spacing.xl`, `spacing.screenInset`, `maxWidth: 440`, `type.section`, `type.body`), giữ `confirmLock` chống double-press tại UI (AC-070), chỉ chuyển về `SC03` khi `state.draft` thực sự đóng sau dispatch (không tính trước từ snapshot render), truyền `expectedDayCount` tương thích với cả `validateDraft(draft)` trên `main` và signature 2 tham số bên PR #49, và giữ nguyên guard trễ response (`AC-073`).
3. **Bổ sung bộ test hồi quy & view-model (`features/itinerary/__tests__`):**
   - Cập nhật [m07Regression.test.mjs](../../../apps/mobile/src/features/itinerary/__tests__/m07Regression.test.mjs) (`17` test cases): bao phủ `START_EDITING` giữ draft, `HH:mm` nghiêm ngặt trên cả `start`/`end` (gồm khoảng trắng đầu/cuối `F01`), biên `00:00`–`23:59`, bất biến `poiId`/metadata, chặn double `CONFIRM_BATCH`, giữ `draft` khi `CONFIRM_BATCH` bị chặn do stale revision, giới hạn 1–3 ngày, tách `known-zero`/`unknown` và `coverage` chưa xác định trong ngân sách, validate giờ trên form, và hiển thị header SC-05 không lộ mã kỹ thuật.

### Danh sách file đã sửa / thêm mới

- [apps/mobile/src/features/itinerary/itineraryViewModel.ts](../../../apps/mobile/src/features/itinerary/itineraryViewModel.ts) (mới)
- [apps/mobile/src/features/itinerary/SC03_TimelineView.tsx](../../../apps/mobile/src/features/itinerary/SC03_TimelineView.tsx)
- [apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx](../../../apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx)
- [apps/mobile/src/features/itinerary/SC05_ReviewConfirmationView.tsx](../../../apps/mobile/src/features/itinerary/SC05_ReviewConfirmationView.tsx)
- [apps/mobile/src/features/itinerary/ItineraryModule.tsx](../../../apps/mobile/src/features/itinerary/ItineraryModule.tsx)
- [apps/mobile/src/features/itinerary/index.ts](../../../apps/mobile/src/features/itinerary/index.ts)
- [apps/mobile/src/features/itinerary/\_\_tests\_\_/m07Regression.test.mjs](../../../apps/mobile/src/features/itinerary/__tests__/m07Regression.test.mjs) (mới)
- [docs/testing/week4/m07-status.md](m07-status.md) (báo cáo này)

## Kết quả kiểm tra thực tế (Verification)

| Kiểm tra | Kết quả | Giới hạn / ghi chú thực tế |
| --- | --- | --- |
| `node --experimental-strip-types --test apps/mobile/tests/storage/tripStorage.test.mjs apps/mobile/tests/itinerary/confirmationGate.test.mjs apps/mobile/tests/itinerary/itineraryReducer.test.mjs apps/mobile/tests/integration/scenarioFixtures.test.mjs apps/mobile/tests/integration/week2.test.mjs apps/mobile/src/features/trip-input/__tests__/validateTripInput.test.mjs apps/mobile/src/features/generation/__tests__/mockGenerationState.test.mjs apps/mobile/src/features/itinerary/__tests__/m07Regression.test.mjs` | **PASS — 85/85 tests** (0 fail, 0 skip; exit code `0`) | Bao gồm 17 tests mới trong `m07Regression.test.mjs`, 24 tests gate/reducer và 44 tests hiện có sau khi merge `origin/main` (`8cf7fc3`); chạy trên Node cục bộ sau khi sửa các điểm review từ M03/M09. |
| `C:\Users\fptsh\AppData\Local\Programs\Python\Python313\python.exe .agents/skills/mobile-uiux-pro-max/quality-checks/validators/run_all.py apps/mobile/src/features/itinerary` | **PASS (with polish items)** — Score `43/100` (0 error, 17 warning, 6 suggestion; exit code `0`) | `token_lint`, `contrast_check`, `target_size_lint`, `dynamic_type_check`, `rtl_check` đều PASS sau khi chuyển sang DS3. Toàn bộ 23 finding nằm ở `state_coverage` do heuristic quét tĩnh từng file (gồm cả `index.ts` và `itineraryViewModel.ts`), trong khi state loading/error/offline được nối qua `PrototypeProvider` và `FeedbackBanner`. Không phải bằng chứng runtime/a11y thiết bị. |
| `git diff --check` | **PASS** (exit code `0`) | Chỉ cảnh báo LF/CRLF của Git trên Windows; không có lỗi whitespace. |
| `pnpm --filter @ai-travel/mobile typecheck` (`tsc --noEmit`) & `tests/components/components.test.mjs` | **NOT VERIFIED / NOT RUN** | Workspace local hiện chưa cài `node_modules` (`apps/mobile/node_modules` và `node_modules` đều `False`) và chưa có `pnpm` trong PATH. |
| Web E2E / Native iOS & Android / Accessibility / `DS3-P01` | **NOT RUN** | Cần chạy trên môi trường đã cài `node_modules`, kiểm thử trên trình duyệt/thiết bị thực cùng M09/M10. |

## Đối soát Checklist Issue #41 (Phần xong vs Phần BLOCKED chờ thành viên khác)

| Đầu việc trong Issue #41 | Trạng thái đề xuất | Lý do thực tế / Dependency đang chặn |
| --- | --- | --- |
| **READY-PREP:** Audit đóng góp M07 PR31→30; giữ 24 tests gate và fixes `HH:mm`/`START_EDITING`, không merge lại PR cũ | **Sẵn sàng review để tick** | Đã audit, giữ nguyên 24 tests/fixes trên `main` và bổ sung 17 regression/view-model tests (tổng `85/85` tests Node PASS). |
| **BLOCKED-DEPENDENCY:** Timeline 1–3 ngày theo DS3, trục giờ/cost range/coverage/unknown; không mock=verified hoặc technical labels | **Đã xong phần DS3 visual & UI view-model; giữ `BLOCKED` phần schema/nguồn dữ liệu** | Đã merge `8cf7fc3` (M04/M05) và chuyển `SC03_TimelineView` sang DS3 (`semanticTheme`, `useComponentTypography`, unknown dashed/purple badge `?`). Phần schema cost range `[low, high]`, POI provenance/catalog thực và runtime verification vẫn chờ [W4-02 (#36)](https://github.com/AITravel-Team/ai-travel/issues/36), [W4-03 (#37)](https://github.com/AITravel-Team/ai-travel/issues/37), [W4-09 (#43)](https://github.com/AITravel-Team/ai-travel/issues/43) và typecheck/native QA. |
| **BLOCKED-DEPENDENCY:** Multi-edit `Activity.name`/`start`/`end`, `poiId`/POI gốc không đổi; không structural add/delete/reorder | **Đã xong phần DS3 visual & inline validation; chờ runtime/typecheck** | Đã chuyển `SC04_DraftEditingView` sang card/tokens DS3 và wrap responsive cho ô giờ; vẫn giữ nguyên `poiId` và không thêm/xóa/đổi thứ tự. Còn chờ `tsc --noEmit` và QA trên build đầy đủ. |
| **BLOCKED-CONTRACT:** Draft→check→diff→review→confirm dùng gate M03; initial proposal soft ack riêng, không fake draft/Save-as-ack | **Giữ BLOCKED** | `SC05_ReviewConfirmationView` đã dùng các component DS3 (`ReviewConfirmationPanel`, `ReviewConfirmationActions`) + `canConfirmDraft` + guard double-press UI, nhưng **schema/state transition cho explicit Soft Acknowledgment** (`initialSoft`, `draftSoftAcknowledged`, invalidation ack) và `requestId` correlation vẫn đang `PENDING` ở [W4-03 (#37 - M03)](https://github.com/AITravel-Team/ai-travel/issues/37) (PR #49 chưa merge). |
| **BLOCKED-DEPENDENCY:** Cancel/Reject discard prompt, Continue giữ draft; current không đổi trước atomic confirm | **Đã xong phần DS3 modal & atomic guard; giữ `BLOCKED` cho initial-proposal ack** | Hộp thoại bỏ nháp tại `ItineraryModule` đã chuyển sang DS3 (`radius.readingSurface`, `surface.default`, `useComponentTypography`); phần luồng cho initial proposal còn chờ contract ack từ M03/M09. |
| **BLOCKED-INTEGRATION:** Save tại Timeline giao M06/M09; budget/daily/warning theo conditional scope | **Giữ BLOCKED** | Nút Save đã nối prop `onSaveTrip` tại Timeline; luồng Save sau initial-soft ack và daily/warning ledger chờ [W4-06 (#40)](https://github.com/AITravel-Team/ai-travel/issues/40), [W4-09 (#43)](https://github.com/AITravel-Team/ai-travel/issues/43) và quyết định conditional scope từ M01. |
| **BLOCKED-NATIVE:** Test wrongresult/stale/hard/error/unknown/notchecked/checking, softreview trước confirm; cùng M10 kiểm `DS3-P01` | **Giữ BLOCKED / NOT RUN** | Unit tests cho `wrongresult`/`stale`/`hard`/`error`/`unknown`/`notchecked`/`checking`/`soft-only` đã chạy đạt ở tầng gate/reducer; kiểm thử UI sau contract ack, `tsc`, Web E2E và Native QA / `DS3-P01` chờ tích hợp cùng [W4-10 (#44 - M10)](https://github.com/AITravel-Team/ai-travel/issues/44). |


## Integration recheck — 04/12/2026

PO yêu cầu hoàn thiện tương thích sau khi PR #49 được merge. Đã đồng bộ main `54f55bd` vào nhánh PR #48 và xử lý conflict ItineraryModule: giữ DS3, confirmLock và chuyển về SC03 theo draft thực tế; giữ `runCheck` với expectedDayCount bắt buộc của M03.

- Tất cả call validateDraft trong regression M07 nhận expectedDayCount từ currentItinerary.inputSnapshot.numberOfDays, không suy từ số ngày draft.
- Bổ sung regression: draft thiếu ngày dù phần còn lại hợp lệ vẫn bị hard conflict và không confirm.
- PASS: mobile tsc --noEmit; 128 tests (110 baseline/domain/shared components + 18 regression M07); diff check.
- Evidence trên đây thay thế trạng thái typecheck NOT RUN/test counts cũ cho lần kiểm tra tích hợp này. Các kết quả trước đó vẫn là lịch sử theo build tương ứng.
- NOT RUN: hydrated UI interaction, native iOS/Android, accessibility và DS3-P01. Tests reducer không chứng minh UI race/native PASS.
- Soft acknowledgment representation, correlation orchestration, dataset/cost ledger/range và Save integration vẫn pending theo contracts; không tự đóng Issue #41 hoặc AC/release gates.
- M03/M09 cần review lại head sau sửa; không coi các review cũ là xác nhận commit mới.

## Cập nhật kiểm thử màn hình & bàn giao Week 4 / chuẩn bị Week 5 — 16/12/2026

Thực hiện trên nhánh `feat/week4-m07-itinerary-tests` (từ `main` `5e6e141`, gồm commit `fd2e015`) để hoàn thiện phần kiểm thử màn hình M07 sau khi `packages/domain`, `apps/api`, `TripCostSummary`, `onAcknowledge` (`soft-warning`) và bản đồ đã lên `main`:

- **Bổ sung test component cho `SC-03 / SC-04 / SC-05`:** [itineraryScreens.test.mjs](../../../apps/mobile/tests/components/itineraryScreens.test.mjs) (`7` test cases dùng `renderHost.mjs`):
  - `SC03_TimelineView`: giới hạn 1–3 ngày, thông báo `unknown` khi thiếu giá, nút mở bản đồ (`onOpenMap`), trạng thái lịch rỗng khóa Sửa/Lưu, trạng thái `saving` (`ActivityIndicator`/busy) và `saveFeedback` lỗi.
  - `SC04_DraftEditingView`: báo lỗi inline `HH:mm` trên chuỗi có khoảng trắng (`' 09:00 '`), khóa xem lại khi tên trống, giữ nguyên `poiId` khi sửa, xử lý ngày rỗng.
  - `SC05_ReviewConfirmationView`: luồng `soft-warning` yêu cầu bấm xác nhận đã đọc (`onAcknowledge`) mới mở khóa `Xác nhận áp dụng tất cả`, và khóa nút xác nhận khi `checking` / `error` / `hard conflict` trong khi vẫn giữ nút quay lại sửa / từ chối.
- **Kết quả kiểm tra thực tế (chạy lại sau lần cập nhật cuối):**
  - `itineraryScreens.test.mjs`: **PASS — 7/7 tests** (`0` fail, `0` skip).
  - Full mobile `test:week4` (`tests/storage/*.test.mjs`, `tests/itinerary/*.test.mjs`, `tests/integration/*.test.mjs`, `tests/components/*.test.mjs`, `src/features/*/__tests__/*.test.mjs`): **PASS — 307/307 tests** (`0` fail, `0` skip).
  - `corepack pnpm --filter @ai-travel/mobile exec tsc --noEmit`: **PASS** (exit code `0`).
  - `EXPO_NO_TELEMETRY=1 corepack pnpm --filter @ai-travel/mobile exec expo export --platform web`: **PASS** (1035 modules, 15 web route bundles gồm `timeline`, exit code `0`).
  - `run_all.py apps/mobile/src/features/itinerary`: **PASS (with polish items)** — Score `33/100` (`0` error, `20` warning, `7` suggestion ở `state_coverage`).
  - `git diff --check`: **PASS** (chỉ cảnh báo LF/CRLF trên Windows).
  - **Vẫn `NOT RUN`:** Interactive browser UAT / Native iOS & Android device QA / `DS3-P01` trên bản `main` mới này.

### Hướng dẫn luồng sử dụng & kiểm tra UAT (`SC-03 → SC-04 → SC-05` — đầu vào Week 5)

1. **`SC-03` (Xem lịch trình & ngân sách):** Kiểm tra lịch trình hiển thị tối đa 1–3 ngày, thẻ tổng quan ngân sách (`TripCostSummary`), cảnh báo `unknown` nếu thiếu giá, nút **Xem lịch trình trên bản đồ** (`onOpenMap`), nút **Chỉnh sửa** và **Lưu lịch trình**.
2. **`SC-04` (Chỉnh sửa bản nháp):** Sửa tên hoặc giờ `Bắt đầu` / `Kết thúc` (định dạng `HH:mm`, không khoảng trắng thừa, giờ kết thúc > giờ bắt đầu) mà không làm đổi lịch trình chính thức hay `poiId` gốc; bấm **Kiểm tra & xem lại** để sang `SC-05` hoặc **Hủy thay đổi** để mở hộp thoại xác nhận bỏ nháp.
3. **`SC-05` (Xem lại & xác nhận nhóm):** Kiểm tra diff trước/sau, các xung đột/hệ quả; nếu có `soft-warning` từ server thì bấm **Tôi đã đọc và chấp nhận cảnh báo** trước khi bấm **Xác nhận áp dụng tất cả**, hoặc chọn **Sửa tiếp, giữ bản nháp** / **Không áp dụng thay đổi**.
