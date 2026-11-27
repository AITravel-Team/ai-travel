---
status: draft
updated: 2026-11-26
approval: conditionally approved by PO
approval_scope: method, role directions and conditional planning baseline
execution_authorized: true # PO-2026-11-26-01, frontend prototype local only
---

# Tuần 2 — Design System & Interactive Expo Prototype

## Cập nhật hiện hành — frontend local ngày 26/11/2026

[PO-2026-11-26-01](../product/decision-log.md#po-2026-11-26-01) cho hoàn thiện frontend Week 2 ngay trên branch local hiện tại; không mặc định chuyển code sang Week 4. Giữ DS v2.1 và phạm vi đã duyệt, không backend/AI thật/MySQL/auth/booking/cloud hoặc migration. [Ma trận nghiệm thu](https://github.com/AITravel-Team/ai-travel/blob/feat/week2-frontend-v21/docs/testing/w2-10/frontend-v21/README.md) là trạng thái local và evidence, không thay trạng thái GitHub hoặc tự xác nhận reviewer.

Năm tab frontend đã được bổ sung; ba route SC cũ tiếp tục tái sử dụng, các state không tách thành 35 route. Native QA/offline cold reopen/screen reader còn chưa được nghiệm thu; mọi thay đổi giữ local để PO review, không commit/push/merge/đóng Issue. Các dòng tạm dừng code dưới đây là lịch sử trước quyết định mới.

### Lịch sử bàn giao thiết kế ngày 25/11/2026

[PO-2026-11-25-02](../product/decision-log.md#po-2026-11-25-02) cho promote DS v2.1 và rollout 35 màn. [Kết quả và QA](../design/design-system.md#prototype-v21-final), [Figma official](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626). DS/sáu màn đã duyệt; rollout hoàn tất để PO nghiệm thu cuối. Source và công việc local bảo toàn, không commit/push hoặc thay Issues/PR.

Điều kiện kết thúc phần **Design & Prototype**: PO nghiệm thu 35 màn, traceability và pending được bàn giao cho BA. Có thể bắt đầu PRD/User Stories draft Week 3; chưa coi toàn bộ acceptance Expo/storage offline/native QA lịch sử đã hoàn thành. Lịch đồng bộ code và các Issue còn mở cần quyết định riêng, không tự dời hoặc đóng trong tác vụ này.

### Bối cảnh thiết kế ngày 24/11/2026

[PO-2026-11-24-01](../product/decision-log.md#po-2026-11-24-01) phê duyệt năm mục Bottom Navigation và hoàn thiện high-fidelity prototype. Tác vụ hiện tại **tạm dừng chỉnh source code**, bảo toàn local, không push/merge/đóng Issues; sau tài liệu và Figma dừng để PO review. Các dòng PLANNED/NOT STARTED hoặc mô tả “chưa có Expo” bên dưới là baseline lịch sử lúc lập kế hoạch, không mô tả trạng thái repository hiện tại.

- Đầu ra: [IA/Feature Map/Screen Map/Flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2), [Design System](../design/design-system.md#product-prototype-v2), [Figma v2.1](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626); v1 được giữ nguyên.
- Home/Explore/Personal: đại diện high-fidelity; Planner/Trips tái dùng SC-01–06 và các trạng thái, không mở rộng MVP tự động.
- Tiêu chí review: đủ năm mục/đúng trách nhiệm; CTA/Back/Cancel nhất quán; prototype walkthrough và error entry points; label mock/unknown; draft/current và check revision không bị diễn giải sai; attribution ảnh; component/token/style dùng chung; traceability tới research và PO.
- Phân biệt nghiệm thu: ảnh render/structural checks là kiểm tra thiết kế; Figma không chứng minh storage offline, typecheck, reducer, runtime accessibility hoặc usability PASS. Các kết quả runtime cũ giữ đúng baseline/commit đã đo.
- M01 review cấu trúc/chất lượng và quyết định còn mở; M02/M03/M08 đối chiếu copy/evidence; M04/M05 dùng foundations/shared components sau review; M09 đề xuất mapping kỹ thuật khi được mở đồng bộ code; M10 thử tác vụ và thiết bị sau tích hợp. Không cập nhật/giao thêm Issues trong đợt này.
- Week 3 BA dùng nguồn liên kết trong [Design Index](../design/README.md#knowledge-base-week3); chưa chuyển tất cả frame thành yêu cầu MVP. Unknown recovery, soft taxonomy, migration, adaptive nav lifecycle và AC chi tiết còn cần xác nhận tương ứng.


<a id="reading"></a>

## Cách đọc và nguồn chính

Bộ Tuần 2 có đúng ba nguồn chính: **file này** quản lý phạm vi, người, lịch, task, OQ và QA; [Design System](../design/design-system.md) quản lý bốn contracts; [Agent Guide](agent-guide.md) quản lý prompt, đề xuất kỹ thuật, ownership và Git/review. Không duy trì bản song song.

Mọi Agent đọc [AI Context](../product/ai-context.md), [Decision Log](../product/decision-log.md) và AGENTS trước; sau đó đọc task/gate ở đây. M01/M10 đọc kế hoạch và QA; M02–M07 đọc thêm đúng contract phụ trách; M08 đọc screen/mock và QA; M09 đọc Agent Guide và cả bốn interfaces. Prompt của task phải chỉ rõ section/version. D01–D13 chỉ lấy từ Decision Log; OQ gốc ở [Open Questions](../research/open-questions.md), bảng lựa chọn ở đây chưa đóng OQ.

Status draft được giữ; baseline phương pháp/định hướng vai trò được duyệt có điều kiện, các quyết định bổ sung được approved đúng phạm vi PO-2026-11-20-01 trong Decision Log. Các contracts draft, kiến trúc proposed, OQ/TBD và task PLANNED không được nâng thành approved. Shell Expo đã tồn tại; không khởi tạo lại, cài dependency, viết source, stage, commit hoặc push trong tác vụ tài liệu này.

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

Giữ nguyên D01–D13: persona PER-01 sinh viên/người trẻ 18–25 tự túc; Đà Nẵng–Hội An 1–3 ngày; nhập có cấu trúc → sinh → sửa; timeline bắt buộc, map không bắt buộc; ngân sách theo người/cả nhóm; sửa nháp và xác nhận cả nhóm trước áp dụng; không bắt buộc đăng nhập, lưu thiết bị/mở lại, offline đầy đủ/AI offline để sau; đọc lịch đã lưu không mạng đã approved bổ sung. Quyết định nguồn ưu tiên hơn nghiên cứu reference.

Phương pháp hiện hành: dùng [Figma Prototype v1.0](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=43-107) làm tham chiếu giao diện, triển khai interactive prototype bằng Expo/React Native/TypeScript theo task đã được cấp quyền. Shared contracts và Decision Log quy định hành vi/nghiệp vụ; Figma không thay thế kiểm thử runtime. Chỉ dùng mock data và mock AI; không tích hợp Gemini hay provider AI thật, NestJS API hoặc MySQL. Không tự chọn provider cho giai đoạn sau.

Không đưa chatbot ngân sách, cộng tác, thực chi, booking/payment, map, login bắt buộc hoặc offline đầy đủ vào tuần 2. Không tự triển khai toàn bộ giai đoạn Vibe Code. Hướng màu/font đã được PO chọn; shell đã dùng Expo Router. Token mapping, UI/storage package và route nghiệp vụ cần review, không khởi tạo lại shell.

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

Nguồn: người dùng chấp thuận [kế hoạch Tuần 2](#baseline) làm baseline triển khai có điều kiện ngày 19/11/2026, cho phép chuẩn bị docs Day 1–2. Lượt tài liệu không cấp quyền code/install/commit/push; shell Expo đã tồn tại theo quyền riêng trước đó. D01–D13 và [Open Questions](../research/open-questions.md) giữ nguyên. Bảng dưới là phương án để chọn, không phải biên bản quyết định đã duyệt.

Day 1/Day 2 chỉ là thời gian tương đối; ngày lịch, số giờ và khả năng từng người chưa được xác nhận. Tạo draft tài liệu không đồng nghĩa kickoff/review đã diễn ra. Mọi checkbox và chỗ ký duyệt đang trống.

<a id="kickoff"></a>

## Checklist kickoff M01–M10

Chung: [ ] xác nhận người thực hiện mỗi mã M; [ ] giờ khả dụng Day 1–7; [ ] thiết bị/OS có thể thử; [ ] quyền repository/branch/PR; [ ] cùng đọc D01–D13; [ ] nhận biết mock-only và gate code; [ ] thống nhất cách báo blocker, owner sửa lỗi, giờ checkpoint.

| Người | Checklist riêng cần xác nhận | Đầu ra kickoff / bằng chứng |
| --- | --- | --- |
| M01 | [ ] phạm vi duyệt, OQ agenda, lịch trả lời, gate code | Owner/giờ review, ghi nhận quyết định hoặc pending |
| M02 | [ ] research source, quyền dùng nội dung, fixture mock | Danh sách nguồn và nhãn mock/verified/TBD; không dùng dữ liệu cá nhân thật |
| M03 | [ ] SC-01–06, nháp/hiện hành, screen states | Flow nháp và nhánh phụ thuộc OQ |
| M04 | [ ] khả năng token/theme, Visual Baseline v1.0 theo PO-2026-11-23-01 và font hệ thống đã được PO chọn | Mapping/giá trị còn pending và bằng chứng mobile cần review |
| M05 | [ ] khả năng props/states, consumers M06/M07 | Danh sách component và interface proposal |
| M06 | [ ] Part A, biết dùng contract, không sửa shared tùy ý | Nhận SC-01/02/06 và dependency |
| M07 | [ ] Part B, hiểu batch confirmation | Nhận SC-03/04/05 và dependency |
| M08 | [ ] AI review, uncertainty, không gọi model thật | Scenario/copy review criteria |
| M09 | [ ] máy/runtime, quyền cấu hình, phương án integration | Tech checklist không chạy install/start; đề xuất platform kiểm tra |
| M10 | [ ] khả năng kiểm thử, cách ghi evidence | QA case list, thiết bị/người thử có thể huy động |

M01 chỉ xác nhận khả năng sau khi thành viên trả lời. Nếu thiếu năng lực/thời gian, điều chỉnh phạm vi và người hỗ trợ trước giao code, không tự giả định thành viên đã làm được.

<a id="oq"></a>

## OQ-01–04 — bảng lựa chọn cho PO

Các phương án A/B dưới đây giữ để đối chiếu; cột PO chọn phản ánh [PO-2026-11-20-01](../product/decision-log.md#po-2026-11-20-01). Chỉ phần xác nhận rõ được approved; M02/M03/M08/M09 không chốt thay PO.

| OQ / mục con | Phương án để PO cân nhắc | Lợi ích / hạn chế và phụ thuộc | Người chuẩn bị | PO chọn |
| --- | --- | --- | --- | --- |
| OQ-01a: khoản ngân sách | A: chi tại điểm đến, ghi rõ khoản loại trừ. B: thêm lưu trú/đi lại tới điểm đến | A ít dữ liệu hơn nhưng phải giải thích phạm vi; B phản ánh tổng chi rộng hơn, cần giá/đơn vị phòng/xe và tránh cộng trùng | M02/M09 | Approved: ăn uống/di chuyển nội vùng/vé; loại trừ lưu trú/đi-đến khu vực/chi cá nhân |
| OQ-01b: tiền tệ prototype | A: một currency VND được ghi rõ. B: currency khác do PO chỉ định cho fixture | Chưa duyệt đa tiền tệ hay quy đổi tỷ giá; đơn vị/cách làm tròn phải ghi rõ sau chọn | M09 | Approved: VND nguyên > 0; format/bounds kỹ thuật còn pending |
| OQ-01c: cơ sở nhóm/người | Giữ D12 cho phép cả hai. PO chọn cách tính trẻ em, thành viên và khoản tính chung | Không tự dùng age multiplier; cần thống nhất hiển thị tổng và ngân sách nhập | M02/M09 | Approved: người/nhóm, chuyển giữ tổng nhóm; precision giữ tổng nhóm/chia lẻ xấp xỉ đã approved PO-2026-11-21-01; format hiển thị còn pending |
| OQ-02a: thiếu trường tùy chọn | A: không âm thầm mặc định, giữ unknown và nêu giới hạn. B: hiển thị đề xuất mặc định để người dùng xem/chấp nhận | A minh bạch nhưng kiểm tra khả thi có thể chưa đủ; B thuận tiện nhưng cần giá trị/default được duyệt | M03/M09 | Approved: không tự gán sở thích/phương tiện; representation và fields khác còn review |
| OQ-02b: input không hợp lệ | PO xác nhận điều kiện ngày, số người, số tiền và thông báo; số ngày vẫn chỉ 1–3 theo D02 | Bounds ngoài 1–3, cách tính ngày, currency precision và giới hạn nhóm chưa được tự đặt | M03/M09 | Approved phần rõ: ngày hợp lệ/không quá khứ, days 1/2/3, người nguyên 1–10; giới hạn tiền và rule chưa có giá trị pending |
| OQ-03a: xác nhận khi xung đột | A: chặn hard conflict, cho soft warning với giải thích. B: cảnh báo và cho xác nhận cả hard/soft nếu PO chấp thuận giới hạn | A bảo vệ tính khả thi, cần danh mục hard/soft; B giữ quyền chọn nhưng không được gọi lịch còn conflict là đã khả thi. D09/D13 vẫn cấm tự áp dụng | M08/M09/M10 | Approved: hard giờ không hợp lệ/chồng giờ chặn; soft-only được confirm nếu không hard/error/unknown; taxonomy chi tiết pending |
| OQ-03b: thiếu dữ liệu/lỗi kiểm tra | A: giữ draft và chặn áp dụng đến khi kiểm tra được. B: cho review trạng thái chưa xác minh và PO định rõ điều kiện xác nhận | Không được đổi unknown thành pass; đây là lựa chọn hành vi, chưa có thuật toán thật | M08/M09 | Approved: check error/unknown giữ draft, không apply; danh mục dữ liệu và recovery pending |
| OQ-04a: lúc lưu lịch hiện hành | A: nút lưu rõ sau xác nhận. B: tự lưu sau xác nhận thành công, có feedback | Cả hai giữ D13; không autosave thay đổi chưa được xác nhận vào lịch hiện hành | M03/M09 | Approved: lưu thủ công từ Timeline SC-03 |
| OQ-04b: lưu draft | A: chỉ lưu lịch đã xác nhận. B: lưu draft riêng, nhãn và dữ liệu tách biệt | B thêm hành vi cần kiểm thử, không tự coi là version history/undo | M03/M09 | Approved: không bắt draft lâu dài; Sửa tiếp giữ draft; Hủy/Từ chối xác nhận bỏ thay đổi; lifecycle khác pending |
| OQ-04c: local khi mất mạng | PO làm rõ có bắt buộc đọc lịch đã lưu khi không mạng không | D04 lưu thiết bị vẫn giữ; D07 hoãn offline không được tự mở thành offline AI/map/queue đầy đủ | M09 | Approved: reopen lịch đã lưu khi không mạng; không AI offline |
| OQ-04d: lỗi lưu/mở lại | Chọn giữ lịch/draft đang có, thông báo và cách retry/recovery phù hợp | Không báo đã lưu khi thất bại; hành vi recovery chi tiết cần PO chọn | M03/M09 | Approved: mới tạo record/đã mở cập nhật record; lỗi lưu giữ dữ liệu/cho retry; lỗi đọc và mechanics pending |

Mẫu ghi nhận sau lựa chọn: OQ/mục con; giá trị/phương án; phạm vi prototype hay sản phẩm; lý do; người duyệt; ngày; evidence; tài liệu cần cập nhật. Decision Log đã ghi PO-2026-11-20-01 theo lệnh PO; không tạo D mới hoặc đóng các phần chưa trả lời. Research giữ nguyên trong lần đồng bộ này.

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

Hiện trạng: **NOT READY FOR CODE — một phần sản phẩm đã approved theo PO-2026-11-20-01, vẫn chờ technical review/allowlist và lệnh code riêng**. Không có checkbox nào được đánh dấu đạt chỉ vì tài liệu đã tồn tại.

| Gate | Cần bằng chứng | Người xác nhận | Hiện trạng |
| --- | --- | --- | --- |
| Baseline và owners | Người thực hiện/giờ/thiết bị, Git status, file locks | M01/M09 | Chờ kickoff |
| Quy tắc cần cho nhánh code | PO-2026-11-20-01; phần chưa đủ bị loại khỏi allowlist hoặc chờ M01 | M01 | Approved một phần; chưa mở gate code |
| Contracts v0.1 | Owner/consumer/technical review, các field bắt buộc không dùng TBD | M03/M04/M05/M02 + M09 | Draft prepared, chưa review |
| Cấu trúc và navigation | Chọn một phương án; file ownership và shared config rõ | M01 duyệt phạm vi, M09 technical review | Proposed |
| Phiên bản và dependency | SDK/runtime tương thích, package delta và quyền cài cụ thể | M09 review, người dùng cho phép | Shell Expo hiện có; dependency delta mới cần review/quyền riêng |
| Hành vi lưu | Lưu thủ công Timeline, reopen local cả không mạng; storage/record/recovery chờ review | M01/M09 | Hành vi chính approved; kỹ thuật pending |
| QA | Scenarios/expected cho nhánh được giao, thiết bị, evidence format | M10/M08/M09 | Draft prepared |
| Lệnh triển khai | Cho phép task source/dependency cụ thể trên shell hiện có và allowlist | Người dùng | CHƯA CÓ |

Có thể xin phép riêng task trên shell Expo hiện có không phụ thuộc OQ sản phẩm; quyền đó không cho phép code các tương tác còn TBD. Full prototype Day 3–7 chỉ bắt đầu khi gate của phần tương ứng đủ và có lệnh thực thi riêng.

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
| QA-W2-02 | D09/D13; SC04–05 | Sửa ít nhất hai mục trên draft → check → review → confirm group | Trước confirm committed không đổi; sau confirm cả nhóm áp dụng theo policy. Hard conflict chặn xác nhận; check error/unknown giữ draft, không apply; hard giờ không hợp lệ/chồng giờ chặn; soft-only được confirm nếu không hard/error/unknown; biên và soft taxonomy còn pending OQ-03 | Before/draft/after snapshot, video hoặc log; M08/M10 |
| QA-W2-03 | D09/D13; SC04–05 | Sửa draft, chưa confirm hoặc reject | Không tự apply; Sửa tiếp giữ draft; Hủy/Từ chối yêu cầu xác nhận bỏ thay đổi, không đổi current; lifecycle khác pending | Snapshot so sánh, steps; M08/M10 |
| QA-W2-04 | D03/D05/D06; SC02/05 | Chọn error/missing-data scenario → xem trạng thái | Không hiển thị thành công/verified giả. Error/unknown không apply đã approved; generation error cho retry/về form giữ input; cơ chế retry/recovery và taxonomy soft pending | Fixture ID, error path, screenshot; M08/M09 |
| QA-W2-05 | D04/D07; SC06 | Lưu, đóng/mở lại theo policy, mô phỏng lỗi đọc/ghi nếu được duyệt | Có lưu thật thiết bị khi nghiệm thu D04; memory-only phải báo partial. Mở lịch đã lưu local khi mất mạng là yêu cầu approved OQ-04; không mở phạm vi AI offline | Device/runtime, thao tác reopen, dữ liệu trước/sau; M09/M10 |

Các case trên là traceability matrix; không phải US/FR hay ngưỡng nghiệm thu D06 được duyệt mới. Có thể review bước thử trong Day 2, không chạy giả lập test ứng dụng để báo đã PASS.

### Review checklist

[ ] Token/props/screens/schema khớp version; [ ] label tiếng Việt rõ; [ ] không dùng riêng màu để báo lỗi; [ ] target/contrast/text scaling được lên kế hoạch kiểm tra; [ ] permission state N/A khi không xin quyền; [ ] mock-only có nhãn; [ ] không real network AI/API/DB; [ ] chưa confirm không apply; [ ] D04 không bị hạ xuống UI-only; [ ] OQ phụ thuộc không bị coi là đã chốt.

### Evidence template sau khi được phép code

Task/case; commit/build hoặc working diff identifier; ngày; OS/device/runtime; fixture; precondition; steps; expected (D/PO policy); actual; screenshot/video/log; result PASS/FAIL/NOT VERIFIED/N/A; issue ID; owner; fix reference; retest. Không ghi tên/ngày thực hiện hay kết quả chưa có. P0/P1 lỗi chặn luồng phải được xử lý hoặc báo chưa đạt; M01 không đổi kết quả quan sát để coi là đạt.

### Day 2 readiness review

M10 chỉ xác nhận test plan có thể kiểm tra; M08 chỉ review nội dung AI; M09 technical review; M01 chọn policy. Nếu OQ chưa có đáp án, expected của nhánh đó vẫn TBD và không được khóa test/code. Năng lực, thiết bị, người thử và thời gian đều chưa xác nhận tại thời điểm soạn.

## Trạng thái và bước tiếp theo

Ghi nhận lịch sử lần tinh gọn: tác vụ đó chỉ tái tổ chức tài liệu Tuần 2. Không source ứng dụng, Expo initialization, dependency installation, branch/PR, stage, commit hoặc push nào được thực hiện. Các contracts và QA preparation đã có bản draft trong docs; tại thời điểm tinh gọn chưa có source; hiện đã có shell Expo nhưng chưa có bằng chứng QA/PASS cho SC-01–06.

Việc đầu tiên sau lệnh tiếp theo phù hợp phạm vi: kickoff xác nhận năng lực/thời gian, rồi M01 xử lý phần OQ-01–04 còn pending và các owner review, hoàn thiện bốn contracts theo version hiện tại. Shell Expo đã tồn tại; chỉ khi có lệnh cho phép code và gate tương ứng đạt mới triển khai task tiếp theo; không khởi tạo lại shell.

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

<a id="m01-handoff"></a>

## M01 — Điều phối và chuẩn bị giao task tiếp ngày 20/11/2026

- status: proposed
- approval: product decisions partially approved by PO-2026-11-20-01; task execution pending
- execution_authorized: true # PO-2026-11-26-01, frontend prototype local only

Nguồn quyết định: [PO-2026-11-20-01](../product/decision-log.md#po-2026-11-20-01), làm rõ và ưu tiên phần tương ứng tại [PO-2026-11-20-02](../product/decision-log.md#po-2026-11-20-02). Phần task/điều phối tiếp tục proposed, không phải xác nhận mọi thành viên đã hoàn thành hoặc lệnh code; các mục sản phẩm/visual approved áp dụng theo Decision Log. Các task sau nối tiếp W2-xx hiện có, không tạo US/FR hay Skill mới.

### Baseline hiện tại và cập nhật phê duyệt

Baseline lần soạn M01: HEAD `886a79c`, nhánh `docs/m01-week2-decisions`. Đã có shell Expo từ `fe24f9b`, M03 PR #2, M04 PR #4 và M10 PR #6 trong lịch sử; báo cáo M05 có ở gốc. Chưa có SC-01–06/runtime nghiệp vụ trong cây source. Các báo cáo M02/M06/M07/M08 được review trong chat nhưng chưa có trong cây local baseline này; cần đối chiếu bản merge thực tế, không tự coi mọi PR đã merge.

Phần “chưa có Expo” ở baseline cũ là lịch sử lần soạn, không phải hiện trạng hiện tại. Các câu chỉ dẫn tương tự trong AGENTS/architecture cần task đồng bộ hiện trạng riêng sau review M09; lần này không sửa các file đó. Agent Guide đã được đồng bộ trong phạm vi năm file. Dựng nền đã được người dùng cho phép riêng trước đây, không phải bằng chứng được phép triển khai mọi policy nghiệp vụ.

### Backlog điều phối kế tiếp — proposed / chưa giao hoặc cam kết deadline

| Task cha / owner | Việc và đầu ra cụ thể | Dependency / reviewer | AC và bằng chứng | Phạm vi dự kiến |
| --- | --- | --- | --- | --- |
| W2-01 / M01 | Đã ghi PO-2026-11-20-01 cho phần xác nhận; tiếp tục chốt chi tiết pending/nhánh bị chặn và nguồn duyệt | Đề xuất trong Decision Log; M09 phân tích tác động | Mỗi mục có kết quả hoặc pending, scope/ngày/owner; không lấy im lặng làm duyệt | decision-log.md, ai-context.md, kế hoạch; chưa sửa Research evidence |
| W2-01 / M01 | Xác nhận tên người/username M01–M10, thời gian khả dụng, reviewer và mốc trả lời/giao việc | Thành viên trả lời thực tế | Ghi đã xác nhận/unknown riêng; chưa có ngày lịch/giờ tự cam kết | Checklist kickoff hiện có, không thêm báo cáo trùng |
| W2-09 / M09 | Bàn giao review kỹ thuật: routing hiện có, state lifecycle, schema, dependency delta và file allowlist từng task | Contracts và phần PO đã chốt; consumers M05/M06/M07 | Mỗi điểm accepted/needs change/pending, file cụ thể và lệnh test; báo phần chưa xác minh | agent-guide.md#expo và review trên PR theo quyền task; hiện không thay config/code |
| W2-09 / M09 | Gỡ blocker môi trường M10, đối chiếu ADB trong terminal phát triển | M10 bàn giao log ENV-M10-01 | Báo lệnh/exit code, devices, AVD boot và cách chạy build; không đóng lỗi chỉ vì tìm thấy AVD | Review môi trường riêng; cài đặt/env chỉ theo quyền tác vụ riêng |
| W2-04 / M04 | T-02/font hệ thống/T-04 đã được chọn đúng phạm vi; hoàn thiện mappings còn Proposed và đề nghị task theme | M01 visual; M05 consumer; M09 mapping; M10 a11y | Values/version rõ, Proposed còn lại không dùng trong code; thực thi sau gate riêng | design-system.md#tokens; src/theme chỉ khi task code được giao |
| W2-05 / M05 | Chốt một interface dùng chung, mapping component mới/cũ, loading và a11y | M04/M06/M07/M09 review | Xử lý QA-W2-SPEC-003; không hai props chuẩn cạnh tranh; typecheck khi có source được phép | design-system.md#components; component code sau gate riêng |
| W2-02 / M02 | Đồng bộ schema enum/budget basis và chuẩn bị bộ fixture nhất quán | M03/M09 shape, M08 content, M06/M07 consumers | Xử lý QA-W2-SPEC-002/004; IDs có đích, mock/unknown đúng; scenario map tới QA, không tự tạo giá thật | design-system.md#mock; fixture code sau quyền riêng |
| W2-03 / M03 | Đồng bộ flow/copy/policy với lựa chọn PO, chỉ cập nhật phần được chọn | M01 quyết định; M06/M07 consumers; M08 copy | Xử lý QA-W2-SPEC-001 với nguồn duyệt; R2-02/R3-05 chưa duyệt vẫn proposed | Screens, UX Flow và sơ đồ; không sửa Tokens/Components ngoài lượt phối hợp |
| W2-06 / M06 | Hoàn thiện task form/generation/save theo nhánh đủ policy | OQ-01/02/04, M03/M05 contracts, M09 allowlist | Trình file/AC/dependency từng task; không coi approve báo cáo là quyền code | features/trip-input, generation, saved-itinerary; file cụ thể chờ M09 |
| W2-07 / M07 | Chuẩn bị task Timeline/Draft/Review; tách experimental khỏi baseline triển khai | OQ-03/D-OQ-05/08; contracts; M09 state ownership | Báo source commit và review/test thực; không merge experimental chỉ vì đã chấp nhận docs | features/itinerary; không tạo duplicate schema/shared components |
| W2-08 / M08 | Review copy/fixture ở commit mới nhất được bàn giao | M02/M03; policy M01 | Phân biệt review nội dung với runtime; nhãn mock tự nhiên, không lộ mã nội bộ hoặc hứa tính khả thi | Review docs/PR; Day 1 giữ lịch sử |
| W2-10 / M10 | Cập nhật baseline/expected và retest bốn SPEC khi có fix; chạy case khi nhận build | PO policy, contracts, fixture và môi trường | Mỗi execution có build/fixture/device/steps/actual/evidence; NOT RUN giữ nguyên khi chưa chạy | Hồ sơ testing hiện có; không tạo case bắt buộc từ đề xuất chưa duyệt |

Mốc đề nghị: PO trả lời phần phục vụ task trước lúc giao code; owner contract review trước consumer bắt đầu; M09 xác nhận từng gate trước tích hợp; M10 test theo build được bàn giao. Ngày lịch, số giờ và năng lực thực tế cần M01/thành viên xác nhận, không có cam kết tự sinh trong bản này.

### Cổng mở task triển khai — hiện tất cả chưa được đánh dấu đạt

- [ ] Đối chiếu từng task với policy/visual đã approved trong PO-2026-11-20-01; xác nhận phần pending không bị dùng làm requirement. Chưa đánh dấu gate đạt chỉ vì đã có quyết định PO.
- [ ] Source mới nhất được đối chiếu sau các PR merge, không ghi đè công việc của người khác.
- [ ] Contracts/fixtures cần dùng được owner và consumer review; bốn SPEC liên quan đã được xử lý hoặc ghi nhánh bị chặn.
- [ ] M09 xác nhận file allowlist cụ thể, shared ownership, dependency delta, environment và lệnh kiểm tra.
- [ ] Task có D nguồn, owner/reviewer, output, AC, test/evidence, quyền install/modify cụ thể và deadline được xác nhận.
- [ ] Có lệnh thực thi rõ cho task; không suy ra quyền code toàn bộ từ merge docs hoặc shell đã chạy.

Có thể mở từng task độc lập khi đủ điều kiện. Không yêu cầu chờ mọi OQ của toàn dự án, không chạy API/AI/MySQL thật trong prototype Tuần 2. Việc chuẩn bị bảng này không xác nhận gate đạt và không phải tin nhắn đã gửi thành viên.

### Bổ sung bàn giao PO-2026-11-20-02

Nguồn hiện hành: [tám quyết định và phần pending](../product/decision-log.md#po-2026-11-20-02). Bảng OQ là kết quả từng phần, không đóng toàn bộ mã.

| Task / nguồn | Đủ căn cứ sản phẩm để chuẩn bị mở | Dependency còn chặn code |
| --- | --- | --- |
| M04/M05 — D03/D10/D11 | Theme và components theo hướng đã duyệt | Values/props/platform mappings cần owners/M09 review; lệnh code riêng |
| M06 — D02/D11/D12 | Form 5 trường; VND nguyên >0; người 1–10; coverage đã chốt; không gán sở thích/phương tiện | Props/schema/date representation; precision giữ tổng nhóm đã duyệt; rounding hiển thị và xử lý đổi số người chưa nhập mới còn pending; lệnh code riêng |
| M07 — D10 | Timeline theo ngày với mock label | Schema/fixture/component và file allowlist được review; lệnh code riêng |
| M07 — D09/D13 | Draft sửa giờ/tên, review nhóm; Sửa tiếp giữ; Hủy/Từ chối xác nhận bỏ | State revision, biên hard, taxonomy soft và route lifecycle cần review; không dùng policy pending |
| M06/M09 — D03/D11 | Lỗi generation retry/về form giữ input; late result không tự chuyển | Request identity/timeout/retry; unknown/Hủy loading còn pending |
| M06/M09 — D04/D07 | Manual save/new-update/offline reopen, lỗi lưu giữ dữ liệu/cho retry | Storage/schema/record ID, lỗi đọc/phục hồi, package delta và allowlist |

Tất cả task hiện **chưa mở code**. Những phần độc lập có thể giao song song sau khi dependencies riêng đã được review và M01 có lệnh triển khai. M02/M03/M04/M05/M08/M09/M10 có thể chuẩn bị/review contracts, fixture và expected song song; mỗi file chung chỉ một người tích hợp một lượt.

QA expected bổ sung: coverage đúng; đổi basis không đổi tổng nhóm (case chia lẻ giữ tổng exact, hiển thị/người xấp xỉ; format cụ thể pending); optional không được gán; hard/error/unknown không commit; soft-only theo taxonomy duyệt; Sửa tiếp giữ draft; Hủy/Từ chối chưa xác nhận không mất thay đổi; xác nhận bỏ không đổi current; retry/back giữ form; late result không điều hướng; save mới/cập nhật đúng record; lỗi lưu không mất dữ liệu. Các case runtime vẫn NOT RUN.


### Phạm vi đồng bộ bốn baseline — PO-2026-11-21-01

[Decision Log](../product/decision-log.md#po-2026-11-21-01) duyệt Activity.name, structured Conflict/Generation Unknown, revision check, ActionButton label/busy và canonical groupTotalVnd. Chỉ task đồng bộ contracts/validator/fixture tests/tài liệu được cấp quyền trong lần này; mọi task UI/reducer/check engine khác vẫn chờ giao cụ thể.

- M02/M09: dùng types chung; Activity.name và groupTotalVnd phải được storage bảo toàn. Không có schema/fixture thứ hai.
- M05/M06/M07: dùng ActionButton props baseline, giữ variants; source component chưa triển khai trong task này.
- M07/M09: runtime sau này phải chặn kết quả sai draft/revision và vô hiệu sau sửa; không dùng status ready cũ để confirm.
- M10: chuẩn bị cases stale/review/hard/soft/unknown, sửa name không đổi POI, basis switch không đổi tổng; không gán PASS UI. Storage tests được chạy riêng, không thay thế 22 case runtime.
- Pending: taxonomy/biên, rounding display, đổi số người chưa nhập mới, migration dữ liệu "0.1", UI state/route và nhiệm vụ ngoài allowlist. Không chờ toàn bộ dự án mới giao phần độc lập nhưng không tự mở toàn bộ Day 3.
