---
status: draft
version: "0.1"
updated: 2026-11-19
---

# AI Travel — Design System & Contracts v0.1

Bốn section dưới là nguồn chính duy nhất cho interfaces Tuần 2; không phải code hoặc phê duyệt sản phẩm. [Kế hoạch/OQ/gate](../planning/week-02-plan.md) quản lý quyết định chờ; [Agent Guide](../planning/agent-guide.md) quản lý phương án kỹ thuật. Mỗi contract vẫn draft v0.1, review/sign-off PENDING, giá trị chưa chọn giữ TBD.

<a id="tokens"></a>

## Design Tokens Contract v0.1

Owner M04; consumer M05/M06/M07; technical review M09; visual/product review M01. Đây là draft interface để review, chưa là theme approved hoặc source code.

Nguồn: [D03/D10/D11](../product/decision-log.md), [baseline](../planning/week-02-plan.md#baseline), [token reference của skill](../../.agents/skills/mobile-uiux-pro-max/design-system/token-spec.md).

### Shape và phạm vi đề xuất

Một theme trong prototype; đề xuất primitive → semantic → component. Component chỉ tham chiếu semantic/component alias, không dùng giá trị rải rác. Quy tắc này là đề xuất kỹ thuật để M01/M09 review, không đổi quyết định sản phẩm. Không cài token generator hoặc tạo JSON/TypeScript trong nhiệm vụ này.

| Namespace / ví dụ token | Type đề xuất | Consumer | Giá trị / tình trạng |
| --- | --- | --- | --- |
| color.surface.default/raised | color | Screen/Card/Panel | TBD — M01 chọn hướng visual |
| color.text.primary/secondary/inverse | color | Typography/Input/Button | TBD |
| color.action.primary/onPrimary/disabled | color | Button/Choice | TBD |
| color.feedback.error/warning/success/onFeedback | color | Banner/Validation/Review | TBD; phải có text/icon bổ sung, không chỉ màu |
| typography.body/label/title/day/time | font family, size, weight, line height | Mọi text | Font hệ thống là một lựa chọn đề xuất; chưa chọn font hay giá trị |
| spacing.xs/sm/md/lg/xl | dimension | Layout/components | 4/8-unit rhythm là ứng viên từ skill, chưa khóa scale |
| radius.control/card/panel | dimension | Input/Card/Panel | TBD |
| elevation.card/overlay | shadow/elevation | Card/Panel | Platform mapping TBD, không ép giống tuyệt đối iOS/Android |
| layout.screenInset/contentGap/controlMinTarget | dimension | Screens/controls | Safe area theo nền tảng; kiểm tra target theo skill, số liệu app chưa chốt |

Mỗi token có name/type/value-or-alias/description/owner; giá trị TBD không được dùng như token hợp lệ trong code. Đề xuất kích thước logic phù hợp React Native, không chép CSS px tùy ý. Không áp đặt brand palette từ ví dụ upstream.

### Contract behavior / review

- M04 công bố tên/type trước khi consumer code. Rename/remove/type change là breaking change cần M05/M06/M07 review.
- M05 báo token thiếu thay vì thêm literal; M04 sở hữu sửa theme/token.
- M10 review contrast cặp fg/bg thực dùng; tham chiếu skill 4.5:1 text thường và 3:1 cho large text/UI khi áp dụng. Chưa đo ratio vì chưa có màu cuối.
- Duyệt một theme không suy ra dark mode/brand đã được duyệt cho production.

### Gate v0.1

[ ] M01 chọn hướng visual; [ ] M04 cung cấp values/aliases; [ ] M05 xác nhận component sử dụng; [ ] M09 rà mapping platform; [ ] M10 có cách đo contrast/target. Tất cả đang PENDING. Draft này đủ để thảo luận tên và type, chưa đủ để code UI cuối cùng.

<a id="components"></a>

## Component Contracts v0.1

Owner M05; consumers M06/M07; tokens M04; integration M09. Nguồn: [D03/D09–D13](../product/decision-log.md), [Screen Contract](#screens), [Tokens](#tokens), [Mock Schema](#mock). Props dưới đây là thiết kế interface draft, không phải TypeScript đã triển khai.

### Quy tắc chung

Controlled components nhận value/state từ parent và phát event; không tự lưu, gọi AI/API, navigate hoặc mutate committed itinerary. Parent xử lý orchestration trong phạm vi được duyệt. Mỗi control có label/accessibilityLabel phù hợp, disabled/busy/error khi áp dụng. Không hiển thị action có điều kiện TBD như thể đã được PO duyệt.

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

## Screen Contracts v0.1

Owner M03; M06 Part A, M07 Part B; M08 AI review; M09 technical review; M10 QA. Đây là draft đặc tả, không phải PRD/US/FR mới. Source [Decision Log](../product/decision-log.md); data shape ở [Mock Schema](#mock).

### Invariants đã có căn cứ

D02 giới hạn 1–3 ngày/Đà Nẵng–Hội An. D11 chỉ bắt buộc destination/region, ngày đi, số ngày, số người, ngân sách; trường khác tùy chọn. D09/D13: nhiều thay đổi ở draft, kiểm tra và hiện hệ quả/xung đột trước xác nhận cả nhóm; chưa xác nhận không áp dụng. D04 phải lưu trên thiết bị/mở lại, không ép đăng nhập. Chính sách chi tiết chưa chốt không được tự mặc định.

| SC / nguồn / owner | Input | Output / events | Trạng thái và phụ thuộc |
| --- | --- | --- | --- |
| SC-01 Trip Input; D02/D03/D11/D12; M06 | Editable input + optional fields, validation policy | request generation bằng input đã validate theo policy; giữ giá trị khi có lỗi | empty/editing/invalid/ready; OQ-01/02; region restricted, budget basis person/group |
| SC-02 Mock Generation; D03/D05; M06 | Request snapshot, fixture/scenario ID | mock result hoặc mock error; trạng thái dẫn về form/timeline theo flow duyệt | loading/success/error/unknown; retry/cancel/back behavior TBD, không gọi backend |
| SC-03 Timeline; D03/D10; M07 | Result/current itinerary, data status | trình bày theo ngày và entry point edit/save được duyệt | populated, no-result/unknown nếu fixture có; tối thiểu timeline, không map |
| SC-04 Draft Editing; D09/D13; M07 | Copy of current itinerary + pending changes | updated draft, request mock constraint check; chưa đổi committed | clean/dirty/checking/conflict/check-failed; thao tác sửa cụ thể và discard behavior TBD |
| SC-05 Review & Confirmation; D09/D13; M07 | draft, change summary, consequences, mock check result | confirm batch hoặc reject theo policy được duyệt | unreviewed/checking/ready/conflict/error; canConfirm TBD OQ-03; không auto-apply |
| SC-06 Save & Reopen; D04/D07; M06 | Committed itinerary, local save/read status | save request/read selection/feedback theo OQ-04 | unsaved/saving/saved/read-error/write-error; draft persistence và read-offline TBD |

### Flow draft để review

Input → Mock Generation → Timeline → Draft Editing → Review → explicit batch confirmation → Timeline updated. Không có transition tự áp dụng khi check thành công. Reject không đổi committed; có giữ hay bỏ draft sau reject/discard là câu hỏi cần PO chọn. Sau committed, save/read theo OQ-04; chưa chọn manual/autosave.

SC-02/04/05 có thể là states/panels, không bắt buộc routes độc lập. Đề xuất route mapping riêng tại [Expo proposal](../planning/agent-guide.md#expo), chưa là quyết định kỹ thuật.

### Error và quyền truy cập

Không xin GPS/notification/login nếu không có yêu cầu approved. Permission state có thể N/A với lý do trong QA matrix. Mất mạng không tự mở phạm vi offline AI/map/queue. Thiếu POI/giờ/giá: giữ trạng thái unknown, không báo verified/feasible. Retry/hủy/giữ context là phương án phải review, không tự thêm action vào main flow.

Mock failure và constraint-check scenario không chứng minh thuật toán thật. SC-06 chỉ đổi memory không đạt yêu cầu D04; cơ chế local và test reopen thật cần phê duyệt/lệnh code sau này.

### Gate v0.1

[ ] M01 trả lời OQ liên quan; [ ] M06/M07 review inputs/actions; [ ] M05 props phù hợp; [ ] M08 review AI copy; [ ] M09 data/state/navigation review; [ ] M10 bao phủ 5 kịch bản. Tất cả pending, chưa khóa interaction.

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
