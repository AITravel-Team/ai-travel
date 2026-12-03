---
status: draft
updated: 2026-12-03
task: W4-07
owner: M07
review_status: pending
---

# W4-07 / M07 — Báo cáo triển khai & bằng chứng hiện trạng

Đây là báo cáo bàn giao triển khai cho [Issue #41 (W4-07)](https://github.com/AITravel-Team/ai-travel/issues/41), không phải xác nhận nghiệm thu PO/QA hoặc tuyên bố toàn bộ Issue đã hoàn thành. Tài liệu ghi nhận phần việc thực hiện trên nhánh `feat/week4-m07-prep` (đồng bộ `origin/main` tại `e627987`).

## Phạm vi yêu cầu & giới hạn

- **Nguồn nghiệp vụ:** D02, D05, D06, D09, D10, D12, D13; PO-2026-11-20-01/02, PO-2026-11-21-01, PO-2026-12-01-03/05, PO-2026-12-02-01.
- **FR / US / AC liên quan:** FR-002, FR-003, FR-004, FR-007, FR-009, FR-012–FR-021, FR-023, FR-032; US-010–US-017; AC-037–AC-073, AC-110; VI-1/VI-2 (ngân sách chi tiết VI-3 có điều kiện).
- **Ranh giới không vượt phạm vi:** Giữ Đà Nẵng–Hội An 1–3 ngày, không bản đồ nhúng, không thêm/xóa/kéo thả hoặc đổi `poiId`/POI gốc, không tự tạo soft taxonomy mới, không tự sửa `validation.ts`, `confirmationGate.ts`, `itineraryReducer.ts` (M03 sở hữu) hoặc `PrototypeProvider.tsx` (M09 sở hữu), không thay đổi `theme/index.ts` hay `components/ui/*` khi DS3 chưa sẵn sàng.

## Các phần đã hoàn thành trong phạm vi độc lập

1. **Audit PR31 → PR30 (`READY-PREP`):**
   - Kiểm tra trực tiếp phần tích hợp M07 từ PR #30 trên `main`: giữ nguyên `24` unit tests tại [confirmationGate.test.mjs](../../../apps/mobile/tests/itinerary/confirmationGate.test.mjs) và [itineraryReducer.test.mjs](../../../apps/mobile/tests/itinerary/itineraryReducer.test.mjs) cùng các bản sửa `HH:mm` nghiêm ngặt (`validation.ts`) và giữ bản nháp khi `START_EDITING` (`itineraryReducer.ts`). Không merge lại PR cũ.
2. **Hoàn thiện trình bày & bảo vệ giao diện trong allowlist `features/itinerary` (trên nền DS hiện có):**
   - Thêm [itineraryViewModel.ts](../../../apps/mobile/src/features/itinerary/itineraryViewModel.ts): tách helper thuần cho giới hạn 1–3 ngày (`getVisibleTimelineDays`), tách ngân sách nhập với ước tính hoạt động mẫu và phạm vi chi phí (`getTimelineBudgetDisplay` — tách riêng `unknown`/`null` với `0` VND theo AC-038, AC-042), kiểm tra định dạng `HH:mm` và thứ tự giờ hiển thị trên form (`getActivityTimeValidation`), và tiêu đề/mô tả trạng thái Review không lộ mã kỹ thuật (`getReviewHeaderStatus`).
   - Cập nhật [SC03_TimelineView.tsx](../../../apps/mobile/src/features/itinerary/SC03_TimelineView.tsx): giới hạn 1–3 ngày, hiển thị rõ phạm vi ngân sách (`coverage`), tách ngân sách nhóm và ước tính hoạt động mẫu, thông báo rõ số hoạt động chưa có giá mẫu (`unknown`), và xử lý trạng thái rỗng bằng `FeedbackBanner`.
   - Cập nhật [SC04_DraftEditingView.tsx](../../../apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx): bổ sung báo lỗi/hướng dẫn `HH:mm` và giờ kết thúc sau giờ bắt đầu ngay trên `Bắt đầu` / `Kết thúc`, giữ nguyên điều kiện chuyển `SC-05` để kiểm thử luồng chặn hard conflict, xử lý trạng thái ngày rỗng và nêu rõ giữ nguyên địa điểm gốc.
   - Cập nhật [SC05_ReviewConfirmationView.tsx](../../../apps/mobile/src/features/itinerary/SC05_ReviewConfirmationView.tsx): sử dụng `getReviewHeaderStatus` + `canConfirmDraft` để phân biệt rõ checking, stale/wrong draft, error/unknown, hard và soft-only mà không hardcode `canConfirm`.
   - Cập nhật [ItineraryModule.tsx](../../../apps/mobile/src/features/itinerary/ItineraryModule.tsx) & [index.ts](../../../apps/mobile/src/features/itinerary/index.ts): bổ sung `confirmLock` chống double-press tại UI (AC-070), tự đồng bộ về `SC03` khi `draft` đóng từ bên ngoài để tránh màn hình trống, và giữ nguyên guard trễ response (`AC-073`) cùng hộp thoại xác nhận bỏ nháp (`AC-071`, `AC-072`).
3. **Bổ sung bộ test hồi quy & view-model (`features/itinerary/__tests__`):**
   - Cập nhật [m07Regression.test.mjs](../../../apps/mobile/src/features/itinerary/__tests__/m07Regression.test.mjs) (`16` test cases): bao phủ `START_EDITING` giữ draft, `HH:mm` nghiêm ngặt trên cả `start`/`end`, biên `00:00`–`23:59`, bất biến `poiId`/metadata, chặn double `CONFIRM_BATCH`, giới hạn 1–3 ngày, tách `known-zero`/`unknown` trong ngân sách, validate giờ trên form, và hiển thị header SC-05 không lộ mã kỹ thuật.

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
| `node --experimental-strip-types --test apps/mobile/tests/storage/tripStorage.test.mjs apps/mobile/tests/itinerary/confirmationGate.test.mjs apps/mobile/tests/itinerary/itineraryReducer.test.mjs apps/mobile/tests/integration/scenarioFixtures.test.mjs apps/mobile/tests/integration/week2.test.mjs apps/mobile/src/features/trip-input/__tests__/validateTripInput.test.mjs apps/mobile/src/features/generation/__tests__/mockGenerationState.test.mjs apps/mobile/src/features/itinerary/__tests__/m07Regression.test.mjs` | **PASS — 82/82 tests** (0 fail, 0 skip; exit code `0`) | Bao gồm 16 tests mới trong `m07Regression.test.mjs`, 24 tests gate/reducer và 42 tests hiện có; chạy trên Node cục bộ. |
| `C:\Users\fptsh\AppData\Local\Programs\Python\Python313\python.exe .agents/skills/mobile-uiux-pro-max/quality-checks/validators/run_all.py apps/mobile/src/features/itinerary` | **PASS (with polish items)** — Score `43/100` (0 error, 17 warning, 6 suggestion; exit code `0`) | `token_lint`, `contrast_check`, `target_size_lint`, `dynamic_type_check`, `rtl_check` đều PASS. Toàn bộ 23 finding nằm ở `state_coverage` do heuristic quét tĩnh từng file (gồm cả `index.ts` và `itineraryViewModel.ts`), trong khi state loading/error/offline được nối qua `PrototypeProvider` và `FeedbackBanner`. Không phải bằng chứng runtime/a11y thiết bị. |
| `git diff --check` | **PASS** (exit code `0`) | Chỉ cảnh báo LF/CRLF của Git trên Windows; không có lỗi whitespace. |
| `pnpm --filter @ai-travel/mobile typecheck` (`tsc --noEmit`) | **NOT VERIFIED / NOT RUN** | Workspace local hiện chưa cài `node_modules` và chưa có `pnpm` trong PATH. |
| Web E2E / Native iOS & Android / Accessibility / `DS3-P01` | **NOT RUN** | Cần build tích hợp sau khi có DS3/contracts và kiểm chứng trên thiết bị cùng M10. |

## Đối soát Checklist Issue #41 (Phần xong vs Phần BLOCKED chờ thành viên khác)

| Đầu việc trong Issue #41 | Trạng thái đề xuất | Lý do thực tế / Dependency đang chặn |
| --- | --- | --- |
| **READY-PREP:** Audit đóng góp M07 PR31→30; giữ 24 tests gate và fixes `HH:mm`/`START_EDITING`, không merge lại PR cũ | **Sẵn sàng review để tick** | Đã audit, giữ nguyên 24 tests/fixes trên `main` và bổ sung 16 regression/view-model tests đạt 82/82 PASS. |
| **BLOCKED-DEPENDENCY:** Timeline 1–3 ngày theo DS3, trục giờ/cost range/coverage/unknown; không mock=verified hoặc technical labels | **Giữ BLOCKED (chỉ hoàn thành phần chuẩn bị độc lập)** | `SC03_TimelineView` đã tách ngân sách/coverage/unknown/ước tính mẫu trên nền hiện có, nhưng **chưa thể lên visual DS3** vì [W4-04 (#38 - M04)](https://github.com/AITravel-Team/ai-travel/issues/38) chưa cập nhật `theme/index.ts` sang DS3 và [W4-05 (#39 - M05)](https://github.com/AITravel-Team/ai-travel/issues/39) chưa cập nhật DS3 `CostSummary`/`ActivityRow`; schema cost range `[low, high]` & nguồn thực chờ [W4-02 (#36)](https://github.com/AITravel-Team/ai-travel/issues/36) / [W4-03 (#37)](https://github.com/AITravel-Team/ai-travel/issues/37) / [W4-09 (#43)](https://github.com/AITravel-Team/ai-travel/issues/43). |
| **BLOCKED-DEPENDENCY:** Multi-edit `Activity.name`/`start`/`end`, `poiId`/POI gốc không đổi; không structural add/delete/reorder | **Giữ BLOCKED cho phần DS3** | Đã hoàn thiện inline `HH:mm`/empty validation và giữ nguyên `poiId` ở `SC04_DraftEditingView` trên DS hiện có; nâng cấp giao diện DS3 chờ M04 (#38) & M05 (#39). |
| **BLOCKED-CONTRACT:** Draft→check→diff→review→confirm dùng gate M03; initial proposal soft ack riêng, không fake draft/Save-as-ack | **Giữ BLOCKED** | Đã nối `canConfirmDraft` + guard double-press UI ở `SC05_ReviewConfirmationView`/`ItineraryModule`, nhưng **contract explicit acknowledgment** (`initialSoft`, `draftSoftAcknowledged`, invalidation ack — liên quan finding PR31) chưa có trong `types.ts`, `confirmationGate.ts`, `itineraryReducer.ts` do [W4-03 (#37 - M03)](https://github.com/AITravel-Team/ai-travel/issues/37) sở hữu. |
| **BLOCKED-DEPENDENCY:** Cancel/Reject discard prompt, Continue giữ draft; current không đổi trước atomic confirm | **Giữ BLOCKED cho phần DS3/ack** | Discard prompt & atomic guard đã hoạt động trên DS hiện có; nâng cấp DS3 và luồng bỏ/sửa lại cho initial proposal chờ M04/M05/M03. |
| **BLOCKED-INTEGRATION:** Save tại Timeline giao M06/M09; budget/daily/warning theo conditional scope | **Giữ BLOCKED** | Nút Save đã nối prop `onSaveTrip` tại Timeline; luồng Save sau initial-soft ack và daily/warning ledger chờ [W4-06 (#40)](https://github.com/AITravel-Team/ai-travel/issues/40), [W4-09 (#43)](https://github.com/AITravel-Team/ai-travel/issues/43) và quyết định conditional scope từ M01. |
| **BLOCKED-NATIVE:** Test wrongresult/stale/hard/error/unknown/notchecked/checking, softreview trước confirm; cùng M10 kiểm `DS3-P01` | **Giữ BLOCKED / NOT RUN** | Unit tests cho `wrongresult`/`stale`/`hard`/`error`/`unknown`/`notchecked`/`checking`/`soft-only` đã chạy đạt ở tầng gate/reducer; kiểm thử UI sau contract ack, Web E2E và Native QA / `DS3-P01` chờ tích hợp cùng [W4-10 (#44 - M10)](https://github.com/AITravel-Team/ai-travel/issues/44). |
