---
status: draft
reviewer: M08 — AI Experience Review
date: 2026-11-20
scope: Day 1 — Mock scenarios & AI copy review
execution_authorized: false
---

# M08 — AI Experience Review · Day 1

## Căn cứ và phạm vi

Nguồn đọc theo thứ tự yêu cầu: AGENTS.md → `docs/product/ai-context.md` → `docs/product/decision-log.md` (D05, D06, D09, D13) → `docs/planning/week-02-plan.md` → `docs/design/design-system.md` (bốn contracts v0.1).

> **Tên file thật đã xác minh tại thời điểm review (2026-11-20):**
> - Kế hoạch Tuần 2: `docs/planning/week-02-plan.md`
> - Design System + bốn contracts (Tokens, Components, Screens, Mock Schema): `docs/design/design-system.md`
> - Không có file contract riêng lẻ nào ngoài `docs/design/design-system.md`; bảng ánh xạ file cũ → section mới xem cuối `week-02-plan.md` (mục "Ánh xạ tinh gọn 10 → 3")

Phạm vi review: mock scenarios, AI copy draft, trạng thái loading/error/unknown, và quy tắc "chưa xác nhận không áp dụng" (D09/D13) dựa trên tài liệu hiện có. **Không có fixture thật, không có source UI hoàn chỉnh để chạy** — đây là review tài liệu và code khung foundation, không phải QA runtime.

Mọi mục chưa đủ bằng chứng được ghi **TBD**. Không gán PASS cho bất kỳ mục nào. Không tự chốt OQ-03a/03b.

---

## Điểm lệch hiệu trạng thái Expo (ghi nhận, không tự sửa)

| Vị trí | Nội dung lệch | Ghi nhận |
|--------|--------------|----------|
| `docs/planning/week-02-plan.md` → mục Baseline (dòng 27) | Ghi: *"apps/mobile chỉ có README.md và AGENTS.md; chưa có ứng dụng Expo"* (HEAD f6609dd) | Thực tế: commit **fe24f9b** (19/11/2026, 10:27 +07) đã tạo toàn bộ nền Expo Router gồm `app.json`, `package.json`, `src/app/_layout.tsx`, `src/app/index.tsx`, `src/theme/index.ts`, `src/components/ui/Screen.tsx`, `src/features/foundation/FoundationScreen.tsx` và cập nhật `pnpm-lock.yaml` (+5 617 dòng). Tài liệu Tuần 2 soạn ở HEAD f6609dd, nhưng commit fe24f9b xuất hiện **sau** lần viết baseline. Lệch này chưa được phản ánh lại trong file kế hoạch. |
| `apps/mobile/AGENTS.md` dòng 6 | Ghi: *"No application has been initialized."* | Không còn chính xác sau fe24f9b. AGENTS.md chưa được cập nhật theo thực trạng. |
| `docs/design/design-system.md` → mục Component Contracts Gate v0.1 (dòng 87) | Ghi: *"Chưa có source, runtime hoặc PASS"* | Có source code khung tại `FoundationScreen.tsx`, `Screen.tsx`, `theme/index.ts`; tuy nhiên các file này **không triển khai contract v0.1** (chưa có SC-01–06, chưa có component props/states). Gate statement vẫn thực chất đúng về nội dung sản phẩm, nhưng cần phân biệt rõ: có code khung kỹ thuật, chưa có UI sản phẩm. Cách kiểm tra lại: M09 đối chiếu gate checklist dòng 87 với các file đã tồn tại trong commit fe24f9b. |

> **Hành động:** Ghi nhận để M01/M09 đối chiếu và cập nhật tài liệu kế hoạch. M08 không tự sửa file nào.

---

## Bảng review chính — Mock scenarios & AI copy

> **Quy ước cột:**
> - **Vị trí**: file + mục/section cụ thể
> - **Vấn đề**: mô tả hiện tượng hoặc rủi ro
> - **Lý do / căn cứ D**: quyết định hoặc nguyên tắc bị ảnh hưởng
> - **Cách kiểm tra lại**: bước xác minh cụ thể, không tự làm thay

### Nhóm R1 — Mock bị mô tả như AI thật hoặc dữ liệu đã xác minh

| # | Vị trí | Vấn đề | Lý do / căn cứ | Cách kiểm tra lại |
|---|--------|--------|---------------|-------------------|
| R1-01 | `docs/design/design-system.md` → Mock Data Schema v0.1 → `POI.evidence` (dòng 145) | Field `evidence` có giá trị `mock / verified / unknown`; schema định nghĩa *"chỉ verified khi có bằng chứng thật, không tự điền checkedAt"*, nhưng không có cơ chế nào ngăn fixture demo tự gán `verified` cho POI chưa được nhóm kiểm chứng thật | D05: POI do nhóm xác minh; "ưu tiên miễn phí" không là cam kết đủ dữ liệu | Khi M02 tạo fixture: kiểm tra từng POI có `evidence.status = verified` → phải có `source URL` thật và `checkedAt` không phải timestamp synthetic. POI chưa xác minh phải để `unknown` hoặc `mock`, không dùng `verified`. |
| R1-02 | `docs/design/design-system.md` → Mock Data Schema v0.1 → `Activity.priceEstimate` (dòng 148) | Comment *"estimate không là availability hay giá mua thật"* nhưng không có nhãn hiển thị bắt buộc trong UI copy. Người dùng thấy con số giá mà không biết đó là minh họa | D05: nhóm xác minh POI; D06: khả thi trước phù hợp | UI copy của SC-02/SC-03 phải có nhãn rõ ràng (ví dụ: "Giá tham khảo – chưa xác minh" hoặc tương đương tiếng Việt). M02 cần kiểm tra từng màn hình hiển thị giá có nhãn này. |
| R1-03 | `docs/design/design-system.md` → Mock Data Schema v0.1 → `Activity.start/end/travelEstimate` (dòng 148) | Trường giờ được thiết kế nhưng không có nhãn trạng thái xác minh riêng (khác `POI.evidence`). Giờ mở cửa/đóng cửa POI mock có thể bị hiển thị như dữ liệu thực | D05: nguồn dữ liệu chưa chốt; OQ-05/06 chưa đóng | M02 xác nhận fixture giờ có nhãn `mock` hoặc `TBD`. Nếu UI render `Activity.start`, M07 đảm bảo có disclaimer đi kèm (không phải chỉ ẩn trong data model). |
| R1-04 | `docs/design/design-system.md` → Screen Contracts v0.1 → SC-02 Mock Generation (dòng 102) | SC-02 mô tả *"mock result hoặc mock error"* nhưng copy placeholder cho màn hình loading chưa được đặc tả. Nếu copy mặc định của Expo/developer viết như "Đang tạo lịch trình tốt nhất cho bạn với AI…" thì ngụ ý AI thật đang xử lý | D05: prototype chỉ dùng mock AI; D06: không gọi backend | Copy loading SC-02 phải không dùng ngôn ngữ khẳng định AI đang xử lý thật. M02 đề xuất bản copy; M08 review trước khi vào code. Hiện chưa có copy cụ thể → **TBD**. |
| R1-05 | `docs/design/design-system.md` → Component Contracts v0.1 → `LoadingIndicator` (dòng 68) | Props có `optional progress`; comment: *"không bịa phần trăm tiến độ"*. Nếu progress được render với giá trị bịa (ví dụ: animated 0→99%), người dùng nghĩ AI đang thực tế chạy | D06: mock-only prototype | Xác nhận component `LoadingIndicator` khi `progress` không được cung cấp từ mock data, không tự animate giá trị giả. Cần spec rõ trong Component Contracts: `progress` phải là `undefined` hoặc giá trị thật từ fixture, không phải animation placeholder. → **TBD** chờ M05 cập nhật. |

---

### Nhóm R2 — Trạng thái loading/error/unknown hiển thị thành công giả

| # | Vị trí | Vấn đề | Lý do / căn cứ | Cách kiểm tra lại |
|---|--------|--------|---------------|-------------------|
| R2-01 | `docs/design/design-system.md` → Component Contracts v0.1 → `FeedbackBanner` (dòng 67) | States gồm `error/warning/success/unknown`; quy tắc *"unknown không dùng success style"*. Tuy nhiên không có spec về copy text mặc định cho `unknown` — nguy cơ developer viết copy mơ hồ hoặc dùng icon success màu xanh với state `unknown` | D06: ưu tiên khả thi, không hiển thị thành công giả | M05 khi implement `FeedbackBanner`: spec rõ `unknown` dùng style nào (neutral/warning?), copy mẫu phải không ngụ ý đã thành công. M08 review copy trước merge. |
| R2-02 | `docs/design/design-system.md` → Screen Contracts v0.1 → SC-02 Mock Generation (dòng 102) | Trạng thái `unknown` được liệt kê nhưng không có mô tả UX: người dùng thấy gì khi kết quả generation là `unknown`? Không có hướng dẫn retry/back | D05: thiếu POI/dữ liệu giữ `unknown`, không báo verified | M03 bổ sung vào SC-02: state `unknown` phải có copy giải thích rõ (không phải spinner vô tận hoặc màn hình trắng) và action rõ ràng (back/retry). → **TBD** chờ M03. |
| R2-03 | `docs/design/design-system.md` → Mock Data Schema v0.1 → `MockCheck.status` (dòng 150) | `ready` được dùng trong MockCheck và comment ghi *"ready không tự nghĩa thực tế khả thi"*. UI copy có thể dùng ngôn ngữ "Lịch trình đã sẵn sàng" gây nhầm là AI đã kiểm tra thực tế khả thi | D06: khả thi là ưu tiên số 1; D09/D13: người dùng phải hiểu đây là kiểm tra mock | Copy SC-05 khi hiển thị `MockCheck.status = ready` không được dùng "khả thi", "đã kiểm tra" hoặc từ ngữ tương tự. Dùng "Đã kiểm tra xung đột (dữ liệu mẫu)" hoặc tương đương rõ ràng. M02/M08 soạn và review copy cụ thể. → **TBD** chờ fixture và copy draft. |
| R2-04 | `docs/design/design-system.md` → Screen Contracts v0.1 → SC-02 Mock Generation (dòng 102) | Khi SC-02 gặp `error`, hành vi retry/cancel/back được ghi *"retry/cancel/back behavior TBD, không gọi backend"* — chưa được đặc tả. Nếu không có action nào, người dùng bị kẹt tại màn hình loading/error | D03: MVP flow nhập → sinh → sửa; D06: trạng thái lỗi phải rõ | M03 bổ sung state error cho SC-02 với action tối thiểu (ít nhất "Quay lại" về SC-01). Đây là dependency của M07. → **TBD** chờ OQ-03 và M03. |
| R2-05 | `docs/design/design-system.md` → Screen Contracts v0.1 → SC-03 Timeline (dòng 103) | SC-03 Timeline có state *"no-result/unknown nếu fixture có"* — chỉ có khi fixture cung cấp. Chưa có fixture nào xác nhận scenario empty timeline. Người dùng có thể thấy màn hình trắng nếu không có state empty được implement | D03: luồng lập lịch phải hoàn chỉnh | Khi M02 tạo fixture, phải bao gồm scenario empty/no-result. M07 phải implement state `no-result` cho SC-03 với copy giải thích, không để màn hình trắng. → **TBD** chờ fixture set. |
| R2-06 | `apps/mobile/src/features/foundation/FoundationScreen.tsx` (dòng 9–11) | Text: *"Nền tảng ứng dụng đã sẵn sàng để phát triển."* và *"Luồng lập lịch trình và các tính năng sản phẩm chưa được triển khai."* — đây là copy kỹ thuật, không phải AI copy sản phẩm, và đã có disclaimer. Không phải vấn đề AI copy. | Ghi nhận tích cực: code khung đã nêu rõ chưa có tính năng. | Giữ disclaimer khi thay thế bằng màn hình sản phẩm thật; không xóa mà quên thêm nhãn mock tương đương. |

---

### Nhóm R3 — Quy tắc "chưa xác nhận không áp dụng" (D09/D13)

| # | Vị trí | Vấn đề | Lý do / căn cứ | Cách kiểm tra lại |
|---|--------|--------|---------------|-------------------|
| R3-01 | `docs/design/design-system.md` → Component Contracts v0.1 → `ReviewConfirmationPanel` → `canConfirm` (dòng 69, 77) | `canConfirm` được ghi *"phụ thuộc review result và policy đã chốt; không hardcode allow/block conflict từ draft này"*. Nếu `canConfirm` bị hardcode `true` trong mock để demo chạy được, người dùng confirm mà không thấy conflict — vi phạm D09 | D09: chỉ đề xuất, người dùng xác nhận mới áp dụng; D13: kiểm tra ràng buộc và hiện hệ quả trước xác nhận | Nguồn của `canConfirm` cần M09/PO xác nhận; phụ thuộc OQ-03a/03b, chưa chốt. Fixture phải có scenario conflict để kiểm tra path này. M08 xác nhận trong QA-W2-02. |
| R3-02 | `docs/design/design-system.md` → Screen Contracts v0.1 → Flow draft (dòng 110) | Flow ghi *"Reject không đổi committed"* nhưng copy button "Từ chối" / "Hủy" / "Bỏ qua" chưa được đặc tả. Nếu copy không rõ ràng, người dùng có thể không hiểu action nào làm gì với draft | D09: khi từ chối, đề xuất không được áp dụng | M02 đặc tả copy cho nút Confirm và Reject trong SC-05. Copy phải phân biệt rõ: Confirm = áp dụng cả nhóm thay đổi; Reject = giữ lịch hiện hành, [giữ hay bỏ draft TBD OQ-04b]. M08 review copy trước code. |
| R3-03 | `docs/design/design-system.md` → Screen Contracts v0.1 → SC-04 Draft Editing (dòng 104) | SC-04 ghi *"discard behavior TBD"* — khi người dùng thoát SC-04 mà không confirm/reject, draft bị giữ hay bỏ? Chưa có policy. Nếu draft tự mất, người dùng mất công chỉnh sửa. Nếu draft tự lưu vào lịch hiện hành, vi phạm D13 | D13: sửa nhiều mục trên bản nháp, chưa xác nhận không áp dụng | Phụ thuộc OQ-04b (lưu draft riêng?). M03 cần đặc tả rõ state này trong SC-04 khi OQ-04b được PO chọn. → **TBD** chờ OQ-04b. |
| R3-04 | `docs/design/design-system.md` → Component Contracts v0.1 → `TimelineCard` → `interactionMode` và `onEditRequested` (dòng 65) | `TimelineCard` ở view mode không có event; ở draft mode có `onEditRequested` *"nếu được duyệt"*. Nếu draft mode tự trigger `onEditRequested` và parent tự apply thay đổi vào committed (không qua SC-05), vi phạm D09/D13 | D09/D13: committed chỉ được cập nhật sau confirm batch qua SC-05 | M07 xác nhận `TimelineCard` trong draft mode chỉ phát `onEditRequested` → parent đưa vào Draft store, không tự cập nhật `Itinerary.days`. Cần trace trong code review. → **TBD** chờ implementation và M09 review. |
| R3-05 | `docs/design/design-system.md` → Screen Contracts v0.1 → Invariants (dòng 97) + SC-05 (dòng 105) | Invariant được ghi nhưng không có trường hợp kiểm tra cụ thể nào trong Screen Contract đặc tả: *"nếu người dùng navigate ra ngoài SC-05 trước khi confirm, committed có đổi không?"* | D13: chưa xác nhận không áp dụng | M03 bổ sung vào SC-05: navigation guard hoặc spec rõ ràng: rời SC-05 mà không confirm = không áp dụng. QA-W2-03 bao phủ case này (đã có trong QA matrix) nhưng expected vẫn TBD. M10 không được test cho đến khi expected được PO xác nhận. |

---

### Nhóm R4 — Các mục khác cần làm rõ

| # | Vị trí | Vấn đề | Lý do / căn cứ | Cách kiểm tra lại |
|---|--------|--------|---------------|-------------------|
| R4-01 | `docs/design/design-system.md` → Design Tokens Contract v0.1 → `color.feedback.error/warning/success/onFeedback` (dòng 28) | Ghi *"phải có text/icon bổ sung, không chỉ màu"* — đây là yêu cầu a11y đúng, nhưng spec chưa đề cập icon set nào sẽ dùng và source icon cho warning/error. Prototype có thể ra mà không có icon, chỉ dùng màu | WCAG 2.2 là nguồn tham chiếu bên ngoài repo (không phải yêu cầu đã duyệt của dự án); nguyên tắc "không phân biệt thông tin chỉ bằng màu" cũng được `mobile-uiux-pro-max` dẫn chiếu. Quy tắc a11y chưa được PO approve riêng cho dự án này | M04 khi khóa Token Contract cần chỉ định icon pairing hoặc text prefix tối thiểu cho mỗi feedback state. M05 phải enforce trong `FeedbackBanner`. |
| R4-02 | `docs/design/design-system.md` → Mock Data Schema v0.1 → `LocalRecord.savedAt` (dòng 152) | Ghi *"timestamp demo phải ghi synthetic"* — rủi ro: nếu developer dùng `Date.now()` trong fixture thay vì một timestamp cố định, mỗi lần chạy có timestamp khác nhau, không tái hiện được lỗi | QA reproducibility | M02 xác nhận fixture `LocalRecord.savedAt` là giá trị ISO 8601 cố định (ví dụ minh họa, không phải giá trị đã duyệt: `"2026-11-19T10:00:00+07:00"`), không phải generated tại runtime. M09 kiểm tra khi review fixture. |
| R4-03 | `docs/design/design-system.md` → Mock Data Schema v0.1 → `MockGeneration.scenarioId` (dòng 151) | Ghi *"Scenario chọn rõ để test, không ngẫu nhiên làm mất khả năng tái hiện"* — đúng nguyên tắc. Nhưng chưa có danh sách `scenarioId` cụ thể nào được định nghĩa (fixture set chưa được tạo) | QA traceability; không thể map QA case vào scenario cụ thể | M02 cần tạo danh sách tối thiểu 5 scenario IDs tương ứng QA-W2-01 đến QA-W2-05 trước khi M07 code SC-02/SC-04. → **TBD** chờ fixture set. |
| R4-04 | `docs/planning/week-02-plan.md` → 20 task Day 1 và Day 2 → W2-08-D1 (dòng 174) | Task M08 Day 1 yêu cầu *"Mock scenarios → AI copy/uncertainty review"* nhưng **fixture thực tế chưa được tạo** (fixture set là "cần chuẩn bị, chưa được tạo" theo `docs/design/design-system.md` dòng 154). Review này (m08-day1.md) dựa trên contract draft, không phải fixture thật. | W2-08-D1 dependency: M02 cung cấp scenario/fixture trước M08 review copy | M02 cần hoàn thành fixture draft (ít nhất schema v0.1 với giá trị mẫu) trước khi M08 có thể review copy cụ thể. File review hiện tại chỉ review structural/policy risk, chưa phải content review đầy đủ. |

---

## Tóm tắt blockers và dependency cho M02/M03

| Mục cần hành động | Owner | Phụ thuộc |
|-------------------|-------|-----------|
| Soạn AI copy cho SC-02 loading state (R1-04) | M02 | Trước khi M07 code loading UI |
| Soạn copy phân biệt Confirm vs Reject (R3-02) | M02 | Trước khi M07 code SC-05 |
| Tạo fixture set với ít nhất 5 scenario IDs (R4-03) | M02 | Trước khi M08 review copy thật |
| Bổ sung state `unknown` UX cho SC-02 (R2-02) | M03 | Trước M07 implementation |
| Bổ sung state `error` action tối thiểu cho SC-02 (R2-04) | M03 | Trước M07 implementation; chờ OQ-03 |
| Đặc tả `discard behavior` SC-04 (R3-03) | M03 | Chờ OQ-04b |
| Spec navigation guard SC-05 (R3-05) | M03 | Trước M07; QA-W2-03 expected TBD |

---

## Điểm chưa đủ bằng chứng để kết luận (TBD)

- **OQ-03a/03b**: Chính sách hard/soft conflict chưa chốt → không tự suy ra `canConfirm` behavior. Không tự đóng OQ này.
- **Copy cụ thể**: Toàn bộ UI copy (tiếng Việt) cho SC-01–06 chưa tồn tại trong tài liệu. Không thể xác nhận hay bác bỏ copy cụ thể.
- **Fixture values**: Giá/giờ/tên POI cụ thể trong fixture chưa được tạo. Không thể kiểm tra nhãn mock/verified thực tế.
- **Runtime behavior**: Không có app chạy được để kiểm tra; FoundationScreen.tsx là khung kỹ thuật, chưa có màn hình sản phẩm.

---

## Ghi chú phương pháp

Review này dựa hoàn toàn vào tài liệu và mã nguồn khung foundation. Không có mock data fixture thật, không có app runtime và không có người dùng thử nghiệm. Các phát hiện là **rủi ro tiềm ẩn** dựa trên gap giữa contract draft và quy tắc D05/D06/D09/D13 — không phải lỗi đã xác nhận trong runtime.

Bước tiếp theo của M08: sau khi M02 cung cấp fixture v0.1 và copy draft, thực hiện review nội dung thật (W2-08-D2) và đối chiếu với QA-W2-02/W2-03/W2-04.

---

## Nhật ký chỉnh sửa (cập nhật 2026-11-20)

### (a) Các mục đã sửa

| Mục | Nội dung thay đổi |
|-----|------------------|
| Phần "Căn cứ và phạm vi" | Thêm khung ghi rõ tên file thật đã xác minh: `docs/planning/week-02-plan.md` và `docs/design/design-system.md`; bổ sung chú thích về bảng ánh xạ file cũ → section mới. |
| Bảng "Điểm lệch Expo" hàng 1 | Bổ sung "(dòng 27)" vào vị trí baseline trong `week-02-plan.md`. |
| Bảng "Điểm lệch Expo" hàng 3 | Bổ sung "(dòng 87)" và cột "Cách kiểm tra lại" vào mục Gate v0.1. |
| R1-01 đến R1-05 | Thay `design-system.md` → đường dẫn đầy đủ `docs/design/design-system.md` + tên section + số dòng. Cập nhật chính xác trích dẫn từ dòng thực trong file (R1-01: *"chỉ verified khi có bằng chứng thật, không tự điền checkedAt"*). |
| R2-01 đến R2-05 | Thay `design-system.md` → đường dẫn đầy đủ + tên section + số dòng. R2-03: nguồn trích dẫn `MockCheck.ready` đã sửa thành đúng section Mock Data Schema dòng 150 (không phải SC-04/SC-05). |
| R2-06 | Bổ sung số dòng `(dòng 9–11)` vào vị trí `FoundationScreen.tsx`. |
| R3-01 | Bổ sung số dòng (69, 77). **Sửa câu "phải lấy từ MockCheck.status"** thành: *"Nguồn của `canConfirm` cần M09/PO xác nhận; phụ thuộc OQ-03a/03b, chưa chốt."* |
| R3-02 | Sửa vị trí: trích dẫn "Reject không đổi committed" nằm ở **Flow draft dòng 110**, không phải trong bảng SC-04/SC-05 (R3-02 cũ ghi sai section). |
| R3-03 | Bổ sung số dòng (104) vào vị trí SC-04. |
| R3-04 | Bổ sung số dòng (65) và ghi rõ cả `interactionMode` lẫn `onEditRequested` trong cùng dòng. |
| R3-05 | Bổ sung số dòng (97 và 105) cho Invariants và SC-05. |
| R4-01 | Bổ sung số dòng (28). Ghi rõ WCAG 2.2 là **nguồn tham chiếu bên ngoài repo**, không phải yêu cầu đã duyệt của dự án. |
| R4-02 | Bổ sung số dòng (152). Thêm chữ **"ví dụ minh họa, không phải giá trị đã duyệt"** trước timestamp mẫu. |
| R4-03 | Bổ sung số dòng (151). Sửa trích dẫn theo đúng nguyên văn trong file: *"Scenario chọn rõ để test, không ngẫu nhiên làm mất khả năng tái hiện"*. |
| R4-04 | Bổ sung số dòng (174) cho `week-02-plan.md` và bổ sung cross-reference dòng 154 `design-system.md` cho cụm "fixture set chưa được tạo". |

### (b) Các mục đã xóa và lý do

Không có mục nào bị xóa trong lần sửa này. Tất cả trích dẫn đã được xác minh có mặt trong file nguồn thật với nghĩa tương đương hoặc đã được sửa cho đúng vị trí/section.

### (c) Các mục không xác minh được hoàn toàn

| Mục | Lý do chưa xác minh đầy đủ |
|-----|---------------------------|
| R2-03 — vị trí "MockCheck.ready" trong SC-04/SC-05 | `MockCheck.status` nằm trong Mock Data Schema (dòng 150), không trong bảng SC-04/SC-05. SC-05 (dòng 105) chỉ dùng `canConfirm TBD OQ-03`. Review đã sửa vị trí sang đúng section Mock Schema. Rủi ro copy vẫn còn thực nhưng nguồn chính xác hơn. |
| R3-02 — "Reject không đổi committed" trong SC-04/SC-05 | Cụm này nằm ở **dòng 110, section Flow draft**, không phải trong bảng SC-04 hay SC-05. Đây là điểm vị trí sai trong review gốc; đã sửa. |
| Toàn bộ UI copy tiếng Việt (R1-04, R2-02, R2-03, R3-02) | Copy chưa tồn tại trong bất kỳ file tài liệu nào. Không thể xác minh hay bác bỏ nội dung copy cụ thể; các mục này là rủi ro dự phòng, ghi **TBD** đúng quy tắc. |
