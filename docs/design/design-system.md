---
status: draft
version: "0.3"
updated: 2026-11-20
changelog: "v0.3 — Cập nhật Screen Contracts v0.3 theo góp ý review M08 và M01: chuẩn hóa nhãn SC-03 'Lịch trình mẫu (Ic)' (không dùng 'Lịch chính thức'), SC-02 đổi thông báo 'Đã tạo lịch trình mẫu thành công' (Mock Engine), bổ sung R2-02 (Unknown State) và R3-05 (Navigation Guard) là đề xuất hành vi UX mới chờ PO duyệt (M09 review kỹ thuật không thay thế duyệt sản phẩm), SC-04 đổi Ideal State thành 'Bản nháp đang được chỉnh sửa', SC-05 tách biệt Loading và Result state; đổi tên D-OQ-05..08 để tránh trùng namespace; dẫn chiếu đúng OQ-01–04 từ docs/research/open-questions.md; giữ đọc lịch local khi mất mạng là Pending PO Decision OQ-04; các Component Contracts và Tokens giữ draft v0.1 PENDING."
---

# AI Travel — Design System & Contracts v0.3

Bốn section dưới là nguồn chính duy nhất cho interfaces Tuần 2; không phải code hoặc phê duyệt sản phẩm. [Kế hoạch/OQ/gate](../planning/week-02-plan.md) quản lý quyết định chờ; [Agent Guide](../planning/agent-guide.md) quản lý phương án kỹ thuật. Toàn bộ file ở phiên bản v0.3; mỗi contract bên trong vẫn là draft (Tokens v0.1, Components v0.1, Screen Contracts v0.3, Mock Schema v0.1), review/sign-off PENDING, giá trị chưa chọn giữ TBD.

<a id="tokens"></a>

## Design Tokens Contract v0.1

Owner M04; consumer M05/M06/M07; technical review M09; visual/product review M01. Đây là draft interface để review, chưa là theme approved hoặc source code. M01 đã chấp nhận tài liệu draft Day 1–2 của M04 (20/11/2026); phạm vi chấp nhận hiện tại chỉ là tài liệu draft, chưa duyệt palette/font hay toàn bộ giá trị token. M01 sẽ phản hồi T-02/T-03/T-04.

Nguồn: [D03/D10/D11](../product/decision-log.md), [baseline](../planning/week-02-plan.md#baseline), [token reference của skill](../../.agents/skills/mobile-uiux-pro-max/design-system/token-spec.md).

Trạng thái giá trị: **Proposed** = M04 đề xuất, M01 chưa chọn/duyệt; **TBD** = chưa có giá trị. Cả hai đều chưa được dùng như token hợp lệ trong code.

### Shape và phạm vi đề xuất

Một theme trong prototype; đề xuất primitive → semantic → component. Component chỉ tham chiếu semantic/component alias, không dùng giá trị rải rác. Quy tắc này là đề xuất kỹ thuật để M01/M09 review, không đổi quyết định sản phẩm. Không cài token generator hoặc tạo JSON/TypeScript trong nhiệm vụ này. Truy cập trong code đề xuất dạng chấm (`theme.color.border.error`); dạng tên kebab-case của M05 chờ xác nhận (T-01).

| Namespace / ví dụ token | Type đề xuất | Consumer | Giá trị / tình trạng |
| --- | --- | --- | --- |
| color.surface.canvas/default/raised | color | Screen/Card/Panel | Proposed: trắng `#FFFFFF`; raised kèm elevation.card; chờ M01 chọn hướng visual (T-02) |
| color.text.primary/secondary/inverse/link | color | Typography/Input/Button | Proposed: `#17202A` / `#414D5C` / `#FFFFFF` / chàm `#2B3F7A` |
| color.action.primary/primaryPressed/onPrimary | color | Button/Choice | Proposed: chàm `#2B3F7A` / `#1E2E63` / `#FFFFFF` |
| color.action.disabled/onDisabled | color | Button/Choice | Proposed: `#E6E2D9` / `#5B6674` |
| color.action.selectedSurface/selectedText | color | AppChip/Choice được chọn | Proposed: `#E4E9F7` / `#1E2E63` |
| color.border.default/subtle/error/focus | color | Input/Choice/Card/Timeline | Proposed: `#857D70` / `#E6E2D9` / `#B3261E` / `#1F6FB5`; `subtle` chỉ là đường kẻ trang trí, không mang nghĩa một mình |
| color.feedback.error/warning/success/info (+ onX, XSurface) | color | Banner/Validation/Review | Proposed (chữ trên nền): error `#8C1D18`/`#FDECEA` (viền/nhấn `#B3261E`), warning `#6B4300`/`#FFF1D0`, success `#14532D`/`#E6F4EA`, info `#1D4E6B`/`#E6F0F5`; phải có text/icon bổ sung, không chỉ màu |
| color.diff.removed/removedSurface | color | M07 SC-04/05 (bản cũ) | Proposed: `#8C1D18` / `#FDECEA`; kèm nhãn "Cũ" + gạch ngang |
| color.diff.added/addedSurface | color | M07 SC-04/05 (bản mới) | Proposed: `#14532D` / `#E6F4EA`; kèm nhãn "Mới" |
| color.evidence.verified/mock/unknown/pending/unverified/conflict (+ XSurface) | color | M07 SC-03/04/05, M05 FeedbackBanner | Proposed, dùng lại alias feedback: verified→success; mock, unknown→info; pending, unverified→warning; conflict→error. Phải có text/icon; unknown không dùng style success |
| typography.title/day/body/label/time/caption | font family, size/line height, weight | Mọi text | Proposed: font hệ thống (T-03); 28/36 w700, 22/28 w600, 16/24 w400, 14/20 w600, 14/20 w600, 12/16 w400 (không dưới 12); tabular numbers cho `time` chờ M09 |
| spacing.xs/sm/md/lg/xl | dimension | Layout/components | Proposed: 4/8/16/24/32 (T-04) |
| radius.control/card/panel/pill | dimension | Input/Card/Panel/Chip | Proposed: 12/16/20/999 (T-04) |
| elevation.card/overlay | shadow/elevation | Card/Panel | Platform mapping TBD (M09, T-05), không ép giống tuyệt đối iOS/Android |
| layout.screenInset/contentGap | dimension | Screens | Proposed: 24/16; cộng safe area theo nền tảng |
| layout.controlMinTarget | dimension | Controls | Proposed: 48 (vùng chạm tối thiểu, đáp ứng iOS 44 và Android 48); M10 đo trên build (T-06) |
| layout.controlMinHeight | dimension | Input/Button | Proposed: 48 là chiều cao **tối thiểu** (dùng `minHeight`); được phép giãn khi text scaling hoặc chữ xuống dòng, không đặt `height` cố định |

Mỗi token có name/type/value-or-alias/description/owner; giá trị TBD và Proposed không được dùng như token hợp lệ trong code trước khi M01 duyệt. Đề xuất kích thước logic phù hợp React Native, không chép CSS px tùy ý. Không áp đặt brand palette từ ví dụ upstream. Mã màu Proposed chỉ là đề xuất kỹ thuật để M01 chọn; M01 có thể chọn hướng khác. `onFeedback` trong bản trước được chi tiết hóa thành `onError/onWarning/onSuccess/onInfo` + `…Surface`; M05 cần xác nhận.

### Contract behavior / review

- M04 công bố tên/type trước khi consumer code. Rename/remove/type change là breaking change cần M05/M06/M07 review.
- M05 báo token thiếu thay vì thêm literal; M04 sở hữu sửa theme/token.
- M10 review contrast cặp fg/bg thực dùng; tham chiếu skill 4.5:1 text thường và 3:1 cho large text/UI khi áp dụng. M04 đã tính trước bằng script (công thức WCAG 2.x) trên giá trị Proposed, chưa đo trên thiết bị: các cặp chữ ≥ 4.5:1 (thấp nhất `action.onDisabled`/`action.disabled` 4.52:1), border/UI ≥ 3:1 (thấp nhất `border.default` 4.07:1); `border.subtle` 1.29:1 chỉ là đường kẻ trang trí. Nếu M01 đổi palette phải tính lại.
- Control dùng chiều cao tối thiểu (`layout.controlMinHeight`), không `height` cố định; khối chữ và tên địa điểm dài phải xuống dòng được khi text scaling (M10 thử tới 200%).
- Token `diff.*`/`evidence.*` luôn đi kèm nhãn chữ hoặc icon, không dùng màu làm tín hiệu duy nhất. `mock` và `unknown` đang cùng màu `info`, chỉ khác nhãn; có cần màu riêng cho `unknown` là câu hỏi mở (T-07).
- Đối chiếu consumer: M05 (đã đọc báo cáo) và M06 (`28e98c3`) đã đối chiếu; M10 đã đối chiếu tài liệu (`81babc0`); M07 mới đối chiếu một phần (4/10 file của `ddcebe8`; chưa xem `SharedComponentsMock.tsx`, `mockData.ts`, `types.ts` và báo cáo M07). M07 hiện dùng literal HEX/pixel; chuyển sang token sau khi M01 duyệt.
- Nhãn `verified` chỉ dùng khi dữ liệu có bằng chứng xác minh; màu token `evidence.*` không cấp trạng thái xác minh cho dữ liệu. `mock` và `unknown` luôn có nhãn rõ.
- Thống nhất một chuẩn tên token và cách truy cập giữa M04/M05/M09 (T-01); không để dot notation và kebab-case song song trong code. Thiếu token thì gửi M04 bổ sung, không tự thêm màu ngoài theme.
- Duyệt một theme không suy ra dark mode/brand đã được duyệt cho production.
- Câu hỏi mở (chưa phải quyết định): T-01 dạng tên token; T-02 hướng visual/palette; T-03 font + tabular numbers; T-04 scale spacing/radius; T-05 ánh xạ elevation; T-06 `controlMinTarget`/`controlMinHeight`; T-07 token diff/evidence/border.subtle sau consumer review; T-08 high-contrast/dark theme.

### Gate v0.1

[ ] M01 chọn hướng visual (T-02/T-03/T-04); [ ] M04 cung cấp values/aliases (đã đề xuất ở trạng thái Proposed, chờ M01 chọn); [ ] M05 xác nhận component sử dụng, gồm token diff/evidence; [ ] M09 rà mapping platform; [ ] M10 có cách đo contrast/target trên build. Tất cả đang PENDING. M01 đã chấp nhận draft Day 1–2 ở phạm vi tài liệu. Draft này đủ để thảo luận tên, type và giá trị đề xuất, chưa đủ để code UI cuối cùng.

<a id="components"></a>

## Component Contracts v0.1

Owner M05; consumers M06/M07; tokens M04; integration M09. Nguồn: [D03/D09–D13](../product/decision-log.md), [Screen Contract](#screens), [Tokens](#tokens), [Mock Schema](#mock). Props dưới đây là thiết kế interface draft, không phải TypeScript đã triển khai.

### Quy tắc chung

Controlled components nhận value/state từ parent và phát event; không tự lưu, gọi AI/API, navigate hoặc mutate committed itinerary. Parent xử lý orchestration trong phạm vi được duyệt. Mỗi control có label/accessibilityLabel phù hợp, disabled/busy/error khi áp dụng. Không hiển thị action có điều kiện TBD như thể đã được PO duyệt.

### Yêu cầu Accessibility cho Components (Đề xuất M03 / mobile-uiux-pro-max)
- Phân biệt trạng thái (lỗi, cảnh báo, thành công) bằng text/icon bổ sung ngoài màu sắc (không chỉ dựa màu).
- Mỗi control có label / `accessibilityLabel` và `role` phù hợp.
- Khi báo lỗi validation, focus tự động về trường lỗi đầu tiên và thông báo lỗi.
- Thông báo thay đổi trạng thái qua `accessibilityLiveRegion`.
- Hỗ trợ text scaling (layout không vỡ, không cắt text quan trọng).
- Touch target tối thiểu 44pt/48dp cho các phần tử tương tác theo hướng dẫn skill.

| Component đề xuất | Props/data chính | Events | States/ownership |
| --- | --- | --- | --- |
| ActionButton | label, variant, disabled, busy, accessibilityLabel | onPress | default/pressed/disabled/loading; không tự submit/apply |
| TextField | label, value, required, errorText, helperText, keyboard intent | onChangeText, onBlur | empty/filled/error/disabled; required theo D11, không thêm field bắt buộc |
| DateControl | label, value, errorText, allowed-date policy | onChange | date representation theo schema, bounds TBD OQ-02 |
| NumberControl | label, rawValue, unitLabel, min/max policy, errorText | onChange | days 1–3 theo D02; group/budget bounds khác chưa tự đặt |
| ChoiceControl | label, options, selectedValue, disabled | onSelect | single choice; budget basis person/group theo D12; options khác cần source |
| TimelineCard | activity ID, title, times, duration, travel/price labels, evidence status, interactionMode | onEditRequested nếu được duyệt | view/draft; không tự đổi giờ, giá, thứ tự |
| DayHeader | day index, date, summary labels | none | presentation only; timezone/format review qua schema |
| FeedbackBanner | severity, message, detail, optional action label | onAction nếu policy đã duyệt | error/warning/success/unknown; unknown không dùng success style |
| LoadingIndicator | message, status, optional progress | none; cancel event chỉ nếu PO duyệt | mock waiting, không bịa phần trăm tiến độ |
| ReviewConfirmationPanel | change summary, consequences, conflicts, checkStatus, canConfirm theo policy, confirm/reject labels | onConfirmBatch, onReject | pending/checking/ready/conflict/error; quyết định hard/soft theo OQ-03 |

SC-06 có thể dùng card/button/banner hiện có; chưa thêm một bộ list/storage components không cần thiết. Thư viện UI hay date picker package chưa được chọn.

### State và dữ liệu ràng buộc

- Input event chỉ đề xuất giá trị mới, validation policy do screen contract cung cấp sau PO review.
- onConfirmBatch chuyển yêu cầu xác nhận một nhóm, không áp dụng từng field trong component. Cập nhật committed chỉ qua parent sau điều kiện đã được duyệt (D09/D13).
- canConfirm phụ thuộc review result và policy đã chốt; không hardcode allow/block conflict từ draft này.
- Tách raw input khỏi normalized data; giá trị tiền/ngày chưa hợp lệ không tự parse thành zero/today.
- List key dùng ID trong mock schema; không dùng vị trí làm định danh sửa đổi.

### Consumer review và version

M06 review form/loading/save UI; M07 review timeline/draft/review; M04 kiểm tra tokens; M08 kiểm tra thông báo; M09 review state ownership. M05 nhận request thiếu props, ghi tác động và cập nhật phiên bản; consumer không sửa shared file song song. Tên export/path code còn proposed trong [Expo proposal](../planning/agent-guide.md#expo).

### Gate v0.1

[ ] Token names/types thống nhất; [ ] field OQ liên quan có policy; [ ] M06/M07 xác nhận đủ props/events; [ ] M09 review orchestration; [ ] M10 có state checklist. Chưa có source, runtime hoặc PASS.

<a id="screens"></a>

## Screen Contracts v0.3

Owner M03; M06 Part A, M07 Part B; M08 AI review; M09 technical review; M10 QA. M01 phê duyệt hành vi sản phẩm. RACI không thay đổi trách nhiệm đã được M01 xác nhận trong Decision Log. Đây là nguồn chính thức duy nhất chứa Screen Contracts SC-01 đến SC-06; tài liệu M03 chỉ dẫn chiếu về đây. Source [Decision Log](../product/decision-log.md); data shape ở [Mock Schema](#mock).

### Invariants đã có căn cứ và diễn giải đúng phạm vi

- **D01:** Persona sinh viên/người trẻ 18–25 tuổi đi du lịch tự túc (`PER-01`).
- **D02:** Giới hạn 1–3 ngày / khu vực Đà Nẵng–Hội An (giới hạn cứng của prototype Tuần 2, không hỗ trợ 4 ngày).
- **D03:** Luồng chính: Nhập liệu → Sinh lịch trình mẫu → Chỉnh sửa & Lưu. Hoãn: chatbot, cộng tác, thực chi.
- **D04:** Không bắt buộc đăng nhập (không đồng nghĩa cấm tài khoản; lưu và mở lại từ bộ nhớ thiết bị trong phạm vi Tuần 2). Cloud Sync và chia sẻ hoãn.
- **D05:** Mock Engine & Mock Data là phạm vi prototype Tuần 2 (không phải toàn bộ nội dung D05; không gọi API LLM thật).
- **D07:** Hoãn ngoại tuyến sau MVP; không tự mở rộng phạm vi offline cho lưu trữ hoặc AI.
- **D09 & D13:** Nhiều thay đổi trên Draft độc lập; kiểm tra và hiển thị hệ quả/xung đột trước khi xác nhận cả nhóm (Batch Confirmation); chưa xác nhận chủ động thì không áp dụng.
- **D10:** Timeline là bắt buộc, map không bắt buộc (Tuần 2 không triển khai map theo phạm vi kế hoạch; không phải cấm map khỏi toàn bộ MVP).
- **D11:** 5 trường bắt buộc (điểm đến Đà Nẵng–Hội An, ngày bắt đầu, số ngày 1–3, số người ≥ 1, ngân sách > 0); các trường sở thích, phương tiện, điểm đón là tùy chọn (không tự biến thành bắt buộc).
- **D12:** Ngân sách nhập tổng, có cơ sở tính theo người hoặc cả nhóm.

### Danh mục Open Questions (OQ-01–OQ-04 và D-OQ-05–D-OQ-08)

Mọi nội dung chưa có quyết định chính thức phải giữ trạng thái `Pending / TBD / Proposed`, không tự mặc định thành yêu cầu bắt buộc:

| Mã OQ | Nội dung câu hỏi mở | Trạng thái | Ghi chú & Thẩm quyền |
|---|---|---|---|
| **OQ-01** | Currency, coverage và các thành phần ngân sách. | `Pending PO Decision` | Đề xuất chi tại điểm đến, VND cố định chỉ là tham khảo. |
| **OQ-02** | Defaults cho trường tùy chọn, boundaries số người/ngân sách, valid-date policy. | `Pending PO Decision` | Chờ M01 chốt trước khi M06 lập trình validation. |
| **OQ-03** | Hard/soft conflict và điều kiện `canConfirm` tại SC-05. | `Pending PO Decision` | Nút xác nhận tại SC-05 không mặc định luôn bật. |
| **OQ-04** | Save trigger (thủ công/autosave), đặt tên, ghi đè và xóa lịch tại SC-06. | `Pending PO/Tech Decision` | Chờ M01 và M09 chốt chính thức. |
| **D-OQ-05** | Draft handling sau cả Discard tại SC-04 và Reject tại SC-05 (xóa hay giữ nháp). | `Pending PO Decision` | Không tự suy diễn thành xóa Draft; giữ TBD. |
| **D-OQ-06** | Có chặn xóa toàn bộ activity trong một ngày hay không tại SC-04. | `Pending PO Decision` | Đề xuất bảo vệ lịch; chưa có quyết định approved. |
| **D-OQ-07** | Ngưỡng và hành vi cảnh báo ngân sách thấp tại SC-01. | `Pending PO Decision` | Cảnh báo đề xuất; ngưỡng và loại cảnh báo chưa chốt. |
| **D-OQ-08** | Phạm vi thao tác chỉnh sửa Draft được phép trong prototype (thêm, xóa, đổi POI, đổi thứ tự). | `Pending PO Decision` | Các thao tác này là đề xuất kỹ thuật, không phải AC đã duyệt. |

> **Lưu ý phân biệt và dẫn chiếu mã:** OQ-01 đến OQ-04 dẫn chiếu trực tiếp từ nguồn chính [`docs/research/open-questions.md`](../research/open-questions.md) (OQ-01 ngân sách, OQ-02 mặc định/validation đầu vào, OQ-03 xung đột và canConfirm, OQ-04 lưu và mở lại). Các mã **D-OQ-05 đến D-OQ-08** là câu hỏi mở đề xuất riêng cho thiết kế UX (draft handling, chặn xóa hết hoạt động, cảnh báo ngân sách thấp, phạm vi thao tác sửa draft) nhằm tránh trùng namespace với OQ-05–OQ-08 trong nguồn nghiên cứu (provider/model, chất lượng dữ liệu, ngưỡng MVP, khoảng trống nghiên cứu). Các mã D-OQ-xx là **proposed / chưa được PO duyệt**.

### Bảng Screen Contracts SC-01 đến SC-06

| SC / nguồn / owner | Input | Output / events | Trạng thái và phụ thuộc |
| --- | --- | --- | --- |
| SC-01 Trip Input; D02/D03/D11/D12; M06 | Editable input + optional fields, validation policy | request generation bằng input đã validate theo policy; giữ giá trị khi có lỗi | empty/editing/invalid/ready; OQ-01/02; region restricted, budget basis person/group; cảnh báo ngân sách thấp là proposed TBD D-OQ-07; optional fields không biến thành bắt buộc |
| SC-02 Mock Generation; D03/D05; M06 | Request snapshot, fixture/scenario ID | mock result ("Đã tạo lịch trình mẫu thành công" từ Mock Engine) hoặc mock error; trạng thái dẫn về form/timeline theo flow duyệt; đề xuất Hủy khi loading: quay lại SC-01 giữ form (chờ PO duyệt); kết quả trễ không tự điều hướng/ghi đè (M09 review) | loading/success/error/unknown; xử lý trạng thái unknown theo quy tắc R2-02 (copy: "Không thể xác định trạng thái sinh lịch trình mẫu...", cung cấp 2 nút Thử lại / Quay lại SC-01, tuyệt đối không coi là thành công, không tự chuyển SC-03; R2-02 là đề xuất hành vi UX mới chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm; timeout/retry cần M09 review); retry/cancel/back behavior TBD, không gọi backend LLM thật; thời gian ước lượng giả lập (1–2s), không phải SLA/hiệu năng duyệt |
| SC-03 Timeline; D03/D10; M07 | Result/current itinerary Ic, data status | trình bày theo ngày (D10: timeline bắt buộc; map không trong Tuần 2) và entry point edit/save được duyệt; nhãn hiển thị là "Lịch trình mẫu ($I_C$)" (không dùng từ ngữ mang hàm ý đã kiểm chứng/thẩm định tính khả thi) | populated, no-result/unknown nếu fixture có; tối thiểu timeline; Warning N/A vì SC-03 không có ngữ cảnh constraint check (xác nhận của người dùng không chứng minh lịch khả thi); dữ liệu thiếu giữ unknown, không tự đánh dấu verified |
| SC-04 Draft Editing; D09/D13; M07 | Copy of current itinerary (Id = Clone(Ic)) + pending changes | updated draft, khởi động mock constraint check khi bấm "Xem lại"; chưa đổi committed Ic | clean/dirty/checking/conflict/check-failed; trạng thái khi hiển thị là "Bản nháp đang được chỉnh sửa" (chưa qua Constraint Check); phạm vi thao tác sửa được phép trong prototype (thêm, xóa, đổi POI, đổi thứ tự) là proposed TBD D-OQ-08; chặn xóa hết activity/ngày là proposed TBD D-OQ-06; hành vi với Id khi Discard TBD D-OQ-05; không cập nhật Ic trước Batch Confirmation tại SC-05 |
| SC-05 Review & Confirmation; D09/D13; M07 | draft Id, change summary, consequences, mock check result | confirm batch (Batch Confirmation D09/D13) hoặc reject theo policy được duyệt; Navigation Guard R3-05 kích hoạt nếu người dùng rời màn hình khi chưa xác nhận | unreviewed/checking/ready/conflict/error; tách biệt Loading State ("Đang kiểm tra lịch trình... / Busy/Checking") và Result State (Before/After); canConfirm phụ thuộc kết quả review và policy OQ-03 (nút không mặc định "luôn mở"); không tự quyết định hard conflict/soft warning; không auto-apply; nhánh Reject điều hướng về SC-03, hành vi với Id TBD D-OQ-05; áp dụng Navigation Guard R3-05 (hộp thoại cảnh báo rời màn hình, 2 lựa chọn Ở lại/Rời màn hình, không auto-apply Id vào Ic, draft retention TBD D-OQ-05; R3-05 là đề xuất hành vi UX mới chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm); chỉ cập nhật committed Ic khi người dùng chủ động bấm Batch Confirmation và đủ điều kiện theo policy đã duyệt |
| SC-06 Save & Reopen; D04/D07; M06 | Committed itinerary Ic, local save/read status | save request/read selection/feedback theo OQ-04; hoạt động trên thiết bị không cần đăng nhập | unsaved/saving/saved/read-error/write-error; trigger lưu thủ công/autosave, đặt tên, ghi đè, xóa lịch là proposed TBD OQ-04; draft persistence sau Discard/Reject thuộc D-OQ-05; Đọc lịch đã lưu trên thiết bị khi mất mạng: Pending PO Decision — OQ-04; không bao gồm sinh/chỉnh lịch bằng AI offline; chưa code và chưa test thực tế nên không tuyên bố đã đáp ứng D04 |

### Flow draft để review

1. Input (SC-01) → Mock Generation (SC-02) → Timeline "Lịch trình mẫu" (SC-03) → Draft Editing "Bản nháp đang sửa" (SC-04) → Review (SC-05) → explicit batch confirmation (SC-05) → Timeline updated (SC-03).
2. Không có transition tự áp dụng khi check thành công (D09/D13).
3. Constraint Check được khởi tạo khi bấm "Xem lại" tại SC-04; tại SC-05 tách biệt Loading State ("Đang kiểm tra lịch trình...") và Result State (Before/After); M09 cần review thứ tự kỹ thuật và state lifecycle.
4. Nhánh Discard (từ SC-04) và Reject (từ SC-05) đều điều hướng về SC-03; việc giữ hay xóa bản nháp sau Discard/Reject giữ TBD theo D-OQ-05, không tự suy diễn thành xóa Draft.
5. Đề xuất Hủy khi SC-02 đang loading: quay lại SC-01 giữ nguyên dữ liệu form (hành vi đề xuất chờ PO duyệt); kết quả giả lập về muộn không được tự động chuyển màn hình hay ghi đè (yêu cầu kỹ thuật đề xuất để M09 review).
6. SC-01–06 là nhóm màn hình/trạng thái, không bắt buộc sáu route riêng. Đề xuất route mapping riêng tại [Expo proposal](../planning/agent-guide.md#expo) cần M09 review.
7. Các mốc thời gian (1–2s, 100ms, 500ms–1s, storage <100ms) chỉ là thời gian giả lập đề xuất cho prototype, không phải SLA hoặc tiêu chí nghiệm thu hiệu năng đã duyệt. Delay 100ms không chứng minh xử lý được race condition.
8. Bổ sung quy tắc R2-02 (Unknown State tại SC-02: copy cảnh báo, 2 nút Thử lại / Quay lại, không auto-redirect) và R3-05 (Navigation Guard tại SC-05: cảnh báo khi rời màn hình chưa xác nhận, 2 lựa chọn Ở lại / Rời màn hình, bất biến không auto-apply $I_D$, draft retention TBD D-OQ-05). Cả hai quy tắc R2-02 và R3-05 là đề xuất hành vi UX mới chờ PO duyệt; M09 review khả thi kỹ thuật không thay thế quyết định phê duyệt sản phẩm của PO.

### Error, quyền truy cập và accessibility

- Không xin GPS/notification/login nếu không có yêu cầu approved. Permission state = N/A trên cả 6 màn hình. D04 không ép login (không đồng nghĩa cấm tài khoản). D10 map hoãn Tuần 2.
- Offline state: D07 hoãn offline sau MVP; không tự mở rộng offline cho sinh/chỉnh lịch bằng AI. Đọc lịch đã lưu trên thiết bị khi mất mạng: Pending PO Decision — OQ-04; không bao gồm sinh/chỉnh lịch bằng AI offline (SC-06; không gộp với draft persistence D-OQ-05).
- Thiếu POI/giờ/giá: giữ trạng thái unknown, không báo verified/feasible.
- Accessibility: Text/icon bổ sung ngoài màu, accessibilityLabel/role trên từng control, focus tự động về trường lỗi đầu tiên khi validate, live region cho thay đổi trạng thái, text scaling không vỡ layout, touch target tối thiểu 44pt/48dp theo hướng dẫn skill.
- Mock failure và constraint-check scenario không chứng minh thuật toán thật. SC-06 chỉ đổi memory không đạt yêu cầu D04; cơ chế local và test reopen thật cần phê duyệt/lệnh code sau này.

### Gate v0.3 (Screen Contracts)

Phân biệt rõ các mức độ: `[Drafted]` (đã soạn), `[Reviewed / Pending]` (đang review / chờ quyết định), `[PO Approved]` (PO phê duyệt), `[Tested]` (đã kiểm thử).
- [x] Drafted: Token names/types v0.1, Component contracts v0.1, Screen contracts draft v0.3 (đồng bộ các quy tắc R2-02, R3-05 và nhãn trạng thái từ review M08).
- [ ] Reviewed / Pending: M01 trả lời OQ-01–OQ-04 và D-OQ-05–D-OQ-08; M06/M07 review inputs/actions; M05 props phù hợp; M08 review AI copy; M09 data/state/navigation/route review (bao gồm R2-02 unknown handling và R3-05 navigation guard; M09 review kỹ thuật không thay thế phê duyệt sản phẩm của PO); M10 bao phủ kịch bản kiểm thử.
- [ ] PO Approved: M01 phê duyệt chính thức các quyết định mở OQ-01..08 và hành vi sản phẩm.
- [ ] Tested: M10 chạy test thực tế trên code triển khai (hiện chưa có implementation, chưa kiểm thử).

<a id="mock"></a>

## Mock Data Schema v0.1

Owner nội dung/fixture M02; review AI M08; shape/integration M09; consumers M06/M07. Nguồn [D02/D03/D04/D05/D09/D11–D13](../product/decision-log.md). Đây là schema mô tả trong Markdown, không phải source TypeScript, JSON fixture, API contract, MySQL schema hoặc migration.

### Quy ước kỹ thuật proposed

ID ổn định là chuỗi; không trộn POI-xx với decision Dxx. Đề xuất ISO calendar date cho ngày đi và giờ local có timezone ghi rõ; timezone/format cuối cần review, không suy ra thời điểm UTC từ chuỗi ngày. Không dùng zero/null lẫn lộn để biểu đạt dữ liệu thiếu. Numeric bounds/rounding chưa có trong quyết định phải TBD.

| Entity / field | Type/shape đề xuất | Required/nullability và nguồn |
| --- | --- | --- |
| TripInput.region | region ID/label | required; chỉ Đà Nẵng–Hội An theo D02 |
| TripInput.startDate | date string | required theo D11; valid-date policy TBD OQ-02 |
| TripInput.numberOfDays | integer | required, 1–3 theo D02 |
| TripInput.travelerCount | integer | required; max/child composition TBD, không tự chọn multiplier |
| TripInput.budget | MoneyInput | required; amount input + currency + basis; D12 person/group; currency/coverage TBD OQ-01 |
| TripInput.optionalPreferences/transport/startAnchor | optional values | D11 tùy chọn; absent giữ unknown trừ khi PO chốt default |
| MoneyInput.rawAmount/basis/currency/coverage | raw numeric text; person hoặc group; currency/coverage reference | Không tự đổi raw invalid thành 0; normalized amount/precision chỉ sau policy OQ-01/02 |
| POI.id/name/region/tags | string/list | Fixture metadata; vị trí demo không chứng minh dataset verified |
| POI.coordinates/openingHours/visitDuration/estimatedPrice | nullable structured fields | Thiếu giữ null/unknown; đơn vị/source phải rõ nếu có |
| POI.evidence | status, source URL/note, checkedAt nếu có | mock / verified / unknown; chỉ verified khi có bằng chứng thật, không tự điền checkedAt |
| Itinerary.id/inputSnapshot/days | stable ID, TripInput snapshot, list of Day | Mock generation success shape, không gọi AI thật |
| Day.dayIndex/date/activities | integer, date, list of Activity | DayIndex theo chuyến; format/timezone review |
| Activity.id/poiId/start/end/duration/travelEstimate/priceEstimate | ID, references, optional estimates | Trường thiếu giữ unknown; estimate không là availability hay giá mua thật |
| Draft.baseItineraryId/pendingChanges/proposedDays | reference, list of changes, draft days | Tách committed; change có target ID, before/after để review, không tự apply |
| MockCheck.status/conflicts/consequences | notChecked/checking/ready/conflict/error/unknown; lists | Naming technical proposed; hard/soft policy OQ-03; ready không tự nghĩa thực tế khả thi |
| MockGeneration.scenarioId/status/result/error | ID; idle/loading/success/error; result hoặc error | Scenario chọn rõ để test, không ngẫu nhiên làm mất khả năng tái hiện |
| LocalRecord.schemaVersion/itinerary/savedAt/saveStatus | local record proposed | D04; persistence trigger/draft/recovery/OQ-04 chưa chọn; timestamp demo phải ghi synthetic |

### Fixture set cần chuẩn bị, chưa được tạo

Một bộ dữ liệu minh họa cho khu vực/độ dài đã chốt, dùng các biến thể scenario: hợp lệ; sửa nhiều mục; từ chối/chưa xác nhận; generation/check error hoặc missing data; save/read success/failure sau policy. Scenario IDs là quản lý fixture, không phải mã yêu cầu.

Không đưa dữ liệu người thử hoặc secret vào fixture. Giá/giờ/currency không được tự trình bày như dữ liệu thật. Khi OQ-01 chưa trả lời, field liên quan được ghi TBD trong tài liệu; một fixture demo sử dụng giá trị TBD chưa đủ để nghiệm thu tính ngân sách. Không có chuyến 4 ngày hoặc vùng Huế trong main scenario.

### Consistency checks dự kiến

Input snapshot không đổi âm thầm; IDs không trùng; activity references có đích; draft không mutate committed; check result gắn đúng draft; xác nhận nhóm mới cập nhật current; save/read phải phản ánh lỗi thật khi được triển khai. Kiểm tra referential integrity là đề xuất kỹ thuật để M09 review, không là bằng chứng đã có engine constraint.

M02 quản lý fixture, M08 review nội dung AI, M09 review shape/đơn vị, M06/M07 review consumer. Breaking field/type change cần thông báo và cập nhật contract version, không có nhiều fixture source cạnh tranh. Schema version v0.1 là draft, chưa code/QA.

<a id="sync"></a>

## Quy tắc đồng bộ contracts

M04 sở hữu Tokens; M05 Components; M03 Screens; M02 Mock Schema; M09 technical review; M08 AI review; M06/M07 consumers; M10 test coverage. M01 duyệt hướng visual và hành vi sản phẩm theo quyền hiện có.

Chỉ một người/Agent ghi file này tại một thời điểm. Owner section gửi đề xuất/patch; M01 điều phối lượt chỉnh, không để các Agent đồng thời sửa các section cùng file. Consumer không tự sửa interface để làm module chạy. Yêu cầu thay đổi nêu section/version, field/token/event, lý do + D/OQ, tác động lên contracts/consumers/test, owner và reviewer. Breaking rename/remove/type change cần consumer review trước áp dụng.

Sau review: owner cập nhật section liên quan trong cùng diff, ghi version của từng contract và dòng changelog; M09 kiểm tra token → props → screen events → schema/state, M10 cập nhật expected sau quyết định PO. Không âm thầm thêm field bắt buộc, duplicate component/fixture hoặc đổi D/OQ. Khóa chỉ phần đã có values/policy/review; phần còn TBD tiếp tục bị chặn. Thay đổi version không tự đổi status thành approved.

| Version / phạm vi | Thay đổi | Trạng thái / review |
| --- | --- | --- |
| v0.1 / cả bốn contracts | Gộp từ bốn draft, giữ interface và TBD; chưa tạo code/fixture | draft; PENDING |
| v0.2 / Toàn bộ file | Cập nhật tổng thể: đồng bộ Screen Contracts và Component Contracts theo góp ý M01 (D04/D05/D10, OQ-01..08, accessibility, canConfirm TBD, Discard/Reject TBD D-OQ-05, cancel SC-02 proposed, timing giả lập); từng contract giữ draft v0.1 PENDING | draft; PENDING |
| v0.1 / Tokens (20/11/2026, trong file v0.3) | Theo phản hồi M01: thêm giá trị Proposed, `layout.controlMinHeight`, token `diff.*`/`evidence.*`/`border.*`, chi tiết hóa `onFeedback`, ghi đối chiếu M07 một phần; chưa tạo code | draft; PENDING (M01 chọn T-02/T-03/T-04) |
| v0.1 / Tokens (20/11/2026, theo phản hồi M01 khi approve) | Thêm quy tắc nhãn `verified`/`mock`/`unknown` và thống nhất chuẩn tên token (T-01); chưa duyệt giá trị Proposed | draft; PENDING |
