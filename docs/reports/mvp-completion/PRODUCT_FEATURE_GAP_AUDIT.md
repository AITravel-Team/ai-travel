# Kiểm kê sản phẩm theo bằng chứng · `b819a70`

Đọc theo [PRD](../../product/prd.md) và phụ lục [FR](../../product/prd-functional-requirements.md), [User Stories](../../product/user-stories.md), [AC](../../product/acceptance-criteria.md), [Traceability](../../product/requirements-traceability.md), [Final Requirements Review](../../product/final-requirements-review.md), [Decision Log](../../product/decision-log.md), [week-03-mvp-scope](../../product/week-03-mvp-scope.md), [Contract Draft v0.4](../../contracts/issue-37-contract-draft-v0.4.md) và Issue `#35–#44`. Định danh ưu tiên theo tài liệu từng cấp; Map bổ sung riêng (`US-029` / `AC-MAP-001..047`), không nâng thành Must. `FR-034..037` và chức năng hoãn (`FEAT-15`, `FEAT-20`) không tính vào mẫu số MVP.

Nguồn đối chiếu ở `b819a70` (`main` sau hợp nhất `PR #78`, `PR #79`, `PR #80`): [`FULL_REGRESSION_REPORT.md`](FULL_REGRESSION_REPORT.md), [`GEMINI_RELIABILITY_REPORT.md`](GEMINI_RELIABILITY_REPORT.md), [`AC036_ACCEPTANCE_REPORT.md`](AC036_ACCEPTANCE_REPORT.md), [`FULL_E2E_TEST_REPORT.md`](FULL_E2E_TEST_REPORT.md), [`ACCESSIBILITY_OFFLINE_REPORT.md`](ACCESSIBILITY_OFFLINE_REPORT.md), [`MYSQL_FRESH_INSTALL_REPORT.md`](MYSQL_FRESH_INSTALL_REPORT.md), [`OWNER_AND_HARDWARE_CHECKLIST.md`](OWNER_AND_HARDWARE_CHECKLIST.md). Chỉ tính `COMPLETE` khi có luồng quan sát được và logic/test đối ứng trong phạm vi kiểm tra mà không còn blocker chủ sở hữu hay thiết bị. `PARTIAL` gồm nhánh chỉ có unit/integration test hoặc chưa phủ hết mọi nền tảng/owner gate.

**Cập nhật quan trọng từ `b5d9301` → `b819a70` (`PR #78`, `#79`, `#80`):**
- **`FEAT-05 / FR-004 / US-004 / AC-010..012` (`Could`):** chuyển từ `NOT_IMPLEMENTED` → **`COMPLETE`** sau khi PO phê duyệt mở phạm vi P2 (`PR #79`, `4834b8f`): phân loại giá theo người (`known-zero`, `estimated-zero`, `paid`, `unknown`), không coi `unknown` là `0 đ`, đồng bộ bộ lọc Explore ↔ Map, kiểm thử `discoveryV5.test.mjs` và xác minh trực tiếp trên Release APK `b819a70`.
- **`FEAT-16 / FR-022 / US-018 / AC-074..076` (`Could`):** chuyển từ `NOT_IMPLEMENTED` → **`COMPLETE`** sau khi PO phê duyệt mở phạm vi P2 (`PR #80`, `b819a70`): thay thế POI 1:1 trong `SC04_DraftEditingView` bằng catalog thật, vô hiệu hóa check/ack cũ (`AC-075`), chặn thiếu dữ liệu qua `unknown` (`AC-076`), hiển thị diff 1:1 + tác động `CostLedger` trên `SC05`, kiểm thử `itineraryReducer.test.mjs` / `validation.test.mjs` / `itineraryScreens.test.mjs` và xác minh trực tiếp trên Release APK `b819a70`.
- **Không còn hạng mục `NOT_IMPLEMENTED` hoặc `FAILED` nào trong MVP.**
- **`PD-02` (`AC-100`), `G1` bản quyền ảnh (`AC-001`), Issue `#37` (`M03/M08/M09`), `G5` (`AC-036` threshold), thiết bị vật lý Android/iPhone & nghe TalkBack con người (`P4.07/P4.09`):** giữ **`BLOCKED` / `PARTIAL`** cho tới khi có xác nhận chính thức theo [`OWNER_AND_HARDWARE_CHECKLIST.md`](OWNER_AND_HARDWARE_CHECKLIST.md).

| Nhóm | Tổng | Must | Should | Could | Map |
| --- | --- | --- | --- | --- | --- |
| FEAT | `5/27 (18.5%)` | `0/12 (0.0%)` | `2/10 (20.0%)` | `3/5 (60.0%)` | — |
| FR | `6/33 (18.2%)` | `1/17 (5.9%)` | `2/10 (20.0%)` | `3/5 (60.0%)` | `0/1 (0.0%)` |
| US | `6/29 (20.7%)` | `1/13 (7.7%)` | `2/10 (20.0%)` | `3/5 (60.0%)` | `0/1 (0.0%)` |
| AC | `59/158 (37.3%)` | `26/67 (38.8%)` | `11/30 (36.7%)` | `9/14 (64.3%)` | `13/47 (27.7%)` |

> Lưu ý: Tỷ lệ `COMPLETE` bảo thủ không cộng gộp `PARTIAL` (nơi code + unit/integration test đã chạy xanh nhưng còn thiếu owner gate/physical hardware/audited runtime edge case). Xem chi tiết `PARTIAL` vs `BLOCKED` từng mã bên dưới.

## FEAT

| ID | Phạm vi | Ưu tiên | Kết quả | Truy vết |
| --- | --- | --- | --- | --- |
| FEAT-01 | Nhập nhu cầu chuyến đi | Must | BLOCKED | FR-005, FR-006 (CTA Step 1 đã dock ở `b5d9301`; `AC-111` còn thiết bị thật/TalkBack) |
| FEAT-02 | Danh mục và chi tiết POI kiểm soát | Must | BLOCKED | FR-001 (`G1` bản quyền ảnh & verified fields còn mở) |
| FEAT-03 | Tìm kiếm và lọc catalog | Should | PARTIAL | FR-002 |
| FEAT-04 | Gợi ý khám phá theo sở thích | Should | **COMPLETE** | FR-003 (`b5d9301` implemented, unit+component tested & Release APK verified) |
| FEAT-05 | Lọc POI theo ngân sách | Could | **COMPLETE** | FR-004 (`PR #79` `4834b8f`: `exploreModel.ts`, `mapModel.ts`, `discoveryV5.test.mjs` & APK `b819a70` E2E PASS) |
| FEAT-06 | Tạo lịch bằng AI thật qua backend | Must | PARTIAL | FR-007, FR-008 |
| FEAT-07 | Cá nhân hóa lịch theo sở thích | Should | **PARTIAL** | FR-009 (Technical `30/30 = 100%` PASS trên `b5d9301`; chờ M08/M10/M01 duyệt threshold) |
| FEAT-08 | Sắp lịch theo thời gian/ngân sách/phương tiện | Should | PARTIAL | FR-010 |
| FEAT-09 | Giải thích phạm vi kiểm tra và giới hạn | Must | PARTIAL | FR-012 |
| FEAT-10 | Dự toán tổng chi phí | Must | PARTIAL | FR-014 |
| FEAT-11 | Chi phí theo ngày | Should | PARTIAL | FR-015 |
| FEAT-12 | Chi phí hoạt động và chặng có nguồn | Must | PARTIAL | FR-013 |
| FEAT-13 | Cảnh báo dự toán vượt ngân sách | Should | PARTIAL | FR-016 |
| FEAT-14 | Chỉnh sửa nhiều tên và giờ trong draft | Must | PARTIAL | FR-017, FR-020, FR-021 |
| FEAT-15 | Thêm/xóa cấu trúc hoạt động | Won't | POST_MVP | Hoãn theo scope |
| FEAT-16 | Thay thế một POI | Could | **COMPLETE** | FR-022 (`PR #80` `b819a70`: `poiReplaceModel.ts`, `SC04_DraftEditingView.tsx`, `ReviewConfirmationPanel.tsx` & APK `b819a70` E2E PASS) |
| FEAT-17 | Validation và Confirmation Gate | Must | PARTIAL | FR-018, FR-019 |
| FEAT-18 | Kiểm tra giờ mở cửa | Must | PARTIAL | FR-032 |
| FEAT-19 | Kiểm tra thời gian di chuyển | Should | PARTIAL | FR-011 |
| FEAT-20 | AI tự đề xuất sửa lịch | Won't | POST_MVP | Hoãn theo scope |
| FEAT-21 | Lưu và mở lại chuyến | Must | PARTIAL | FR-023 |
| FEAT-22 | Danh sách nhiều chuyến local | Must | PARTIAL | FR-024 |
| FEAT-23 | Đổi tên chuyến | Should | PARTIAL | FR-026 |
| FEAT-24 | Xóa một chuyến | Should | PARTIAL | FR-027 |
| FEAT-25 | Đọc lịch đã lưu offline | Must | PARTIAL | FR-025 |
| FEAT-26 | Trang chủ dẫn vào luồng giá trị | Could | COMPLETE | FR-028 |
| FEAT-27 | Liên kết bản đồ ngoài | Could | PARTIAL | FR-029 |
| FEAT-28 | Cá nhân chế độ khách | Could | BLOCKED | FR-030 |
| FEAT-29 | Trợ giúp và minh bạch AI/dữ liệu | Should | COMPLETE | FR-031 |

## FR

| ID | Phạm vi | Ưu tiên | Kết quả | Truy vết |
| --- | --- | --- | --- | --- |
| FR-001 | Xem catalog và chi tiết có nguồn | Must | BLOCKED | FEAT-02 · US-001 |
| FR-002 | Tìm và lọc trong catalog | Should | PARTIAL | FEAT-03 · US-002 |
| FR-003 | Gợi ý khám phá theo tag sở thích | Should | **COMPLETE** | FEAT-04 · US-003 (`b5d9301`) |
| FR-004 | Lọc giá POI có đơn vị rõ | Could | **COMPLETE** | FEAT-05 · US-004 (`PR #79`, `4834b8f`) |
| FR-005 | Nhập và kiểm tra nhu cầu chuyến đi | Must | BLOCKED | FEAT-01 · US-005 |
| FR-006 | Nhập tổng ngân sách nhóm và xem bình quân | Must | COMPLETE | FEAT-01 · US-006 |
| FR-007 | Tạo lịch bằng AI thật qua backend | Must | PARTIAL | FEAT-06 · US-007, US-013 |
| FR-008 | Phục hồi generation và xử lý kết quả muộn | Must | PARTIAL | FEAT-06 · US-008 |
| FR-009 | Cá nhân hóa lịch bằng sở thích đã chọn | Should | **PARTIAL** | FEAT-07 · US-009 |
| FR-010 | Sắp lịch có kiểm tra ràng buộc | Should | PARTIAL | FEAT-08 · US-027 |
| FR-011 | Kiểm tra thời gian di chuyển khi đủ điều kiện | Should | PARTIAL | FEAT-19 · US-028 |
| FR-012 | Trình bày Timeline và căn cứ kiểm tra | Must | PARTIAL | FEAT-09 · US-010, US-013 |
| FR-013 | Lập ledger hoạt động và chặng | Must | PARTIAL | FEAT-12 · US-010 |
| FR-014 | Tính dự toán tổng và kết luận ngân sách | Must | PARTIAL | FEAT-10 · US-010 |
| FR-015 | Phân bố dự toán theo ngày | Should | PARTIAL | FEAT-11 · US-011 |
| FR-016 | Phân loại ngân sách nội bộ, không yêu cầu khối cảnh báo mở rộng | Should | PARTIAL | FEAT-13 · US-012 |
| FR-017 | Chỉnh sửa nhiều tên và giờ trong draft | Must | PARTIAL | FEAT-14 · US-014 |
| FR-018 | Kiểm tra draft đúng revision và tập required checks | Must | PARTIAL | FEAT-17 · US-007, US-015 |
| FR-019 | Xác nhận đã xem lại proposal/draft có soft result | Must | PARTIAL | FEAT-17 · US-013, US-016 |
| FR-020 | Review và atomic batch confirmation | Must | PARTIAL | FEAT-14 · US-016 |
| FR-021 | Bỏ draft có xác nhận | Must | PARTIAL | FEAT-14 · US-017 |
| FR-022 | Thay thế POI một-một trong draft | Could | **COMPLETE** | FEAT-16 · US-018 (`PR #80`, `b819a70`) |
| FR-023 | Lưu thủ công đúng record | Must | PARTIAL | FEAT-21 · US-013, US-019 |
| FR-024 | Danh sách và mở đúng chuyến đã lưu | Must | PARTIAL | FEAT-22 · US-019, US-020 |
| FR-025 | Đọc lịch local khi mất mạng | Must | PARTIAL | FEAT-25 · US-020 |
| FR-026 | Đổi tên một chuyến đã lưu | Should | PARTIAL | FEAT-23 · US-021 |
| FR-027 | Xóa một chuyến có xác nhận | Should | PARTIAL | FEAT-24 · US-022 |
| FR-028 | Trang chủ dẫn vào core | Could | COMPLETE | FEAT-26 · US-023 |
| FR-029 | Mở bản đồ ngoài | Could | PARTIAL | FEAT-27 · US-024 |
| FR-030 | Cá nhân chế độ khách và thông tin dữ liệu | Could | BLOCKED | FEAT-28 · US-025 |
| FR-031 | Trợ giúp và giới hạn AI/dự toán | Should | COMPLETE | FEAT-29 · US-026 |
| FR-032 | Kiểm tra giờ mở cửa theo ngày hoạt động | Must | PARTIAL | FEAT-18 · US-007, US-015 |
| FR-033 | Bản đồ nhúng | Map | BLOCKED | Map · US-029 |

## US

| ID | Phạm vi | Ưu tiên | Kết quả | Truy vết |
| --- | --- | --- | --- | --- |
| US-001 | Hiểu địa điểm từ thông tin có nguồn | Must | BLOCKED | FR-001 · `HeritageDetailScreen` · Catalog71 v2 + attribution. Quyền ảnh/verified fields còn mở Gate `G1`. |
| US-002 | Thu hẹp địa điểm bằng tìm kiếm và bộ lọc | Should | PARTIAL | FR-002 · `HeritageExploreScreen` · Tìm và lọc có kết quả, reset, cache tab Explore mượt không loading lại. |
| US-003 | Hiểu vì sao địa điểm phù hợp sở thích | Should | **COMPLETE** | FR-003 · `exploreModel` / `HeritageExploreScreen` · Gợi ý deterministic theo tag catalog, không gán ngầm khi rỗng, cảnh báo thiếu coverage + APK E2E PASS (`b5d9301`). |
| US-004 | Lọc giá địa điểm mà không hiểu sai ngân sách | Could | **COMPLETE** | FR-004 · `PR #79` (`4834b8f`) & APK `b819a70` E2E PASS |
| US-005 | Khai báo chuyến đi hợp lệ | Must | BLOCKED | FR-005 · `validateTripInput` / `HeritagePlannerScreen` · CTA Step 1 đã dock ở `b5d9301`; `AC-111` còn TalkBack nghe thực tế & thiết bị thật. |
| US-006 | Nhập tổng ngân sách cả nhóm | Must | COMPLETE | FR-006 · `HeritagePlannerScreen` · VI-1 tổng nhóm; bỏ basis-switch cũ. |
| US-007 | Nhận lịch AI thật đã được kiểm độc lập | Must | PARTIAL | FR-007, FR-018, FR-032 · `ProposalReviewScreen` · Pilot `36/36` & live APK VI-1 PASS; giữ mở review #37. |
| US-008 | Phục hồi tạo lịch mà không mất nhu cầu | Must | PARTIAL | FR-008 · `GenerationScreen` · Recovery, cancel, stale & `ContentController` `503` code fix (`b68e8ed`). |
| US-009 | Nhận lịch phản ánh sở thích đã chọn | Should | **PARTIAL** | FR-009 · `ProposalReviewScreen` · Pilot `b5d9301` đạt `30/30` (`92.98%`); chờ M08/M10/M01 duyệt threshold. |
| US-010 | Hiểu dự toán khác ngân sách đầu vào | Must | PARTIAL | FR-012, FR-013, FR-014 · `SC03_TimelineView` · `trip-cost-policy.ts`, ledger; `G4` chờ đối soát owner. |
| US-011 | Xem ngày nào dự kiến chi nhiều | Should | PARTIAL | FR-015 · `SC03_TimelineView` · `TripCostSummary`, tổng ngày. |
| US-012 | Hiểu dự toán gọn và giữ điều kiện kiểm tra ngân sách | Should | PARTIAL | FR-016 · `ProposalReviewScreen` · Giữ chặn, không nhồi warning thừa. |
| US-013 | Chấp nhận hoặc lưu proposal soft sau khi đã đọc | Must | PARTIAL | FR-007, FR-012, FR-019, FR-023 · `ProposalReviewScreen` · Ack gate kiểm chứng trực tiếp trên APK. |
| US-014 | Sửa nhiều tên và giờ mà giữ lịch hiện hành | Must | PARTIAL | FR-017 · `SC04_DraftEditingView` · VI-2 chỉnh nháp, giữ current trước Confirm. |
| US-015 | Biết bản sửa có đủ điều kiện xác nhận hay không | Must | PARTIAL | FR-018, FR-032 · `core.ts` · Xung đột cứng chặn Confirm thực tế trên APK; `G5`/review #37 mở. |
| US-016 | Review và xác nhận toàn bộ nhóm thay đổi | Must | PARTIAL | FR-019, FR-020 · `ItineraryModule` · Atomic confirm & ack gate kiểm chứng trên APK. |
| US-017 | Bỏ hoặc tiếp tục bản nháp một cách an toàn | Must | PARTIAL | FR-021 · `ItineraryModule` · Hủy/tiếp tục draft giữ dữ liệu trên APK. |
| US-018 | Thay một điểm dừng với kiểm tra lại | Could | **COMPLETE** | FR-022 · `PR #80` (`b819a70`) & APK `b819a70` E2E PASS |
| US-019 | Lưu rồi tìm lại đúng chuyến trên thiết bị | Must | PARTIAL | FR-023, FR-024 · `SavedItineraryScreen` · Save/update/list `35/35` storage tests + APK cold start; `run-as` `b5d9301` chỉ trên build debuggable. |
| US-020 | Đọc chuyến đã lưu khi mất mạng | Must | PARTIAL | FR-024, FR-025 · `SavedItineraryScreen` · APK cold-start offline + reconnect recovery PASS (`b5d9301`). |
| US-021 | Đặt tên để nhận ra chuyến đã lưu | Should | PARTIAL | FR-026 · `SavedItineraryScreen` · APK đổi tên, trim NFC, `35/35` storage tests PASS. |
| US-022 | Xóa một chuyến có chủ đích | Should | PARTIAL | FR-027 · `SavedItineraryScreen` · Bảo vệ chuyến đang mở + confirm modal + storage guard PASS. |
| US-023 | Tìm điểm bắt đầu từ Trang chủ | Could | COMPLETE | FR-028 · `HeritageHomeScreen` · Home CTA & cache catalog live. |
| US-024 | Mở công cụ bản đồ ngoài cho điểm dừng | Could | PARTIAL | FR-029 · `MapScreen` · Link ứng dụng ngoài & fallback, chưa test Maps thiết bị thật. |
| US-025 | Hiểu dữ liệu ở chế độ khách | Could | BLOCKED | FR-030 · `privacy.tsx` · Privacy guest rõ; `PD-02` vận hành mở. |
| US-026 | Tìm hướng dẫn và giới hạn khi cần | Should | COMPLETE | FR-031 · `help.tsx` · Help/recovery rõ ràng. |
| US-027 | Có lịch được sắp theo ràng buộc có thể giải thích | Should | PARTIAL | FR-010 · `planner-validation.ts` · Giữ ràng buộc không nới. |
| US-028 | Biết thời gian chuyển điểm đã được kiểm đến đâu | Should | PARTIAL | FR-011 · `map/routing` · Dự phòng `10` phút & mode `unknown` giữ chặt. |
| US-029 | Bản đồ, tuyến, GPS và tiện ích | Map | BLOCKED | FR-033 · `MapScreen` · `71` POIs + `186` utilities hiển thị trên APK; emulator timeout GPS fallback hoạt động; thiếu iOS & thiết bị thật. |

## AC

| ID | Phạm vi | Ưu tiên | Kết quả | Truy vết |
| --- | --- | --- | --- | --- |
| AC-001 | Catalog và detail đúng ID, trình bày nội dung gọn | Must | BLOCKED | US-001 · TC-W4-001 (`G1` bản quyền ảnh) |
| AC-002 | Trường thiếu và ảnh lỗi không giả verified | Must | COMPLETE | US-001 · TC-W4-002 |
| AC-003 | Lỗi đọc catalog có phục hồi | Must | COMPLETE | US-001 · TC-W4-003 |
| AC-004 | Query và filter thu hẹp catalog | Should | COMPLETE | US-002 · TC-W4-004 |
| AC-005 | No-results và reset | Should | COMPLETE | US-002 · TC-W4-005 |
| AC-006 | Lỗi tìm giữ điều kiện | Should | NOT_TESTED | US-002 · TC-W4-006 |
| AC-007 | Gợi ý có căn cứ tag | Should | **COMPLETE** | US-003 · TC-W4-007 (`b5d9301`) |
| AC-008 | Sở thích rỗng không mặc định | Should | **COMPLETE** | US-003 · TC-W4-008 (`b5d9301`) |
| AC-009 | Tag thiếu coverage | Should | **COMPLETE** | US-003 · TC-W4-009 (`b5d9301`) |
| AC-010 | Lọc giá cùng đơn vị | Could | **COMPLETE** | US-004 · TC-W4-010 (`PR #79`, `b819a70` APK PASS) |
| AC-011 | Giá unknown không thành rẻ | Could | **COMPLETE** | US-004 · TC-W4-011 (`PR #79`, `b819a70` APK PASS) |
| AC-012 | Thiếu unit không so sai | Could | **COMPLETE** | US-004 · TC-W4-012 (`PR #79`, `b819a70` APK PASS) |
| AC-013 | Gửi nhu cầu đúng phạm vi | Must | COMPLETE | US-005 · TC-W4-013 |
| AC-014 | Chặn thiếu hoặc sai required | Must | COMPLETE | US-005 · TC-W4-014 |
| AC-015 | Biên days và people đã duyệt | Must | COMPLETE | US-005 · TC-W4-015 |
| AC-016 | Optional không tự gán | Must | COMPLETE | US-005 · TC-W4-016 |
| AC-017 | Nhận biết lỗi không chỉ màu | Must | PARTIAL | US-005 · TC-W4-017 |
| AC-018 | Ngày khởi hành và kết thúc | Must | COMPLETE | US-005 · TC-W4-018 |
| AC-019 | Nhập tiền luôn là tổng cả nhóm | Must | COMPLETE | US-006 · TC-W4-019 |
| AC-020 | Không có control chuyển cơ sở ngân sách | Must | COMPLETE | US-006 · TC-W4-020 |
| AC-021 | Bình quân làm tròn không đổi tổng | Must | COMPLETE | US-006 · TC-W4-021 |
| AC-022 | Tổng nhóm và biên số tiền | Must | COMPLETE | US-006 · TC-W4-022 |
| AC-023 | Luồng model thật qua backend | Must | COMPLETE | US-007 · TC-W4-023 |
| AC-024 | Ngoài whitelist bị chặn | Must | PARTIAL | US-007 · TC-W4-024 |
| AC-025 | Sai cấu trúc bị chặn | Must | PARTIAL | US-007 · TC-W4-025 |
| AC-026 | Hard và required unknown không publish sai | Must | PARTIAL | US-007 · TC-W4-026 |
| AC-027 | Không đủ POI hoặc không có lịch phù hợp | Must | PARTIAL | US-007 · TC-W4-027 |
| AC-028 | Mô tả nguồn không là instruction | Must | PARTIAL | US-007 · TC-W4-028 |
| AC-029 | Busy không nhân ý định tạo lịch | Must | COMPLETE | US-008 · TC-W4-029 |
| AC-030 | Retry tối đa một lần tự động | Must | PARTIAL | US-008 · TC-W4-030 |
| AC-031 | Về form giữ input | Must | COMPLETE | US-008 · TC-W4-031 |
| AC-032 | Generation unknown không giả success | Must | PARTIAL | US-008 · TC-W4-032 |
| AC-033 | Response muộn không điều hướng | Must | PARTIAL | US-008 · TC-W4-033 |
| AC-034 | Preference ảnh hưởng có giải thích | Should | PARTIAL | US-009 · TC-W4-034 |
| AC-035 | Không đánh đổi safety cho preference | Should | PARTIAL | US-009 · TC-W4-035 |
| AC-036 | Độ phù hợp sở thích theo ngưỡng PO | Should | **PARTIAL** | US-009 · TC-W4-036 (`30/30 = 100%` PASS trên `b5d9301`, chờ M08/M10/M01 duyệt threshold) |
| AC-037 | Ledger đúng coverage và units | Must | PARTIAL | US-010 · TC-W4-037 |
| AC-038 | Nguồn nội bộ và budget tách estimate | Must | PARTIAL | US-010 · TC-W4-038 |
| AC-039 | High bằng budget thuộc trong dự toán | Must | PARTIAL | US-010 · TC-W4-039 |
| AC-040 | Low vượt budget thuộc vượt | Must | PARTIAL | US-010 · TC-W4-040 |
| AC-041 | Low bằng budget nhưng high lớn hơn | Must | PARTIAL | US-010 · TC-W4-041 |
| AC-042 | Known zero khác unknown và N-A | Must | PARTIAL | US-010 · TC-W4-042 |
| AC-043 | Ngày dẫn xuất từ ledger | Should | COMPLETE | US-011 · TC-W4-043 |
| AC-044 | Ngày thiếu chi phí không tổng đủ | Should | PARTIAL | US-011 · TC-W4-044 |
| AC-045 | Chặng không bị tính hai lần | Should | PARTIAL | US-011 · TC-W4-045 |
| AC-046 | Không yêu cầu khối cảnh báo ngân sách mở rộng | Should | COMPLETE | US-012 · TC-W4-046 |
| AC-047 | Ẩn cảnh báo không override blocker | Should | PARTIAL | US-012 · TC-W4-047 |
| AC-048 | Soft result giữ xác nhận xem lại riêng | Should | PARTIAL | US-012 · TC-W4-048 |
| AC-049 | Proposal khác current và saved | Must | COMPLETE | US-013 · TC-W4-049 |
| AC-050 | Ack riêng rồi user intent chấp nhận/lưu | Must | COMPLETE | US-013 · TC-W4-050 |
| AC-051 | Save không tự là acknowledgment | Must | PARTIAL | US-013 · TC-W4-051 |
| AC-052 | Data hoặc validation đổi vô hiệu ack | Must | PARTIAL | US-013 · TC-W4-052 |
| AC-053 | Ack sai target hoặc blocker không bypass | Must | PARTIAL | US-013 · TC-W4-053 |
| AC-054 | Quay lại sửa hoặc tạo lại an toàn | Must | PARTIAL | US-013 · TC-W4-054 |
| AC-055 | No-soft không bị ép ack hoặc batch | Must | PARTIAL | US-013 · TC-W4-055 |
| AC-056 | Draft sửa nhiều mục riêng current | Must | COMPLETE | US-014 · TC-W4-056 |
| AC-057 | No-op hoặc Sửa tiếp giữ revision | Must | PARTIAL | US-014 · TC-W4-057 |
| AC-058 | Data đổi invalidate check và ack | Must | PARTIAL | US-014 · TC-W4-058 |
| AC-059 | Chỉnh ngoài phạm vi không mutate | Must | PARTIAL | US-014 · TC-W4-059 |
| AC-060 | Check đúng bản không tự apply | Must | COMPLETE | US-015 · TC-W4-060 |
| AC-061 | Giờ đóng verified là hard | Must | PARTIAL | US-015 · TC-W4-061 |
| AC-062 | Giờ required thiếu là unknown | Must | PARTIAL | US-015 · TC-W4-062 |
| AC-063 | Giờ invalid hoặc overlap | Must | PARTIAL | US-015 · TC-W4-063 |
| AC-064 | Check cũ không thay kết quả mới | Must | PARTIAL | US-015 · TC-W4-064 |
| AC-065 | Biên giờ mở cửa và ngoại lệ | Must | PARTIAL | US-015 · TC-W4-065 |
| AC-066 | Diff và atomic Confirm | Must | COMPLETE | US-016 · TC-W4-066 |
| AC-067 | Thiếu ack soft không Confirm | Must | PARTIAL | US-016 · TC-W4-067 |
| AC-068 | Recheck hoặc data mới cần review lại | Must | PARTIAL | US-016 · TC-W4-068 |
| AC-069 | No-soft không cần ack giả | Must | PARTIAL | US-016 · TC-W4-069 |
| AC-070 | Double press không apply hai lần | Must | PARTIAL | US-016 · TC-W4-070 |
| AC-071 | Bỏ draft sau xác nhận | Must | COMPLETE | US-017 · TC-W4-071 |
| AC-072 | Tiếp tục sửa giữ bản nháp | Must | COMPLETE | US-017 · TC-W4-072 |
| AC-073 | Response muộn không hồi sinh draft | Must | PARTIAL | US-017 · TC-W4-073 |
| AC-074 | Replace một-một và review hệ quả | Could | **COMPLETE** | US-018 · TC-W4-074 (`PR #80`, `b819a70` APK PASS) |
| AC-075 | Replace invalidate check | Could | **COMPLETE** | US-018 · TC-W4-075 (`PR #80`, `b819a70` APK PASS) |
| AC-076 | POI mới thiếu required data | Could | **COMPLETE** | US-018 · TC-W4-076 (`PR #80`, `b819a70` APK PASS) |
| AC-077 | Manual save new hoặc update đúng record | Must | COMPLETE | US-019 · TC-W4-077 |
| AC-078 | Write fail giữ dữ liệu để retry | Must | PARTIAL | US-019 · TC-W4-078 |
| AC-079 | Chọn đúng record để mở | Must | COMPLETE | US-019 · TC-W4-079 |
| AC-080 | Empty có đường vào Planner | Must | COMPLETE | US-019 · TC-W4-080 |
| AC-081 | Dữ liệu không tương thích được bảo toàn | Must | PARTIAL | US-019 · TC-W4-081 |
| AC-082 | Concurrent save và race open không nhầm bản | Must | PARTIAL | US-019 · TC-W4-082 |
| AC-083 | Phục hồi đọc danh sách bản lưu hỗn hợp | Must | PARTIAL | US-019 · TC-W4-083 |
| AC-084 | Cold-start offline đúng snapshot | Must | COMPLETE | US-020 · TC-W4-084 |
| AC-085 | Offline không thành AI offline | Must | COMPLETE | US-020 · TC-W4-085 |
| AC-086 | Read lỗi và reconnect không overwrite | Must | PARTIAL | US-020 · TC-W4-086 (Reconnect online recovery PASS trên APK `b5d9301`; read error/0.1 corruption có `35/35` unit + build `inspection` `155a455`) |
| AC-087 | Rename đúng title và record | Should | COMPLETE | US-021 · TC-W4-087 |
| AC-088 | Cancel hoặc write fail giữ title cũ | Should | PARTIAL | US-021 · TC-W4-088 |
| AC-089 | Tên chuyến: bỏ khoảng trắng hai đầu, 1–80 ký tự, cho phép trùng | Should | PARTIAL | US-021 · TC-W4-089 |
| AC-090 | Delete một chuyến sau xác nhận | Should | COMPLETE | US-022 · TC-W4-090 |
| AC-091 | Cancel hoặc delete fail không mất record | Should | PARTIAL | US-022 · TC-W4-091 |
| AC-092 | Xóa chuyến: chặn chuyến đang mở, chuyến khác cần xác nhận | Should | PARTIAL | US-022 · TC-W4-092 |
| AC-093 | Home CTA vào đúng tác vụ | Could | COMPLETE | US-023 · TC-W4-093 |
| AC-094 | Claim đúng môi trường | Could | COMPLETE | US-023 · TC-W4-094 |
| AC-095 | Link map đúng POI nguồn | Could | PARTIAL | US-024 · TC-W4-095 |
| AC-096 | Không mở được vẫn giữ lịch | Could | NOT_TESTED | US-024 · TC-W4-096 |
| AC-097 | Tọa độ unknown không đoán | Could | PARTIAL | US-024 · TC-W4-097 |
| AC-098 | Guest đọc thông tin dữ liệu | Could | COMPLETE | US-025 · TC-W4-098 |
| AC-099 | Privacy copy khớp data flow | Could | PARTIAL | US-025 · TC-W4-099 |
| AC-100 | Lưu trữ bản lưu và log tối thiểu | Could | BLOCKED | US-025 · TC-W4-100 |
| AC-101 | Hướng dẫn khớp luồng thực | Should | COMPLETE | US-026 · TC-W4-101 |
| AC-102 | Core recovery không chờ Help | Should | COMPLETE | US-026 · TC-W4-102 |
| AC-103 | Heuristic giữ constraints | Should | PARTIAL | US-027 · TC-W4-103 |
| AC-104 | Không có nghiệm không nới yêu cầu | Should | PARTIAL | US-027 · TC-W4-104 |
| AC-105 | Thiếu mode không tạo ETA ngầm | Should | PARTIAL | US-027 · TC-W4-105 |
| AC-106 | Kiểm chặng theo mode có nguồn | Should | PARTIAL | US-028 · TC-W4-106 |
| AC-107 | Thiếu chặng hoặc mode không full claim | Should | PARTIAL | US-028 · TC-W4-107 |
| AC-108 | Khoảng chuyển điểm không đủ | Should | PARTIAL | US-028 · TC-W4-108 |
| AC-109 | Dự phòng 10 phút mỗi chặng | Should | PARTIAL | US-028 · TC-W4-109 |
| AC-110 | Chưa kiểm hoặc đang kiểm vẫn chặn Confirm | Must | PARTIAL | US-015 · TC-W4-110 |
| AC-111 | Form dùng minimum và focus theo DS2.1 | Must | BLOCKED | US-005 · TC-W4-111 |
| AC-MAP-001 | Chỉ đặt ghim GPS hợp lệ đúng ID; không sửa dữ liệu gốc | Map | COMPLETE | US-029 |
| AC-MAP-002 | Lọc tên, khu vực, danh mục đồng bộ ghim & danh sách | Map | COMPLETE | US-029 |
| AC-MAP-003 | Chọn điểm đồng bộ & mở đúng POI Detail | Map | COMPLETE | US-029 |
| AC-MAP-004 | Xem map theo đúng nguồn lịch, không tự nhận/lưu | Map | COMPLETE | US-029 |
| AC-MAP-005 | Nhiều ngày: cập nhật ghim không nối xuyên ngày | Map | PARTIAL | US-029 |
| AC-MAP-006 | Thiếu/sai GPS không nối qua điểm thiếu | Map | PARTIAL | US-029 |
| AC-MAP-007 | Lỗi catalog / chưa có chuyến giữ nút thử lại an toàn | Map | PARTIAL | US-029 |
| AC-MAP-008 | Lỗi tile CDN giữ danh sách hoạt động | Map | PARTIAL | US-029 |
| AC-MAP-009 | Nút có tên, chạm 48dp, danh sách thay map | Map | PARTIAL | US-029 |
| AC-MAP-010 | Xem map không mutate generation/draft/confirm/storage | Map | PARTIAL | US-029 |
| AC-MAP-011 | Copyright OpenStreetMap luôn hiển thị | Map | PARTIAL | US-029 |
| AC-MAP-012 | Ngày và màu đồng bộ | Map | COMPLETE | US-029 |
| AC-MAP-013 | Thẻ và chi tiết đúng POI | Map | COMPLETE | US-029 |
| AC-MAP-014 | Phân biệt hai loại giờ | Map | PARTIAL | US-029 |
| AC-MAP-015 | Giá và đơn vị | Map | PARTIAL | US-029 |
| AC-MAP-016 | Ba mức danh sách | Map | COMPLETE | US-029 |
| AC-MAP-017 | Đồng bộ ghim và hàng | Map | COMPLETE | US-029 |
| AC-MAP-018 | Route theo phương tiện | Map | PARTIAL | US-029 |
| AC-MAP-019 | Mở ứng dụng chỉ đường | Map | PARTIAL | US-029 |
| AC-MAP-020 | Dữ liệu thiếu và vé miễn phí | Map | PARTIAL | US-029 |
| AC-MAP-021 | Thiếu GPS và một điểm | Map | PARTIAL | US-029 |
| AC-MAP-022 | Phương tiện chưa hỗ trợ | Map | PARTIAL | US-029 |
| AC-MAP-023 | Chặng không có tuyến | Map | PARTIAL | US-029 |
| AC-MAP-024 | Routing lỗi và retry giới hạn | Map | PARTIAL | US-029 |
| AC-MAP-025 | Phản hồi cũ không ghi đè | Map | PARTIAL | US-029 |
| AC-MAP-026 | Fallback web chỉ đường | Map | PARTIAL | US-029 |
| AC-MAP-027 | Chỉ đường thiếu tọa độ | Map | PARTIAL | US-029 |
| AC-MAP-028 | Trợ năng và chữ lớn | Map | BLOCKED | US-029 |
| AC-MAP-029 | Không sửa lịch và validation | Map | PARTIAL | US-029 |
| AC-MAP-030 | Dữ liệu gửi ngoài | Map | PARTIAL | US-029 |
| AC-MAP-031 | Attribution và thông tin ước tính | Map | PARTIAL | US-029 |
| AC-MAP-032 | Map vừa mở chưa đọc GPS, nút chạm 48dp | Map | COMPLETE | US-029 |
| AC-MAP-033 | Có quyền và fix hợp lệ tới vị trí | Map | COMPLETE | US-029 |
| AC-MAP-034 | Quyền GPS bị từ chối không tạo marker giả | Map | COMPLETE | US-029 |
| AC-MAP-035 | Quyền bị chặn mở Settings quay lại không tự đọc | Map | NOT_TESTED | US-029 |
| AC-MAP-036 | Dịch vụ vị trí tắt có lý do | Map | PARTIAL | US-029 |
| AC-MAP-037 | GPS không phản hồi giữ thông báo thử lại & danh sách | Map | PARTIAL | US-029 (`Lấy vị trí quá lâu...` xác minh trên `Pixel_8a_QA`) |
| AC-MAP-038 | Rời Map / nền không nhận fix muộn | Map | PARTIAL | US-029 |
| AC-MAP-039 | Chỉ quyền foreground, không lưu/gửi fix | Map | PARTIAL | US-029 |
| AC-MAP-040 | Web insecure/unsupported geolocation không crash | Map | PARTIAL | US-029 |
| AC-MAP-041 | Pan / lấy lại / Xóa vị trí | Map | NOT_TESTED | US-029 |
| AC-MAP-042 | Đối chiếu 189 features, 186 hiển thị / 3 review | Map | COMPLETE | US-029 |
| AC-MAP-043 | Tab Tiện ích đồng bộ ghim/danh sách | Map | COMPLETE | US-029 |
| AC-MAP-044 | Thẻ tiện ích mở chỉ đường đúng nguồn | Map | PARTIAL | US-029 |
| AC-MAP-045 | Thiếu tên/giờ/phone không bịa cấp cứu | Map | PARTIAL | US-029 |
| AC-MAP-046 | Import lại idempotent không nhân bản | Map | PARTIAL | US-029 |
| AC-MAP-047 | Catalog API lỗi vẫn giữ tiện ích local | Map | PARTIAL | US-029 |

## Ngoài MVP (`POST_MVP` — không tự triển khai/tích hợp)

- `POST_MVP` · `FR-034..037`, `US-030..036`, `AC-112..122` (Đăng ký/đăng nhập, Hồ sơ cá nhân, Đồng bộ MySQL, Trợ lý AI Chatbot). Nhánh `feat/social-sign-in` được bảo toàn an toàn ở `stash@{0}` tại repo chính.
