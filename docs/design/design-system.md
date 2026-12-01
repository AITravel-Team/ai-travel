---
status: draft
version: "0.11"
updated: 2026-12-01
changelog: "v0.11 — Official Electric Getaway DS3;43 screens, archive DS2.1, QA/handoff tách native."
---

# AI Travel — Design System & Contracts v0.11

<a id="design-system-v30"></a>

## Design System v3.0 — Electric Getaway, baseline chính thức

Nguồn quyền: [PO-2026-12-01-03](../product/decision-log.md#po-2026-12-01-03). DS3 thay lớp visual, không thay requirements/schema hoặc mở Week4. Các phần visual DS2.1/Visual Baseline bên dưới là lịch sử; Component/Screen/Mock contracts phải đọc theo quyết định nghiệp vụ và dependency hiện hành.

- [Official library](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=304-107):60 variables,26 semantic color aliases,9styles,32 main components/6sets.
- [Official prototype43 màn](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=306-284), page322:1965; [gallery](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=307-339), [business patterns/focus](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=336-349).
- Archive bảo toàn: [DS2.1](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=121-107), [prototype trước DS3](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1625).
- [Node map](evidence/ds3-2026-12-01/frame-map.json), [structural QA](evidence/ds3-2026-12-01/structural-qa.json), [interaction report](evidence/ds3-2026-12-01/prototype-qa.json); [current handoff](../product/task07-design-handoff.md#ds3-current-handoff).

### Brand và semantic palette

Trẻ trung, chủ động, thông minh; Navy tạo chiều sâu, Cobalt hướng thao tác, Lime nhấn có chủ đích. Không dùng Lime thay warning hoặc tín hiệu xác minh.

| Role | Giá trị |
| --- | --- |
| Navy / text primary | #101C38 |
| Cobalt / pressed | #2558EF / #1940B8 |
| Lime / chữ trên Lime | #D6EE7A / #101C38 |
| Canvas / surface | #F7F9FD / #FFFFFF |
| Secondary text | #5A6477 |
| Control border / subtle | #8290AA / #CBD2E1 |
| Selected surface | #E9EEFF |
| Disabled surface / text | #E2E7F0 / #586276 |
| Error / surface | #AD263D / #FFF0F2 |
| Warning / surface | #805300 / #FFF4D6 |
| Success / surface | #206947 / #E9F6EF |
| Info / surface | #254D86 / #EDF3FC |
| Unknown / surface | #67458B / #F5EFFB |

Semantic colors alias về primitive. Unknown có nhãn + viền đứt; lỗi có chữ/recovery. Subtle không là dấu nhận biết duy nhất của control.

### Typography, spacing, surfaces và assets

- Outfit SemiBold: Display40/46, Title34/42, Section24/32.
- Plus Jakarta Sans: Body Regular/Strong SemiBold16/24; Action Bold15/22; Label SemiBold/Caption Regular12/18; Navigation SemiBold11/16.
- Caption chỉ metadata phụ; giờ/tiền chính dùng BodyStrong. Dấu tiếng Việt đã nhìn render; font assets/license/loading/fallback và DynamicType cần kiểm chứng khi triển khai.
- Spacing4/8/12/16/24/32/48; inset mẫu24; hai cột163+16+163 trên390. Radius control14/media18/reading surface28, surface phẳng; không card lồng card hoặc shadow trang trí.
- 390×900/status44/nav88 chỉ mô phỏng; safe area/keyboard runtime lấy từ thiết bị, không hardcode.
- Lucide vector24, stroke nhất quán. Ảnh Đà Nẵng–Hội An có tác giả/CC BY/CC BY-SA tại [credits](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=313-493), giữ crop/resize và điều kiện giấy phép; ảnh không chứng minh giá/giờ/POI verified.

### Components, states và React Native

ActionButton7 visual states, TextField4, BottomNavigation5, BudgetBasis2, Feedback5, Acknowledgment2; thêm ActivityRow/CostSummary/DiffRow/TripPreview/DestinationTile/IconButton. Đây là main components và instances thật, có Auto Layout/properties/binding, không ảnh flatten.

MinHeight48 đã đọc trên mains; không fixed-height runtime. Secondary có viền; busy spinner+nhãn đúng tác vụ. Button focus vòng navy có khoảng hở trắng2px; field focus biên cobalt2px bên trong, buffer ngoài chống clipping. Half-width focus đã render.

Giữ props label/busy/disabled/variant/onPress/accessibilityLabel đã duyệt. Accent trong Figma là visual role, không tự bổ sung runtime variant. RN cần theme mapping, font loading, Flex/ScrollView, dynamic safe-area/keyboard, accessibility labels/roles/state/focus và text reflow; không port tọa độ Figma.

Năm tab giữ thứ tự. Focused Generation/Draft/Review/Save ẩn nav; Back/Cancel rõ. Delay2s minh họa Figma không là timeout/latency policy.

### QA và giới hạn

43 màn đã render/review theo nhóm; sửa busy copy, field errors và focus clipping. Audit379 instances/1418 bound nodes,210 destination references/0missing,0 direct-frame overflow; official font chỉ Outfit/PlusJakartaSans.

15 cặp màu đại diện đã tính: cặp chữ thường>=4.5:1; border/white3.22:1 sát hơn, không giảm opacity. Không coi số cặp là toàn bộ accessibility PASS.

Present đã thao tác luồng chính và cuộn Draft; nhánh khác phân biệt graph với actual tại handoff. Initial-soft Save/draft-soft Confirm sau ack giữ0reaction do pending technical boundary.Present finding DS3-P01 vẫn NEEDS VERIFICATION theo handoff; không full click-through PASS.9AC incomplete,QR02/03,G1–G8 giữ nguyên. Native/runtime/VoiceOver/TalkBack/textscale/keyboard/offline cold-start/AI evaluation NOT RUN.

<a id="ds-refinement-v21"></a>

## Design System v2.1 — historical, superseded by DS3

[PO-2026-11-25-02](../product/decision-log.md#po-2026-11-25-02) phê duyệt DS v2.1 và sáu màn kiểm chứng, cho phép promote/rollout. Bộ palette, typography, nghiệp vụ và schema giữ nguyên. Đây là phê duyệt thiết kế, không nâng toàn bộ contracts draft thành approved hoặc cấp quyền sửa source.

- [Thư viện chính thức](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=126-241): trang **07 · Official · Design System v2.1**. Dùng lại collection `VariableCollectionId:122:107`, 58 semantic aliases và các component IDs đã kiểm chứng; không tạo thêm bộ token.
- [Prototype chính thức — Trang chủ](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626): trang **09 · Official · High-Fidelity Prototype v2.1**, đủ 35 màn. Các liên kết runtime chỉ là walkthrough dữ liệu mẫu.
- Trang 03/04/06 là **Archive**; trang 08 giữ mẫu đã duyệt làm **Reference**. Chúng không còn là baseline song song. Các primitive/vector/style phụ thuộc cũ được giữ để không phá instances lịch sử.
- Ba màn Home/Explore/Planner và Timeline/Draft/Review được PO chấp nhận; toàn bộ rollout mới dừng để PO nghiệm thu cuối.

Các bảng chuẩn hóa và đối soát dưới đây lưu bằng chứng đã hoàn thành ở đợt kiểm chứng; không thực hiện lại hoặc thay đổi kết quả native NOT RUN.

### Phát hiện và hướng xử lý

| Điểm trước refinement | Xử lý đã thực hiện trong DS v2.1 |
| --- | --- |
| Tên/metadata còn mang `proposedTheme`, semantic chưa phủ đủ roles | Một collection review có 58 aliases tới primitive đã duyệt: 45 màu + 13 spacing/radius/layout. Giữ primitive nguồn; không tự đổi giá trị hoặc xóa collection lịch sử. |
| Một số màu/layout còn literal hoặc binding rời rạc | Bind fills/strokes/padding/gaps/radii của components tái sử dụng vào semantic roles. Phân biệt geometry ảnh/icon với spacing; không coi mọi số pixel là token nghiệp vụ. |
| TextField error dùng sẵn thông báo VND cho mọi trường | Label/Value/Message/Show message; State default/focus/error/disabled. Error luôn hiện Message ngoài control; Show message chỉ ẩn/hiện helper ở các trạng thái khác. Không sửa props React Native. |
| Nút không giãn đúng khi nhãn dài | Nhãn FILL + textAutoResize HEIGHT, button HUG với minHeight; label dài xuống dòng thay vì tràn. Busy/disabled giữ semantics hiện hành. |
| Control nửa hàng vẫn giữ phần ruột 342 | TextField control/label/value FILL theo instance width; đã kiểm chứng ở 163 để dùng cặp số ngày/số người. |
| Header, card ảnh và nav thiếu composition contract rõ | Shared TopBar, SectionHeading, TravelMedia; DestinationCard compact/featured; NavItem default/selected/focus với icon swap. |
| Nhịp nội dung lặp và ảnh lớn chiếm form | Home ưu tiên giá trị + CTA; Explore ưu tiên nội dung điểm đến; Planner bỏ hero trang trí, ưu tiên năm trường bắt buộc. Không thêm search live/rating/weather/chat. |

### Tokens, variables và styles

Collection **AI Travel / Refinement v2.1 · PO Review** chỉ chứa alias semantic tới primitive hiện có. Tên slash tương ứng namespace Markdown: `color/action/primary` ↔ `color.action.primary`, `spacing/md` ↔ `spacing.md`, `radius/control` ↔ `radius.control`. Màu error accent dùng `#B3261E`, onError dùng `#8C1D18`; focus dùng `#064E5C` và khoảng hở trắng, đúng bảng token đã chốt. Không lấy focus primitive cũ còn trỏ màu primary làm nguồn mới.

Scopes tách theo surface/text/stroke/gap/radius/size, không dùng ALL_SCOPES. WEB syntax `var(--...)` là convention xuất design token, **không khẳng định CSS variables hoặc native resources đã tồn tại**; không sinh code Android/iOS hoặc đổi mapping runtime trong nhiệm vụ này. Figma aliases chỉ là representation, shared source contracts vẫn do owners quản lý.

Tái sử dụng 8 text styles hiện có: title 28/36/700; section/day 22/28/700; body 16/24/400; bodyStrong/time/button 16/24/700; label 14/20/500; caption 12/16/400. Roboto trên Figma là mẫu hệ thống Android; không ép iOS tải Roboto. Không thay font, không thêm scale typography hay elevation mới.

Spacing giữ 4/8/16/24/32, inset 24, content gap 16, radius 12/16/20/999, min target/control 48. Nút mẫu thường cao 56 do padding 16 + chữ 24; đây là kết quả layout, không thay minimum 48. Control form thường 64 và giãn theo text/helper. Khoảng focus/border và geometry media/icon không được nhầm với spacing scale. Safe area phải đọc thực tế khi triển khai; số 20 dưới nav chỉ là mô phỏng trên canvas.

### Component inventory và quy tắc sử dụng

| Họ component | Variants/properties / kiểm chứng |
| --- | --- |
| ActionButton | Giữ 4 variants × 4 states = 16; nhãn dài giãn chiều cao; không thêm hành động nghiệp vụ. |
| TextField | 4 states; Label, Value, Message, Show message. Lỗi bắt buộc có chữ; helper có thể ẩn. Focus có vòng ngoài và khoảng hở trắng; label luôn hiện. |
| DayTab / FeedbackBanner | Giữ 2 trạng thái chọn và 6 loại feedback; unknown trung tính/viền đứt, mock/info có icon và biên trái, warning có tam giác. Không dùng success cho unknown. |
| TimelineCard / DiffRow / DayHeader / TextAction / TravelBadge | Tái sử dụng, bind semantics và wrap nội dung; không chứa side effects hoặc quyết định gate. |
| TopBar / SectionHeading | Một căn lề/nhịp chữ cho ba mẫu, min header 48, chiều cao HUG thay vì frame 100 mặc định. |
| TravelMedia / DestinationCard | Ảnh tham khảo có nguồn; card compact/featured, giữ image fill gốc/crop phù hợp. Không dùng ảnh làm bằng chứng verified. DestinationHero cũ vẫn được giữ như thành phần minh họa, không thay photo asset bằng minh họa AI. |
| NavItem / BottomNavigation | NavItem default/selected/focus; icon swap, nhãn luôn hiện, selected có marker. BottomNavigation có 5 Active variants, thứ tự không đổi. Không nâng AI Planner thành FAB hay chatbot. |

Vector icons dùng chung grid 24, nét 1.8; không emoji làm icon chức năng. Nguồn ảnh và giấy phép giữ ở mục Product Prototype v2.0 bên dưới. Không đổi hình thức guest hoặc thêm quyền truy cập/đăng nhập. Các màn Focus/Generation/Draft/Review vẫn theo quy tắc ẩn nav đã duyệt; ba mẫu không thay luồng này.

### Kiểm chứng đợt đầu, tiêu chí review và giới hạn

Sáu màn chính của đợt đầu dùng cùng collection, text styles và component instances. Home → Explore/Planner và ba mục tương ứng của nav có liên kết trong trang mẫu. Trips/Personal, chi tiết địa điểm, generation và dữ liệu form vẫn thuộc prototype đầy đủ trang 06; không tạo thêm màn hoặc lối tắt bỏ qua Detail. Trang mẫu không giả vờ thực hiện nghiệp vụ/lưu dữ liệu.

Đã kiểm tra ảnh render, text overflow chiều ngang, style bindings, biến thể và layout hẹp. Specimen bổ sung: TextField 163 có label/message dài, nút nhãn dài tăng từ 56 lên 80 và banner unknown nhiều dòng. Đây là phép kiểm tra Figma Auto Layout, **không phải text scaling 200%/VoiceOver/TalkBack/native runtime**. Permission-denied không bổ sung vì mẫu không xin quyền.

Đã tính lại 20 cặp màu từ giá trị variable thực tế: 16 cặp chữ ≥4.5:1 và 4 cặp biên ≥3:1. Cyan/vàng trang trí không tính như chữ/control. Bảng contrast baseline ở dưới vẫn là nguồn đầy đủ của các mapping đã chốt. Validator contrast của skill chạy thành công trên bộ theme đi kèm; kết quả đó không thay cho phép tính variable thực tế hoặc QA thiết bị.

**Đã được PO xác nhận:** DS và sáu màn chính theo PO-2026-11-25-02. Rollout toàn bộ đã thực hiện trên trang 09; chờ nghiệm thu cuối. Không đổi palette/font/nghiệp vụ, source hoặc GitHub.



<a id="ds-v21-conditional-review"></a>

### Điều kiện PO — đối soát và bằng chứng đợt đầu

Nguồn: [PO-2026-11-25-01](../product/decision-log.md#po-2026-11-25-01). Ba mẫu Home/Explore/AI Planner được chấp nhận về vai trò đại diện, **chất lượng trực quan vẫn chờ PO xác nhận**. Bổ sung [Timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=138-335), [Draft Editing](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=138-437), [Review & Confirm](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=138-551). Checking, blocked/unknown, applied và discard là bốn biến thể hỗ trợ kiểm chứng các quy tắc đã có, không mở rộng chức năng. Trang 08 hiện có sáu màn chính + bốn biến thể; không phải rollout 35 màn trang 06.

#### A. Bộ 20 và bảng 28 contrast có quan hệ gì?

Đã đọc lại giá trị **45 color variables hiện tại** trong collection v2.1 qua Figma MCP, resolve alias → primitive → HEX, rồi đối chiếu từng foreground/background với 28 dòng Visual Baseline v1.0. Giữ thứ tự foreground/background để truy vết vai trò dù phép tính contrast có tính đối xứng; giữ ngưỡng chữ/biên riêng. VB-xx và RF-xx chỉ là số dòng kiểm tra, không phải mã yêu cầu hoặc OQ.

- Bộ refinement có 20 phép thử nhưng chỉ **16 cặp HEX phân biệt**, vì các alias diff/feedback/link tái sử dụng cùng màu. Không được gọi là 20 màu hoặc 20 cặp màu duy nhất.
- Tất cả 20 phép thử tìm được cặp màu tương ứng trong bảng 28; các giá trị này khớp **20 dòng baseline**. Điều này được xác minh bằng dữ liệu, không giả định từ số lượng.
- Tám dòng chưa được kiểm trong bộ 20: VB-03 Link / canvas; VB-15 Danger label / danger; VB-16 Danger label / pressed; VB-17 Accent label / accentSurface; VB-20 Tab chưa chọn / selectedSurface; VB-21 Text phụ / infoSurface; VB-22 Text phụ / surface.subtle; VB-23 Text phụ / unknownSurface. Đợt này đã tính lại riêng cả 28 dòng; 28/28 đạt ngưỡng của từng dòng, sai khác số hiển thị tối đa khoảng 0.005 do làm tròn.
- Cùng HEX không đồng nghĩa cùng vai trò UI đã được kiểm. Ví dụ info text và info accent dùng cùng cặp màu nhưng có ngưỡng/ý nghĩa riêng; contrast không chứng minh hình dạng, focus hoặc trạng thái đúng.

| Phép thử refinement | Token foreground / background | Dòng baseline cùng HEX có thứ tự |
| --- | --- | --- |
| RF-01 | `text/primary` / `surface/canvas` | VB-01 |
| RF-02 | `text/secondary` / `surface/canvas` | VB-02 |
| RF-03 | `action/onPrimary` / `action/primary` | VB-04, VB-26 |
| RF-04 | `action/onPrimary` / `action/primaryPressed` | VB-05, VB-27 |
| RF-05 | `action/onSecondary` / `action/secondarySurface` | VB-06 |
| RF-06 | `action/onSecondary` / `action/secondaryPressed` | VB-07 |
| RF-07 | `action/onDisabled` / `action/disabled` | VB-09 |
| RF-08 | `action/selectedText` / `action/selectedSurface` | VB-08, VB-13, VB-28 |
| RF-09 | `feedback/onError` / `feedback/errorSurface` | VB-10 |
| RF-10 | `feedback/onWarning` / `feedback/warningSurface` | VB-11 |
| RF-11 | `feedback/onSuccess` / `feedback/successSurface` | VB-12 |
| RF-12 | `feedback/onInfo` / `feedback/infoSurface` | VB-08, VB-13, VB-28 |
| RF-13 | `feedback/onUnknown` / `feedback/unknownSurface` | VB-14 |
| RF-14 | `diff/removed` / `diff/removedSurface` | VB-10 |
| RF-15 | `diff/added` / `diff/addedSurface` | VB-12 |
| RF-16 | `text/link` / `surface/subtle` | VB-06 |
| RF-17 | `border/default` / `surface/canvas` | VB-18 |
| RF-18 | `border/default` / `surface/subtle` | VB-24 |
| RF-19 | `border/default` / `action/selectedSurface` | VB-25 |
| RF-20 | `border/focus` / `surface/canvas` | VB-19 |

**Lưu ý cặp sát ngưỡng:** secondary pressed (`#086B7C` / `#CDEDF3`) khoảng 4.99:1 là cặp chữ có biên an toàn thấp nhất trong tập này: giữ chữ 100% opacity, đúng surface, không overlay ảnh/gradient hoặc làm nhạt thêm. Border default trên selectedSurface khoảng 3.56:1: giữ màu/độ rõ, không thay bằng subtle. Disabled 5.49:1 vẫn giữ cặp màu riêng, không dùng opacity toàn control. `border.subtle` không dùng làm dấu nhận biết control; trắng trên cyan khoảng 1.81:1 không dùng cho chữ/CTA; vàng trên teal khoảng 3.53:1 không dùng cho chữ nhỏ. Không thay palette để né kiểm tra.

#### B. Focus, minimum và navigation — kiểm tra trực tiếp

- [Focus specimens](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=136-481): hai viewport thực sự bật clipping, rộng 342, hai cột 163 và gap 16. Kiểm từng vị trí focus trái/phải sát mép. Ring 2, stroke INSIDE, wrapper padding 4 tạo khoảng trắng 2; wrapper/control không clip. Bounding box ring nằm trọn trong mọi clipping ancestor và ảnh render không bị cắt. Đây là xác minh Figma, không phải focus trên thiết bị.
- 16 Button variants đều có `minHeight=48` bind canonical variable; 4 TextField roots và control bên trong đều có minimum 48 (cao thực tế 64/72/92 tùy trạng thái). DayTab/TextAction minimum 48; NavItem minimum cao 60 và rộng 48, kích thước mẫu khoảng 68×60. Không suy minimum từ ảnh screenshot.
- [Safe-area specimens](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=136-509): inset 0/20/34 cho nav HUG cao 68/88/102. Item FILL chia chiều ngang, selected có nền + marker + nhãn. Số 390/88/20 là geometry mô phỏng, không phải hằng số runtime. Khi code sau này, safe area đọc từ nền tảng; chỉ cộng inset một lần và đặt viewport/footer theo kích thước nav đo được, không che nội dung hoặc home gesture. Native/window hẹp/chữ lớn vẫn cần kiểm riêng.
- Timeline có nav; Draft/Review/Checking/Blocked/Discard không có nav. Back từ Draft đi qua xác nhận bỏ; Back/Sửa tiếp từ Review giữ draft. Không có liên kết trên nút Confirm busy/disabled. Các timer và thay đổi trong Figma là walkthrough dữ liệu cố định, không xác minh reducer/revision/storage.

#### C. Lịch sử điều kiện promote và trách nhiệm review

**Cập nhật hiệu lực:** PO-2026-11-25-02 đã đáp ứng bước xác nhận/promote. Các bước 2–5 dưới đây là quy trình review đã thiết lập, không phải yêu cầu xin lại quyền rollout. Bản cũ được archive, DS v2.1 là nguồn active duy nhất. Nghiệm thu cuối rollout vẫn chờ PO; không đóng OQ.
2. M01 xác nhận chất lượng sáu màn chính và các specimen; M04/M05 xác nhận inventory/bindings/states, M03/M08 rà flow/copy/evidence, M09 rà mapping không đổi nghiệp vụ, M10 ghi kết quả kiểm tra thiết kế và phần native NOT RUN. Đây là review đúng chuyên môn, không xin lại quyền giao task.
3. Sau xác nhận: chọn chính collection/component IDs candidate hiện có làm nguồn active, đổi nhãn review sang active; đưa baseline cũ về Archive/Reference. Không tạo thêm bộ token thứ ba hoặc để hai bộ official cùng hiệu lực. Giữ phiên bản cũ để đối chiếu; không xóa.
4. M05 thực hiện mapping bên dưới; M06/M07 đối chiếu consumer overrides, ảnh, label và trạng thái. M03 giữ flow/anchors; không đổi routes source, schema hoặc ActionButton API từ việc swap Figma. Với InputField phải chuyển message từng trường, không mang lỗi VND mặc định sang field khác.
5. Rollout từng nhóm màn, lưu screenshot trước/sau và checklist. M10/M08 rà; M01 chốt nghiệm thu. Nếu regression thì giữ batch chưa nghiệm thu, sửa trong candidate; không tự publish/promote cả 35 màn.

| Nguồn cũ | Candidate / ánh xạ | Điều kiện khi swap |
| --- | --- | --- |
| `28:107 ActionButton` | `122:166 ActionButton` | Giữ Label/Variant/State; HUG và minHeight 48. |
| `28:148 InputField` | `124:115 TextField` | Label/Value/State tương ứng; chuyển helper/error sang Message; error không được ẩn. |
| `28:159 DayTab` | `122:211 DayTab` | Giữ Label/State; minHeight 48 canonical. |
| `28:162 FeedbackBanner` | `122:216 FeedbackBanner` | Giữ Title/Body/Type; kiểm wrap và dấu hiệu ngoài màu. |
| `20:171 ActivityCard` | `122:254 TimelineCard` | Giữ Start/End/Title; giờ bắt đầu/kết thúc theo time style hiện hành. |
| `29:345 DiffRow` | `122:241 DiffRow` | Giữ Title/Before/After; nhãn Cũ/Mới, wrap không che nội dung. |
| `29:353 DayHeader` | `122:249 DayHeader` | Giữ Title/Subtitle; anchors ngày không thay nghiệp vụ. |
| `39:201 TextAction` | `122:266 TextAction` | Giữ Label; minHeight 48. |
| `39:203 TravelBadge` | `122:268 TravelBadge` | Giữ Label/evidence; không tự đổi mock thành verified. |
| `91:143 BottomNavigation` | `124:156 BottomNavigation` | Giữ Active; NavItem instances và sizing theo safe area. |
| `91:294 DestinationCard` | `125:245 DestinationCard` | Giữ Title/Subtitle; chọn compact/featured; bảo toàn imageHash. |
| `91:298 PersonalRow` | `122:275 PersonalRow` | Giữ Title/Subtitle; không thêm authentication. |
| `header/heading/media frame rời` | `124:312 / 140:586 / 124:315 / 124:318` | TopBar/FocusedTopBar, heading và media dùng chung; không đổi chức năng hoặc props source React Native. |

**Checklist cho từng màn trước khi nghiệm thu:** (a) đúng token/style/component active và không palette/font drift; (b) title, thời gian, diff, lỗi và CTA có hierarchy rõ, không tràn/cắt nội dung thiết yếu; (c) vùng bấm ≥48 và focus không clip ở các mép/columns; (d) nav/Back/Cancel, footer/scroll/safe area đúng ngữ cảnh; (e) trạng thái áp dụng được có recovery, mock/unknown không thành verified/success; (f) dữ liệu và copy khớp flow/Decision Log, name/time/diff trước-sau nhất quán; (g) ảnh có nguồn và crop phù hợp; (h) screenshot được review trực quan và pending/NOT RUN được ghi đúng. Pixel/layout checks không thay native accessibility, keyboard, screen reader hoặc kiểm chứng nghiệp vụ runtime.

Trạng thái sáu màn: **PO visual acceptance APPROVED** theo PO-2026-11-25-02. Đã rollout cả Save/Reopen và các trạng thái còn lại. Nghiệm thu cuối 35 màn là bước riêng, đang chờ PO.


<a id="frontend-v21-local"></a>

## Ánh xạ frontend local theo PO-2026-11-26-01

`apps/mobile/src/theme/index.ts` giữ palette/typography/spacing/radius của DS v2.1. `PrototypeLayout` quản lý header, vùng cuộn, CTA và SafeAreaView; `BottomNavigation` tái sử dụng ở năm mục, ẩn khi generation/draft/review/saving/reading và save error. `TravelMedia`/`DestinationCard` dùng ảnh CC và icon được tải từ Figma, không dùng ảnh nguyên màn làm implementation. `DiffRow` tách tên/giờ Cũ–Mới; components controlled không trực tiếp gọi storage/AI.

Provider chung quản lý input/canonical budget/current/draft/storage bridge; schema 0.2 và reducer/apply gate giữ nguyên. Optional preferences/transport chỉ ghi khi người dùng nhập, không tự chọn từ Explore. Các tham số QA `qaScenario`/`qaCheck` chỉ fault injection trong development; không tạo thêm production soft taxonomy. Chi tiết frame mapping, tests và giới hạn tại [QA frontend v2.1](https://github.com/AITravel-Team/ai-travel/blob/feat/week2-frontend-v21/docs/testing/w2-10/frontend-v21/README.md). Đây là đầu ra local chờ PO, chưa phải phiên bản GitHub đã publish hoặc native accessibility PASS.

<a id="prototype-v21-final"></a>

## Rollout v2.1 — bàn giao ngày 25/11/2026

| Nhóm | Màn hình / trạng thái đã hoàn thiện |
| --- | --- |
| Sản phẩm và chế độ khách — 7 | Home, Explore, Hội An Detail, Mỹ Khê Detail, Personal, Help, Privacy |
| Nhập liệu và generation — 7 | Input theo nhóm, Input theo người, Input lỗi/disabled, Generation loading, Generation error, Generation unknown, Credits |
| Chỉnh sửa và kiểm tra — 7 | Timeline, Draft, Checking, Review ready, Hard conflict, Unknown check, Stale check |
| Xác nhận và lưu — 7 | Check error, Soft-only review, Timeline updated, Discard từ Draft, Discard từ Review, Saving, Saved |
| Chuyến đi và phục hồi — 7 | Trips, Reading, Reopened, Offline, Empty, Read error không tương thích, Save error |

### Kết quả kiểm tra và phạm vi bằng chứng

- Render thực tế 35 màn, review theo 5 nhóm; render riêng nội dung cuộn dài để không bỏ sót trường tùy chọn, diff và ngày 2/3. Giữ text/layer/components editable, không dùng ảnh chụp nguyên màn làm UI.
- Sửa image override Mỹ Khê đúng nguồn CC; đồng bộ summary/ngày/giờ và ba thay đổi trên hai hoạt động; thu gọn nhịp Timeline và đưa Mở lịch trình vào footer cố định. Nội dung dài cuộn trong viewport riêng, không nằm dưới footer.
- Kiểm tra cấu trúc: đích chuyển màn cùng trang official; nút busy/disabled không có click; nav ẩn ở luồng tập trung; Back Draft qua xác nhận bỏ, Back Review/Sửa tiếp giữ draft. Focus/minHeight/binding dùng lại components đã duyệt; safe area là mô phỏng, không phải hằng số runtime.
- Luồng chính: Home → Input → Generation → Timeline → Draft → Checking → Review → Updated → Saving → Saved → Reopened. Explore → Detail → Input không tự thêm/chọn POI.
- Các starting points riêng cho lỗi/unknown/hard/stale/soft/offline/empty/save/read error. Retry dữ liệu không tương thích → Reading → Read error, không giả thành công. Generation unknown không tự đi tới success.
- Figma là các snapshot cố định: không nhập/chia ngân sách, chạy reducer/check engine, lưu/đọc offline thật hoặc thực thi revision. Trường hợp Save trực tiếp và Save sau sửa là fixture minh họa, không mô phỏng persistence theo mọi đường đi. Timer chỉ mô tả diễn tiến mẫu, không phải SLA/timeout đã duyệt.
- Chưa thực hiện usability với người dùng, native accessibility, keyboard/screen reader/text scaling trên iOS/Android; không gán PASS runtime từ kiểm tra Figma. Không chạy lại tests source vì không sửa React Native.

M04/M05 quản lý DS; M03/M08 đối chiếu flow/copy; M06/M07 tham chiếu màn nghiệp vụ; M09 review ánh xạ khi PO cho đồng bộ code; M10 kiểm thử thiết bị sau tích hợp. Đây là trách nhiệm review, không phải xác nhận các thành viên đã thực hiện review này.

### Đầu vào BA Week 3 và các quyết định còn mở

Research/Persona/Pain → Feature Map/Flow tại M03 §0 → contracts và DS tại file này → trang Figma 09 → PRD/User Stories/AC cần review riêng. Không đổi evidence hoặc suy tất cả màn đại diện thành cam kết MVP. Soft taxonomy, unknown recovery ngoài phần đã duyệt, navigation lifecycle/runtime, rounding display, migration và ngưỡng usability vẫn PENDING. PO nghiệm thu thiết kế cuối trước đồng bộ code; Issues/PR giữ nguyên.

<a id="product-prototype-v2"></a>

## Product Prototype v2.0 — lịch sử trước rollout v2.1

Approved design scope: [PO-2026-11-24-01](../product/decision-log.md#po-2026-11-24-01). [Figma v2](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=92-107), trang **06 · AI Travel · Product Prototype v2.0**; [foundations mới](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=90-107), trang **05 · AI Travel · Product Foundations v2.0**. V1 trên trang 03/04 giữ nguyên để đối chiếu. Thiết kế mới chờ PO review đầu ra, không phải implementation hoặc QA runtime PASS.

### Navigation component — design-only

- Thứ tự: Trang chủ / Khám phá / AI Planner / Chuyến đi / Cá nhân. AI Planner là một destination, không là FAB hoặc chatbot.
- Shared component `AITravel/v2/BottomNavigation`, năm biến thể Active; mỗi tab có vector icon và nhãn luôn hiển thị. Selected có nền selectedSurface + marker + nhãn, không chỉ màu.
- Canvas thiết kế 390×900: mỗi item 68×60, gap 8; bar 88 gồm vùng mô phỏng safe area dưới 20. Khi code sau này phải dùng safe area thực, không hardcode chiều cao theo ảnh. Nav caption dùng token hiện hành; cỡ chữ lớn phải giãn layout, không cắt nhãn.
- Nav hiện trên các màn chính, ẩn trong Generation/Draft/Review/saving/discard. Các vùng footer không che viewport; nội dung dài cuộn. Back/Cancel có mục đích rõ ràng, không tự confirm hoặc bỏ draft.
- Với cửa sổ hẹp/chữ lớn/tablet: cần review bố cục adaptive và nền tảng trước code. Figma 390 không chứng minh text scaling/screen reader hoặc Android/iOS tương đương.
- Không đổi ActionButton API, không đổi schema, không thêm variants nút code. Reuse components/tokens/styles; các component v2 bổ sung là thiết kế Figma, chưa là public API frontend.

### Editorial layout và hình ảnh

Giữ teal/cyan/vàng/trắng, font hệ thống và scale đã chốt. Dashboard dùng ảnh địa điểm lớn, headline có khoảng thở, một CTA Planner nổi bật và nội dung khám phá có chọn lọc; không ghép dashboard KPI giả, rating giả hoặc “cá nhân hóa” chưa có căn cứ. Chi tiết và Timeline ưu tiên thông tin/giờ; ảnh hỗ trợ ngữ cảnh, không thay nội dung thiết yếu.

Ảnh được crop/resize, có attribution trong Cá nhân → Về AI Travel và foundations:

| Asset | Tác giả / giấy phép / nguồn |
| --- | --- |
| Hội An (I) | Supanut Arunoprayote; [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); [Wikimedia source](https://commons.wikimedia.org/wiki/File:Hoi_An_(I).jpg) |
| My Khe Beach, Da Nang, Vietnam | Ray in Manila; [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/); [Wikimedia source](https://commons.wikimedia.org/wiki/File:My_Khe_Beach,_Da_Nang,_Vietnam.jpg) |

Không coi ảnh thật là POI/giá/giờ đã verified; dữ liệu lịch vẫn mock. Tham khảo cách tách khám phá và hành trình tại [Airbnb](https://www.airbnb.com/help/article/4192) và cách ưu tiên itinerary tại [Wanderlog](https://wanderlog.com/); chỉ học nguyên tắc tổ chức nội dung, không sao chép UI, assets, booking/map/cộng đồng hoặc cam kết tính năng của họ.

### Review thiết kế và giới hạn bằng chứng

Kiểm tra từng frame: chữ không tràn, CTA không bị che, component instances/style bindings, nav đúng mục/đúng nơi ẩn, đường quay lại và error recovery, label mock/unknown, không success sai thời điểm. Kiểm tra cấu trúc và ảnh render không thay cho thử Present với người dùng hoặc accessibility trên thiết bị. Permission-denied không tạo màn riêng vì prototype không yêu cầu vị trí/camera/tài khoản; Explore dùng nội dung cố định, không giả lập API live. Taxonomy soft/recovery chưa duyệt tiếp tục pending.


Bốn section dưới là nguồn chính duy nhất cho interfaces Tuần 2; không phải code hoặc phê duyệt sản phẩm. [Kế hoạch/OQ/gate](../planning/week-02-plan.md) quản lý quyết định chờ; [Agent Guide](../planning/agent-guide.md) quản lý phương án kỹ thuật. File v0.10, Tokens v0.3 / Components v0.2 / Screens v0.5 / Mock Schema v0.3 giữ draft vì còn phần kỹ thuật/nghiệp vụ chưa duyệt; visual Tokens v0.3 đã được M01 chốt tại VISUAL-2026-11-23-02; bốn baseline theo PO-2026-11-21-01 approved đúng mục. [PO-2026-11-20-01](../product/decision-log.md#po-2026-11-20-01) duyệt một phần sản phẩm/visual; review kỹ thuật/consumer và giá trị chưa chọn vẫn pending. Không coi cả file approved hoặc có quyền code.

<a id="tokens"></a>

## Design Tokens Contract v0.3 — historical visual values

Owner M04; consumer M05/M06/M07; technical review M09; visual/product owner M01.

<a id="visual-2026-11-23-02"></a>

### AI Travel — Visual Baseline v1.0

**Mã: VISUAL-2026-11-23-02 — APPROVED BY M01 về visual cho prototype Tuần 2.**
Nguồn phê duyệt: [PO-2026-11-23-01 — Phê duyệt AI Travel Visual Baseline v1.0](../product/decision-log.md#po-2026-11-23-01), ghi nhận yêu cầu M01 cập nhật Design System để chốt visual ngày 23/11/2026. Quyết định này thay thế riêng hướng chàm và mapping visual cũ; không thay đổi D01–D13 hoặc quyền triển khai task.

Chọn **teal đậm làm màu tương tác chính, cyan và vàng làm màu nhấn, nền trắng**. Thay hướng chàm và các giá trị Proposed của phương án VISUAL-2026-11-23-01 bằng baseline dưới đây; không áp dụng đồng thời hai palette. Giữ font hệ thống, spacing/radius đã duyệt trước đó. Các quyết định D01–D13 về sản phẩm không thay đổi.

Phạm vi duyệt gồm bảng màu, phân cấp typography, spacing/radius/layout và mapping visual của component dưới đây. Đây không phải xác nhận implementation, kết quả QA, đóng toàn bộ OQ/T-01–T-08 hoặc cấp quyền mở rộng task code. Dark mode, backend/AI thật và migration không thuộc thay đổi visual này. Năm mục điều hướng được duyệt bổ sung riêng ở PO-2026-11-24-01, chỉ trong phạm vi thiết kế prototype.

Nguồn dùng khi triển khai: baseline tại mục này; [Component Contracts](#components), [Screen Contracts](#screens), [Mock Schema](#mock), [kế hoạch Tuần 2](../planning/week-02-plan.md) và [quyết định PO](../product/decision-log.md). Phương pháp thiết kế: [mobile-uiux-pro-max](../../.agents/skills/mobile-uiux-pro-max/SKILL.md). Skill hỗ trợ thiết kế, không thay thế phê duyệt PO.

Prototype chính thức: [Figma — Prototype v1.0, SC-01 đến SC-06](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=43-107), trang **04 · AI Travel · Prototype v1.0**. Đây là baseline v1 được bảo toàn; cấu trúc hiện hành dùng Product Prototype v2 phía trên, không tự cấp quyền code mới. Figma là nguồn tham chiếu giao diện; shared contracts và Decision Log là nguồn hành vi/nghiệp vụ. Nếu có khác biệt, báo M01 và giữ quy tắc đã duyệt, không tự suy diễn.

Tham chiếu visual: [Figma — Visual System](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=29-107), [hai màn Nhập liệu/Timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=20-185). Figma thể hiện cách dùng; bảng token trong file này là nguồn contract. Bản chàm ở trang 01 chỉ giữ để đối chiếu, không là baseline mới.

Visual Baseline v1.0 là phiên bản của tiêu chuẩn giao diện; không thay thế số phiên bản file v0.10 hoặc Design Tokens Contract v0.3. Các contract nghiệp vụ và schema giữ phiên bản hiện hành.

### Nguyên tắc màu và tokens

- Teal đậm dùng cho CTA, link và tab đang chọn; cyan sáng chỉ làm điểm nhấn trang trí. Không đặt chữ trắng trên cyan sáng.
- Màu vàng nhấn được sử dụng có giới hạn cho marker ngày, badge du lịch và minh họa. Không dùng vàng trang trí thay trạng thái warning.
- Primitive → semantic → component; component chỉ đọc semantic/component alias, không rải mã HEX trong màn hình.
- Giữ namespace contract hiện có. Các tên ngắn như `Sea/...` trên Figma không tự đổi props hoặc public API trong code.
- Mỗi surface phải có màu chữ tương ứng. Trạng thái luôn có nhãn chữ/icon hoặc hình dạng bổ sung; không dựa riêng màu.

| Namespace / token | Giá trị đã chốt | Cách dùng |
| --- | --- | --- |
| `color.surface.canvas/default/raised` | `#FFFFFF` | Nền trắng; raised không tự có shadow |
| `color.surface.subtle` | `#F3FAFB` | Nền nhẹ, secondary button |
| `color.text.primary/secondary/inverse/link` | `#0B2B36` / `#4A6670` / `#FFFFFF` / `#086B7C` | Một họ xám xanh; inverse chỉ trên nền đủ contrast |
| `color.action.primary/primaryPressed/onPrimary` | `#086B7C` / `#064E5C` / `#FFFFFF` | CTA chính và pressed |
| `color.action.secondarySurface/secondaryPressed/onSecondary` | `#F3FAFB` / `#CDEDF3` / `#086B7C` | Hành động phụ có viền border.default 1 ở cả default/pressed; không dùng làm dấu selected |
| `color.action.disabled/onDisabled` | `#DCE7EA` / `#435E67` | Cặp màu riêng, không giảm opacity toàn control |
| `color.action.selectedSurface/selectedText` | `#E3F6FA` / `#0B4F5C` | Choice được chọn có nhãn/trạng thái; tab ngày đang chọn dùng teal/white để rõ hơn |
| `color.border.default/subtle/error/focus` | `#0A8CA3` / `#CFE7EB` / `#B3261E` / `#064E5C` | default cho control/card tương tác; subtle chỉ trang trí; focus là vòng ngoài 2, cách control bằng khoảng trắng 2 |
| `color.feedback.error/onError/errorSurface` | `#B3261E` / `#8C1D18` / `#FDECEA` | Error accent/biên, chữ và nền |
| `color.feedback.warning/onWarning/warningSurface` | `#714300` / `#714300` / `#FFF4DC` | Bắt buộc nhãn cảnh báo + icon tam giác; không tự thêm taxonomy |
| `color.feedback.success/onSuccess/successSurface` | `#14532D` / `#14532D` / `#E6F4EA` | Chỉ khi thao tác thực sự thành công |
| `color.feedback.info/onInfo/infoSurface` | `#0B4F5C` / `#0B4F5C` / `#E3F6FA` | Banner có icon thông tin + viền trái 4 bằng info; không dùng hình dạng chip/selected tab |
| `color.feedback.unknown/onUnknown/unknownSurface` | `#334B55` / `#334B55` / `#EDF2F4` | Trung tính, nhãn “Chưa xác định kết quả”, viền đứt; không dùng success |
| `color.diff.removed/removedSurface` | Alias onError/errorSurface | Có nhãn Cũ; không chỉ dùng màu đỏ |
| `color.diff.added/addedSurface` | Alias onSuccess/successSurface | Có nhãn Mới; không chỉ dùng màu xanh |
| `color.evidence.*` | verified→success; mock→info; unknown→unknown; pending/unverified→warning; conflict→error | Phải có nhãn; fixture/mock không được tự gắn verified |
| `color.decoration.sea/lantern` | `#22D3EE` / `#FFB703` | Cyan và vàng nhấn chỉ dùng cho trang trí; không là biên/focus thiết yếu |
| `color.decoration.lanternSurface/onLantern` | `#FFF0CC` / `#7A4300` | Chỉ minh họa/khối trang trí. Badge du lịch dùng canvas trắng + text.primary + chấm lantern, không dùng nền vàng nhạt giống warning |

Các alias mới nằm trong cùng theme; M04/M05/M09 thống nhất ánh xạ Figma → theme trước khi tích hợp. Bảng này chốt giá trị visual, không yêu cầu cài token generator, đổi framework hoặc viết source trong tác vụ này.

### Typography, spacing và layout

Font hệ thống: Android dùng Roboto theo hệ thống, iOS dùng font hệ thống tương ứng. Không tải font tùy chỉnh hoặc ép iOS dùng Roboto. Giá trị logical units ở font scale mặc định; implementation phải cho hệ điều hành scale và hỗ trợ tên địa điểm dài.

| Token | fontSize / lineHeight / fontWeight | Vai trò |
| --- | --- | --- |
| `typography.title` | 28 / 36 / 700 | Tiêu đề màn hình |
| `typography.day` | 22 / 28 / 700 | Ngày/section Timeline |
| `typography.body` | 16 / 24 / 400 | Nội dung chính và thông báo quan trọng |
| `typography.bodyStrong` | 16 / 24 / 700 | Tên hoạt động, số tiền quan trọng |
| `typography.label` | 14 / 20 / 500 | Nhãn control, thao tác phụ |
| `typography.time` | 16 / 24 / 700 | Giờ trên Timeline; tăng từ bản đề xuất cũ 14 |
| `typography.button` | 16 / 24 / 700 | Nhãn nút |
| `typography.caption` | 12 / 16 / 400 | Metadata phụ, không thay body cho nội dung thiết yếu |

| Token/quy tắc | Giá trị đã chốt |
| --- | --- |
| `spacing.xs/sm/md/lg/xl` | 4 / 8 / 16 / 24 / 32 |
| `radius.control/card/panel/pill` | 12 / 16 / 20 / 999 |
| `layout.screenInset/contentGap` | 24 / 16; cộng safe area đúng một lần |
| `layout.controlMinTarget/controlMinHeight` | 48 / 48; dùng minHeight, cho giãn theo chữ |
| Khoảng cách vùng bấm | Tối thiểu 8; tab ngày và link có vùng bấm phù hợp |
| Padding control | Ngang 16, dọc ít nhất 8; chiều cao thực tế có thể lớn hơn 48 |
| Nội dung dài | Cho cuộn và xuống dòng; không cắt chức năng hoặc nội dung thiết yếu |
| CTA | Một CTA nổi bật mỗi màn/panel; có thể đặt vùng cuối màn hình nếu không che nội dung/focus/bàn phím |
| `elevation.card` | Phẳng: không shadow/elevation mặc định |
| `elevation.overlay` | Mapping iOS/Android tiếp tục PENDING M09; không lấy shadow từ mockup làm chuẩn runtime |

Tabular numbers, shadow overlay, safe-area/keyboard implementation và hỗ trợ accessibility trên thiết bị vẫn cần M09/M05/M10 kiểm tra. Chỉ light theme trong Tuần 2; không tự bổ sung dark/high-contrast theme.

### Quy tắc hiển thị và trạng thái component

Giữ props ActionButton theo PO-2026-11-21-01: `label, busy, disabled, variant, onPress, accessibilityLabel`. Không thêm variant nghiệp vụ; default/pressed/busy/disabled là trạng thái hiển thị.

| Component/variant | Mapping đã chốt |
| --- | --- |
| ActionButton primary | primary/onPrimary; pressed primaryPressed |
| ActionButton secondary | secondarySurface/onSecondary; pressed secondaryPressed; viền border.default 1 cho cả hai trạng thái để vùng bấm rõ trên canvas trắng |
| ActionButton outline | Canvas trắng, chữ và biên primary; pressed surface.subtle |
| ActionButton danger | Nền error `#B3261E`, chữ trắng; pressed onError `#8C1D18`; chỉ dùng cho hành động phá hủy theo policy đã duyệt |
| disabled | disabled/onDisabled; chặn thao tác |
| busy | Spinner theo màu chữ, giữ kích thước; chặn bấm lặp khi busy hoặc disabled |
| TextField default/focus | Label luôn hiện; biên default 1. Focus thêm vòng ngoài border.focus rộng 2, khoảng hở trắng 2; không chỉ tăng độ dày biên hoặc dùng placeholder làm nhãn |
| TextField error | Viền error + thông báo lỗi bằng chữ liên kết đúng trường; không chỉ viền đỏ |
| TextField disabled | Cặp disabled/onDisabled; không nhận thao tác |
| DayHeader / DayTab | Marker vàng chỉ trang trí; tab đang chọn primary/onPrimary, tab khác selectedSurface với chữ primary; có trạng thái selected |
| TimelineCard | Giờ time 16/24; tên bodyStrong; metadata caption. Card tĩnh được dùng border.subtle; card bấm/chỉnh được phải có border.default và affordance chữ/icon rõ; tên dài xuống dòng |
| Diff | Cũ/Mới có nhãn chữ và màu alias; nội dung được lấy từ draft/current theo contract |
| FeedbackBanner | Mọi loại có nhãn; info/mock có icon thông tin + viền trái 4, warning có icon tam giác; unknown trung tính + viền đứt. Banner không mang hình dạng/trạng thái selected |

Các trạng thái visual trên không thay `canConfirm`, revision, hard/soft taxonomy, flow Hủy/Từ chối, R2-02/R3-05 hoặc policy lưu. Những phần chưa được chốt trong contracts/Decision Log vẫn PENDING.

Quy tắc focus áp dụng cho mọi control nhận focus, kể cả nút primary/danger: từ trong ra ngoài là control → khoảng hở `color.surface.canvas` trắng rộng 2 → vòng `color.border.focus` rộng 2. Không vẽ trực tiếp vòng teal trên nền nút teal. Input vẫn giữ biên gốc; vòng ngoài là tín hiệu bổ sung độc lập, không chỉ khác 1/2 độ dày. Wrapper phải chừa ít nhất 4 để ring không bị cắt; không che focus bởi scroll viewport, footer hoặc bàn phím. Đây là mô tả visual; M09/M05 xác nhận cách triển khai focus của từng nền tảng.

### Định hướng hình ảnh và nội dung thị giác

- Dùng minh họa/ảnh chủ đề biển Đà Nẵng và đèn lồng Hội An có chọn lọc ở hero/card điểm đến; không để ảnh lấn át form hoặc Timeline.
- Chữ và CTA đặt trên surface đặc đủ contrast. Không đặt chữ trực tiếp lên ảnh nhiều chi tiết nếu chưa kiểm contrast thực tế.
- Minh họa AI trên Figma được ghi nhận là minh họa, không phải ảnh POI đã xác minh, bằng chứng giá/giờ hoặc lịch trình khả thi thực tế.
- Không lấy lại nhân vật, hình ảnh hoặc thương hiệu từ ảnh tham chiếu khi chưa có quyền sử dụng. Không tự thêm màn Chào, chatbot hoặc Community chỉ để dùng hình ảnh. Explore và năm tab chỉ được dùng đúng phạm vi thiết kế trong PO-2026-11-24-01.

### Kiểm tra contrast

Tính lại ngày 23/11/2026 bằng relative luminance sRGB trên màu đặc, không opacity/ảnh/gradient. **28/28 cặp dưới đạt ngưỡng tính toán**. Đây không phải PASS runtime, chứng nhận accessibility, đo ngoài nắng hoặc kiểm tra toàn bộ cách phối màu có thể có.

| Cặp | Foreground / background | Tỷ lệ | Ngưỡng |
| --- | --- | --- | --- |
| VB-01 · Text chính / canvas | `#0B2B36` / `#FFFFFF` | 14.86:1 | 4.5:1 |
| VB-02 · Text phụ / canvas | `#4A6670` / `#FFFFFF` | 6.13:1 | 4.5:1 |
| VB-03 · Link / canvas | `#086B7C` / `#FFFFFF` | 6.17:1 | 4.5:1 |
| VB-04 · Primary label / primary | `#FFFFFF` / `#086B7C` | 6.17:1 | 4.5:1 |
| VB-05 · Primary label / pressed | `#FFFFFF` / `#064E5C` | 9.32:1 | 4.5:1 |
| VB-06 · Secondary label / surface | `#086B7C` / `#F3FAFB` | 5.84:1 | 4.5:1 |
| VB-07 · Secondary label / pressed | `#086B7C` / `#CDEDF3` | 4.99:1 | 4.5:1 |
| VB-08 · Selected label / selectedSurface | `#0B4F5C` / `#E3F6FA` | 8.23:1 | 4.5:1 |
| VB-09 · Disabled label / disabled | `#435E67` / `#DCE7EA` | 5.49:1 | 4.5:1 |
| VB-10 · Error / errorSurface | `#8C1D18` / `#FDECEA` | 7.97:1 | 4.5:1 |
| VB-11 · Warning / warningSurface | `#714300` / `#FFF4DC` | 7.67:1 | 4.5:1 |
| VB-12 · Success / successSurface | `#14532D` / `#E6F4EA` | 8.02:1 | 4.5:1 |
| VB-13 · Info / infoSurface | `#0B4F5C` / `#E3F6FA` | 8.23:1 | 4.5:1 |
| VB-14 · Unknown / unknownSurface | `#334B55` / `#EDF2F4` | 8.17:1 | 4.5:1 |
| VB-15 · Danger label / danger | `#FFFFFF` / `#B3261E` | 6.54:1 | 4.5:1 |
| VB-16 · Danger label / pressed | `#FFFFFF` / `#8C1D18` | 9.11:1 | 4.5:1 |
| VB-17 · Accent label / accentSurface | `#7A4300` / `#FFF0CC` | 7.07:1 | 4.5:1 |
| VB-18 · Border mặc định / canvas | `#0A8CA3` / `#FFFFFF` | 3.97:1 | 3:1 |
| VB-19 · Focus ring / gap trắng | `#064E5C` / `#FFFFFF` | 9.32:1 | 3:1 |
| VB-20 · Tab chưa chọn / selectedSurface | `#086B7C` / `#E3F6FA` | 5.53:1 | 4.5:1 |
| VB-21 · Text phụ / infoSurface | `#4A6670` / `#E3F6FA` | 5.50:1 | 4.5:1 |
| VB-22 · Text phụ / surface.subtle | `#4A6670` / `#F3FAFB` | 5.80:1 | 4.5:1 |
| VB-23 · Text phụ / unknownSurface | `#4A6670` / `#EDF2F4` | 5.43:1 | 4.5:1 |
| VB-24 · Border mặc định / secondarySurface | `#0A8CA3` / `#F3FAFB` | 3.76:1 | 3:1 |
| VB-25 · Border mặc định / selectedSurface | `#0A8CA3` / `#E3F6FA` | 3.56:1 | 3:1 |
| VB-26 · Gap trắng / primary | `#FFFFFF` / `#086B7C` | 6.17:1 | 3:1 |
| VB-27 · Gap trắng / primaryPressed | `#FFFFFF` / `#064E5C` | 9.32:1 | 3:1 |
| VB-28 · Info accent / infoSurface | `#0B4F5C` / `#E3F6FA` | 8.23:1 | 3:1 |

Trong các cặp chữ đã liệt kê, secondaryPressed (4.99:1) là cặp sát ngưỡng 4.5:1 nhất; không thêm opacity hoặc đổi nền tùy ý. Vàng #FFB703 trên teal #086B7C chỉ đạt 3.53:1: chỉ dùng trang trí hoặc đồ họa đủ contrast, không dùng cho chữ nhỏ.

Chữ trắng trên cyan `#22D3EE` chỉ đạt 1.81:1 nên không dùng. `border.subtle` chỉ trang trí, không là biên control hoặc dấu hiệu duy nhất. Cần kiểm lại bất kỳ cặp/opacity/ảnh nền mới nào khi triển khai.


### Phạm vi phê duyệt và các hạng mục cần xác nhận

| Mục | Trạng thái hiện hành |
| --- | --- |
| T-01: shape/naming và mapping code | PENDING M04/M05/M09; giữ namespace hiện có, không rename ngầm |
| T-02: palette/vai trò màu | APPROVED về visual theo Visual Baseline v1.0 |
| T-03: font/typography | APPROVED visual theo scale trên; tabular/platform render còn kiểm tra |
| T-04: spacing/radius/layout | APPROVED visual theo bảng; reflow/safe area thực tế cần kiểm thử |
| T-05: elevation | Card phẳng APPROVED visual; overlay platform mapping PENDING |
| T-06: touch target/minHeight | Chốt giá trị 48; M05 triển khai và M10 đo trên build |
| T-07: diff/evidence | Chốt mapping visual và phân biệt unknown/mock; không duyệt thêm taxonomy/copy nghiệp vụ |
| T-08: theme/accessibility | Light theme Tuần 2; kiểm thử contrast thực tế, font scale 200%, TalkBack/VoiceOver vẫn NOT RUN |

M04 cập nhật theme trong Issue #15 theo phạm vi được giao; M05 dùng chung cho #16; M06/M07 tham chiếu cùng theme. M09 rà API/mapping/platform; M10 kiểm trên build. Giữ `foundationTheme` cho consumer cũ đến khi có PR chuyển đổi có kiểm tra. Chốt tài liệu không tự đóng Issue #15 hoặc xác nhận code đã xong.

Lần cập nhật này đồng bộ Design System, Decision Log và các tài liệu điều phối liên quan. Báo cáo lịch sử giữ nguyên; khi bàn giao dùng PO-2026-11-23-01 và baseline hiện hành tại đây. Figma v1.0 được giữ để đối chiếu; Figma Product Prototype v2 bổ sung năm tab theo PO-2026-11-24-01; các nhánh điều hướng chỉ là mô phỏng, không phải xác nhận runtime hoặc nghiệm thu.

<a id="visual-proposal-2026-11-23-01"></a>

### Lưu vết anchor phương án chàm cũ — không còn hiệu lực

VISUAL-2026-11-23-01 là phương án chàm lịch sử, đã được thay thế bởi [PO-2026-11-23-01](../product/decision-log.md#po-2026-11-23-01) và [Visual Baseline v1.0](#visual-2026-11-23-02). Anchor này chỉ giữ tương thích liên kết cũ; không là nguồn giá trị hiện hành. Không duy trì bảng palette chàm song song.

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
- [x] Drafted: Tokens v0.3 (visual chốt theo PO-2026-11-23-01, mapping/runtime còn pending), Component contracts v0.2, Screen contracts draft v0.5, Mock Schema draft v0.3 (đồng bộ các quy tắc R2-02, R3-05 và nhãn trạng thái từ review M08).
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
| v0.3 / file; Tokens v0.1 (20/11/2026) | Theo phản hồi M01: thêm giá trị Proposed, `layout.controlMinHeight`, token `diff.*`/`evidence.*`/`border.*`, chi tiết hóa `onFeedback`, ghi đối chiếu M07 một phần; chưa tạo code | draft; PENDING (M01 chọn T-02/T-03/T-04) |
| v0.4 / file; Tokens v0.2, Screens v0.4, Mock v0.2 | Đồng bộ PO-2026-11-20-01 theo từng mục; Components giữ v0.1; không triển khai source | draft; sản phẩm approved một phần, kỹ thuật/chi tiết pending |
| v0.4 / bổ sung PO-2026-11-20-02 | Làm rõ tám phương án theo xác nhận PO; giữ taxonomy/kỹ thuật pending; không code | draft; approved theo từng mục, execution false |
| v0.5 / file; Components v0.2, Screens v0.5, Mock v0.3 | Đồng bộ bốn baseline PO-2026-11-21-01; Tokens v0.2 tại thời điểm đó | draft; approved đúng baseline, kỹ thuật/nghiệp vụ khác pending |
| v0.6 / file; Tokens v0.3 | Phê duyệt AI Travel Visual Baseline v1.0 theo PO-2026-11-23-01; secondary/focus/info/badge/card rõ trạng thái; bảng contrast 28 cặp | Visual approved trong phạm vi nêu; mapping/platform/QA còn pending; không sửa code |
| v0.7 / file; Tokens v0.3 | Năm tab, IA và Product Prototype v2 theo PO-2026-11-24-01; giữ visual/schema/source code | Design-only; đầu ra chờ PO review |
| v0.8 / file; Tokens v0.3 | DS Refinement v2.1: chuẩn hóa alias/components, đối soát contrast 20/28, focus/minHeight/safe area và sáu màn kiểm chứng | PO phê duyệt có điều kiện; chưa promote hoặc rollout toàn bộ |
| v0.10 / file; DS v2.1 | Task07 reuse 35 màn + 8 state đại diện, ba compositions; giữ palette/type/tokens/contracts | PO-2026-12-01-01; visual evidence có giới hạn, chờ PO nghiệm thu cuối |
| v0.9 / file; DS v2.1 | Promote DS đã duyệt và rollout 35 màn, giữ archive, nối prototype và visual QA | PO-2026-11-25-02; nghiệm thu cuối chờ PO; không đổi code |


### Đồng bộ breaking contract ngày 21/11/2026

Nguồn [PO-2026-11-21-01](../product/decision-log.md#po-2026-11-21-01). Không triển khai reducer/UI/check engine/budget editor trong đợt này. Budget chia lẻ là display xấp xỉ (có nhãn), giữ total exact; rawAmount là snapshot input/display, không tự parse lại để đổi groupTotalVnd. Quy tắc đổi travelerCount và rounding hiển thị cụ thể vẫn pending.

Storage schema "0.2" bắt buộc Activity.name, budget.currency VND, budget.groupTotalVnd; từ chối "0.1" có lỗi rõ, giữ dữ liệu. Migration/khôi phục dữ liệu cũ pending, không clear tự động. Validator này không thay thế form validation hay chứng minh lịch khả thi. Fixture hiện đã triển khai chỉ là fixture của storage tests; FX-01–05 trong báo cáo M02 còn cần chuyển thành dữ liệu tích hợp.

Changelog hiện hành: v0.10 file / DS v2.1 / Tokens v0.3 / Components v0.2 / Screens v0.5 / Mock v0.3 — Task07 có 43 frame (35 reuse + 8 representative states), visual evidence và giới hạn ở projection dưới; chờ PO nghiệm thu cuối. Palette, typography, nghiệp vụ và schema giữ nguyên.

<a id="task07-design-projection"></a>

## Task07 design projection — 01/12/2026

[PO-2026-12-01-01](../product/decision-log.md#po-2026-12-01-01) cho cập nhật Figma theo requirements. DS2.1 vẫn là baseline duy nhất, không palette/type/token/style/component-contract mới. Thêm reusable screen compositions FactRow190:591, CostSummary190:594, AcknowledgmentRow190:599 dựa trên semantic variables/styles/components hiện có; không technical acknowledgment schema.

Official page143:1625 hiện43 frame (35gốc+8 state đại diện), archive trướcTask07 là189:2136. [Handoff/node IDs](../product/task07-design-handoff.md#task07-current-handoff), [QA/ảnh](../product/task07-design-delta-plan.md#task07-execution-evidence). Geometry390×900 chỉ mô phỏng; min48 đọc được ở components, không bằng chứng runtime safe area/touch/a11y. Cost/source vẫn sample, soft accept/save interactions chưa khóa do contract pending; không nâng contracts draft thành approved.

## Final verification note — 01/12/2026

PO-2026-12-01-04 chấp thuận thẩm mỹ DS3.0/43 màn. DS3-P01 vẫn OPEN sau retest, không xác nhận khắc phục hoặc full interaction PASS. [Closure QA](../product/task07-design-handoff.md#ds3-closure-qa) phân biệt graph, actual Present và native NOT RUN. DS2.1 và các phần ghi “official/active” trong nội dung lịch sử bên dưới chỉ mô tả thời điểm đó; DS3 ở đầu tài liệu là nguồn visual duy nhất.

## Final PO acceptance — 01/12/2026

[PO-2026-12-01-05](../product/decision-log.md#po-2026-12-01-05): DS3.0/Visual Design ACCEPTED;43 màn official. Week3 documentation ACCEPTED WITH CONDITIONS, Interaction QA PARTIAL. DS3-P01 OPEN chuyển QA Week4; không tiếp tục prototype fixes thiếu bằng chứng mới. Không cấp quyền implementation hoặc release.
