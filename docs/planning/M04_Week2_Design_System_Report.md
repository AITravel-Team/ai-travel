# Báo cáo Tuần 2 -- Vai trò M04

## Design System -- Design Tokens Contract v0.1

**Dự án:** AI Travel\
**Tuần:** Week 2\
**Vai trò:** M04 -- Design System (task W2-04)\
**Ngày báo cáo:** 20/11/2026\
**Phiên bản:** v0.1 -- Draft, chờ review (đã chỉnh theo phản hồi của M01 ngày 20/11/2026)\
**Trạng thái:** Hoàn thành phân tích và đề xuất tài liệu; chưa cập nhật
`apps/mobile/src/theme`, chưa chạy test trên runtime. Mọi giá trị màu/font
bên dưới ở trạng thái **proposed** (đề xuất để M01 chọn), chưa phải theme đã duyệt.

------------------------------------------------------------------------

## 1. Tổng quan

M04 phụ trách Design Tokens Contract v0.1: theme, color, typography,
spacing, radius, elevation và layout (nguồn: D03/D10/D11, mục *Design
Tokens Contract* trong `docs/design/design-system.md`). Tuần 2 chỉ có
**một theme** (không dark mode, không brand riêng) và chỉ dùng mock data.

Báo cáo này gồm: (1) nhu cầu token từ M05/M06/M07/M10, (2) danh sách token
và giá trị đề xuất, (3) kiểm tra contrast đã tính bằng script, (4) quy tắc
dùng token, (5) các điểm cần M01/M05/M09/M10 xác nhận. Những phần chưa có
quyết định được ghi rõ là **TBD / pending**.

Căn cứ đã đọc: `AGENTS.md` (root và `apps/mobile`),
`docs/planning/week-02-plan.md`, `docs/design/design-system.md`,
`docs/planning/agent-guide.md`, `docs/product/ai-context.md`,
`docs/product/decision-log.md`, báo cáo M05, tham chiếu token của skill
(`design-system/token-spec.md`) và file hiện có
`apps/mobile/src/theme/index.ts` (ghi rõ là giá trị tạm, chưa phải
contract được duyệt).

## 2. Nhu cầu token từ các vai trò khác

### 2.1. M05 -- UI Component Library

Báo cáo M05 (mục 7 và C-09) yêu cầu M04 cung cấp: màu primary, màu chữ,
`color-border-default`, `color-border-error`, màu nền, typography,
spacing, radius và chiều cao component. M05 cũng nêu component không được
hard-code mã HEX và lỗi không chỉ biểu đạt bằng màu.

Điểm cần thống nhất: M05 viết token dạng kebab-case
(`color-border-error`), còn Contract dùng dạng chấm
(`color.border.error`). M04 đề xuất **giữ dạng chấm trong contract** và
truy cập trong code là `theme.color.border.error` (xem T-01).

### 2.2. M06 / M07 -- Mobile UI Part A/B

**Đã đối chiếu báo cáo M06** (`docs/planning/m06-day1-day2-report.md`,
commit 28e98c3): M06 chỉ nêu một yêu cầu gửi M04 là token
`color-border-error` (mục 7 trong bảng chờ duyệt của M06); token này đã có
trong bảng 3.2. Các nhu cầu giao diện khác của M06 (viền đỏ kèm chữ lỗi,
khóa input khi loading, spinner, toast lỗi, card danh sách, trạng thái
rỗng) đều dùng được token hiện có, chưa phát sinh token mới. Việc đổi tên
prop `loading`/`busy` là của M05/M06, không thuộc token. Báo cáo M07 chưa
được đối chiếu (xem phần đối chiếu một phần commit M07 bên dưới).

**Đối chiếu một phần commit M07** (`ddcebe8`, SC-03/04/05 trong
`apps/mobile/src/features/itinerary/`). Mới xem 4/10 file
(`ItineraryModule`, `SC03`, `SC04`, `SC05`); **chưa đối chiếu**
`SharedComponentsMock.tsx`, `mockData.ts`, `types.ts` và báo cáo
`m07-day1-day2-report.md`. Nhận xét về token dưới đây chỉ áp dụng cho 4
file đã xem và cần đối chiếu lại khi xem đủ file và báo cáo M07:

-   M07 đang dùng **16 mã HEX khác nhau viết thẳng trong `StyleSheet`**
    (ví dụ `#2D3748`, `#718096`, `#E53E3E`, `#38A169`) và số pixel rời,
    chưa dùng token. Đây là bản tạm trước khi có contract; cần thay bằng
    token sau khi M01 duyệt, không phải lỗi của M07.
-   Một số cặp màu M07 đang dùng **không đạt 4.5:1 cho chữ nhỏ** (tính
    bằng script, chưa đo trên máy): `#718096` trên trắng 4.02:1 (và
    3.83:1 trên `#F7FAFC`), `#E53E3E` (chữ "Cũ") 4.13:1, `#38A169` (chữ
    "Mới") 3.25:1, `#3182CE` (nhãn Ngày) 4.03:1. Bộ màu đề xuất ở mục 3
    tránh các cặp này.
-   Viền `#E2E8F0` trên trắng chỉ 1.23:1, thấp hơn ngưỡng 3:1 cho viền
    của control (không áp dụng cho đường kẻ trang trí).
-   Chữ có cỡ 12--13 và dùng emoji làm icon; token `typography.caption`
    (12/16) và quy tắc "lỗi có chữ/icon kèm màu" vẫn áp dụng được. Màu đỏ
    / xanh phân biệt "Cũ/Mới" đã có nhãn chữ và gạch ngang kèm theo.
-   Nhu cầu token mới từ M07: màu diff cũ/mới (`color.diff.removed`,
    `color.diff.added`, đều cần chữ ≥ 4.5:1) và `color.border.subtle` cho
    đường kẻ phân cách. Đã bổ sung đầy đủ ở mục 3.2 và 3.2.1 (trạng thái
    proposed); M05/M07 xác nhận sau consumer review (T-07).
-   Ghi chú để M01/M09 xem: kế hoạch ghi nguồn code của feature chỉ sau
    gate (Day 3, `execution_authorized: false`), nhưng commit M07 đã có
    source UI. Mục này không thuộc quyền của M04, chỉ nêu để nhóm thống
    nhất.

**Nhu cầu giao diện theo màn hình (SC-01 → SC-06)**, đều dùng được token ở mục 3:

-   Form SC-01: viền lỗi + chữ lỗi, trạng thái disabled khi đang tải.
-   SC-02: loading, banner/toast lỗi có Retry.
-   SC-03/04/05: timeline (đường nối, giờ, tiêu đề), nhãn trạng thái bản
    nháp (pending/warning/conflict/unverified), phân biệt dữ liệu
    mock/verified/unknown **bằng chữ/icon kèm màu**.
-   SC-06: card chuyến đã lưu, trạng thái rỗng/lỗi.

### 2.3. M10 -- QA & Usability

Cần danh sách cặp màu foreground/background thực dùng để đo contrast, và
một số `controlMinTarget` để kiểm tra vùng chạm. Bảng contrast ở mục 4 là
bản tính trước bằng công thức WCAG; M10 vẫn cần đo lại trên build thật.

**Đã đối chiếu tài liệu M10** (commit `81babc0`:
`docs/testing/w2-10/w2-10-qa-readiness-review.md` và
`w2-10-qa-usability.md`, status draft v0.1, 16 case / 30 biến thể, tất cả
NOT RUN):

-   M10 sẽ đo contrast **trên theme thực dùng**, ghi cặp màu và cách đo,
    theo ngưỡng 4.5:1 (chữ thường) và 3:1 (chữ lớn/UI); không lấy token
    mẫu của skill làm kết quả. Khớp cách trình bày ở mục 4: M10 cần bảng
    cặp màu của M04 để đo, và bảng này có thể dùng làm danh sách đầu vào.
-   Vùng chạm: M10 kiểm 44pt (iOS) / 48dp (Android) và ghi kích thước thực.
    `layout.controlMinTarget` = 48 đáp ứng cả hai.
-   Cỡ chữ lớn: M10 thử mốc 200% khi OS hỗ trợ, ghi clipping/chồng chữ và
    khả năng cuộn. Điều này củng cố quy tắc ở mục 5 (không đặt chiều cao
    cố định cho khối chữ; tên địa điểm dài phải xuống dòng).
-   M10 cũng kiểm tra TalkBack/VoiceOver và việc lỗi/unknown/chờ xác nhận
    **không chỉ phân biệt bằng màu**, khớp ràng buộc `feedback.*` đã nêu.
-   Môi trường M10 dự kiến: **chỉ Android emulator** (`Medium_Phone_API_37.0`).
    iOS và thiết bị thật chưa kiểm tra, nên token chưa có bằng chứng trên
    iOS (ví dụ shadow/elevation, font hệ thống). Lỗi ADB `ENV-M10-01` còn
    OPEN, chờ M09; M10 chưa chạy được app.
-   Mốc M10 ghi là source `fe24f9b`, trước khi có token của M04; cần cập
    nhật baseline sau khi có theme theo contract.

## 3. Cấu trúc và danh sách token đề xuất

Cấu trúc 3 tầng theo contract: **primitive → semantic → component alias**.
Component (M05) chỉ đọc token **semantic** hoặc alias component, không đọc
primitive hay literal. Giá trị bên dưới là đề xuất kỹ thuật, kích thước là
đơn vị logic của React Native (không phải CSS px).

### 3.1. Primitive (giá trị thô, chỉ M04 dùng)

| Primitive | Giá trị đề xuất | Ghi chú |
| --- | --- | --- |
| `palette.white` | `#FFFFFF` | Giữ từ theme tạm hiện có |
| `palette.ink` | `#17202A` | Giữ từ theme tạm hiện có |
| `palette.slate700` | `#414D5C` | Giữ từ theme tạm hiện có (`muted`) |
| `palette.slate600` | `#5B6674` | Chữ trên nền disabled |
| `palette.stone500` | `#857D70` | Viền control |
| `palette.stone200` | `#E6E2D9` | Nền disabled, đường nối timeline |
| `palette.ochre400` | `#E0A030` | Điểm nhấn **chỉ trang trí** (không chữ) |
| `palette.ochre900` / `ochre50` | `#7A4E00` / `#FCEFD0` | Chữ / nền badge nhấn |
| `palette.indigo700` | `#2B3F7A` | Màu chính, chàm (indigo) -- **chờ M01** |
| `palette.indigo900` | `#1E2E63` | Pressed / selected text |
| `palette.indigo100` | `#E4E9F7` | Selected surface |
| `palette.red700` | `#B3261E` | Lỗi |
| `palette.red900` / `red50` | `#8C1D18` / `#FDECEA` | Chữ / nền banner lỗi |
| `palette.amber900` / `amber50` | `#6B4300` / `#FFF1D0` | Cảnh báo |
| `palette.green900` / `green50` | `#14532D` / `#E6F4EA` | Thành công |
| `palette.blue700` | `#1F6FB5` | Focus ring |
| `palette.blue900` / `blue50` | `#1D4E6B` / `#E6F0F5` | Thông tin / unknown / mock |

Hướng màu đề xuất (proposed): **chàm (indigo) + vàng nghệ trên nền trắng**, gợi nhớ vải
nhuộm chàm và tường vàng Hội An, tránh bộ teal/xám xanh quen thuộc. Vàng
nghệ (`palette.ochre400` = `#E0A030`, contrast 2.27:1 trên nền trắng) chỉ
dùng **trang trí** (gạch chân tiêu đề, chấm timeline), không mang nghĩa
một mình và không dùng cho chữ. Chữ dùng `palette.ochre900` (`#7A4E00`) trên
`palette.ochre50` (`#FCEFD0`). Không có quyết định thương hiệu nào đã duyệt;
M01 có thể chọn hướng khác (T-02).

### 3.2. Semantic -- Color

| Token | Alias primitive | Consumer | Tình trạng |
| --- | --- | --- | --- |
| `color.surface.canvas` | white | Nền màn hình (**M04 chốt đề xuất: nền trắng**, chờ M01) | Proposed |
| `color.surface.default` | white | Card/Input/Panel | Proposed |
| `color.surface.raised` | white (+ elevation.card) | Card nổi | Proposed |
| `color.text.primary` | ink | Mọi text chính | Proposed |
| `color.text.secondary` | slate700 | Helper, mô tả | Proposed |
| `color.text.inverse` | white | Chữ trên nền tối | Proposed |
| `color.text.link` | indigo700 | Link/Retry dạng text | Proposed |
| `color.action.primary` | indigo700 | ActionButton primary | Proposed |
| `color.action.primaryPressed` | indigo900 | Trạng thái pressed | Proposed |
| `color.action.onPrimary` | white | Chữ trên primary | Proposed |
| `color.action.disabled` | stone200 | Nền disabled | Proposed |
| `color.action.onDisabled` | slate600 | Chữ disabled | Proposed |
| `color.action.selectedSurface` | indigo100 | AppChip/Choice được chọn | Proposed |
| `color.action.selectedText` | indigo900 | Chữ khi được chọn | Proposed |
| `color.border.default` | stone500 | Viền input/choice | Proposed |
| `color.border.subtle` | stone200 | Viền mảnh của card, đường nối timeline (do canvas và card cùng nền trắng) | Proposed |
| `color.border.error` | red700 | Viền lỗi (M05 yêu cầu) | Proposed |
| `color.border.focus` | blue700 | Focus ring | Proposed |
| `color.feedback.error` / `onError` / `errorSurface` | red700 / red900 / red50 | Banner, validation, toast | Proposed |
| `color.feedback.warning` (+ `onWarning`, `warningSurface`) | amber900 trên amber50 | Draft warning, conflict mềm | Proposed |
| `color.feedback.success` (+ `onSuccess`, `successSurface`) | green900 trên green50 | Lưu thành công | Proposed |
| `color.feedback.info` (+ `onInfo`, `infoSurface`) | blue900 trên blue50 | Mock / unknown / thông tin | Proposed |

Ràng buộc đã ghi trong contract: **mọi `feedback.*` phải đi kèm chữ hoặc
icon**, không chỉ màu. `unknown` **không** dùng style success (khớp
FeedbackBanner của M05).

### 3.2.1. Semantic -- Diff và evidence (bổ sung theo consumer review)

Các token này **dùng lại primitive/alias sẵn có**, không thêm màu mới, nên
contrast kế thừa từ bảng mục 4. Tình trạng: **Proposed**.

| Token (chữ / nền) | Alias primitive | Consumer | Nhãn bắt buộc đi kèm |
| --- | --- | --- | --- |
| `color.diff.removed` / `color.diff.removedSurface` | red900 / red50 | Bản cũ trong so sánh (M07 SC-04/05) | Nhãn "Cũ" + gạch ngang |
| `color.diff.added` / `color.diff.addedSurface` | green900 / green50 | Bản mới trong so sánh | Nhãn "Mới" |
| `color.evidence.verified` / `...Surface` | green900 / green50 | Dữ liệu đã xác minh | Chữ/icon "Đã xác minh" |
| `color.evidence.mock` / `...Surface` | blue900 / blue50 | Dữ liệu mock | Chữ/icon "Mock" |
| `color.evidence.unknown` / `...Surface` | blue900 / blue50 | Chưa rõ nguồn; **không** dùng style success | Chữ/icon "Chưa rõ" |
| `color.evidence.pending` / `...Surface` | amber900 / amber50 | Chờ xác nhận | Chữ/icon "Chờ xác nhận" |
| `color.evidence.unverified` / `...Surface` | amber900 / amber50 | Chưa kiểm chứng | Chữ/icon "Chưa kiểm chứng" |
| `color.evidence.conflict` / `...Surface` | red900 / red50 | Xung đột dữ liệu | Chữ/icon "Xung đột" |

Lưu ý: `mock` và `unknown` đang cùng alias `info`, chỉ phân biệt bằng
nhãn chữ/icon; có cần màu riêng cho `unknown` hay không là câu hỏi mở
trong T-07. `color.border.subtle` đã có ở mục 3.2 cho đường kẻ phân cách.

### 3.3. Semantic -- Typography

Font hệ thống (San Francisco/Roboto) là lựa chọn đề xuất; chưa chọn font
tùy chỉnh và không cần tải font. Kích thước dùng `sp` (hỗ trợ text
scaling), không đặt chiều cao cố định cho khối chữ.

| Token | Size / line height | Weight | Dùng cho |
| --- | --- | --- | --- |
| `typography.title` | 28 / 36 | 700 | Tiêu đề màn hình (giữ theo theme tạm) |
| `typography.day` | 22 / 28 | 600 | DayHeader |
| `typography.body` | 16 / 24 | 400 | Nội dung, input |
| `typography.label` | 14 / 20 | 600 | Label field, nút nhỏ, chip |
| `typography.time` | 14 / 20 | 600 | Giờ trong timeline (đề xuất bật tabular numbers -- cần M09 kiểm tra hỗ trợ) |
| `typography.caption` | 12 / 16 | 400 | Helper/nhãn phụ, **không dưới 12** |

### 3.4. Semantic -- Spacing, radius, elevation, layout

| Token | Giá trị đề xuất | Ghi chú |
| --- | --- | --- |
| `spacing.xs / sm / md / lg / xl` | 4 / 8 / 16 / 24 / 32 | Lưới 4/8; `md`=16 và `lg`=24 khớp `contentGap`/`screenInset` của theme tạm |
| `radius.control` | 12 | Input, nút, chip |
| `radius.card` | 16 | Card, TimelineItem |
| `radius.panel` | 20 | ReviewConfirmationPanel |
| `radius.pill` | 999 | AppChip |
| `elevation.card` | 1 mức nhẹ | iOS: shadow; Android: `elevation` -- **không ép giống tuyệt đối** |
| `elevation.overlay` | 1 mức cao hơn | Toast/panel nổi |
| `layout.screenInset` | 24 | Lề màn hình, cộng safe area theo nền tảng |
| `layout.contentGap` | 16 | Khoảng cách giữa khối |
| `layout.controlMinTarget` | 48 | Vùng chạm tối thiểu (đáp ứng cả iOS 44 và Android 48) |
| `layout.controlMinHeight` | 48 | Chiều cao **tối thiểu** của input/nút (M05 yêu cầu "chiều cao component"); dùng `minHeight`, được phép giãn khi text scaling hoặc chữ xuống dòng |

Số `elevation` chưa có giá trị chi tiết: để M09 ánh xạ theo nền tảng
(T-05).

## 4. Kiểm tra contrast (đã tính, chưa đo trên thiết bị)

Bảng tính cho bộ màu đề xuất (chàm + vàng nghệ), tính bằng công thức WCAG 2.x bằng script Python, ngưỡng theo tài liệu
skill: 4.5:1 cho text thường, 3:1 cho UI/text lớn. Đây là **tính toán lý
thuyết từ mã màu**, không thay cho đo trên build thật.

| Cặp màu (foreground / background) | Tỉ lệ | Ngưỡng | Kết quả |
| --- | --- | --- | --- |
| `text.primary` / `surface.default` | 16.45:1 | 4.5 | Đạt |
| `text.primary` / `surface.canvas` | 16.45:1 | 4.5 | Đạt |
| `text.secondary` / `surface.default` | 8.60:1 | 4.5 | Đạt |
| `text.secondary` / `surface.canvas` | 8.60:1 | 4.5 | Đạt |
| `text.link` / `surface.default` | 10.03:1 | 4.5 | Đạt |
| `action.onPrimary` / `action.primary` | 10.03:1 | 4.5 | Đạt |
| `action.onPrimary` / `action.primaryPressed` | 12.91:1 | 4.5 | Đạt |
| `action.primary` (UI) / `surface.default` | 10.03:1 | 3.0 | Đạt |
| `action.onDisabled` / `action.disabled` | 4.52:1 | 4.5 (tham khảo) | Đạt sát ngưỡng |
| `border.default` / `surface.default` | 4.07:1 | 3.0 | Đạt |
| `border.default` / `surface.canvas` | 4.07:1 | 3.0 | Đạt |
| `feedback.error` / `surface.default` | 6.54:1 | 4.5 | Đạt |
| `border.error` / `surface.default` | 6.54:1 | 3.0 | Đạt |
| `onError` / `errorSurface` | 7.97:1 | 4.5 | Đạt |
| `onWarning` / `warningSurface` | 7.72:1 | 4.5 | Đạt |
| `onSuccess` / `successSurface` | 8.02:1 | 4.5 | Đạt |
| `onInfo` / `infoSurface` | 7.71:1 | 4.5 | Đạt |
| `ochre900` / `ochre50` | 6.31:1 | 4.5 | Đạt |
| `selectedText` / `selectedSurface` | 10.64:1 | 4.5 | Đạt |
| `border.focus` / `surface.default` | 5.25:1 | 3.0 | Đạt |
| `diff.removed` / `surface.default` | 9.11:1 | 4.5 | Đạt |
| `diff.added` / `surface.default` | 9.11:1 | 4.5 | Đạt |
| `diff.removed` / `diff.removedSurface` (= `onError` / `errorSurface`) | 7.97:1 | 4.5 | Đạt |
| `diff.added` / `diff.addedSurface` (= `onSuccess` / `successSurface`) | 8.02:1 | 4.5 | Đạt |
| `evidence.verified` / `Surface` | 8.02:1 | 4.5 | Đạt |
| `evidence.mock`, `evidence.unknown` / `Surface` | 7.71:1 | 4.5 | Đạt |
| `evidence.pending`, `evidence.unverified` / `Surface` | 7.72:1 | 4.5 | Đạt |
| `evidence.conflict` / `Surface` | 7.97:1 | 4.5 | Đạt |
| `border.subtle` / `surface.default` | 1.29:1 | -- | Không áp dụng ngưỡng 3:1: chỉ là đường kẻ trang trí, không mang nghĩa một mình |

Chưa kiểm tra: màu trên ảnh/nền động, trạng thái pressed của các
feedback, hiển thị trên màn hình ngoài trời, người mù màu (đã có chữ/icon
bổ sung theo quy tắc nhưng chưa kiểm thử thực tế).

## 5. Quy tắc dùng token (đề xuất để review)

-   Component chỉ dùng token **semantic**; không dùng primitive hoặc
    literal (HEX, số pixel) trong component hoặc màn hình.
-   Thiếu token: **báo M04 để bổ sung**, không tự thêm literal
    (M05/M06/M07 không sửa theme).
-   Đổi tên, xóa hoặc đổi type token là **breaking change**, cần
    M05/M06/M07 review trước khi áp dụng, và tăng version contract.
-   Giá trị còn `TBD` không được dùng như token hợp lệ trong code.
-   Một theme duy nhất; việc duyệt theme này **không** suy ra dark mode
    hay brand đã duyệt cho production.
-   Kích thước chữ có thể co giãn theo cài đặt hệ thống; layout không đặt
    chiều cao cố định cho khối chữ, tên địa điểm dài phải xuống dòng được.
-   Control dùng chiều cao **tối thiểu** (`layout.controlMinHeight`, áp
    dụng bằng `minHeight`), được phép giãn khi text scaling; không đặt
    `height` cố định cho input/nút.
-   Nhãn "verified" chỉ dùng khi dữ liệu có bằng chứng xác minh; màu token
    `evidence.*` không cấp trạng thái xác minh cho dữ liệu. `mock` và
    `unknown` luôn có nhãn rõ.
-   Token `diff.*` và `evidence.*` luôn đi kèm nhãn chữ hoặc icon (bản cũ
    có thêm gạch ngang); không dùng màu làm tín hiệu duy nhất.
-   Token ở trạng thái **proposed** chỉ chuyển sang approved khi M01 xác
    nhận; chưa được xem là giá trị đã chọn.

## 6. Hình dạng code đề xuất (chưa được tạo)

Chỉ để M09/M05 hình dung cách truy cập; **chưa tạo file**, đường dẫn cuối
cần M01/M09 duyệt trong allowlist task (hiện có
`apps/mobile/src/theme/index.ts` chứa giá trị tạm).

``` ts
// Proposal only -- not implemented, not approved.
theme.color.action.primary      // semantic, alias -> palette.indigo700
theme.color.border.error
theme.typography.body           // { fontSize: 16, lineHeight: 24, fontWeight: '400' }
theme.spacing.md                // 16
theme.radius.card               // 16
theme.layout.controlMinTarget   // 48
theme.layout.controlMinHeight   // 48, dùng làm minHeight
theme.color.diff.removed        // semantic, alias -> palette.red900
theme.color.evidence.verified   // semantic, alias -> palette.green900
```

## 7. Phân định trách nhiệm

| Nội dung | Chủ sở hữu |
| --- | --- |
| Tên/type/giá trị token, sửa lỗi theme | M04 |
| Dùng token trong component, báo token thiếu | M05 |
| Dùng token trong màn hình (không literal) | M06 / M07 |
| Chọn hướng visual, duyệt theme | M01 |
| Ánh xạ platform (shadow/elevation, font, tabular numbers) | M09 |
| Đo contrast/target thực tế | M10 |

## 8. Các quyết định đang chờ xác nhận

| Mã | Nội dung cần xác nhận | Vai trò liên quan |
| --- | --- | --- |
| T-01 | Dạng tên token: dạng chấm (`color.border.error`) hay kebab-case như báo cáo M05 | M04, M05, M09 |
| T-02 | Hướng visual/palette chính (chàm + vàng nghệ trên nền trắng đề xuất, chưa chọn) | M01 |
| T-03 | Dùng font hệ thống hay font tùy chỉnh; có bật tabular numbers cho giờ | M01, M09 |
| T-04 | Scale spacing 4/8/16/24/32 và radius 12/16/20 | M01, M05 |
| T-05 | Ánh xạ `elevation.card/overlay` theo iOS/Android | M09 |
| T-06 | `controlMinTarget` = 48 và `controlMinHeight` = 48 (tối thiểu, giãn khi text scaling) | M05, M10 |
| T-07 | Đã bổ sung (proposed) `color.diff.*`, `color.evidence.*`, `color.border.subtle`; cần M05/M07 xác nhận sau consumer review, và quyết định `unknown` có cần màu riêng khác `mock` hay không | M05, M07 |
| T-08 | Có cần high-contrast hay dark theme (ngoài phạm vi tuần 2 hiện tại) | M01 |

Các mục trên là câu hỏi mở, **không phải quyết định đã được phê duyệt**.
D01--D13 giữ nguyên.

## 9. Kế hoạch kiểm thử / review token

| Mã | Nội dung | Trạng thái |
| --- | --- | --- |
| TT-01 | Tính contrast các cặp màu thực dùng (mục 4) | Đã tính bằng script; chưa đo trên thiết bị |
| TT-02 | Kiểm tra token usage: không literal HEX/số pixel trong component | NOT RUN (chưa có code) |
| TT-03 | Typecheck theme (`pnpm typecheck` trong `apps/mobile`) | NOT RUN |
| TT-04 | Kiểm tra target size 48 trên thiết bị/emulator (M10 đo; iOS chưa có môi trường) | NOT RUN |
| TT-05 | Kiểm tra text scaling (tới 200%) với tên địa điểm dài (M10 đo) | NOT RUN |
| TT-06 | M05 thử contract với 11 component | NOT RUN |

## 10. Trạng thái deliverables

| Hạng mục | Trạng thái |
| --- | --- |
| Phân tích nhu cầu token từ M05/M06/M07/M10 | Đã chuẩn bị |
| Danh sách token (color/typography/spacing/radius/elevation/layout) | Đã đề xuất |
| Giá trị đề xuất | Đã đề xuất, **chờ M01 chọn** |
| Tính contrast | Đã tính bằng script |
| Quy tắc dùng token | Đã đề xuất |
| Phản hồi M01 (chấp nhận draft Day 1--2, 4 mục chỉnh sửa) | Đã chỉnh trong báo cáo này |
| Cập nhật nguồn chính `design-system.md#tokens` | Đã thực hiện trong PR (commit `08cc9fc` và commit gộp `main`); M01 đồng ý merge phần tài liệu draft Tokens v0.1 (20/11/2026) |
| Phê duyệt giá trị Proposed / triển khai `src/theme` | Chưa: M01 chỉ approve tài liệu draft, chưa duyệt palette/font/giá trị token |
| Review từ M01/M05/M09/M10 | Chưa hoàn tất |
| Cập nhật `apps/mobile/src/theme` | Chưa triển khai (chờ gate) |
| Test/đo trên runtime | Chưa chạy |

## 11. Kế hoạch tiếp theo

1.  Gửi báo cáo cho M01 để chọn hướng visual (T-02) và chốt T-03/T-04.
2.  Gửi M05 để đối chiếu tên token và token còn thiếu (T-01, T-07).
3.  Nhờ M09 xác nhận ánh xạ platform (T-05) và đường dẫn theme.
4.  Nhờ M10 chuẩn bị cách đo contrast/target trên build thật.
5.  *(Đã xong)* Cập nhật nguồn chính `docs/design/design-system.md#tokens`
    theo yêu cầu của M01; giá trị chưa được chọn giữ ở trạng thái
    proposed.
6.  Phối hợp M05/M09 thống nhất tên token, alias và cấu trúc truy cập
    (một chuẩn duy nhất, không để dot notation và kebab-case song song
    trong code) -- T-01.
7.  M05/M07 xác nhận token diff/evidence đáp ứng nhu cầu thực tế; thiếu
    token thì gửi M04 bổ sung, không tự thêm màu ngoài theme -- T-07.
8.  Chờ M01 chọn T-02/T-03/T-04; M04 tổng hợp xác nhận của consumers và
    technical review vào contract.
9.  Sau khi giá trị cần dùng được duyệt và có task triển khai cụ thể
    (mục tiêu Day 3): thay
    `apps/mobile/src/theme/index.ts` bằng theme theo contract, chạy
    typecheck, rồi bàn giao cho M05/M06/M07.

## 12. Kết luận

Trong tuần 2, M04 đã chuẩn bị Design Tokens Contract v0.1 gồm danh sách
token semantic, giá trị đề xuất, bảng contrast đã tính và quy tắc dùng
token để M05/M06/M07 tham chiếu. Đây là tài liệu đề xuất: palette và font
chưa được M01 chọn, source theme chưa được cập nhật, test chưa chạy và
các điểm T-01 đến T-08 vẫn cần xác nhận trước khi chuyển sang triển khai.

## 13. Lịch sử thay đổi

| Ngày | Thay đổi |
| --- | --- |
| 20/11/2026 | v0.1 draft Day 1--2 gửi M01. |
| 20/11/2026 | Chỉnh theo phản hồi M01: (1) bỏ ghi chú "v0.2", thống nhất v0.1 và sửa ghi chú đối chiếu M07 thành đối chiếu một phần; (2) đổi `layout.controlHeight` thành `layout.controlMinHeight` (tối thiểu, giãn khi text scaling); (3) bổ sung token `diff.*`, `evidence.*` (mục 3.2.1) và bảng contrast tương ứng; (4) đánh dấu giá trị là proposed. Sửa số contrast vàng nghệ `#E0A030` trên trắng từ 2.13:1 thành 2.27:1 (tính lại bằng script). |
| 20/11/2026 | Theo phản hồi M01 khi chấp nhận merge: cập nhật bảng trạng thái (mục 10), kế hoạch tiếp theo (mục 11) và thêm quy tắc nhãn `verified`. |
