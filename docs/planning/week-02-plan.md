---
status: draft
updated: 2026-11-19
approval: conditionally approved by PO
approval_scope: method, role directions and conditional planning baseline
execution_authorized: false
---

# Tuần 2 — Design System & Interactive Expo Prototype

<a id="reading"></a>

## Cách đọc và nguồn chính

Bộ Tuần 2 có đúng ba nguồn chính: **file này** quản lý phạm vi, người, lịch, task, OQ và QA; [Design System](../design/design-system.md) quản lý bốn contracts; [Agent Guide](agent-guide.md) quản lý prompt, đề xuất kỹ thuật, ownership và Git/review. Không duy trì bản song song.

Mọi Agent đọc [AI Context](../product/ai-context.md), [Decision Log](../product/decision-log.md) và AGENTS trước; sau đó đọc task/gate ở đây. M01/M10 đọc kế hoạch và QA; M02–M07 đọc thêm đúng contract phụ trách; M08 đọc screen/mock và QA; M09 đọc Agent Guide và cả bốn interfaces. Prompt của task phải chỉ rõ section/version. D01–D13 chỉ lấy từ Decision Log; OQ gốc ở [Open Questions](../research/open-questions.md), bảng lựa chọn ở đây chưa đóng OQ.

Status draft được giữ; chỉ baseline phương pháp/định hướng vai trò đã được phê duyệt có điều kiện. Các contracts draft, kiến trúc proposed, OQ/TBD và task PLANNED không được nâng thành approved. Chưa được khởi tạo Expo, cài dependency, viết source, stage, commit hoặc push.

<a id="baseline"></a>

## Phạm vi phê duyệt và hiện trạng

Nguồn phê duyệt: thông điệp người dùng “AI TRAVEL — PHÊ DUYỆT VÀ HIỆU CHỈNH KẾ HOẠCH TUẦN 2” ngày 19/11/2026. Người dùng phê duyệt có điều kiện phương pháp Prompt + Codex/AI Agent + mobile-uiux-pro-max, prototype Expo + React Native + TypeScript và định hướng trách nhiệm M01–M10. Người dùng tiếp tục chấp thuận bản này làm baseline triển khai có điều kiện và cho phép chuẩn bị tài liệu Day 1–2. Đây chưa phải lệnh lập trình. File có status draft vì task, thời gian, năng lực, contracts và các quy tắc mở chưa được xác nhận đầy đủ; không coi toàn bộ tài liệu đã approved.

Baseline khi soạn: HEAD f6609dd, working tree sạch, apps/mobile chỉ có README.md và AGENTS.md; chưa có ứng dụng Expo. Tại lần soạn baseline chưa có kế hoạch Tuần 2; lần tinh gọn này chuyển baseline sang file hiện tại, không thay đổi phê duyệt. [Roadmap](../product/roadmap.md) là lộ trình tổng thể proposed 12 tuần, có mốc R2 về dữ liệu; không dùng thay thế lịch tuần 2 này và không sửa roadmap trong tác vụ hiện tại.

Tất cả công việc dưới đây là PLANNED/NOT STARTED. Day 1–Day 7 là ngày tương đối sau khi nhóm thống nhất bắt đầu; không có ngày lịch, số giờ hay năng lực được tự cam kết. M01 xác nhận người thực hiện, thời gian tham gia, thiết bị và năng lực ở kickoff. Không ánh xạ M01–M10 sang Member xx trong research lịch sử.

## Tài liệu nguồn và giới hạn

- [Root AGENTS](../../AGENTS.md), [Mobile AGENTS](../../apps/mobile/AGENTS.md), [README](../../README.md), [PO-SKILLS](../../PO-SKILLS.md).
- [AI Context](../product/ai-context.md), [Decision Log](../product/decision-log.md), [Product Index](../product/README.md).
- [Research Index](../research/README.md), [Summary](../research/summary.md), [Evidence Register](../research/evidence-register.md), [Synthesis](../research/research-synthesis.md), [Open Questions](../research/open-questions.md), [Data Feasibility](../research/data-feasibility.md).
- [Design](../design/README.md), [Architecture](../architecture/README.md), [Mobile UI/UX Skill](../../.agents/skills/mobile-uiux-pro-max/SKILL.md). Skill chỉ là phương pháp, không tự cấp quyền thêm chức năng hoặc chọn dependency.

Giữ nguyên D01–D13: persona PER-01 sinh viên/người trẻ 18–25 tự túc; Đà Nẵng–Hội An 1–3 ngày; nhập có cấu trúc → sinh → sửa; timeline bắt buộc, map không bắt buộc; ngân sách theo người/cả nhóm; sửa nháp và xác nhận cả nhóm trước áp dụng; không bắt buộc đăng nhập, lưu thiết bị/mở lại, offline để sau. Quyết định nguồn ưu tiên hơn nghiên cứu reference.

Phương pháp đã được phê duyệt có điều kiện: không dùng Figma làm công cụ chính; sau khi được phép triển khai, tạo Design System và prototype trực tiếp bằng code Expo/React Native/TypeScript. Chỉ dùng mock data và mock AI; không tích hợp Gemini hay provider AI thật, NestJS API hoặc MySQL. Không tự chọn provider cho giai đoạn sau.

Không đưa chatbot ngân sách, cộng tác, thực chi, booking/payment, map, login bắt buộc hoặc offline đầy đủ vào tuần 2. Không tự triển khai toàn bộ giai đoạn Vibe Code. Chưa chọn màu/font, router, package UI hay cơ chế local storage; các lựa chọn là đề xuất cần review.

<a id="backlog"></a>

## Phân công M01–M10 và task backlog

Định hướng trách nhiệm bên dưới do PO cung cấp; task cụ thể chỉ được giao sau khi xác nhận năng lực/thời gian. M01 duyệt sản phẩm; M08 kiểm tra AI; M09 kiểm tra kỹ thuật/dữ liệu; M10 kiểm thử theo D08.

| Task ID tạm | Owner / vai trò | Nhiệm vụ, đầu ra và nguồn | Hỗ trợ cụ thể | Hạn mục tiêu / dependency | Acceptance Criteria và cách kiểm tra |
| --- | --- | --- | --- | --- | --- |
| W2-01 | M01 — PO/Team Leader | Phạm vi, checkpoint OQ-01–04, gate bắt đầu code và nghiệm thu; D01–D13 | M02 chuẩn bị phương án; M09 phân tích tác động | Kickoff D1; OQ cuối D2 trước nhánh phụ thuộc; review D5/D7 | Mỗi điểm có quyết định hoặc TBD, phạm vi duyệt và thời điểm; không coi im lặng là duyệt. Đối chiếu decision log và biên bản gate. |
| W2-02 | M02 — UX Content & Scenarios | Synthesis gọn, UI copy, fixture minh họa và draft Mock Data Schema v0.1; D01/D02/D03/D05/D11/D12 | M08 review mock AI; M09 review shape; M10 dùng kịch bản | Synthesis D1; schema/fixture draft D2; copy ổn định D4 | Insight có nguồn; dữ liệu có nhãn mock/verified/TBD, không bịa tính xác minh. Review trường, đơn vị, nguồn và các kịch bản. |
| W2-03 | M03 — UX Flow & Screen Specification | Flow, Screen Map/States và Screen Contracts v0.1; kiểm tra consistency; D03/D04/D09–D13 | M09 rà khả thi; M06 phụ trách phần A, M07 phần B | Flow D1–2; screen contracts draft D2; review D4–5 | Có đầu/cuối, nháp/hiện hành tách rõ, mỗi màn hình dẫn D; OQ chưa chốt ghi TBD. Walkthrough theo 5 kịch bản. |
| W2-04 | M04 — Design System | Theme, color/type/spacing/radius/layout, Design Tokens Contract v0.1; D03/D10/D11 | M05 thử contract; M10 rà contrast/target | Contract draft D2; code sau gate, mục tiêu D3 | Một theme, semantic tokens; component không tự dùng giá trị ngoài contract. Review diff, token usage và bằng chứng contrast khi có code. |
| W2-05 | M05 — UI Component Library | Component Contracts v0.1, props/states, khoảng 10 component và hướng dẫn dùng; D03/D09–D13 | M04 style; M06/M07 cung cấp nhu cầu sử dụng | Contract draft D2; code sau gate D3; hỗ trợ D4–6 | Props, events, state ownership và variants rõ; M06/M07 dùng đúng contract. Typecheck và kiểm tra trạng thái thực tế khi có runtime. |
| W2-06 | M06 — Mobile UI Part A | SC-01 Trip Input, SC-02 Mock Generation, SC-06 Save/Reopen theo quy tắc đã duyệt; D03/D04/D07/D11/D12 | M03 hành vi; M05 component; M02 copy; M09 tích hợp | Skeleton D3 sau gate; UI D4; tự sửa lỗi D6–7 | 5 trường bắt buộc đúng, trường khác tùy chọn; loading/success/error; lưu/mở lại không tự suy ra. Kiểm tra trực tiếp các kịch bản A/lưu. |
| W2-07 | M07 — Mobile UI Part B | SC-03 Timeline, SC-04 Draft Editing, SC-05 Review & Confirmation; D03/D09/D10/D13 | M03 flow; M05 component; M08 AI copy; M09 tích hợp | Skeleton D3 sau gate; UI D4; tự sửa lỗi D6–7 | Nhiều chỉnh sửa vẫn ở draft; có hệ quả/xung đột; chưa xác nhận không áp dụng. Test xác nhận, từ chối và xung đột theo quy tắc được duyệt. |
| W2-08 | M08 — AI Experience Review | Review mock AI responses, loading/error/uncertainty và quyền xác nhận; D05/D06/D09/D13 | M02 sửa nội dung; M09 đối chiếu fixture; M10 kiểm tra hành vi | Scenario review D2; UI D4; prototype D5–6 | Nhận xét có source/task/ảnh hoặc bước tái hiện; mock không bị mô tả là AI thật; không báo hệ thống đã kiểm chứng lịch thực. |
| W2-09 | M09 — Technical Lead & Integration | Draft phương án kỹ thuật; cấu hình Expo/navigation sau gate; tích hợp, technical review và handoff; D03/D04/D05/D09/D10/D13 | M04–M07 bàn giao module; M02 quản lý fixture; M08 AI review | Review contracts D2; nền D3 sau gate; prototype v1 D5; handoff D7 | Có cấu hình chạy được trên môi trường nêu rõ, module khớp contracts, không gọi API/DB thật; issue của module trả đúng owner. Kiểm tra diff, runtime và hướng dẫn chạy. |
| W2-10 | M10 — QA & Usability | Test scenarios, issue tracking, retest và QA Report; D03/D04/D06/D09–D13 | M02 chuẩn bị người thử/kịch bản; M08/M09 review chuyên môn | Draft test D2; test D6; retest/report D7 | Mỗi kết quả có build/commit, môi trường, bước, expected/actual và evidence; PASS chỉ khi kiểm tra thành công, N/A phải có lý do. |

W2-xx chỉ là mã quản lý công việc, không phải US/FR/D mới. Các đầu ra triển khai chưa được tạo hay nghiệm thu; riêng tài liệu chuẩn bị Day 1–2 và contracts đã có draft để review.

## Quyền sở hữu lỗi và cân bằng tải

M09 quản lý cấu hình, navigation, tích hợp và technical review; không sửa thay mọi module. M04 sửa token/theme; M05 sửa component/props; M06 sửa Part A; M07 sửa Part B; M02 sửa UI copy/fixture; M08 review nội dung AI; M10 tái hiện và retest. M03 xử lý đặc tả flow sai hoặc thiếu.

Owner module phải bàn giao theo contract và sửa lỗi trước khi yêu cầu tích hợp lại. M09 tổng hợp lỗi giao tiếp giữa module và phân lại theo nguồn; không tự đổi component contract hoặc business rule để làm demo chạy.

Nếu M09 chậm nền kỹ thuật, các owner tiếp tục contract, flow, scenario và review; không cùng sửa cấu hình Expo. Năng lực không phù hợp phải được M01 điều chỉnh cả đầu việc lẫn tải công việc, không chỉ thêm người hỗ trợ hình thức.

<a id="timeline"></a>

## Timeline Day 1–7

| Ngày | Công việc song song | Deliverable mục tiêu / owner | Checkpoint và dependency |
| --- | --- | --- | --- |
| Day 1 | Kickoff, kiểm tra repo; xác nhận năng lực/giờ/thiết bị; synthesis, User Flow/Screen Map; chuẩn bị câu hỏi PO và hướng kỹ thuật | M01 điều phối; M02 nội dung; M03 flow; M04/M05 draft contract; M08/M09/M10 review đầu vào | Cuối D1: phạm vi, owners và OQ blockers rõ. Chưa code. |
| Day 2 | PO xử lý OQ-01–04; review flow; draft bốn contracts; thống nhất phương án kỹ thuật và test scenarios | M04 token, M05 component, M03 screen, M02 schema; M09 review liên thông | Cuối D2: Review Flow/Contracts và điều kiện bắt đầu code; nhánh chưa chốt giữ TBD, không coi draft tự cho phép code. |
| Day 3 | Chỉ sau lệnh triển khai: thiết lập nền Expo; code Design System/components; khung màn hình theo phần | M09 nền; M04 theme; M05 components; M06/M07 skeleton; M08/M10 review | Nền chạy được, contract tương thích; nếu chưa được phép thì tiếp tục đặc tả/review, không chạy generator. |
| Day 4 | M06/M07 code UI song song; M02 quản lý copy/fixture; M08 review AI; M03 kiểm tra flow | UI Part A/B và danh sách lỗi theo owner | Cuối D4: Review UI/DS; phụ thuộc nền và shared contracts đã thống nhất. |
| Day 5 | Tích hợp navigation, mock data và tương tác; review UX/kỹ thuật; không gọi dịch vụ thật | Prototype v1 / M09; module owners sửa lỗi riêng | Prototype Walkthrough và freeze phiên bản đem thử; không ép tích hợp module chưa đủ contract. |
| Day 6 | Chạy test scenarios; ghi issue; owner sửa; retest; thử usability nếu có người tham gia đồng thuận | QA evidence / M10; M02 hỗ trợ người thử | Phân biệt functional test, internal review và user testing; không gọi internal review là validation người dùng. |
| Day 7 | Retest cuối, hoàn thiện demo, hướng dẫn chạy và technical handoff; PO nghiệm thu | M09 handoff; M10 QA; M01 quyết định | Final Review → PO Approval/Handoff; ghi phần đạt, chưa đạt và NOT VERIFIED. |

Lịch là mục tiêu, không báo công việc đã hoàn thành. Trễ OQ, contract hoặc nền kỹ thuật thì cập nhật dự báo; không bỏ kiểm tra để giữ mốc hình thức.

## Giới hạn khối lượng

Giới hạn: một theme; khoảng 10 loại component chính; một bộ fixture minh họa; một luồng xuyên suốt và các nhánh loading/success/error liên quan. Không thêm location permission hoặc offline queue chỉ vì checklist skill có các trạng thái đó. Không tự chọn thêm package để đạt đủ số component.

D04 vẫn yêu cầu lưu thiết bị và mở lại: UI đổi trạng thái trong memory không chứng minh đạt D04. Cơ chế local persistence và hành vi phụ thuộc OQ-04 phải được chốt trước khi triển khai phần tương ứng; nếu chỉ mô phỏng, báo rõ SC-06 chưa được xác minh, không tự hạ yêu cầu D04.

Đặc tả SC-01–06, state và nguồn D có một bản chính tại [Screen Contracts](../design/design-system.md#screens).

<a id="day12"></a>

## Chuẩn bị Day 1–2

Nguồn: người dùng chấp thuận [kế hoạch Tuần 2](#baseline) làm baseline triển khai có điều kiện ngày 19/11/2026, cho phép chuẩn bị docs Day 1–2. Chưa được khởi tạo Expo, cài dependency, viết source, commit/push. D01–D13 và [Open Questions](../research/open-questions.md) giữ nguyên. Bảng dưới là phương án để chọn, không phải biên bản quyết định đã duyệt.

Day 1/Day 2 chỉ là thời gian tương đối; ngày lịch, số giờ và khả năng từng người chưa được xác nhận. Tạo draft tài liệu không đồng nghĩa kickoff/review đã diễn ra. Mọi checkbox và chỗ ký duyệt đang trống.

<a id="kickoff"></a>

## Checklist kickoff M01–M10

Chung: [ ] xác nhận người thực hiện mỗi mã M; [ ] giờ khả dụng Day 1–7; [ ] thiết bị/OS có thể thử; [ ] quyền repository/branch/PR; [ ] cùng đọc D01–D13; [ ] nhận biết mock-only và gate code; [ ] thống nhất cách báo blocker, owner sửa lỗi, giờ checkpoint.

| Người | Checklist riêng cần xác nhận | Đầu ra kickoff / bằng chứng |
| --- | --- | --- |
| M01 | [ ] phạm vi duyệt, OQ agenda, lịch trả lời, gate code | Owner/giờ review, ghi nhận quyết định hoặc pending |
| M02 | [ ] research source, quyền dùng nội dung, fixture mock | Danh sách nguồn và nhãn mock/verified/TBD; không dùng dữ liệu cá nhân thật |
| M03 | [ ] SC-01–06, nháp/hiện hành, screen states | Flow nháp và nhánh phụ thuộc OQ |
| M04 | [ ] khả năng token/theme, hướng visual chưa chọn | Token proposal, điểm cần M01 chọn |
| M05 | [ ] khả năng props/states, consumers M06/M07 | Danh sách component và interface proposal |
| M06 | [ ] Part A, biết dùng contract, không sửa shared tùy ý | Nhận SC-01/02/06 và dependency |
| M07 | [ ] Part B, hiểu batch confirmation | Nhận SC-03/04/05 và dependency |
| M08 | [ ] AI review, uncertainty, không gọi model thật | Scenario/copy review criteria |
| M09 | [ ] máy/runtime, quyền cấu hình, phương án integration | Tech checklist không chạy install/start; đề xuất platform kiểm tra |
| M10 | [ ] khả năng kiểm thử, cách ghi evidence | QA case list, thiết bị/người thử có thể huy động |

M01 chỉ xác nhận khả năng sau khi thành viên trả lời. Nếu thiếu năng lực/thời gian, điều chỉnh phạm vi và người hỗ trợ trước giao code, không tự giả định thành viên đã làm được.

<a id="oq"></a>

## OQ-01–04 — bảng lựa chọn cho PO

M01/PO lựa chọn theo từng dòng; mọi lựa chọn hiện **TBD / chưa duyệt**. M02/M03/M08/M09 chuẩn bị thông tin, không chốt thay. Không thay đổi quyết định gốc bằng cách điền mẫu tự động.

| OQ / mục con | Phương án để PO cân nhắc | Lợi ích / hạn chế và phụ thuộc | Người chuẩn bị | PO chọn |
| --- | --- | --- | --- | --- |
| OQ-01a: khoản ngân sách | A: chi tại điểm đến, ghi rõ khoản loại trừ. B: thêm lưu trú/đi lại tới điểm đến | A ít dữ liệu hơn nhưng phải giải thích phạm vi; B phản ánh tổng chi rộng hơn, cần giá/đơn vị phòng/xe và tránh cộng trùng | M02/M09 | TBD |
| OQ-01b: tiền tệ prototype | A: một currency VND được ghi rõ. B: currency khác do PO chỉ định cho fixture | Chưa duyệt đa tiền tệ hay quy đổi tỷ giá; đơn vị/cách làm tròn phải ghi rõ sau chọn | M09 | TBD |
| OQ-01c: cơ sở nhóm/người | Giữ D12 cho phép cả hai. PO chọn cách tính trẻ em, thành viên và khoản tính chung | Không tự dùng age multiplier; cần thống nhất hiển thị tổng và ngân sách nhập | M02/M09 | TBD |
| OQ-02a: thiếu trường tùy chọn | A: không âm thầm mặc định, giữ unknown và nêu giới hạn. B: hiển thị đề xuất mặc định để người dùng xem/chấp nhận | A minh bạch nhưng kiểm tra khả thi có thể chưa đủ; B thuận tiện nhưng cần giá trị/default được duyệt | M03/M09 | TBD |
| OQ-02b: input không hợp lệ | PO xác nhận điều kiện ngày, số người, số tiền và thông báo; số ngày vẫn chỉ 1–3 theo D02 | Bounds ngoài 1–3, cách tính ngày, currency precision và giới hạn nhóm chưa được tự đặt | M03/M09 | TBD |
| OQ-03a: xác nhận khi xung đột | A: chặn hard conflict, cho soft warning với giải thích. B: cảnh báo và cho xác nhận cả hard/soft nếu PO chấp thuận giới hạn | A bảo vệ tính khả thi, cần danh mục hard/soft; B giữ quyền chọn nhưng không được gọi lịch còn conflict là đã khả thi. D09/D13 vẫn cấm tự áp dụng | M08/M09/M10 | TBD |
| OQ-03b: thiếu dữ liệu/lỗi kiểm tra | A: giữ draft và chặn áp dụng đến khi kiểm tra được. B: cho review trạng thái chưa xác minh và PO định rõ điều kiện xác nhận | Không được đổi unknown thành pass; đây là lựa chọn hành vi, chưa có thuật toán thật | M08/M09 | TBD |
| OQ-04a: lúc lưu lịch hiện hành | A: nút lưu rõ sau xác nhận. B: tự lưu sau xác nhận thành công, có feedback | Cả hai giữ D13; không autosave thay đổi chưa được xác nhận vào lịch hiện hành | M03/M09 | TBD |
| OQ-04b: lưu draft | A: chỉ lưu lịch đã xác nhận. B: lưu draft riêng, nhãn và dữ liệu tách biệt | B thêm hành vi cần kiểm thử, không tự coi là version history/undo | M03/M09 | TBD |
| OQ-04c: local khi mất mạng | PO làm rõ có bắt buộc đọc lịch đã lưu khi không mạng không | D04 lưu thiết bị vẫn giữ; D07 hoãn offline không được tự mở thành offline AI/map/queue đầy đủ | M09 | TBD |
| OQ-04d: lỗi lưu/mở lại | Chọn giữ lịch/draft đang có, thông báo và cách retry/recovery phù hợp | Không báo đã lưu khi thất bại; hành vi recovery chi tiết cần PO chọn | M03/M09 | TBD |

Mẫu ghi nhận sau lựa chọn: OQ/mục con; giá trị/phương án; phạm vi prototype hay sản phẩm; lý do; người duyệt; ngày; evidence; tài liệu cần cập nhật. Chỉ cập nhật decision log/OQ theo lệnh và quyền phù hợp, không tự tạo mã D mới trong task chuẩn bị này.

Checkpoint mục tiêu cuối Day 2: phải có câu trả lời cho từng mục hoặc ghi pending + phần màn hình bị chặn. M01/M09 xem tác động trước khóa contract. Pending không phải approved, kể cả quá hạn review.

<a id="tasks"></a>

## 20 task cụ thể Day 1 và Day 2

Mỗi task bên dưới kế thừa [chuẩn prompt](agent-guide.md#prompt). Task ID là mã quản lý tạm, không phải US/FR/D. Các deadline là cuối ngày tương đối. Task chuẩn bị không cho phép sửa source hay cài package.

Scope tài liệu: M01 sở hữu file điều phối và baseline; M02/M03/M04/M05 sở hữu section Mock/Screens/Tokens/Components trong Design System; M09 sở hữu section Expo trong Agent Guide; M10 sở hữu section QA trong file này. Vì các section nay cùng file, mỗi lượt chỉ một người/Agent được sửa file; owner section gửi patch/nhận xét, M01 điều phối lượt ghi và tích hợp. M06/M07/M08 gửi review bằng chat/nhận xét để owner tích hợp, không cùng sửa file contract. Mỗi task code tương lai vẫn phải có allowlist file riêng sau khi M01/M09 duyệt cấu trúc.

| Task / owner | Nguồn / skill | Input → output cụ thể | Dependency | AC / cách kiểm tra | File scope |
| --- | --- | --- | --- | --- | --- |
| W2-01-D1 / M01 | D01–D13; none, điều phối | Baseline → checklist năng lực/giờ, lịch review và OQ agenda | Thành viên xác nhận | Không bỏ mã M; ghi unknown khi chưa trả lời; soát checklist | Kế hoạch và file này |
| W2-01-D2 / M01 | D04/D06/D09/D11–D13; none | Bảng OQ + reviews → bản ghi lựa chọn/pending và gate | M02/M03/M08/M09/M10 | Có người duyệt/phạm vi/ngày; chưa tự tuyên bố gate đạt | File này, baseline; chưa sửa decision log |
| W2-02-D1 / M02 | D01/D02/D03/D05; none | Research/evidence → UI content/scenario inventory và nguồn fixture | Không có | Mỗi dữ liệu gắn mock/verified/TBD; không nghiên cứu lại toàn bộ | Mock Data Schema draft |
| W2-02-D2 / M02 | D11/D12; none | Consumer feedback → schema v0.1 và nhãn fixture theo 5 tình huống | OQ-01/02, M08/M09 | Fields/types/nullability/unit nhất quán; phần chưa duyệt TBD | Mock Data Schema draft |
| W2-03-D1 / M03 | D03/D04/D09/D10/D13; mobile-uiux-pro-max, chỉ planning | Baseline → flow nháp và SC state map | M02 scenario | Có start/end và draft/committed khác nhau | Screen Contracts draft |
| W2-03-D2 / M03 | D11–D13; mobile-uiux-pro-max | OQ outcomes + consumers → screen contracts v0.1 | M06/M07/M09 review | Mỗi SC có inputs/outputs/actions/states và TBD | Screen Contracts draft |
| W2-04-D1 / M04 | D03/D10; mobile-uiux-pro-max | Wireframe needs → semantic token inventory, hai hướng visual | M03 sơ bộ | Không coi màu/font đề xuất là approved | Tokens draft |
| W2-04-D2 / M04 | D03/D10; mobile-uiux-pro-max | M01 chọn + M05 feedback → contract v0.1 | Hướng visual và platform | Types/aliases/units/contrast criteria rõ; pending values ghi TBD | Tokens draft |
| W2-05-D1 / M05 | D03/D09–D13; mobile-uiux-pro-max | SC nhu cầu → khoảng 10 component, events và state ownership | M03/M04 sơ bộ | Không component nào tự apply/save/navigate ngoài contract | Component Contracts draft |
| W2-05-D2 / M05 | D11–D13; mobile-uiux-pro-max | M06/M07 feedback → props/variants contract v0.1 | Tokens/screens/schema draft | Consumer xác nhận dùng được; changes được ghi | Component Contracts draft |
| W2-06-D1 / M06 | D03/D04/D11/D12; mobile-uiux-pro-max | SC-01/02/06 → review phần A, needs cho shared components | Flow draft | Chỉ 5 trường bắt buộc; save behavior còn TBD đúng chỗ | Read-only; gửi M03/M05 |
| W2-06-D2 / M06 | D04/D07/D11/D12; mobile-uiux-pro-max | Contracts → review matrix Part A và allowlist đề nghị | OQ-01/02/04, M09 | Chỉ ra props/data thiếu và test dự kiến; không tạo source | Read-only; gửi owner tích hợp |
| W2-07-D1 / M07 | D09/D10/D13; mobile-uiux-pro-max | Timeline/draft needs → review phần B, needs components | M03 draft | Batch changes không mutate lịch hiện hành | Read-only; gửi M03/M05 |
| W2-07-D2 / M07 | D09/D13; mobile-uiux-pro-max | Contract/OQ → matrix Part B và allowlist đề nghị | OQ-03, M09 | Có cases từ chối/chưa xác nhận; không tự chốt conflict policy | Read-only; gửi owner tích hợp |
| W2-08-D1 / M08 | D05/D06/D09/D13; none | Mock scenarios → AI copy/uncertainty review | M02 | Đánh dấu lời khẳng định sai về AI thật/giá/giờ | Read-only; gửi M02/M03 |
| W2-08-D2 / M08 | D09/D13; none | Success/error/conflict cases → review ký nhận hoặc blockers | OQ-03, mock schema | Review có vị trí/lý do/cách kiểm tra, không gán PASS runtime | Read-only; M01 tổng hợp |
| W2-09-D1 / M09 | D03/D04/D05; none, technical planning | Repo hiện tại → cấu trúc/navigation/platform proposal | Không có | Không generator/install; dẫn official docs; version TBD | Expo proposal |
| W2-09-D2 / M09 | D03/D04/D09/D13; none | 4 contracts → review phụ thuộc, ownership và task allowlists đề nghị | Owner contracts/OQ | Không trùng shared owner; nêu lệnh nào tương lai cần quyền; gate không tự đạt | Expo proposal |
| W2-10-D1 / M10 | D03/D04/D06/D09–D13; none | 5 scenarios → QA matrix/evidence template | Flow draft | Expected vs TBD rõ, không có kết quả bịa | QA preparation |
| W2-10-D2 / M10 | D09/D13; none | Contracts + OQ → test readiness và traceability review | M08/M09/M03 | Mỗi case có D/SC/precondition/steps/evidence; chưa chạy ghi NOT RUN | QA preparation |

Các draft đã được agent chuẩn bị là đầu vào review cho thành viên, không phải bằng chứng các W2-xx-D1/D2 đã được họ hoàn thành. Trạng thái các task: PLANNED, review/sign-off: PENDING.

<a id="day3"></a>

## Điều kiện bắt đầu Day 3

Hiện trạng: **NOT READY FOR CODE — chờ phê duyệt/lệnh triển khai**. Không có checkbox nào được đánh dấu đạt chỉ vì tài liệu đã tồn tại.

| Gate | Cần bằng chứng | Người xác nhận | Hiện trạng |
| --- | --- | --- | --- |
| Baseline và owners | Người thực hiện/giờ/thiết bị, Git status, file locks | M01/M09 | Chờ kickoff |
| Quy tắc cần cho nhánh code | OQ-01–04/mục con đã chọn, hoặc nhánh đó bị loại khỏi allowlist | M01 | Pending |
| Contracts v0.1 | Owner/consumer/technical review, các field bắt buộc không dùng TBD | M03/M04/M05/M02 + M09 | Draft prepared, chưa review |
| Cấu trúc và navigation | Chọn một phương án; file ownership và shared config rõ | M01 duyệt phạm vi, M09 technical review | Proposed |
| Phiên bản và dependency | SDK/runtime tương thích, package delta và quyền cài cụ thể | M09 review, người dùng cho phép | Chưa chọn/cài |
| Hành vi lưu | OQ-04 + cơ chế được duyệt; D04 không bị thay bằng memory-only | M01/M09 | Pending |
| QA | Scenarios/expected cho nhánh được giao, thiết bị, evidence format | M10/M08/M09 | Draft prepared |
| Lệnh triển khai | Cho phép khởi tạo Expo/cài dependency/source với task và allowlist | Người dùng | CHƯA CÓ |

Có thể xin phép riêng task nền Expo không phụ thuộc OQ sản phẩm; quyền đó không cho phép code các tương tác còn TBD. Full prototype Day 3–7 chỉ bắt đầu khi gate của phần tương ứng đủ và có lệnh thực thi riêng.

- Có allowlist file, input/output, dependency và AC cho task.
- Có quy trình branch/PR/review/merge được nhóm thống nhất và quyền thao tác phù hợp.
- Git status và thay đổi của thành viên khác đã được kiểm tra, không bị ghi đè.

<a id="dependencies"></a>

## Checkpoint khác và dependencies

OQ-01–04 và nhánh phụ thuộc dùng [bảng lựa chọn](#oq); không sao chép quyết định sang đây.

| Nội dung | Chuẩn bị | Người quyết định | Mốc phụ thuộc |
| --- | --- | --- | --- |
| Hướng visual và nội dung sample | M04/M02, M08/M09 review | M01/PO | Trước dùng trong prototype chính |
| Năng lực, thời gian, platform/device và task allowlist | M09/các owner | M01 xác nhận phạm vi, nhóm xác nhận khả năng | Kickoff/Day 2 |

Không đóng OQ tại file này. Provider thật/quota/AI/MySQL không phải việc triển khai tuần 2; quyền dùng dữ liệu, nhãn fixture và giới hạn kiểm chứng vẫn phải rõ. Không ép research reference thành approved.

Critical path: gate/quy tắc cần thiết → contracts v0.1 → nền Expo & shared components → hai phần UI → tích hợp → test/retest → PO nghiệm thu. Flow, copy/schema, token, component contract và test scenario có thể chuẩn bị song song.

## Dự phòng khi chậm

- Flow chậm: M03/M09 xác định nhánh đã rõ; M06/M07 tiếp tục bố cục/spec phần độc lập, không tự khóa TBD.
- Contract chậm: consumer dừng phần giao tiếp chưa thống nhất; review chéo phạm vi nhỏ, không tạo duplicate shared component.
- Nền Expo chưa sẵn sàng: M09 xử lý nền; các owner tiếp tục tài liệu/spec/fixture; không tự khởi tạo thêm app khác.
- UI chậm: giảm motion, illustration, theme phụ; giữ luồng input–timeline–draft–review–confirm và yêu cầu D04. Nếu không đủ, báo partial thay vì bỏ yêu cầu.
- Tích hợp chậm: M06/M07 sửa module; M05 sửa shared interface; M09 chỉ xử lý nối/route/config. M02 giữ một nguồn fixture.
- OQ chưa chốt: báo dependency và dự báo trễ, không dùng giả định để đạt deadline.
- Chưa có user tester: internal walkthrough có evidence; không báo người dùng mục tiêu đã validation.

<a id="dod"></a>

## Deliverables và Definition of Done

| Đầu ra | Owner tổng hợp | Điều kiện nghiệm thu đề xuất | Bằng chứng cần có |
| --- | --- | --- | --- |
| 1. User Flow & Screen Specification | M03 | SC-01–06, source D, input/output/state/transition, draft vs committed, TBD phân biệt | Flow/spec version, review và quyết định cho nhánh liên quan |
| 2. Design System & Component Library bằng code | M04 foundations; M05 library | Một theme, tokens nhất quán, khoảng 10 component cần thiết có props/states; không đổi contract im lặng | Code diff, contract version, typecheck khi có script thực, ảnh kiểm tra UI/contrast |
| 3. Mobile Screens React Native | M06 Part A; M07 Part B | Các nhóm SC chạy theo flow và hợp đồng; không mở rộng chức năng; không tự áp dụng draft | Phiên bản code, thiết bị/môi trường, bước thử và screenshot/video |
| 4. Interactive Expo Prototype mock | M09 tích hợp | Một luồng xuyên suốt, loading/success/error; không gọi provider AI/NestJS/MySQL; giới hạn mock rõ | Demo chạy thực tế, config/env không có secret, network inspection hoặc bằng chứng phù hợp về mock-only |
| 5. QA Report, issue list & retest | M10 | Có expected/actual, severity, owner, fix và retest; AI review M08 và technical review M09 được ghi | Case result, log/ảnh/video, lỗi còn mở và NOT VERIFIED |
| 6. Source, hướng dẫn chạy, demo & handoff | M09 | Nêu version/runtime, bước chạy có kiểm tra, source mapping, contracts, fixture, giới hạn và phần chưa duyệt | Người khác thử chạy, kết quả demo, checklist handoff và quyết định PO |

Năm kịch bản chi tiết có một bản chính tại [QA](#qa).

Mỗi kết quả dùng PASS/FAIL/NOT VERIFIED/N/A. PASS chỉ sau chạy kiểm tra thành công, ghi rõ code version, runtime/device và ngày. Thiếu script hoặc thiếu môi trường phải ghi NOT VERIFIED; không tạo no-op test hoặc dùng thư mục rỗng để báo PASS. Static mobile validator không chứng minh toàn bộ UX/a11y runtime; exception của validator không được coi là PASS.

Checklist cuối Day 7:

- [ ] Có lệnh triển khai riêng và các quyết định phụ thuộc đã được ghi nhận trước code.
- [ ] Năm kịch bản có expected/actual và evidence; issue cản luồng được xử lý/retest hoặc báo chưa đạt.
- [ ] D09/D13 được kiểm tra: chưa xác nhận không áp dụng, xác nhận cả nhóm.
- [ ] D04 được kiểm tra đúng mức: lưu local/mở lại thực tế nếu đã triển khai, nếu chưa thì báo chưa xác minh/partial.
- [ ] Mock data/AI, giá/giờ minh họa và giới hạn kiểm tra ràng buộc có nhãn rõ.
- [ ] M08 review AI experience, M09 review kỹ thuật/dữ liệu, M10 có QA/retest evidence.
- [ ] Sáu đầu ra có owner, phiên bản và cách truy cập; handoff không nhầm prototype với production implementation.
- [ ] M01 ghi phạm vi nghiệm thu, phần chưa đạt và TBD; không tự sửa D01–D13 hoặc đóng OQ.

<a id="qa"></a>

## QA — năm scenarios, evidence và readiness

Owner M10; M02 scenarios/người thử; M08 AI review; M09 technical/data review. Nguồn [D03/D04/D06/D09–D13](../product/decision-log.md). Đây là kế hoạch test, mọi case hiện **NOT RUN**; không có app để chạy.

| Case tạm | D / SC | Preconditions / steps dự kiến | Expected đã có căn cứ hoặc TBD | Evidence / reviewer |
| --- | --- | --- | --- | --- |
| QA-W2-01 | D02/D03/D11/D12; SC01–03 | Input fixture đúng policy → generate mock → xem timeline | Chỉ 5 trường bắt buộc; 1–3 ngày/region đúng; field validation/currency theo OQ-01/02, không tự đặt expected | Input snapshot, phiên bản code, device, screenshot; M03/M09 |
| QA-W2-02 | D09/D13; SC04–05 | Sửa ít nhất hai mục trên draft → check → review → confirm group | Trước confirm committed không đổi; sau confirm cả nhóm áp dụng theo policy. Conflict gating còn TBD OQ-03 | Before/draft/after snapshot, video hoặc log; M08/M10 |
| QA-W2-03 | D09/D13; SC04–05 | Sửa draft, chưa confirm hoặc reject | Không tự áp dụng vào current; giữ/bỏ draft sau reject TBD | Snapshot so sánh, steps; M08/M10 |
| QA-W2-04 | D03/D05/D06; SC02/05 | Chọn error/missing-data scenario → xem trạng thái | Không hiển thị thành công/verified giả. Recovery/retry/canConfirm TBD OQ-03, cần chọn trước test behavior đó | Fixture ID, error path, screenshot; M08/M09 |
| QA-W2-05 | D04/D07; SC06 | Lưu, đóng/mở lại theo policy, mô phỏng lỗi đọc/ghi nếu được duyệt | Có lưu thật thiết bị khi nghiệm thu D04; memory-only phải báo partial. Mở local khi mất mạng TBD OQ-04, không tự mở offline scope | Device/runtime, thao tác reopen, dữ liệu trước/sau; M09/M10 |

Các case trên là traceability matrix; không phải US/FR hay ngưỡng nghiệm thu D06 được duyệt mới. Có thể review bước thử trong Day 2, không chạy giả lập test ứng dụng để báo đã PASS.

### Review checklist

[ ] Token/props/screens/schema khớp version; [ ] label tiếng Việt rõ; [ ] không dùng riêng màu để báo lỗi; [ ] target/contrast/text scaling được lên kế hoạch kiểm tra; [ ] permission state N/A khi không xin quyền; [ ] mock-only có nhãn; [ ] không real network AI/API/DB; [ ] chưa confirm không apply; [ ] D04 không bị hạ xuống UI-only; [ ] OQ phụ thuộc không bị coi là đã chốt.

### Evidence template sau khi được phép code

Task/case; commit/build hoặc working diff identifier; ngày; OS/device/runtime; fixture; precondition; steps; expected (D/PO policy); actual; screenshot/video/log; result PASS/FAIL/NOT VERIFIED/N/A; issue ID; owner; fix reference; retest. Không ghi tên/ngày thực hiện hay kết quả chưa có. P0/P1 lỗi chặn luồng phải được xử lý hoặc báo chưa đạt; M01 không đổi kết quả quan sát để coi là đạt.

### Day 2 readiness review

M10 chỉ xác nhận test plan có thể kiểm tra; M08 chỉ review nội dung AI; M09 technical review; M01 chọn policy. Nếu OQ chưa có đáp án, expected của nhánh đó vẫn TBD và không được khóa test/code. Năng lực, thiết bị, người thử và thời gian đều chưa xác nhận tại thời điểm soạn.

## Trạng thái và bước tiếp theo

Tác vụ tinh gọn hiện tại chỉ tái tổ chức tài liệu Tuần 2. Không source ứng dụng, Expo initialization, dependency installation, branch/PR, stage, commit hoặc push nào được thực hiện. Các contracts và QA preparation đã có bản draft trong docs; chưa có source, QA execution evidence hoặc PASS cho prototype.

Việc đầu tiên sau lệnh tiếp theo phù hợp phạm vi: kickoff xác nhận năng lực/thời gian, rồi M01 xử lý OQ-01–04 và các owner review và hoàn thiện bốn contracts draft v0.1 đã chuẩn bị. Chỉ khi có lệnh cho phép code và gate tương ứng đạt mới khởi tạo nền Expo; không tự tiến sang bước đó.

<a id="migration"></a>

## Ánh xạ tinh gọn 10 → 3

| File cũ (đã gộp, không còn dùng) | Nguồn chính mới / nội dung |
| --- | --- |
| `docs/planning/week-02-design-prototype.md` | [Baseline, phân công, timeline, dự phòng, DoD; prompt/Git chuyển Agent Guide](#baseline) |
| `docs/planning/day-01-02-preparation.md` | [Kickoff, OQ, 20 task và gate Day 3](#day12) |
| `docs/planning/week-02-qa-preparation.md` | [5 cases, checklist, evidence, readiness](#qa) |
| `docs/planning/codex-prompt-standard.md` | [Prompt template và trình tự sử dụng](agent-guide.md#prompt) |
| `docs/planning/README.md` | [Điểm vào và ownership/status được tích hợp vào ba file](#reading) |
| `docs/architecture/expo-prototype-proposal.md` | [Đề xuất Expo/navigation/ownership/monorepo, giữ proposed](agent-guide.md#expo) |
| `docs/design/contracts/design-tokens-v0.1.md` | [Tokens và review/gate v0.1](../design/design-system.md#tokens) |
| `docs/design/contracts/component-contracts-v0.1.md` | [Components/props/events/states và gate v0.1](../design/design-system.md#components) |
| `docs/design/contracts/screen-contracts-v0.1.md` | [Screens/flow/error/states và gate v0.1](../design/design-system.md#screens) |
| `docs/design/contracts/mock-data-schema-v0.1.md` | [Entities/fields/fixtures/consistency, giữ draft](../design/design-system.md#mock) |

Các đoạn trùng về quyền hạn, trạng thái và gate được quy về nguồn chính. Task cha W2-01–10, task con Day 1–2, owner/support/dependencies/AC, bốn contracts, năm cases và mọi lựa chọn TBD được giữ. Các dòng “file scope” mang tên loại tài liệu nay chỉ section tương ứng, không phải file cũ.
