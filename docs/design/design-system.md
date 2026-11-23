---
status: draft
version: "0.5"
updated: 2026-11-23
changelog: "v0.5 — Đồng bộ bốn baseline PO-2026-11-21-01 vào contract/validator/fixture test; UI và taxonomy còn pending, không mở toàn bộ Day 3."
---

# AI Travel — Design System & Contracts v0.5

Bốn section dưới là nguồn chính duy nhất cho interfaces Tuần 2; không phải code hoặc phê duyệt sản phẩm. [Kế hoạch/OQ/gate](../planning/week-02-plan.md) quản lý quyết định chờ; [Agent Guide](../planning/agent-guide.md) quản lý phương án kỹ thuật. File v0.5, Tokens v0.2 / Components v0.2 / Screens v0.5 / Mock Schema v0.3 đều giữ draft vì còn phần chưa duyệt; bốn baseline theo PO-2026-11-21-01 approved đúng mục. [PO-2026-11-20-01](../product/decision-log.md#po-2026-11-20-01) duyệt một phần sản phẩm/visual; review kỹ thuật/consumer và giá trị chưa chọn vẫn pending. Không coi cả file approved hoặc có quyền code.

<a id="tokens"></a>

## Design Tokens Contract v0.2

Owner M04; consumer M05/M06/M07; technical review M09; visual/product review M01. Đây là draft interface để review, chưa là theme approved hoặc source code. M01 đã duyệt hướng chàm–vàng nghệ/nền trắng, font hệ thống và scale spacing/radius theo M04 tại PO-2026-11-20-01; spacing/radius có điều kiện đáp ứng đọc và tương tác mobile. Chưa duyệt mọi HEX/alias/state, target/elevation hoặc platform implementation. M05/M09 review và M10 kiểm tra điều kiện trước khi khóa phần thực thi.

Nguồn: [D03/D10/D11](../product/decision-log.md), [baseline](../planning/week-02-plan.md#baseline), [token reference của skill](../../.agents/skills/mobile-uiux-pro-max/design-system/token-spec.md).

Trạng thái từng phần: **approved by PO** chỉ áp dụng hướng visual/font và scale đã xác nhận; **Proposed** là giá trị/interface còn chờ, **TBD** là chưa có giá trị. Không suy ra mọi màu HEX của palette được duyệt chỉ từ việc duyệt hướng chàm–vàng nghệ. Chưa có quyền viết code.

### Shape và phạm vi đề xuất

Một theme trong prototype; đề xuất primitive → semantic → component. Component chỉ tham chiếu semantic/component alias, không dùng giá trị rải rác. Quy tắc này là đề xuất kỹ thuật để M01/M09 review, không đổi quyết định sản phẩm. Không cài token generator hoặc tạo JSON/TypeScript trong nhiệm vụ này. Truy cập trong code đề xuất dạng chấm (`theme.color.border.error`); dạng tên kebab-case của M05 chờ xác nhận (T-01).

| Namespace / ví dụ token | Type đề xuất | Consumer | Giá trị / tình trạng |
| --- | --- | --- | --- |
| color.surface.canvas/default/raised | color | Screen/Card/Panel | Approved hướng nền trắng (T-02); HEX/alias và raised/elevation cần review M04/M05/M09 |
| color.text.primary/secondary/inverse/link | color | Typography/Input/Button | Proposed: `#17202A` / `#414D5C` / `#FFFFFF` / chàm `#2B3F7A` |
| color.action.primary/primaryPressed/onPrimary | color | Button/Choice | Proposed: chàm `#2B3F7A` / `#1E2E63` / `#FFFFFF` |
| color.action.disabled/onDisabled | color | Button/Choice | Proposed: `#E6E2D9` / `#5B6674` |
| color.action.selectedSurface/selectedText | color | AppChip/Choice được chọn | Proposed: `#E4E9F7` / `#1E2E63` |
| color.border.default/subtle/error/focus | color | Input/Choice/Card/Timeline | Proposed: `#857D70` / `#E6E2D9` / `#B3261E` / `#1F6FB5`; `subtle` chỉ là đường kẻ trang trí, không mang nghĩa một mình |
| color.feedback.error/warning/success/info (+ onX, XSurface) | color | Banner/Validation/Review | Proposed (chữ trên nền): error `#8C1D18`/`#FDECEA` (viền/nhấn `#B3261E`), warning `#6B4300`/`#FFF1D0`, success `#14532D`/`#E6F4EA`, info `#1D4E6B`/`#E6F0F5`; phải có text/icon bổ sung, không chỉ màu |
| color.diff.removed/removedSurface | color | M07 SC-04/05 (bản cũ) | Proposed: `#8C1D18` / `#FDECEA`; kèm nhãn "Cũ" + gạch ngang |
| color.diff.added/addedSurface | color | M07 SC-04/05 (bản mới) | Proposed: `#14532D` / `#E6F4EA`; kèm nhãn "Mới" |
| color.evidence.verified/mock/unknown/pending/unverified/conflict (+ XSurface) | color | M07 SC-03/04/05, M05 FeedbackBanner | Proposed, dùng lại alias feedback: verified→success; mock, unknown→info; pending, unverified→warning; conflict→error. Phải có text/icon; unknown không dùng style success |
| typography.title/day/body/label/time/caption | font family, size/line height, weight | Mọi text | Approved font hệ thống (T-03); scale size/weight/lineHeight và mapping còn proposed: 28/36 w700, 22/28 w600, 16/24 w400, 14/20 w600, 14/20 w600, 12/16 w400; tabular numbers chờ M09 |
| spacing.xs/sm/md/lg/xl | dimension | Layout/components | approved by PO có điều kiện đọc/tương tác mobile: 4/8/16/24/32 (T-04); chưa kiểm thử |
| radius.control/card/panel/pill | dimension | Input/Card/Panel/Chip | approved by PO có điều kiện đọc/tương tác mobile: 12/16/20/999 (T-04); chưa kiểm thử |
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
- Duyệt một theme không suy ra dark mode/brand đã được duyệt cho production.
- Trạng thái T-01–T-08: T-02 đã duyệt hướng chàm–vàng nghệ/nền trắng, mapping/HEX còn review; T-03 đã duyệt font hệ thống, typography chi tiết/tabular numbers còn pending; T-04 đã duyệt scale spacing/radius có điều kiện mobile. T-01 tên token, T-05 elevation, T-06 target/minHeight, T-07 diff/evidence/border.subtle và T-08 high-contrast/dark vẫn pending, không được duyệt ngầm.

### Gate v0.1

[x] PO chọn hướng visual/font và scale spacing/radius theo PO-2026-11-20-01 (có điều kiện, chưa kiểm thử); [ ] M04/M05/M09 review values/aliases còn Proposed; [ ] M05 xác nhận component sử dụng, gồm token diff/evidence; [ ] M09 rà mapping platform; [ ] M10 có cách đo contrast/target trên build. Chỉ phần PO nêu đã approved; các checkbox kỹ thuật/consumer/test còn pending. Draft này đủ để thảo luận tên, type và giá trị đề xuất, chưa đủ để code UI cuối cùng.


### Phương án visual trình M01 ngày 23/11/2026

<a id="visual-proposal-2026-11-23-01"></a>

**Mã:** VISUAL-2026-11-23-01. **Trạng thái: Proposed — chờ M01 phê duyệt**, chưa cho phép đưa những giá trị đang Proposed vào code chỉ từ tài liệu này. Yêu cầu M01: hoàn thiện phương án chốt visual, báo cáo trước khi push. Các quyết định approved trước đó giữ nguyên; không đóng T-01–T-08, không sửa schema hoặc hành vi sản phẩm.

Đề xuất chọn bộ màu M04 đã phân tích trong [báo cáo M04, mục 3](../planning/M04_Week2_Design_System_Report.md), giữ nền trắng/font hệ thống/spacing/radius hiện có. Không tạo palette thứ hai, không đổi props/variants ActionButton hoặc thay thế foundationTheme trong lần chuẩn bị này. Phương pháp: mobile-uiux-pro-max (token-spec, color, typography); skill không tự cấp phê duyệt.

#### Màu và cách dùng được đề xuất chọn

| Vai trò/token | Giá trị trình duyệt | Quy tắc dùng |
| --- | --- | --- |
| `color.surface.canvas/default/raised` | `#FFFFFF` cho cả ba | Canvas/default đã approved; raised là alias đề xuất. Card thường ưu tiên viền/spacing, không cần bóng |
| `color.text.primary/secondary/inverse/link` | `#17202A` / `#414D5C` / `#FFFFFF` / `#2B3F7A` | Text chính/phụ, chữ đảo màu, link; inverse chỉ trên nền đủ contrast |
| `color.action.primary/primaryPressed/onPrimary` | `#2B3F7A` / `#1E2E63` / `#FFFFFF` | Một hành động chính rõ trên mỗi màn/panel; không tô mọi nút cùng mức nổi bật |
| `color.action.disabled/onDisabled` | `#E6E2D9` / `#5B6674` | Dùng cặp màu trực tiếp; không giảm opacity cả control vì sẽ thay contrast |
| `color.action.selectedSurface/selectedText` | `#E4E9F7` / `#1E2E63` | Choice/Chip có nhãn và trạng thái selected; không chỉ màu |
| `color.border.default/subtle/error/focus` | `#857D70` / `#E6E2D9` / `#B3261E` / `#1F6FB5` | default cho biên control; subtle chỉ trang trí, không dùng làm dấu nhận biết control hoặc trạng thái duy nhất |
| `color.feedback.error/onError/errorSurface` | `#B3261E` / `#8C1D18` / `#FDECEA` | error là viền/nhấn; onError là chữ trên errorSurface; kèm mô tả lỗi |
| `color.feedback.warning/onWarning/warningSurface` | `#6B4300` / `#6B4300` / `#FFF1D0` | Cảnh báo có chữ/icon; không tự phát sinh taxonomy |
| `color.feedback.success/onSuccess/successSurface` | `#14532D` / `#14532D` / `#E6F4EA` | Chỉ sau thao tác thực sự thành công, không dùng cho unknown |
| `color.feedback.info/onInfo/infoSurface` | `#1D4E6B` / `#1D4E6B` / `#E6F0F5` | Thông tin, dữ liệu mẫu và unknown dùng màu trung tính; nhãn phân biệt rõ ý nghĩa |
| `color.diff.removed/removedSurface` và `added/addedSurface` | Alias onError/errorSurface và onSuccess/successSurface | Có nhãn Cũ/Mới; không dựa riêng đỏ/xanh |
| `color.evidence.*` | Giữ alias bảng token hiện có | verified chỉ cho dữ liệu có căn cứ; mock/unknown→info, pending/unverified→warning, conflict→error; đủ nhãn, không sinh verified cho fixture |
| Điểm nhấn vàng nghệ trong palette M04 | Trang trí `#E0A030`; chữ/badge `#7A4E00` trên `#FCEFD0` | Vàng sáng không dùng làm chữ trên trắng hoặc tín hiệu trạng thái duy nhất. Tên alias mới nếu cần do M04/M05 thống nhất trước khi thêm |

Các alias đề xuất nằm trong cùng namespace hiện hữu; component chỉ đọc semantic tokens. M04 công bố shape và M05 đối chiếu consumer trước khi viết code mới; không có nhiệm vụ token generator/đổi thư viện trong lần này.

#### Typography và layout được đề xuất chọn

Font hệ thống theo PO đã duyệt; app không đặt fontFamily tùy chỉnh, không tải font. Kích thước dưới đây là logical units ở font scale mặc định của React Native, phải cho phép hệ điều hành scale; không ép hình chữ giống nhau giữa iOS và Android.

| Token | fontSize / lineHeight / fontWeight | Vai trò |
| --- | --- | --- |
| `typography.title` | 28 / 36 / 700 | Tiêu đề màn hình |
| `typography.day` | 22 / 28 / 600 | Ngày/section trên Timeline |
| `typography.body` | 16 / 24 / 400 | Nội dung chính, mô tả lỗi quan trọng |
| `typography.label` | 14 / 20 / 600 | Nhãn control/nút; cho xuống dòng khi cần |
| `typography.time` | 14 / 20 / 600 | Giờ và dữ liệu số ngắn |
| `typography.caption` | 12 / 16 / 400 | Metadata phụ; không dùng thay body cho nội dung thiết yếu |
| `layout.screenInset/contentGap` | 24 / 16 | Padding nội dung cộng safe area đúng một lần; nội dung dài cuộn được |
| `layout.controlMinTarget` | 48 | Vùng tương tác tối thiểu; khoảng cách giữa vùng chạm ít nhất 8 |
| `layout.controlMinHeight` | 48 | Dùng minHeight, không dùng height cố định; padding ngang 16/dọc 8 cho phép giãn theo chữ |
| Spacing/radius | Giữ 4/8/16/24/32 và 12/16/20/999 đã duyệt | Không rename các key M04 vừa bàn giao |

Đề xuất **không bật tabular numbers trong baseline lần này**: dùng canh lề và token time; M09 có thể đề xuất sau khi có bằng chứng font/platform. Đây là lựa chọn trình M01, không phải xác nhận API font đã chạy.

#### Phân cấp ActionButton và trạng thái

Giữ bốn variant hiện có `primary/secondary/outline/danger`, không thêm prop/variant:

| Variant/trạng thái | Mapping đề xuất |
| --- | --- |
| primary | Nền action.primary, chữ onPrimary; pressed primaryPressed |
| secondary | Nền selectedSurface, chữ selectedText; pressed nền white với viền default vẫn phân biệt được |
| outline | Nền trắng/transparent trên canvas trắng, chữ text.link, viền border.default 1; pressed selectedSurface |
| danger | Nền feedback.error, chữ text.inverse; pressed onError; chỉ cho hành động phá hủy sau policy xác nhận đã duyệt |
| disabled | Nền action.disabled, chữ action.onDisabled; chặn tương tác; không dùng opacity để làm mờ toàn control |
| busy | Giữ kích thước, spinner theo màu chữ hiện tại; disabled thực tế = busy hoặc disabled để chặn bấm lặp |
| focus/error | Viền focus đề xuất 2; error có chữ và viền error, không chỉ đổi màu |

Mapping mới là visual proposal, không tự duyệt chuỗi copy/dialog, R2-02/R3-05 hoặc taxonomy pending. Không hiển thị ID SC/D/OQ hoặc tên engine trong UI sản phẩm.

#### Elevation đề xuất tối giản

- `elevation.card`: mặc định phẳng (Android elevation 0, iOS không shadow). Dùng whitespace/radius và border.subtle trang trí; control tương tác vẫn có biên/nhãn rõ.
- `elevation.overlay`: Android elevation 6; iOS shadowColor `#17202A`, opacity 0.12, offset (0, 2), radius 8. Đây là mapping đề xuất để M09 review trên nền tảng, không yêu cầu giống pixel tuyệt đối.
- Overlay chỉ cho dialog/panel nổi đúng flow; không dùng shadow thay modal semantics/focus. Backdrop nếu cần còn do M05/M09 đề xuất, chưa tự thêm token.
- Không dark mode/high-contrast theme riêng trong Week 2; kiểm tra tương phản và chữ lớn trên theme hiện hành vẫn bắt buộc trước nghiệm thu.

#### Tính contrast cho phương án trình duyệt

Tính lại ngày 23/11/2026 bằng relative luminance sRGB, foreground/background đặc không opacity. **17/17 cặp được kiểm đạt ngưỡng tính toán** (chữ thường 4.5:1, biên/focus UI cần thiết 3:1); không phải kết quả đo màu rendered hoặc chứng nhận accessibility runtime. Diff/evidence dùng alias nên kế thừa cặp tương ứng, vẫn phải kiểm tra cách áp dụng thực tế.

| Cặp | Foreground / background | Tỷ lệ | Ngưỡng so sánh | Kết quả |
| --- | --- | --- | --- | --- |
| `text.primary/canvas` | `#17202A` / `#FFFFFF` | 16.45:1 | 4.5:1 | Đạt phép tính |
| `text.secondary/canvas` | `#414D5C` / `#FFFFFF` | 8.60:1 | 4.5:1 | Đạt phép tính |
| `link/canvas` | `#2B3F7A` / `#FFFFFF` | 10.03:1 | 4.5:1 | Đạt phép tính |
| `onPrimary/primary` | `#FFFFFF` / `#2B3F7A` | 10.03:1 | 4.5:1 | Đạt phép tính |
| `onPrimary/primaryPressed` | `#FFFFFF` / `#1E2E63` | 12.91:1 | 4.5:1 | Đạt phép tính |
| `onDisabled/disabled` | `#5B6674` / `#E6E2D9` | 4.52:1 | 4.5:1 | Đạt phép tính |
| `selectedText/selectedSurface` | `#1E2E63` / `#E4E9F7` | 10.64:1 | 4.5:1 | Đạt phép tính |
| `onError/errorSurface` | `#8C1D18` / `#FDECEA` | 7.97:1 | 4.5:1 | Đạt phép tính |
| `onWarning/warningSurface` | `#6B4300` / `#FFF1D0` | 7.72:1 | 4.5:1 | Đạt phép tính |
| `onSuccess/successSurface` | `#14532D` / `#E6F4EA` | 8.02:1 | 4.5:1 | Đạt phép tính |
| `onInfo/infoSurface` | `#1D4E6B` / `#E6F0F5` | 7.71:1 | 4.5:1 | Đạt phép tính |
| `danger label/danger` | `#FFFFFF` / `#B3261E` | 6.54:1 | 4.5:1 | Đạt phép tính |
| `danger pressed label` | `#FFFFFF` / `#8C1D18` | 9.11:1 | 4.5:1 | Đạt phép tính |
| `accent label/accentSurface` | `#7A4E00` / `#FCEFD0` | 6.31:1 | 4.5:1 | Đạt phép tính |
| `border.default/canvas` | `#857D70` / `#FFFFFF` | 4.07:1 | 3:1 | Đạt phép tính |
| `border.error/canvas` | `#B3261E` / `#FFFFFF` | 6.54:1 | 3:1 | Đạt phép tính |
| `border.focus/canvas` | `#1F6FB5` / `#FFFFFF` | 5.25:1 | 3:1 | Đạt phép tính |

`#E0A030` trên trắng và `border.subtle` trên trắng không đạt 3:1; chỉ dùng trang trí, không làm text/control boundary/focus hoặc dấu hiệu duy nhất. Cặp màu disabled vẫn được tính cho khả năng đọc, không coi đó là yêu cầu mọi control bất hoạt phải đạt WCAG như text thường.

#### Phần cần xác nhận và bàn giao

| Mục | Phương án để M01 duyệt | Vẫn cần owner/QA |
| --- | --- | --- |
| T-01 | Giữ namespace dạng chấm camelCase/semantic theo code hiện có | M04/M05/M09 xác nhận shape và consumer, không rename ngầm |
| T-02 | Chọn palette và vai trò trong bảng trên; nền trắng đã approved giữ nguyên | M04 công bố pairs; M10 đo trên UI |
| T-03 | Chọn scale typography trên; giữ font hệ thống, chưa bật tabular | M09 rà render font; M10 chữ 200% |
| T-04 | Giữ spacing/radius đã duyệt, chọn inset/gap 24/16 | M05 rà reflow, safe area |
| T-05 | Card phẳng, overlay mapping tối giản trên | M09 kiểm iOS/Android; chưa xác nhận shadow/elevation runtime |
| T-06 | Chọn min target/min height 48, giãn theo chữ | M05 implement; M10 đo vùng chạm thực tế |
| T-07 | Dùng alias diff/evidence đã có, mock/unknown cùng info nhưng nhãn riêng | M05/M07 rà use; M08 review nhãn, không tự duyệt taxonomy |
| T-08 | Không mở thêm theme trong Week 2 | M10 vẫn kiểm accessibility; không tự tuyên bố high-contrast đạt |

Sau khi M01 phê duyệt đúng phần: M04 triển khai theme trong Issue #15, giữ foundationTheme cho consumer cũ đến khi có PR chuyển đổi; M05 dùng chung theme cho #16; M06/M07 không thêm màu rời. M09 rà platform, M10 đo contrast/text scaling/target trên build. Typecheck và UI/device checks của implementation sẽ chạy sau khi code; **đợt đề xuất tài liệu này chưa tạo implementation**. Issue #15 chưa DONE và không đóng từ việc chuẩn bị phương án.

<a id="components"></a>

## Component Contracts v0.2

Owner M05; consumers M06/M07; tokens M04; integration M09. Nguồn: [D03/D09–D13](../product/decision-log.md), [Screen Contract](#screens), [Tokens](#tokens), [Mock Schema](#mock). Props dưới đây là contract; phần ActionButton đã approved tại PO-2026-11-21-01, component UI vẫn chưa triển khai. Các component khác còn draft.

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
| ActionButton | label, busy, disabled, variant, accessibilityLabel | onPress | approved props; busy hiển thị spinner/chặn bấm lặp; giữ variants primary/secondary/outline/danger từ báo cáo M05, không thêm variant; không tự submit/apply |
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

Bốn baseline PO-2026-11-21-01 ưu tiên phần tương ứng trong các bảng cũ. Generation/check tách lifecycle; kết quả review phải khớp draft ID/revision, sửa thực tế làm mất hiệu lực kết quả trước. Những điều kiện này mới được mô tả trong types/contract; reducer và check engine chưa triển khai.

- Input event chỉ đề xuất giá trị mới, validation policy do screen contract cung cấp sau PO review.
- onConfirmBatch chuyển yêu cầu xác nhận một nhóm, không áp dụng từng field trong component. Cập nhật committed chỉ qua parent sau điều kiện đã được duyệt (D09/D13).
- canConfirm chỉ xét kết quả đã review gắn đúng draft.id/revision hiện hành; notChecked/checking/error/unknown hoặc có hard chặn; soft-only cho xác nhận nếu không trạng thái chặn. Sửa mới tăng revision và vô hiệu check cũ. Taxonomy soft chưa duyệt không tự bổ sung (PO-2026-11-21-01).
- Tách raw input khỏi normalized data; giá trị tiền/ngày chưa hợp lệ không tự parse thành zero/today.
- List key dùng ID trong mock schema; không dùng vị trí làm định danh sửa đổi.

### Consumer review và version

M06 review form/loading/save UI; M07 review timeline/draft/review; M04 kiểm tra tokens; M08 kiểm tra thông báo; M09 review state ownership. M05 nhận request thiếu props, ghi tác động và cập nhật phiên bản; consumer không sửa shared file song song. Tên export/path code còn proposed trong [Expo proposal](../planning/agent-guide.md#expo).

### Gate v0.1

[ ] Token names/types thống nhất; [ ] field OQ liên quan có policy; [ ] M06/M07 xác nhận đủ props/events; [ ] M09 review orchestration; [ ] M10 có state checklist. Chưa có source, runtime hoặc PASS.

<a id="screens"></a>

## Screen Contracts v0.5

Owner M03; M06 Part A, M07 Part B; M08 AI review; M09 technical review; M10 QA. M01 phê duyệt hành vi sản phẩm. RACI không thay đổi trách nhiệm đã được M01 xác nhận trong Decision Log. Đây là nguồn chính thức duy nhất chứa Screen Contracts SC-01 đến SC-06; tài liệu M03 chỉ dẫn chiếu về đây. Source [Decision Log](../product/decision-log.md); data shape ở [Mock Schema](#mock).

### Invariants đã có căn cứ và diễn giải đúng phạm vi

- **D01:** Persona sinh viên/người trẻ 18–25 tuổi đi du lịch tự túc (`PER-01`).
- **D02:** Giới hạn 1–3 ngày / khu vực Đà Nẵng–Hội An (giới hạn cứng của prototype Tuần 2, không hỗ trợ 4 ngày).
- **D03:** Luồng chính: Nhập liệu → Sinh lịch trình mẫu → Chỉnh sửa & Lưu. Hoãn: chatbot, cộng tác, thực chi.
- **D04:** Không bắt buộc đăng nhập (không đồng nghĩa cấm tài khoản; lưu và mở lại từ bộ nhớ thiết bị trong phạm vi Tuần 2). Cloud Sync và chia sẻ hoãn.
- **D05:** Mock Engine & Mock Data là phạm vi prototype Tuần 2 (không phải toàn bộ nội dung D05; không gọi API LLM thật).
- **D07:** Hoãn offline đầy đủ/AI offline; đọc lịch đã lưu trên thiết bị khi không mạng đã approved theo PO-2026-11-20-01, không bị hoãn.
- **D09 & D13:** Nhiều thay đổi trên Draft độc lập; kiểm tra và hiển thị hệ quả/xung đột trước khi xác nhận cả nhóm (Batch Confirmation); chưa xác nhận chủ động thì không áp dụng.
- **D10:** Timeline là bắt buộc, map không bắt buộc (Tuần 2 không triển khai map theo phạm vi kế hoạch; không phải cấm map khỏi toàn bộ MVP).
- **D11:** 5 trường bắt buộc (điểm đến Đà Nẵng–Hội An, ngày bắt đầu, số ngày 1–3, số người, ngân sách); các trường sở thích, phương tiện, điểm đón là tùy chọn (không tự biến thành bắt buộc).
- **D12:** Ngân sách nhập tổng, có cơ sở tính theo người hoặc cả nhóm.


### Phần sản phẩm approved — PO-2026-11-20-01/02

Nguồn hiện hành: [Decision Log](../product/decision-log.md#po-2026-11-20-02). VND nguyên > 0, người 1–10, hai basis giữ tổng nhóm; nguyên tắc precision approved, format hiển thị pending. Coverage: ăn uống/di chuyển nội vùng/vé; loại trừ lưu trú/đi-đến khu vực/chi cá nhân. Không gán sở thích/phương tiện. Ngày hợp lệ và 1/2/3 ngày theo phần đã duyệt trước.

Hard: thời gian không hợp lệ/chồng giờ, chặn confirm. Soft-only được confirm khi không hard/error/unknown; danh mục/biên chi tiết pending. Draft sửa giờ/tên nhiều mục, review tổng hợp; Sửa tiếp giữ draft, Hủy/Từ chối hỏi xác nhận bỏ thay đổi và không đổi current. Không tự phê duyệt mọi exit/background path.

Lưu thủ công Timeline, reopen offline local; chuyến mới tạo record, chuyến đã mở cập nhật record; lỗi lưu giữ dữ liệu/cho thử lại. Sinh lịch lỗi cho retry/về form giữ input, late result không tự điều hướng. Cơ chế storage/check/retry còn cần M09 review, không có lệnh code.

### Danh mục Open Questions (OQ-01–OQ-04 và D-OQ-05–D-OQ-08)

Mọi nội dung chưa có quyết định chính thức phải giữ trạng thái `Pending / TBD / Proposed`, không tự mặc định thành yêu cầu bắt buộc:

| Mã OQ | Nội dung câu hỏi mở | Trạng thái | Ghi chú & Thẩm quyền |
|---|---|---|---|
| **OQ-01** | Coverage đã chốt; VND nguyên > 0, hai basis giữ tổng nhóm. | approved một phần / pending kỹ thuật | Tổng nhóm nguyên VND là chuẩn; basis display không đổi tổng, chia lẻ hiển thị xấp xỉ; format hiển thị/bounds/trần tiền còn pending; xem PO-2026-11-20-02. |
| **OQ-02** | Giữ 5 trường; người 1–10, days 1/2/3, ngày theo policy duyệt; không gán sở thích/phương tiện. | approved một phần / pending chi tiết | Representation/mapping và validation chưa có giá trị phải báo M01. |
| **OQ-03** | Hard thời gian không hợp lệ/chồng giờ chặn; error/unknown không apply; soft-only được confirm nếu không hard/error/unknown. | approved một phần / taxonomy pending | Biên kiểm tra, danh mục soft, dữ liệu cần cho check và recovery cần owners/M09 review. |
| **OQ-04** | Manual Timeline, reopen local không mạng; tạo record mới/cập nhật record đã mở; lỗi lưu giữ dữ liệu, cho retry. | approved một phần / kỹ thuật pending | Naming/delete/read recovery/schema/library còn pending. |
| **D-OQ-05** | Sửa tiếp giữ draft; Hủy/Từ chối yêu cầu xác nhận bỏ thay đổi; current không đổi. | approved một phần / lifecycle pending | Copy/đích điều hướng, exit/gesture/background/đóng app khác chưa được duyệt. |
| **D-OQ-06** | Chặn xóa hết activity/ngày. | hoãn nhánh xóa trong prototype | Không triển khai thêm/xóa theo phạm vi PO đã duyệt; không cần tự chốt guard xóa. |
| **D-OQ-07** | Cảnh báo ngân sách thấp. | pending / chưa duyệt | Không tự đặt ngưỡng cảnh báo hoặc thêm tính năng này để mở rộng task. |
| **D-OQ-08** | Sửa giờ/tên nhiều hoạt động; review tổng hợp và confirm. | approved by PO cho Tuần 2 | Hoãn thêm/xóa/đổi POI/kéo thả; technical state/derived data M09 review. |

> **Lưu ý phân biệt và dẫn chiếu mã:** OQ-01 đến OQ-04 dẫn chiếu trực tiếp từ nguồn chính [`docs/research/open-questions.md`](../research/open-questions.md) (OQ-01 ngân sách, OQ-02 mặc định/validation đầu vào, OQ-03 xung đột và canConfirm, OQ-04 lưu và mở lại). Các mã **D-OQ-05 đến D-OQ-08** là câu hỏi mở đề xuất riêng cho thiết kế UX (draft handling, chặn xóa hết hoạt động, cảnh báo ngân sách thấp, phạm vi thao tác sửa draft) nhằm tránh trùng namespace với OQ-05–OQ-08 trong nguồn nghiên cứu (provider/model, chất lượng dữ liệu, ngưỡng MVP, khoảng trống nghiên cứu). Trạng thái D-OQ theo bảng và PO-2026-11-20-01: D-OQ-08 đã duyệt phạm vi hạn chế, các phần còn mở không tự được duyệt.

### Bảng Screen Contracts SC-01 đến SC-06

| SC / nguồn / owner | Input | Output / events | Trạng thái và phụ thuộc |
| --- | --- | --- | --- |
| SC-01 Trip Input; D02/D03/D11/D12; M06 | Editable input + optional fields, validation policy | request generation bằng input đã validate theo policy; giữ giá trị khi có lỗi | empty/editing/invalid/ready; OQ-01/02; region restricted, budget basis person/group; cảnh báo ngân sách thấp là proposed TBD D-OQ-07; optional fields không biến thành bắt buộc |
| SC-02 Mock Generation; D03/D05; M06 | Request snapshot, fixture/scenario ID | Mock success/error; lỗi cho Thử lại hoặc về form giữ input, late result không tự chuyển màn hình theo PO-2026-11-20-02 | loading/success/error/unknown; nhãn lịch trình mẫu; timeout/retry mechanics/unknown copy và Hủy khi loading còn pending; không backend LLM thật, không coi delay mock là SLA |
| SC-03 Timeline; D03/D10; M07 | Result/current itinerary Ic, data status | trình bày theo ngày (D10: timeline bắt buộc; map không trong Tuần 2) và entry point edit/save được duyệt; nhãn hiển thị là "Lịch trình mẫu" (đại diện cho Committed Itinerary $I_C$; không dùng từ ngữ mang hàm ý đã kiểm chứng/thẩm định tính khả thi; không gắn ký hiệu kỹ thuật $I_C$ vào nhãn UI) | populated, no-result/unknown nếu fixture có; tối thiểu timeline; hiển thị cảnh báo còn tồn tại cần owner xác nhận theo taxonomy; không mặc định Warning N/A (xác nhận không chứng minh lịch khả thi); dữ liệu thiếu giữ unknown, không tự đánh dấu verified |
| SC-04 Draft Editing; D09/D13; M07 | Clone current Ic thành draft Id và changes | Chỉ sửa giờ/tên nhiều activity; Xem lại khởi động mock check; Hủy yêu cầu xác nhận bỏ thay đổi | clean/dirty/checking/conflict/error; Sửa tiếp giữ draft; xác nhận hủy không đổi Ic; exit/background lifecycle pending; không thêm/xóa/đổi POI/kéo thả |
| SC-05 Review & Confirmation; D09/D13; M07 | Draft, diff, consequences, result gắn draft | Batch confirm chủ động; Sửa tiếp giữ draft; Từ chối yêu cầu xác nhận bỏ thay đổi | Tách checking/result; chặn hard/error/unknown; soft-only cho confirm nếu không hard/error/unknown. Hard thời gian không hợp lệ/chồng giờ, biên/soft taxonomy pending. Reject không đổi current; R3-05 ngoài hành vi đã nêu vẫn pending; không tự apply |
| SC-06 Save & Reopen; D04/D07; M06 | Current Ic, record identity, local status | Manual save từ Timeline; mới tạo record, đã mở cập nhật record tương ứng; lỗi lưu giữ dữ liệu/cho retry | unsaved/saving/saved/read-error/write-error; reopen thiết bị cả không mạng approved; schema/ID/naming/delete/read recovery/library pending M09/owner; chưa code/test nên chưa tuyên bố đáp ứng D04 |

### Flow draft để review

1. Input (SC-01) → Mock Generation (SC-02) → Timeline "Lịch trình mẫu" (SC-03) → Draft Editing "Bản nháp đang sửa" (SC-04) → Review (SC-05) → explicit batch confirmation (SC-05) → Timeline updated (SC-03).
2. Không có transition tự áp dụng khi check thành công (D09/D13).
3. Constraint Check được khởi tạo khi bấm "Xem lại" tại SC-04; tại SC-05 tách biệt Loading State ("Đang kiểm tra lịch trình...") và Result State (Before/After); M09 cần review thứ tự kỹ thuật và state lifecycle.
4. Sửa tiếp giữ draft; Discard/Hủy và Reject/Từ chối yêu cầu xác nhận bỏ thay đổi, không đổi Ic (PO-2026-11-20-02). Copy/đích điều hướng và exit khác còn pending.
5. Đề xuất Hủy khi SC-02 đang loading: quay lại SC-01 giữ nguyên dữ liệu form (hành vi đề xuất chờ PO duyệt); kết quả giả lập về muộn không được tự động chuyển màn hình hay ghi đè (yêu cầu kỹ thuật đề xuất để M09 review).
6. SC-01–06 là nhóm màn hình/trạng thái, không bắt buộc sáu route riêng. Đề xuất route mapping riêng tại [Expo proposal](../planning/agent-guide.md#expo) cần M09 review.
7. Các mốc thời gian (1–2s, 100ms, 500ms–1s, storage <100ms) chỉ là thời gian giả lập đề xuất cho prototype, không phải SLA hoặc tiêu chí nghiệm thu hiệu năng đã duyệt. Delay 100ms không chứng minh xử lý được race condition.
8. R2-02/R3-05 chỉ approved từng phần tại PO-2026-11-20-02: lỗi generation retry/về form giữ input, late result không tự chuyển; Sửa tiếp giữ draft, Hủy/Từ chối xác nhận bỏ thay đổi. Unknown/copy, Hủy đang loading và mọi navigation guard khác chưa được duyệt toàn bộ; M09 không phê duyệt thay PO.

### Error, quyền truy cập và accessibility

- Không xin GPS/notification/login nếu không có yêu cầu approved. Permission state = N/A trên cả 6 màn hình. D04 không ép login (không đồng nghĩa cấm tài khoản). D10 map hoãn Tuần 2.
- Offline state: D07 hoãn offline đầy đủ/AI offline; không tự mở rộng offline cho sinh/chỉnh lịch bằng AI. Đọc lịch đã lưu trên thiết bị khi mất mạng: approved by PO — PO-2026-11-20-01/OQ-04; không bao gồm sinh/chỉnh lịch bằng AI offline (SC-06; không gộp với draft persistence D-OQ-05).
- Thiếu POI/giờ/giá: giữ trạng thái unknown, không báo verified/feasible.
- Accessibility: Text/icon bổ sung ngoài màu, accessibilityLabel/role trên từng control, focus tự động về trường lỗi đầu tiên khi validate, live region cho thay đổi trạng thái, text scaling không vỡ layout, touch target tối thiểu 44pt/48dp theo hướng dẫn skill.
- Mock failure và constraint-check scenario không chứng minh thuật toán thật. SC-06 chỉ đổi memory không đạt yêu cầu D04; cơ chế local và test reopen thật cần phê duyệt/lệnh code sau này.

### Gate v0.5 (Screen Contracts)

Phân biệt rõ các mức độ: `[Drafted]` (đã soạn), `[Reviewed / Pending]` (đang review / chờ quyết định), `[PO Approved]` (PO phê duyệt), `[Tested]` (đã kiểm thử).
- [x] Drafted: Tokens draft v0.2, Component contracts v0.2, Screen contracts draft v0.5, Mock Schema draft v0.3 (đồng bộ các quy tắc R2-02, R3-05 và nhãn trạng thái từ review M08).
- [ ] Reviewed / Pending: M01 quyết định các chi tiết còn pending của OQ-01–OQ-04 và D-OQ-05–D-OQ-08; M06/M07 review inputs/actions; M05 props phù hợp; M08 review AI copy; M09 data/state/navigation/route review (bao gồm R2-02 unknown handling và R3-05 navigation guard; M09 review kỹ thuật không thay thế phê duyệt sản phẩm của PO); M10 bao phủ kịch bản kiểm thử.
- [x] PO Approved một phần: sản phẩm/visual theo PO-2026-11-20-01; không đóng toàn bộ OQ/D-OQ hoặc khóa toàn bộ contract.
- [ ] Các chi tiết pending có quyết định đủ cho task; M09/consumer review và lệnh code riêng.
- [ ] Tested: M10 chạy test thực tế trên code triển khai (hiện chưa có implementation, chưa kiểm thử).

<a id="mock"></a>

## Mock Data Schema v0.3

[PO-2026-11-21-01](../product/decision-log.md#po-2026-11-21-01): phần bốn baseline approved; TypeScript mirror duy nhất tại apps/mobile/src/contracts/types.ts. Storage schema version riêng "0.2" không đồng nghĩa version tài liệu.

Owner nội dung/fixture M02; review AI M08; shape/integration M09; consumers M06/M07. Nguồn [D02/D03/D04/D05/D09/D11–D13](../product/decision-log.md). Đây là schema mô tả trong Markdown, không phải source TypeScript, JSON fixture, API contract, MySQL schema hoặc migration.

### Quy ước kỹ thuật proposed

ID ổn định là chuỗi; không trộn POI-xx với decision Dxx. Đề xuất ISO calendar date cho ngày đi và giờ local có timezone ghi rõ; timezone/format cuối cần review, không suy ra thời điểm UTC từ chuỗi ngày. Không dùng zero/null lẫn lộn để biểu đạt dữ liệu thiếu. Numeric bounds/rounding chưa có trong quyết định phải TBD.

| Entity / field | Type/shape đề xuất | Required/nullability và nguồn |
| --- | --- | --- |
| TripInput.region | region ID/label | required; chỉ Đà Nẵng–Hội An theo D02 |
| TripInput.startDate | date string | required theo D11; ngày hợp lệ/không quá khứ tại điểm đến approved; format/timezone mapping M09 review, rule chưa cụ thể pending OQ-02 |
| TripInput.numberOfDays | integer | required, 1–3 theo D02 |
| TripInput.travelerCount | integer | required; người nguyên 1–10 approved theo PO-2026-11-20-01; chưa duyệt tách độ tuổi/multiplier |
| TripInput.budget | MoneyInput | VND nguyên >0; basis person/group; groupTotalVnd là tổng nhóm chuẩn, đổi basis không đổi tổng; format hiển thị và giới hạn khác pending |
| TripInput.optionalPreferences/transport/startAnchor | optional values | Không gán sở thích/phương tiện khi thiếu; representation absent/null và startAnchor chi tiết cần review, không tự thêm default |
| MoneyInput.rawAmount/basis/currency/coverage/groupTotalVnd | string; person/group; VND; coverage reference; positive safe integer | rawAmount không phải nguồn tính ngược từ display làm tròn; groupTotalVnd chuẩn nguyên VND, nhập/người nhân travelerCount; chỉ input mới tính lại tổng; ví dụ 1.000.000/3 ≈333.333/người, tổng vẫn 1.000.000 |
| POI.id/name/region/tags | string/list | Fixture metadata; vị trí demo không chứng minh dataset verified |
| POI.coordinates/openingHours/visitDuration/estimatedPrice | nullable structured fields | Thiếu giữ null/unknown; đơn vị/source phải rõ nếu có |
| POI.evidence | status, source URL/note, checkedAt nếu có | mock / verified / unknown; chỉ verified khi có bằng chứng thật, không tự điền checkedAt |
| Itinerary.id/inputSnapshot/days | stable ID, TripInput snapshot, list of Day | Mock generation success shape, không gọi AI thật |
| Day.dayIndex/date/activities | integer, date, list of Activity | DayIndex theo chuyến; format/timezone review |
| Activity.id/name/poiId/start/end/duration/travelEstimate/priceEstimate | ID, name: string, references, estimates nullable | name là nhãn sửa riêng; không đổi poiId/tên POI gốc. Trim/độ dài chưa chốt; không thêm/xóa/đổi POI |
| Draft.id/revision/baseItineraryId/pendingChanges/proposedDays | draft ID; revision integer; base reference; changes/days | Mỗi sửa thực tế tăng revision; check cũ stale; thay draft khác dù revision bằng nhau cũng không dùng lại kết quả |
| MockCheck.draftId/draftRevision/status/conflicts/consequences | ID/revision; notChecked/checking/ready/conflict/error/unknown; Conflict[]; string[] | Conflict có code/severity hard-or-soft/message/activityIds; code taxonomy pending. Confirm chỉ sau review, đúng draft/revision, không notChecked/checking/hard/error/unknown; soft-only được confirm |
| MockGeneration.scenarioId/status/result/error | ID; idle/loading/success/error/unknown; result/error | Tách lifecycle generation khỏi check; unknown không success, recovery chi tiết chưa duyệt không tự thêm |
| LocalRecord.schemaVersion/itinerary/savedAt/saveStatus | local record proposed | D04; lưu thủ công Timeline/reopen local khi không mạng approved; draft lâu dài không bắt buộc; mới tạo record/đã mở cập nhật record, lỗi lưu giữ dữ liệu/cho retry approved; schema/ID/lỗi đọc/recovery kỹ thuật và lifecycle draft khác pending; timestamp demo phải ghi synthetic |

### Fixture set cần chuẩn bị, chưa được tạo

Một bộ dữ liệu minh họa cho khu vực/độ dài đã chốt, dùng các biến thể scenario: hợp lệ; sửa nhiều mục; từ chối/chưa xác nhận; generation/check error hoặc missing data; save/read success/failure sau policy. Scenario IDs là quản lý fixture, không phải mã yêu cầu.

Không đưa dữ liệu người thử hoặc secret vào fixture. Giá/giờ/currency không được tự trình bày như dữ liệu thật. Coverage, VND nguyên > 0 và giữ tổng nhóm đã approved; precision chia lẻ/limits/mapping chưa chốt thì field liên quan giữ TBD trong tài liệu; một fixture demo sử dụng giá trị TBD chưa đủ để nghiệm thu tính ngân sách. Không có chuyến 4 ngày hoặc vùng Huế trong main scenario.

### Consistency checks dự kiến

Input snapshot không đổi âm thầm; IDs không trùng; activity references có đích; draft không mutate committed; check result gắn đúng draft; xác nhận nhóm mới cập nhật current; save/read phải phản ánh lỗi thật khi được triển khai. Kiểm tra referential integrity là đề xuất kỹ thuật để M09 review, không là bằng chứng đã có engine constraint.

M02 quản lý fixture, M08 review nội dung AI, M09 review shape/đơn vị, M06/M07 review consumer. Breaking field/type change cần thông báo và cập nhật contract version, không có nhiều fixture source cạnh tranh. Mock Schema v0.3 có các field baseline approved, phần khác vẫn draft; policy được duyệt theo PO-2026-11-20-01 không tự khóa interface/enum/naming hoặc cho phép code; chưa QA.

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
| v0.4 / file; Tokens v0.2, Screens v0.4, Mock v0.2 | Đồng bộ PO-2026-11-20-01 theo từng mục; Components giữ v0.1; không triển khai source | draft; sản phẩm approved một phần, kỹ thuật/chi tiết pending |
| v0.4 / bổ sung PO-2026-11-20-02 | Làm rõ tám phương án theo xác nhận PO; giữ taxonomy/kỹ thuật pending; không code | draft; approved theo từng mục, execution false |


### Đồng bộ breaking contract ngày 21/11/2026

Nguồn [PO-2026-11-21-01](../product/decision-log.md#po-2026-11-21-01). Không triển khai reducer/UI/check engine/budget editor trong đợt này. Budget chia lẻ là display xấp xỉ (có nhãn), giữ total exact; rawAmount là snapshot input/display, không tự parse lại để đổi groupTotalVnd. Quy tắc đổi travelerCount và rounding hiển thị cụ thể vẫn pending.

Storage schema "0.2" bắt buộc Activity.name, budget.currency VND, budget.groupTotalVnd; từ chối "0.1" có lỗi rõ, giữ dữ liệu. Migration/khôi phục dữ liệu cũ pending, không clear tự động. Validator này không thay thế form validation hay chứng minh lịch khả thi. Fixture hiện đã triển khai chỉ là fixture của storage tests; FX-01–05 trong báo cáo M02 còn cần chuyển thành dữ liệu tích hợp.

Changelog: v0.5 file / Components v0.2 / Screens v0.5 / Mock v0.3 — đồng bộ bốn baseline, Tokens giữ v0.2; chưa mở toàn bộ Day 3.
