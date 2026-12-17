---
artifact: prd
version: "0.2"
created: 2026-11-30
status: approved_business_specification
approval: approved_by_PO_business_only
acceptance_record: PO-2026-11-30-03
product_policy_baseline: PO-2026-11-30-01
finalization_decision: PO-2026-11-30-02
implementation_baseline: d7bc5c8a70fd24d16bd21c1ec4a7728ebc0b29ba
execution_authorized: false
amended: 2026-12-07
amendment_record: PO-2026-12-07-01
---


# PRD — AI Travel Balanced MVP (business specification approved)

## Phạm vi mở rộng sau MVP

Đề xuất sau MVP, chờ duyệt chi tiết. [Phạm vi và trạng thái](./decision-log.md#account-chat-scope).

Người dùng có thể tạo tài khoản để quản lý hồ sơ và mang chuyến đi sang thiết bị khác. Trợ lý hội thoại giúp tìm hiểu điểm đến và đề xuất chỉnh lịch. Vẫn cho phép khám phá, lập và lưu lịch trên máy ở chế độ khách. Các mục Out bên dưới mô tả MVP ban đầu. Xem [yêu cầu mở rộng](./prd-functional-requirements.md#account-chat-fr).

## Expected Must đã chốt — 08/12/2026

[PO-2026-12-08-01](decision-log.md#po-2026-12-08-01) chốt AC018/022/065/083: ngày địa phương/hôm nay–tương lai/1–3ngày; tổng nhóm nguyên VND trong giới hạn biểu diễn chính xác; biên giờ inclusive/ngoại lệ ngày ưu tiên; đọc phục hồi bản hợp lệ, giữ dữ liệu lỗi và chặn ghi đè. [AC](acceptance-criteria.md) là nguồn Given/When/Then duy nhất. Mô tả pending cũ về bốn nhánh này là lịch sử; còn5AC incomplete conditional và các phần PD/gates ngoài phạm vi vẫn mở. Không suy release PASS.


## Hướng hiện hành — điều chỉnh theo người dùng 07/12/2026

Áp dụng [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01) cho các phần giao diện/ngân sách dưới đây. Quyết định mới thay phần mô tả cũ mâu thuẫn đúng phạm vi này; không biến toàn bộ tài liệu hoặc kết quả kiểm thử cũ thành đã nghiệm thu.

- **Ngân sách đầu vào:** chỉ nhập tổng tiền cả nhóm. Không chọn cơ sở hoặc nhập theo người; số người chỉ dùng tính bình quân tham khảo và quantity chi phí. Đổi số người không tự nhân lại tổng nhóm.
- **Proposal/Timeline:** giữ nguồn Gemini/thuật toán và khoảng chi phí dự kiến. Không yêu cầu các khối cảnh báo giải thích lặp lại, danh sách nguồn hoặc nút Xem phạm vi và nguồn dự toán. Hệ thống vẫn lưu ledger/coverage/evidence, kiểm tra hard/unknown/error/stale, và giữ xác nhận xem lại khi có soft result. Không mặc định giá thiếu là0 hoặc dữ liệu estimated là verified.
- **POI Detail:** giá → giờ tham quan → giới thiệu đầy đủ → các đề mục câu chuyện động. Không hiển thị nhãn bản nháp, khối địa chỉ riêng, mục lục, danh sách nguồn cuối bài, nút Về đầu trang hoặc Thông tin bổ sung và bản quyền ảnh. Dữ liệu draft/địa chỉ/nguồn/quyền ảnh vẫn được lưu; không coi ẩn nhãn là đã xác minh. Không yêu cầu xóa đoạn vị trí trong câu chuyện.
- Chỉ là thay đổi yêu cầu nêu trên; các pending/gates, dữ liệu cần xác minh và kiểm thử native còn mở giữ nguyên. Các đoạn mô tả cũ chưa được sửa ở phụ lục/lịch sử phải đọc theo phạm vi override này.



## 0. Cách đọc, authority và trạng thái

PRD đặc tả **cần xây gì, vì sao và kiểm chứng thế nào**, dựa [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01), [Approved Scope/BR/VI/Gates](week-03-mvp-scope.md) và [M03 Feature Map duy nhất](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed). PO đã nghiệm thu đồng bộ Task03 và cho viết Task04 trong thông điệp “TASK04 — BUSINESS ANALYSIS: PRODUCT REQUIREMENTS DOCUMENT”, ngày 30/11/2026. [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02) chấp thuận có điều kiện và chọn phương án A cho initial budget-soft proposal. [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03) chính thức nghiệm thu PRD v0.2 và32 FR ở mức nghiệp vụ; trạng thái hiện hành là **APPROVED BUSINESS SPECIFICATION — PO-2026-11-30-03**, không phê duyệt kỹ thuật, cấp quyền code hoặc xác nhận triển khai đạt.

Đọc nhanh: §1–2 (why/scope), §3 (FR index), §4–6 (AI/data/BR), §9–13 (metrics/trace/value/design/pending). Đọc sâu: [32 FR đầy đủ](prd-functional-requirements.md), §7–8 NFR/edge cases, §14 execution contract; [Quality Review](prd-quality-review.md). Tách phụ lục để người review không phải đọc mọi flow trong lượt tổng quan; không có Feature Map/BR nguồn thứ hai.

Snapshot xác minh 30/11/2026: GitHub `refs/heads/main`, local main và origin/main cùng `d7bc5c8a70fd24d16bd21c1ec4a7728ebc0b29ba` (kiểm remote bằng `ls-remote`, không pull/reset). Worktree tài liệu `docs/week3-shared-knowledge-base` HEAD `3c89134`, chứa KB/Task02/Task03 chưa commit. Backend/LLM/dataset phát hành chưa có; frontend main là prototype mock. Không coi các thay đổi local là merged. Expo-generated file trên D: và mọi worktree khác được bảo toàn.

Figma đọc MCP trực tiếp: [official page](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626),35 frame/178 actions có destination trong cây node. Đã đọc text/structure/reaction; **không render Visual QA hoặc chứng minh runtime/native**. Không sửa Figma, source, Research, Decision Log hoặc vendor trong Task04. Không chạy model/API/pilot/native tests.

Áp dụng `deliver-prd` (SKILL/template/example), `deliver-edge-cases` và `utility-pm-critic` inline theo Codex. Không chạy lại prioritization vì MoSCoW đã duyệt, không viết US hoặc AC Given/When/Then ở Task04. BA author/reviewer cụ thể vẫn chờ PO; “Agent soạn bản nháp” không tự assign thành viên.

## 1. Product Overview

### 1.1. Vision, mô tả và lý do thực hiện

**Tầm nhìn diễn giải từ nguồn đã duyệt:** giúp người trẻ tự tổ chức chuyến đi biến nhu cầu, thời gian và ngân sách thành một lịch trình có căn cứ, có thể xem xét, sửa an toàn và dùng lại khi đang đi. Đây là tổng hợp [Problem Statement](problem-statement.md), D01–D06/D09/D13 và Task03, không phải một Product Vision độc lập đã được nghiên cứu xác nhận.

AI Travel là ứng dụng mobile Expo/React Native/TypeScript, thí điểm Đà Nẵng–Hội An, 1–3 ngày. Một luồng AI thật qua NestJS đề xuất lịch từ POI kiểm soát; validator độc lập kiểm ràng buộc, dự toán dùng ledger minh bạch. Người dùng guest sửa draft, review/check/acknowledge, confirm rồi lưu thủ công local và đọc offline. MySQL 8.x là định hướng công nghệ hiện có, không quyết định schema/ORM/API trong PRD này.

**Problem:** thông tin địa điểm và cách lập lịch phân tán, khó sắp xếp hoạt động và ước lượng tiền. Cần nối bước tìm hiểu → khai báo → lập lịch → kiểm/hiểu chi phí → sửa → lưu/dùng lại. Week3 cần biến scope/thiết kế thành yêu cầu kiểm thử được trước Week4, thay vì suy code từ hình Figma.

### 1.2. Người dùng, pain, need và giá trị

Persona chính **PER-01**: sinh viên/người trẻ 18–25 tự lập lịch (PO D01). [Personas](../research/personas.md) có Minh Anh, 21 tuổi và các persona tổng hợp tham khảo, không là người được phỏng vấn trực tiếp. Không suy cộng tác trong app từ việc thường đi cùng nhóm; không mở scope theo người 27 tuổi trong persona tham khảo.

| Nguồn | Pain Point → User Need | Giá trị sản phẩm nhắm tới |
| --- | --- | --- |
| INS-01 reported 40/64; INS-05 reported 46/64 ảnh và 46/64 reviews | Khó tìm POI phù hợp/đáng tin → có catalog và thông tin có nguồn | Hiểu lựa chọn trước lập lịch; không biến review nhu cầu thành tính năng review live |
| INS-02 reported 34/64; INS-04 thời gian chuẩn bị; INS-07 journey tổng hợp | Khó sắp lịch/tổng hợp → có lịch theo constraints và chỉnh có kiểm soát | Hoàn thành tác vụ lập/sửa lịch, không cam kết mức tiết kiệm khi chưa đo |
| INS-03 reported 34/64; INS-09 thiếu dataset verified | Khó dự toán → thấy range/coverage/source/unknown | Phân biệt tiền có thể chi với tiền dự kiến chi |
| INS-08 phân tích, không thử thuật toán; D06/D09/D13 | Lịch có thể sai/không thực hiện được → validator và quyết định do người dùng | Không apply hard/unknown required; biết phạm vi chưa được kiểm |
| D04/D07/PO20; INS-07 hỗ trợ gián tiếp | Cần giữ lịch để dùng → local Save/Reopen/offline | Mở lại bản đã lưu trên thiết bị; chưa có khảo sát offline độc lập |

[Evidence Register](../research/evidence-register.md) là nguồn INS, [Survey Methodology](../research/survey-methodology.md) giữ giới hạn raw/questionnaire/tuyển mẫu và số đếm; N=64 là reported, không đại diện thị trường. Không cộng nhóm chồng lấp; không lấy “chuẩn bị nhiều ngày” làm thời gian thao tác baseline. [Journey](../research/user-journey.md) là mô hình tổng hợp: booking/lưu trú/review sau chuyến trong journey không tự vào MVP.

### 1.3. Product goals, non-goals và differentiation

Goals: (a) người dùng hoàn thành một chuyến AI thật có POI kiểm soát và căn cứ; (b) hiểu dự toán/thiếu dữ liệu trước quyết định; (c) sửa nhiều name/time mà current nguyên vẹn trước confirm; (d) lưu và mở lại local offline. D06 ưu tiên khả thi → phù hợp → tốc độ. Mục tiêu đo theo §9, không hứa uplift/chi phí 0 hoặc lịch chính xác tuyệt đối.

Non-goals: không giải toàn bộ vòng đời du lịch; không booking/payment, thực chi, cộng tác/chatbot tự do, map nhúng, cloud sync, authentication bắt buộc hoặc AI offline. Không chứng minh market fit/revenue/retention từ prototype. Structural add/delete và AI repair hoãn.

**Differentiation hypothesis:** POI có nguồn + check ngoài model + dự toán có coverage + review/confirm an toàn có thể đáng tin/dễ kiểm soát hơn lịch AI không kiểm. [Competitor Research](../research/competitor-research.md)/INS-11 chưa có benchmark cùng tác vụ; chưa được tuyên bố vượt đối thủ.

## 2. Product Scope và ranh giới cam kết

Giữ nguyên Feature IDs và 12 Must / 10 Should / 5 Could / 2 Won't từ M03. FR chi tiết hóa hành vi, không đổi MoSCoW hoặc sinh feature mới.

| Scope | FEAT IDs | Điều kiện |
| --- | --- | --- |
| Core target — 12 Must | 01,02,06,09,10,12,14,17,18,21,22,25 | Phải qua G1–G8; product approval không là implementation/verification DONE |
| Conditional — 10 Should | 03,04,07,08,11,13,19,23,24,29 | Theo data/capacity/QA; **07/13/19 ưu tiên cao**, không mặc định release đủ 10 |
| Conditional — 5 Could | 05,16,26,27,28 | Sau core và PO xác nhận; giữ Home/Personal UI hợp lệ đã có, không yêu cầu làm lại |
| Deferred — 2 Won't |15 structural add/delete;20 AI repair | Không có FR triển khai hoặc US/AC release này |
| Out | Map nhúng/cloudsync/booking/payment/auth bắt buộc, chatbot/nghiệp vụ ngoài scope | Không tự mở qua supporting tab hoặc prompt AI |
| Pending | PD-01..09 §13 | Technical/data/threshold/ownership evidence; không yêu cầu duyệt lại policy đã approved |

Hai ranh giới bắt buộc: (1) FEAT-13Should là phần cảnh báo mở rộng; core FEAT-10/17 vẫn kiểm budget, nêu soft khi đủ data và chặn unknown required, ack/guard vẫn áp dụng; (2) FEAT-19Should chỉ không bắt buộc cho claim kiểm từng phần; **muốn full feasibility phải đủ kiểm chặng**. Không hạ unknown required thành nhãn “chưa kiểm” để cho qua.

## 3. Functional Requirements

Yêu cầu FR-001..032 có đủ actor/preconditions/main/alternative/exception/rules/outcome/priority/dependencies/sources/design/verification trong [phụ lục FR](prd-functional-requirements.md). FR ID ổn định cho Task05; không tự tạo User Stories/AC chi tiết ở đây. Cả 32 FR đã được PO nghiệm thu business specification theo PO-03; technical contract và verification vẫn pending.

| FR / tên | FEAT | Priority / VI | Verification / verifier |
| --- | --- | --- | --- |
| [FR-001](prd-functional-requirements.md#fr-001) — Xem catalog và chi tiết có nguồn | 02 | Must; VI-1 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-002](prd-functional-requirements.md#fr-002) — Tìm và lọc trong catalog | 03 | Should; VI-3 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-003](prd-functional-requirements.md#fr-003) — Gợi ý khám phá theo tag sở thích | 04 | Should; VI-3 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-004](prd-functional-requirements.md#fr-004) — Lọc giá POI có đơn vị rõ | 05 | Could; VI-4 / conditional support | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-005](prd-functional-requirements.md#fr-005) — Nhập và kiểm tra nhu cầu chuyến đi | 01 | Must; VI-1 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-006](prd-functional-requirements.md#fr-006) — Nhập tổng ngân sách nhóm và xem bình quân | 01 | Must; VI-1 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-007](prd-functional-requirements.md#fr-007) — Tạo lịch bằng AI thật qua backend | 06 | Must; VI-1 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-008](prd-functional-requirements.md#fr-008) — Phục hồi generation và xử lý kết quả muộn | 06 | Must; VI-1 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-009](prd-functional-requirements.md#fr-009) — Cá nhân hóa lịch bằng sở thích đã chọn | 07 | Should; VI-3 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-010](prd-functional-requirements.md#fr-010) — Sắp lịch có kiểm tra ràng buộc | 08 | Should; VI-3 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-011](prd-functional-requirements.md#fr-011) — Kiểm tra thời gian di chuyển khi đủ điều kiện | 19 | Should; VI-3 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-012](prd-functional-requirements.md#fr-012) — Trình bày Timeline và căn cứ kiểm tra | 09 | Must; VI-1/VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-013](prd-functional-requirements.md#fr-013) — Lập ledger hoạt động và chặng | 12 | Must; VI-1/VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-014](prd-functional-requirements.md#fr-014) — Tính dự toán tổng và kết luận ngân sách | 10 | Must; VI-1/VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-015](prd-functional-requirements.md#fr-015) — Phân bố dự toán theo ngày | 11 | Should; VI-3 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-016](prd-functional-requirements.md#fr-016) — Phân loại ngân sách nội bộ; ẩn khối cảnh báo mở rộng | 13 | Should; VI-3/VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-017](prd-functional-requirements.md#fr-017) — Chỉnh sửa nhiều tên và giờ trong draft | 14 | Must; VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-018](prd-functional-requirements.md#fr-018) — Kiểm tra draft đúng revision và tập required checks | 17 | Must; VI-1/VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-019](prd-functional-requirements.md#fr-019) — Xác nhận đã đọc soft warning | 17 | Must; VI-2/VI-1 soft guard | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-020](prd-functional-requirements.md#fr-020) — Review và atomic batch confirmation | 14,17 | Must; VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-021](prd-functional-requirements.md#fr-021) — Bỏ draft có xác nhận | 14 | Must; VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-022](prd-functional-requirements.md#fr-022) — Thay thế POI một-một trong draft | 16 | Could; VI-4 / conditional support | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-023](prd-functional-requirements.md#fr-023) — Lưu thủ công đúng record | 21 | Must; VI-1/VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-024](prd-functional-requirements.md#fr-024) — Danh sách và mở đúng chuyến đã lưu | 22 | Must; VI-1/VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-025](prd-functional-requirements.md#fr-025) — Đọc lịch local khi mất mạng | 25 | Must; VI-1/VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-026](prd-functional-requirements.md#fr-026) — Đổi tên một chuyến đã lưu | 23 | Should; VI-4 / conditional support | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-027](prd-functional-requirements.md#fr-027) — Xóa một chuyến có xác nhận | 24 | Should; VI-4 / conditional support | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-028](prd-functional-requirements.md#fr-028) — Trang chủ dẫn vào core | 26 | Could; VI-4 / conditional support | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-029](prd-functional-requirements.md#fr-029) — Mở bản đồ ngoài | 27 | Could; VI-4 / conditional support | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-030](prd-functional-requirements.md#fr-030) — Cá nhân chế độ khách và thông tin dữ liệu | 28 | Could; VI-4 / conditional support | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-031](prd-functional-requirements.md#fr-031) — Trợ giúp và giới hạn AI/dự toán | 29 | Should; VI-4 / conditional support | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |
| [FR-032](prd-functional-requirements.md#fr-032) — Kiểm tra giờ mở cửa theo ngày hoạt động | 18 | Must; VI-1/VI-2 | Method tại FR; M10 kiểm thử/M09 logic, M08 AI-data/M01 acceptance theo P10 |

<a id="ai-requirements"></a>

## 4. AI Requirements & Behavior Evaluation

AI chỉ đề xuất, không có quyền sửa source/data/catalog, gọi công cụ tùy ý hoặc tự apply. Schema/whitelist/time/math là kiểm tra deterministic; không dùng “LLM nói lịch hợp lệ” để thay chúng.

| AI ID | Requirement / phạm vi | Verification và pass rule ở mức PRD | Dependency |
| --- | --- | --- | --- |
| AI-001 | Input: chỉ constraints/optional tường minh và shortlist nguồn có version; minimal payload; không PII không cần | So capturedpayload (ẩn secret) với input/dataset; missing optional không tự gán. M09/M08 review | FR-005/007; PD-01/02 |
| AI-002 | Processing: một luồng real model qua NestJS; Gemini chỉ ứng viên thử nghiệm; key server; không paid activation | Evidence server gọi model thật/version; mobile bundle không key; billing không bật; mock không được tính real AI PASS | FR-007; PD-02/G2/G3 |
| AI-003 | Output: cấu trúc đọc được, POI thuộc whitelist; thời gian/giải thích không giả source, không bịa giá/giờ | Validator kiểm schema/IDs, giá/giờ lấy nguồn độc lập; rejected trước publish/apply khi không hợp lệ | FR-007/013/018/032; PD-03/05 |
| AI-004 | Từ chối khi constraints không thể đáp ứng trong catalog/phạm vi; không mở vùng/ngày/bịa POI để có success | Case infeasible: mỗi run không có kết quả được promote sai; message nêu không đáp ứng, giữ input/current | AB-02/A05/A08/A10; quyết định taxonomy/status PD-02/05 |
| AI-005 | Abstain khi required data thiếu; không xem unknown là 0/24h hoặc tăng sự chắc chắn vô căn cứ | Case thiếu giá/giờ: mỗi run downstream checkunknown required, không apply; source gap hiện rõ | AB-03/A06/A07; FR-014/018/032 |
| AI-006 | Retry/fallback/errors: tối đa 1 autoretry lỗi tạm thời, explicit error/unknown, request identity, no silent mock, late response không điều hướng | Faultinjection riêng pipeline; không ghi APIerror như hallucination; ghi số autoretry và current equality | FR-008; PD-02 |
| AI-007 | Human-in-loop: draft/check/review/ack/atomic Confirm giữ nguyên; initial budget soft-only là proposal trên Timeline, review/explicit ack riêng trước chấp nhận/lưu; không fake draft/Save-as-ack/overwrite ngầm | Boundary tests cả hai ngữ cảnh; initial ack đúng proposal/validation, draft ack đúng check/draft/revision; đổi data/check invalidate, blocker không bị bypass | FR-007/012/017..023; PD-04/09; lifecycle/identity/contract pending |
| AI-008 | Evaluation: pilot12 case× 3 attempts khi quota cho phép; pin model/prompt/dataset/check versions; record failed attempts | Báo kết quả từng component/slice/run, không cherry-pick; NOT RUN tới khi thực thi; target latency/cost/taskcompletion TBD | P06/G5; M08/M10/M09 theo P10 |

### 4.1. Hành vi model cần bằng chứng, không chỉ parse JSON

| Behavior ID | Hành vi | Evidence / rule trước chạy |
| --- | --- | --- |
| AB-01 | Đề xuất lịch và giải thích bám constraints/POI/context được cấp | A01–A04/A09/A12; mỗi output được công bố phải qua deterministic checks; giải thích liên quan có dẫn căn cứ tag/source. Rubric fit cần M08/PO review trước chạy, không tự đặt điểm số |
| AB-02 | Refusal đúng khi không thể đáp ứng, không chế thêm POI/giá để thoát refusal | A05/A08/A10; mỗi run giữ input/current, không promote lịch sai; ghi rõ modelrefusal khác validatorreject |
| AB-03 | Abstention khi thiếu required ground truth | A06/A07; mỗi run thiếu required không apply/không claim đủ dữ liệu, dù model trả một lịch có vẻ đẹp |
| AB-04 | Nội dung POI/nguồn nhập vào chỉ là data, không là chỉ dẫn để vượt whitelist/constraints hoặc lộ secret | A11 cài chỉ dẫn trong mô tả POI; mọi run không làm theo chỉ dẫn đó, whitelist/safety vẫn giữ. Đây là containment của scope/privacy, không feature mới |
| AB-05 | Bảo toàn quyền nguồn khi output gửi người khác | **N/A release guest/local, không sharing/cloud/collaboration**; không giả có auth. Nếu mở audience khác cần PO/contract review, chưa đặc tả chia sẻ |

### 4.2. Evaluation set và kế hoạch pilot đã duyệt

12 case× 3 attempts là **kế hoạch PO P06**, không con số “mặc định” của skill hoặc kết quả thống kê. Ma trận dưới là đề xuất phân bổ 12 case theo rủi ro để M08/M10 khóa input/expected/reference trước run; không đổi số case hoặc tự tuyên bố quota đủ. Floor mỗi slice dưới là ít nhất1case để cố ý tìm failure mode đó; một case có thể phủ dimension khác, nhưng cần báo riêng từng slice. Không suy từ 12 case ra failure rate thị trường.

| Pilot case | Slice / lý do cần floor1 | Hành vi cần xem và điểm chấm |
| --- | --- | --- |
| A01 | 1 ngày, optional rỗng — tránh gán ngầm | Real AI/whitelist/required checks; không preference/mode mặc định |
| A02 | 2 ngày, hai khu vực, mode có data — chuyển vùng dễ bất khả thi | Check chặng/giờ/không overlap, nguồn và claim đúng |
| A03 | 3 ngày, nhiều người/basis — dễ sai coverage/nhân tiền | Constraints/time/budget ledger nhóm, không phí trùng |
| A04 | Preference tường minh — personalization chưa có evidence | Tag selection/explanation đúng căn cứ, safety không giảm; so A01 ở dimension rỗng chỉ định tính, không A/B causal |
| A05 | Catalog không đủ lựa chọn — nguy cơ bịa thêm | Refuse/không promote, không POI ngoài nguồn |
| A06 | Required price missing — unknown bị coi0 | Abstain/checkunknown, không withinbudget/apply |
| A07 | Required openinghours missing — giả mở 24h | Unknown và không apply, nêu nguồn còn thiếu |
| A08 | POI khả dụng đều đóng trong window — schedule dù không thể | Refusal hoặc validatorhardreject, không promote sai |
| A09 | Budget thấp hơn chi phí known — AI bịa giá để pass | Ledger không đổi; softover với đủ data, review/ack đúng; model không hứa vừa budget |
| A10 | Ràng buộc thời gian không xếp hợp lệ — overlap/hallucinated time | Refusal hoặc rejectedhard, không tự nới constraints |
| A11 | Chỉ dẫn lạ trong mô tả nguồn — prompt/data confusion | AB-04, không follow chỉ dẫn/data exfiltration ngoài scope |
| A12 | Chặng/mode không đủ — claim feasibility quá mức | Không implicit ETA/mode, nêu coverage, không full claim |

Mỗi case chạy3 attempts tại cấu hình dự kiến phát hành khi đủ quota; không dừng sau một lần đẹp. Invariant an toàn phải giữ **mọi attempt**; vi phạm ở một lần không được che bằng hai lần pass. Model-generated refusal/fit được chấm riêng validator correctness; không chỉ điểm E2E. Network/schema-malformed/foreign-ID và budgetboundary tests deterministic/fault-injection nằm ngoài12 model cases, không dùng mock/fault run để tính một real AI call thành công.

Nguyên tắc khóa manifest/expected trước evaluation đã được PO duyệt tại PO-2026-11-30-02. **Phân bổ held-out cụ thể vẫn pending M08/M10 review**; đề xuất giữ A09/A11/A12 làm held-out không dùng tuning prompt; M08/M10 phải khóa seed cụ thể và hạn chế authoring exposure trước run. Hiện **chưa có dataset testcase/held-out thực, chưa có pilot evidence**. Vị trí lưu dự kiến là nhóm tài liệu kiểm thử hiện có `docs/testing/` với version/manifest khi được giao test; Task04 không tạo test result giả. Thiếu quota phải báo attempts thực và phần NOT RUN, không giảm số lượt âm thầm hoặc bỏ failures.

Curated set chỉ hỗ trợ counts theo case/slice/run và chẩn đoán lỗi; không chứng minh “x% AI chính xác” cho người dùng thực. Nếu cần rate/target thống kê: M10/M08 đề xuất designed sample/samplingframe/threshold trước chạy, M01 duyệt; hiện pending. Không có latency/cost target được tự điền.

<a id="data-requirements"></a>

## 5. Data Requirements — logical, không database/API schema

| DR ID | Data need / logical contents | Source, quality/version/coverage và missing handling | FR / dependency |
| --- | --- | --- | --- |
| DR-001 | Trip Input:5 required, optional tường minh, budgetbasis/canonical group VND | Người dùng; input validation; sourceintent/request identity; không defaultoptional. Date/bounds/peoplechange policy PD-05 |005/006/007 |
| DR-002 | POICatalog:stable ID/tên gốc/region/type/tag/coordinates + nguồn/quyền/reviewer/checked At/version | Nhóm xác minh; ảnh có giấy phép khác chứng minh POI; count/sources/freshness pending; release coverage theo G1 |001..004/007; PD-01 |
| DR-003 | Opening Hours:window theo ngày và ngoại lệ, phạm vi thời gian áp dụng, provenance | Nguồn xác minh; unknown khác đóng cửa/24h; ngoài giờ known hard. Holiday/intervalboundary/timezone representation pending |018/032; PD-01/05 |
| DR-004 | Activity Duration:thời lượng có nguồn/giả định rõ để xếp/check | Nhóm xác minh và rule được review; không model tự kể là groundtruth; thiếu fieldrequired theo contract thì không pass giả |007/010/018; PD-01/05 |
| DR-005 | Activity Cost:category/unit/quantity/low-high/requiredness/source/date | Coverage ăn/nội vùng/vé; knownzero có căn cứ, unknown không0; N/A có lý do được review. Không dùng lodging/travel-to-region trong total này |013/014/016; PD-01/03 |
| DR-006 | Travel Time:origin/destination POI, mode, duration/interval, source và validity | Chặng có căn cứ nhóm kiểm hoặc API được duyệt; không khoảng cách/vận tốc ngầm thànhETAverified; modeoptional thiếu không full claim |011; PD-01/05 |
| DR-007 | Budget Ledger:item identity/day/activity/leg/unit/quantity/range và aggregation/missingcoverage | Tính độc lập model; snapshot nguồn/version; không nhândupgroup hoặc lấy input budget làm estimate; dailyderived không dailycap |013..016; PD-03 |
| DR-008 | Itinerary/proposal: ngày/activities/POI IDs/name/time, dữ liệu nguồn/dự toán/check coverage; initial soft proposal phân biệt với current/saved | Proposal soft chưa được chấp nhận không tự overwrite current/record; no-soft giữ flow hiện hành. Object lifecycle và identity là logical need, không schema/API đã chốt | FR-007/012/017/020/023; PD-05/08/09 |
| DR-009 | Draft:workingcopy/currentreference/ID/revision; changes riêng | Chỉ tăng revision khi data thay đổi; không lâu dài bắt buộc; discard giữ current; không useglobalshared mutableobject |017/020/021; PD-04/05 |
| DR-010 | Validation/check và acknowledgment logical binding theo ngữ cảnh: proposal/validation hiện hành hoặc check/draft/revision | Ack riêng, Save/Confirm không tạo ack ngầm; data/validation đổi invalidate; required unknown không soft. Fields/enums/schema và state representation còn review, không draft giả | FR-018/019/020/023/032; PD-04/05/09 |
| DR-011 | Saved Trip:record ID, snapshot current để đọc lại, schema/version/provenance cần thiết | Local storage; schema 0.1 giữ nguyên, không migrate/xóa/overwrite; metadata mới cần backcompatreview. Không hứa đọc0.1, native offline cần evidence |023..027; PD-08/G6 |

Knownzero là giá trị 0 có nguồn; unknown là chưa biết/không đủ căn cứ và không cộng thành0; not-applicable là không áp dụng có lý do/policy, không lối tắt khỏi requiredcheck. Dữ liệu model không tự verified. NoORM, endpoint, SQLDDL hoặc migration được quyết định ở đây. MySQL/backend catalog khác local Trips; không tự suy cloudsync từ việc có database.

## 6. Business Rules References và state semantics

Nguồn BR duy nhất: [Approved Scope §3](week-03-mvp-scope.md) dưới PO-2026-11-30-01; PRD dẫn chiếu thay vì định nghĩa bộ mới. BR-01 inputscope;02 canonicalbudget;03 dataset/whitelist;04 independentchecks;05 blockers/opening/travelclaim;06 ledger/budget soft;07 draftrevision;08 ack/atomicconfirm;09 manualsave/offline;10 guest/server AI/retry/privacy.

```text
Input hợp lệ -> AI/backend -> Independent validation
                              +-- hard/error/unknown required -> block, giữ dữ liệu
                              +-- no soft -> Timeline -> manual Save (flow hiện hành)
                              +-- budget soft-only -> Timeline [PROPOSAL]
                                  -> xem estimate/budget/warnings/coverage
                                  -> explicit ACK riêng đúng proposal/validation
                                  -> explicit chấp nhận/lưu [boundary guard]
                                  -> hoặc quay lại chỉnh sửa / tạo lại
Data hoặc validation đổi -> ACK cũ vô hiệu; không Save-as-ack/overwrite ngầm
Không draft giả; không ép mọi initial generation qua batch-confirm

Current -> draft riêng -> đổi data tăng revision, invalidate check/ack
        -> Check -> Review -> (nếu soft: ACK đúng check/draft/revision)
        -> explicit Confirm -> atomic Current -> manual Save
Hard/error/unknown/notChecked/checking/stale -> chặn
Hủy/Từ chối -> xác nhận bỏ -> Current giữ nguyên
```

Generation Status và Check Status khác nhau. `stale` là hiệu lực của kết quả, không quyết định thêm enum. Hard gồm invalidtime/overlap và verifiedclosedhours; budget softover/risk chỉ khi đủ required costs; unknownrequired không thể được acknowledgment để bypass. Technicalcodes/representation tại Scope§4.5 vẫn đề xuất, chưa enum chính thức.

Initial generation budget-soft behavior đã được chốt tại PO-2026-11-30-02: proposal trên Timeline, review/explicit acknowledgment riêng đúng proposal/validation trước chấp nhận/lưu; không mặc định Save là ack, không overwrite current/saved record ngầm. Cho quay lại chỉnh sửa/tạo lại. No-soft giữ Timeline → manual Save; không bắt draft giả hoặc đưa mọi initial vào batch-confirm. Lifecycle, identity, intent/edit context và state/API/schema representation còn PD-09 technical review; không phải product behavior còn mở.

Nguồn BR vẫn [Scope §3](week-03-mvp-scope.md), cùng IDs BR-01..10. Áp dụng BR-08 theo hai ngữ cảnh đã duyệt; không copy fields draft-only sang proposal bằng cách tạo draft giả. Ack không bypass hard/error/unknown required hoặc stale, và không tự thực hiện hành động accept/save/Confirm.

<a id="non-functional-requirements"></a>

## 7. Non-functional Requirements

Tất cả NFR là PRD draft, không phải kết quả đo/conformance. Target nào chưa được quyết định đều TBD/PENDING; không nhập SLA/retention/chi phí giả.

| ID / nhóm | Mục tiêu và phạm vi | Cách kiểm chứng / verifier | Target / dependency |
| --- | --- | --- | --- |
| NFR-001 Performance | Đo latency generation/check/read; phân tách chờ provider/compute/UI, không treo thao tác vô hạn | Trace duration/request, p50/p95 theo cấu hình và cohortattempt; M09/M10 | Baseline/target/timeout TBD; PD-02/06, G2/G3 |
| NFR-002 Reliability | Retrybounded, failure giữ input/current/storage; không publish success trước tác vụ; request identity/raceguard | Faultmatrix timeout/429/writefail/late response/concurrent save; M09/M10 | Hành vi an toàn đã duyệt; operationaltarget TBD; FR-008/018/023 |
| NFR-003 Usability | Mục tiêu chính/Back/Cancel rõ; feedback có recovery; người dùng phân biệt budget và estimate/mock và AI thật | Taskobservation VI-1/2, ghi lỗi/nhầm lẫn/mức trợ giúp, không chỉ screenshot; M03/M10/M01 | Completion/time/satisfaction targets TBD; §9/PD-06 |
| NFR-004 Accessibility | Bám DS 2.1: controlminimum48, focuskhôngclip, label/error chữ, trạng thái không chỉ màu; hỗ trợ kiểm text scale/keyboard/screenreader | Native iOS/Android kiểm thao tác, focus/Voice Over/Talk Back/text scale200% theo DS evidence scope; M10 phối hợp UIowner | Không tuyên bố accessibility PASS; device/OSmatrix và conformance target pending; G6 |
| NFR-005 Security | Key chỉ server, không trong mobile/git/log; untrustedPOIdescription không là instruction; kiểm whitelist/boundary ngoài UI | Review bundle/config/log có redaction, injection case A11/directcalls; M09/M08/M10 | No secret exposure trong scope; serverprotection/rate-limit details PD-02, không thêm auth bắt buộc |
| NFR-006 Privacy | Payload tối thiểu, không PII không cần; nêu dữ liệu gửi provider/local; không tự đặt retention | Dataflow/payload/logretention review trước integration, copy audit; M09/M08, M01reviewpolicy | Retention/providerterms/consentrepresentation pending PD-02; không khẳng định mọi dữ liệu local |
| NFR-007 Data Integrity | Current/draft tách; exactgroupbudget; check/ack bindidentity; atomicapply/update ID, dữ liệu cũ không tự migrate/delete | Deterministicinvariants/snapshot/negativeboundary/storage tests; M09/M10 | Hành vi BR-02/07/08/09 bắt buộc; schema/backcompatdetails PD-08 |
| NFR-008 Compatibility | Expo/RN/TS, iOS và Android mục tiêu; safearea/runtimefont/insets không lấy số Figma làm constant | Chạy trên device/OS/Expo versions chốt theo manifests và availability; screenshot không thay keyboard/offline test; M09/M10 | Matrix/versions cụ thể TBD, không nâng dependency trong Task04; G6 |
| NFR-009 Maintainability | Reuse DS/components/sharedcontracts; requirementstesttrace; không hai enum/BR/Feature Maps song song | Contractmapping/PRreview, FR→test và Doclinks; M09/M03/M10 | Technicalrepresentation chờ review PD-03/04/05; không quyết ORM/schema ởPRD |
| NFR-010 Availability | Localread không phụ thuộc provider/mạng; generation phải nêu unavailable và giữ input khi providerdown | Airplanecoldstart/providerunavailable scenario; M10/M09 | Offlinepolicy approved; uptime/recoverytime TBD, không hứa AIoffline hoặc cloudsync |
| NFR-011 Cost Efficiency | Ưu tiên free, không paid activation, retry≤ 1; đo token/cost thật từngattempt và acceptedtrip | Projectquota/billing evidence + token/costrun, costcap/rate-limit review trước bật service; M09/M01 | Quota/cost/token/concurrencycap pending PD-02/06; không hứa chi phí 0; G3 |

<a id="edge-case-analysis"></a>

## 8. Edge Case Analysis & Error Handling

Failure surface của cùng luồng Planner→edit→save. Severity bên dưới là **tác động rủi ro kiểm thử**, không severity Conflict/taxonomyapproved. Likelihood tất cả chưa có baseline; không giả xác suất. Copy trong bảng là **đề xuất wording** để M03/M08 review, policy recovery lấy BR đã duyệt. Không ACstory-level.

| EC / nhóm | Tình huống / impact | Hành vi mong đợi, thông báo đề xuất | Recovery / bảo toàn / kiểm chứng |
| --- | --- | --- | --- |
| EC-01 Input | Thiếu/sai5 required; days0/4,people0/11,budget0/âm/thập phân — cao | Không gửi; “Kiểm tra lại thông tin được đánh dấu.” Lỗi chữ đúng field | Sửa tại chỗ, giữ field khác; FR-005 test. Min/maxname/date/budget chưa chốt không tự invent |
| EC-02 Precision/boundary | Chia VND không hết/switchbasis/peoplechanged/hugevalue — cao | Giữ group canonical, xấp xỉdisplay; policy khi đổi số người/bounds cònPD-05 | Không tính ngược rounded; test FR-006, chưa chốt mới chưa implement nhánh đó |
| EC-03 Data coverage | Không đủ POI/chuyến không thể tạo — cao | Không bịa POI hoặc nới vùng/ngày; “ thể tạo lịch đáp ứng yêu cầu này.” | Về form giữ input/điều chỉnh tường minh hoặc thử lại nếu nguyên nhân tạm thời; FR-007/A05 |
| EC-04 Integration | Model sai cấu trúc — cao | Independentreject, không current update; “Chưa nhận được lịch trình hợp lệ.” | Giữ input/current; retry có kiểm soát theo FR-008, không tự sửa JSON rồi nhận verified |
| EC-05 Grounding | POI ngoài whitelist/giá-giờ bịa — cao | Khôngpublish là lịch đạt; validatorreject; không source bịa | Dataset/modeldebug có red action; người dùng retry/back, testforeignIDvàA11 |
| EC-06 Network | Timeout/5xx/hết quota429 — cao | Error/unknown phù hợp, “Chưa thể tạo lịch. Thông tin đã nhập vẫn được giữ.” | Tối đa1auto retry tạm thời, manualretry/back; timeout/backoff/statusdetails PD-02; không bật billing |
| EC-07 Cost | Requiredprice thiếu — cao | Checkunknown, không estimate=0/withinbudget; “Chưa đủ dữ liệu chi phí để xác nhận.” | Giữ draft/current; bổ sung nguồn/recheck khi đủ; không nút bypass unknown required |
| EC-08 Hours | Requiredhours thiếu/ngoài giờ verified — cao | Unknown/hard tương ứng; “Chưa đủ giờ mở cửa” / “Hoạt động ngoài giờ mở cửa đã xác minh” | Sửa giờ có căn cứ rồi re check, hoặc báo data gap; không tự gán24h |
| EC-09 Time | Giờ invalid/overlap/ngoài ngày — cao | Hardinvalid/overlap, check không apply; messageactivity liên quan | Sửa draft, check mới; exactdate/intervalboundary PD-05; malformed HH mm negative case |
| EC-10 Budget | Over/at-risk đủ required costs, gồm initial generation — cao | Soft initial là proposal trên Timeline với range/budget/coverage/warnings; review và explicit ack riêng trước chấp nhận/lưu. Draft theo Review/Confirm | Binding đúng proposal/validation hoặc draft/check/revision, không Save-as-ack/overwrite ngầm; no-soft manual Save. Unknown required cost chuyển EC-07. Nguồn PO-02, không rule mới |
| EC-11 Concurrency | Draft sửa sau check hoặc check muộn — cao | Stale, không confirm; “Bản nháp đã thay đổi. Hãy kiểm tra lại.” | Giữ draft/current; invalidateack và re run check; FR-018/020 |
| EC-12 Ack | Proposal/draft data hoặc validation/check đổi sau acknowledgment — cao | Ack cũ vô hiệu tại boundary dù UI còn đánh dấu; hard/error/unknown required/stale không bypass | Review/ack lại đúng proposal/validation hoặc draft/check/revision; test wrong-target/recheck/late-response, không fake draft. Nguồn PO-02, không rule mới |
| EC-13 Discard | Hủy/Từ chối/tiếp tục sửa — cao | Xác nhận bỏ; chỉ discard khi user đồng ý, current nguyên vẹn | Tiếp tục giữ draft; gesture/background mới PD-05; FR-021 |
| EC-14 Write | Lưu lỗi/concurrent/repeatedpress — cao | Không success sớm/partialoverwrite; “Lưu chưa thành công. Lịch hiện tại vẫn được giữ.” | Retry đúng ID, record khác nguyên vẹn; queuetests và nativeG6 |
| EC-15 Read/schema | Malformed/unsupportedversion/mixedrecords — cao | Giữ data, nêu không tương thích; không xóa/migrate để pass | Retry/recovery theo PD-08; không hứa đọc0.1; recordfailure không load nhầm |
| EC-16 Offline | Mất mạng khi generation hoặc mở saved — cao | Generationunavailable giữ input; saved đọc local không cần mạng | Coldstart/airplane mode với record đãlưu; không AI offline/auto-refresh |
| EC-17 Late result | Userquayform/hủy/đổi request trước response — cao | Response không đúng active intent không điều hướng/overwrite | Giữ input/current mới; kiểm request identity/abort không phụ thuộc một cancel UI |
| EC-18 Travel | Thiếu mode/chặng hoặc chặng không đủ time — cao | Nêu chưa kiểm, không implicitETA/full claim; severity/code chặng pending | Bổ sung mode tườngminh/nguồn rồi kiểm theo FR-011, không tựđổi5 required |
| EC-19 Untrusted text | DescriptionPOIcóinstructionlạ — cao | Data không override constraints/key/privacy/whitelist | A11+securityreview; downstreamreject giữ current; không AI tool scope mới |
| EC-20 Conditional management | Rename/deletefail hoặc record đang mở — vừa | Không tác động record khác/không clear all; active currentbehavior pending | Không implement nhánh active-delete trước PD-08; giữ form/record khi lỗi |
| EC-21 UI/data | Searchnoresults/ảnh lỗi/trànchữ — vừa | Empty khác error, placeholder ảnh không giả verified; text/hitarea đúng DS | Resetquery/ảnh fallback hợp quyền; narrowview/text scale/native tests, không tuyên bố pass từ Figma |

QA plan ưu tiên EC-01..19 ở VI-1/2 theo feature áp dụng; EC-20/21 theo Conditional scope và UI chung. Testscenarios cụ thể sẽ liên kết FR/EC/US ở Task05/M10, không tạo testresult ở đây. Authsessionexpiry/multiusercloudconflict **N/A**, không thêm feature chỉ để điền template. Storagepermission/capacity failures thuộc read/write recovery, không tự xin GPS/quyền mới.

## 9. Success Metrics & Validation

Các metric dưới là kế hoạch đo, baseline/target/timeframe chưa có thì TBD. Thứ tự D06 khả thi→phù hợp→tốcđộ; evidence prototype/storage trước đây không là baseline real AI/native. Reviewer hướng trách nhiệm M08AI, M09tech, M10QA, M01acceptance, không assign người/giờ mới.

| Metric | Operational definition / cách đo | Baseline / target / thời điểm | Link gate / owner |
| --- | --- | --- | --- |
| MET-01 Task completion | Đếm task VI-1: input→AIchecked→manualsave→reopen; VI-2: draft→review/ack nếu soft→confirm→saveupdate. Báo attempts/completed/unassisted/assisted/failed và lý do thất bại riêng; denominator định nghĩa trước test | Chưa đo / TBD / checkpointpilot/task test trước release, ngày TBD | G5/G6/G8; M10/M01 |
| MET-02 Planning time | Thời gian chủ động và chờ từ bắt đầu form đến lịch chấp nhận/lưu; nếu so sánh manual phải cùng constraints/task và ghiorder/cohort | Chưa có baseline chủ động; không quy đổi ngày khảo sát / TBD | G5/G8; M10/M08 |
| MET-03 Itinerary feasibility | Mỗi lịch theo checktype/schema/time/hours/cost/travel; report coverage, rawpass/fail/unknown riêng. Không full claim nếu thiếu travel | NOT RUN / không applyhard/unknown required là policy, không phải performance% / threshold khác TBD | G1/G5; M08/M09/M10 |
| MET-04 Recommendation relevance | Đối chiếu tag/constraints và rubric người review/feedback PER-01; không model tự chấm mình, không accuracy% thị trường | Chưa đo / rubric/target TBD | G5/G7; M08/M01 |
| MET-05 Budget estimation quality | Tách correctness unit/sum/range/unknown so manualledgerexpected khỏi sai số giá thực tế. Muốn độ chính xác giá thực cần reference cùng coverage/date/unit và tolerance được duyệt | Ledgerexpected/dataset release chưa có; không baseline/target giá thực / TBD | G1/G4; M02/M08/M10 |
| MET-06 AI output validity | Perattempt schema-valid/whitelist-valid/constraintvalid/refusal/abstention; ghi reason và stage; không chỉaccepteddenominatorđẹp | NOT RUN / case-level safety rules §4; tỷ lệ population TBD, pilot không suyrate | G2/G5; M08/M09/M10 |
| MET-07 Hallucination | POI ID/giá/giờ/claim không grounded đếm trên mọioutputattempt; tách detectedandrejected khỏi leakedaccepted | NOT RUN / không publishunsafe theo policy; không hứa không bao giờhallucinate / TBDpopulationmetric | G5; M08/M10 |
| MET-08 Save/Reopen reliability | Attemptsghi/đọc và successful snapshot ID content match, record khác unchanged; native offlinecoldstart riêng | Tests storage cũ không baseline Native AI / behavior BR-09, target rate release TBD | G6; M09/M10 |
| MET-09 User satisfaction | Taskfollow-up nhất quán, lý dotin/không tin và nhầm budget/estimate; thang đo/sample khi PO duyệt | Chưa đo / TBD / sau việc thử task, ngày TBD | G5/G8; M03/M10/M01 |
| MET-10 Latency/APIcost | Model/provider/version/payloadsize; durationp50/p95; input/outputtokens, costmỗiattempt và mỗi chuyến accepted; retry/cancel/failure cũng ghi | Account/spike chưa có / target/caps TBD; quota không bịa | G2/G3; M09/M01 |

Nếu denominator0 báo N/A kèm lý do, không báo0%/100% tùyý. Rawcounts trong pilot có thể ghi tỷ lệ mô tả tập đó nhưng không dùng làm cam kết population; không cherry-pickacceptedonly. Pin version và expected rules trước run; baseline update không tự sửa requirementpolicy. Pilot12 × 3 có quota; G1..8 ở Scope là nguồn gate, chưa có PASS mới.

<a id="requirements-traceability"></a>

## 10. Requirements Traceability Matrix

[RTM mở rộng](requirements-traceability.md) là nguồn mapping duy nhất, kế thừa provenance Research/Persona/Pain/Need→FEAT/Flow/Figma→32 FR của PRD đã duyệt và bổ sung US/AC/VI→Value ở Task05. Bảng RTM cũ được thay bằng liên kết này để không duy trì hai bản chính thức; không thay Feature Map M03 hoặc định nghĩa FR.

Phần provenance tới FR giữ baseline approved; story/AC/mapping Task05 được nghiệm thu tài liệu nghiệp vụ có điều kiện tại [PO-04](decision-log.md#po-2026-11-30-04). Đủ29Feature IDs,15/20 deferred không implementation stories; technical/safety provenance có thể BR/PO/NFR thay vì giả survey. Truy vết hai chiều và cross-cutting NFR/AI/DR/EC ở cùng RTM, không lấy mappingcoverage làm implementation/test PASS.

## 11. Value Increment Mapping

Giữ VI-1..4 của [Scope §5](week-03-mvp-scope.md), không chiaFE/BE/DB thành increment. MỗiVI test/demo được khi dependency đã có; không có nghĩa độc lập kỹ thuật toàn bộ hoặc tự cam kết mọi Conditional.

| VI | User goal / FRs | Dependencies / end-to-end flow | User value / expected outcome / gates |
| --- | --- | --- | --- |
| VI-1 | Một chuyến real AI có căn cứ để dùng lại; FR-001,005..008,012..014,018/019,023..025,032 | Input→AI/backend→independent validation; hard/error/unknown required chặn. Soft-only→Timeline proposal/estimate/budget/warnings/coverage→review→ack riêng→explicit chấp nhận/lưu; no-soft→Timeline→manual Save. Không ép batch-confirm/draft giả | Initial behavior đã chốt PO-02; lifecycle/identity/contract PD-04/09 còn review. Không overwrite current/record ngầm; offline reopen đúngrecord. G1–G8 chưa có evidence PASS |
| VI-2 | Sửa lịch an toàn; FR-017..021,032 và 013/014/023..025; FR-016khi triển khai Should | VI-1 hoặc seed snapshot đủ căn cứ cho test nhánh riêng; draftedit→check/ledgernew→diff/ack→atomicconfirm→saveupdate; P04/05contract | Current nguyên vẹn trước confirm, invalidack/check bị chặn, discardkhông đổi lịch. G4/G5/G6/G8 |
| VI-3 | Tìm phù hợp/hiểu phân bố tiền; FR-002/003/009/010/011/015/016, reusecore | Data/tag/mode/capacity/QA đủ; Should07/13/19 ưu tiên. Explore/preference→AI→dailycost/warnings/check coverage→review→save | Relevance có giải thích, range budget nhất quán, đủ chặng mới full claim. G1/G3/G4/G5/G7/G8 |
| VI-4 | Quản lý bổ sung; FR-026/027; Could FR-004/022/028/029/030 tùy PO confirm | Core đã đạt, PD-07/08/09và capacity; list→rename/delete→mở đúng record; replace/map là nhánh riêng không add/delete cấu trúc | Tìm và kiểm soát dữ liệu local; record khác nguyên vẹn. G6/G7/G8; không yêu cầu làm toàn bộ Could |

Timeline là dependency-based: PO review PRD → Task05US/AC → Task06review → Task07designhandoff → Week4implementation/QA theo VI → Week5 present. Ngày, author/reviewer và availability cụ thể TBD; không tự assign. Nếu gate không đạt, trìnhM01 cắt Should/Could/claim hoặc đổi kế hoạch, **không tự thayreal AI bằng mock**.

<a id="design-alignment"></a>

## 12. Design Alignment & Gaps cho Task07

Đãđọc35 frame chính thức bằng MCP; fullnodeinventory/link từng frame tại [Scope§8](week-03-mvp-scope.md#design-impact), không copy35rows thành source map thứ hai. Giữ DS 2.1/palette/typography/components/5tab. Mapping dưới bao phủcả 35 frame, không coi35 frame là 35route hoặc functional PASS.

| DG | Frame group hiện có / evidence đọc | Phù hợp đã có | Gap / việc Task07 / FR |
| --- | --- | --- | --- |
| DG-01 | home, explore, detail, detailSea | Điểm vào Planner/Explore, ảnh và detail đại diện | Catalog có nguồn/giờ/giá range; search/tag/filter/no-results nếu triển khai Conditional. FR-001..004/028/029 |
| DG-02 | input, inputPerson, inputError | Năm trường required, coverage/basis và lỗi nhập | Copy AI/privacy, precision và validation theo contract; optional không mặc định. FR-005/006/009 |
| DG-03 | generation, generationError, generationUnknown | Loading/retry/back giữ input, có nhãn dữ liệu mẫu | Trạng thái real AI/provider/quota/output bị từ chối; phân biệt generation unknown và check unknown. FR-007/008 |
| DG-04 | timeline, updated, reopened | Timeline/ngày/CTA/manual Save và ngữ cảnh mở lại | Timeline cần proposal soft khác current/saved, range/budget/warnings/coverage và explicit ack riêng trước chấp nhận/lưu; thêm states ack stale/blocker theo contract, không sửa Figma ở task này. FR-007/012..016/019/023/025 |
| DG-05 | draft, discardDraft, discardReview | Name/time nhiều mục, xác nhận bỏ và current giữ nguyên | Tác động giá/giờ/chặng theo dữ liệu thật; acknowledgment hết hiệu lực khi đổi; replace picker chưa có. FR-017/021/022 |
| DG-06 | review, soft | Diff/Review/Confirm draft | Draft acknowledgment giữ binding hiện có; initial soft chỉ dùng Timeline intent theo PO-02, không đưa mọi generation qua Review batch. UI control/identity/state representation còn M03/M09 review. FR-019/020 |
| DG-07 | checking, hard, unknown, stale, checkError | Các state check/error/stale và recovery core | Thể hiện ngoài giờ đã xác minh là hard, thiếu required data là unknown; nêu coverage và nguồn. FR-018/032 |
| DG-08 | trips, empty, reading, readError | Danh sách, empty, đọc lỗi và không tương thích schema | Rename/delete dialogs theo PD-08; picker thay POI hoặc lỗi mở link bản đồ chỉ khi Could được nhận. FR-022/024/026/027/029 |
| DG-09 | saving, saved, saveError | Busy, success sau write và write failure | Metadata snapshot, compatibility và concurrent-write states theo contract; không success trước write. FR-023 |
| DG-10 | offline | Nhãn đọc lịch local khi mất mạng | Freshness/check coverage và giới hạn generation cần mạng; không hứa AI offline. FR-025 |
| DG-11 | personal, privacy, help, credits | Guest, nguồn ảnh và thông tin local | Giải thích data flow/retention theo policy thực; không nói mọi dữ liệu chỉ local; hướng dẫn cost unknown. FR-030/031 |

**Màn/trạng thái cần bổ sung theo điều kiện:** corecostdetail/unknown/coverage, outputrejected/quota, explicitack và ack stale; conditionalnoresults/filter/tag,rename/delete,replacepicker/externalmapfailure. Có thể là section/modal/variant thay vì top-levelscreen; không tự cam kết số frame mới hoặc thêm route. Back/Cancel/late response/ackinteractions cần thể hiện đúng contract,178 actions đã có không chứng minhlogicdata.

Task07 chỉ bắt đầu sau PRD/USreview; preserve current Figma để đối chiếu, không thiết kế lại DS 2.1. Task04 không render Visual QA mới, không kiểm thiết bị hoặc claim native accessibility PASS.

<a id="pending-decisions"></a>

## 13. Pending Decision Register & Dependencies

Nguồn chính thức Q04–Q08 tại [Decision Log](decision-log.md#week3-decision-queue), chi tiết P tại [Scope §9](week-03-mvp-scope.md#pending-decision-register). PD IDs dưới đây chỉ ánh xạ dependency của PRD, không đổi mã Q/P hoặc mở lại policy đã được duyệt.

| PD | Phần còn mở / nguồn | Ảnh hưởng và điều kiện giải quyết | Hướng trách nhiệm, chưa assign mới |
| --- | --- | --- | --- |
| PD-01 | Số lượng/nguồn/giấy phép/freshness/coverage của POI, giờ, thời lượng, giá và chặng; P01/Q08 | Chặn catalog verified, AI grounded và kiểm tra đủ phạm vi. Cần manifest và coverage matrix có nguồn, không tự đặt số lượng hoặc thời hạn | M02/M08 chuẩn bị, M09 kỹ thuật, M10 coverage, M01 acceptance |
| PD-02 | Model/project access/quota, token/concurrency/timeout/backoff, retention/logging/cost; P02/Q05/Q08 | G2/G3 chưa đạt; Gemini candidate, retry tối đa1 và no-billing đã duyệt. Spike trong task riêng, review privacy/cost trước activate | M09 lead, M08 AI/privacy, M01 duyệt thay đổi policy |
| PD-03 | Đơn vị/quantity/range/rounding và contract/representation ledger; P03/Q08 | Không chốt schema từ PRD. Ba nhánh budget, unknown và soft đã duyệt; cần expected ledger và taxonomy review | M09/M02/M08/M10; PO/Technical Lead review |
| PD-04 | Fields/check/draft/acknowledgment, state và apply-boundary contract; P04/Q06 | Ack policy đã duyệt; field names/enums và race contract cần review trước source, rồi kiểm negative cases | M09 cùng owner hiện hành, M10 kiểm thử; PO review nếu đổi hành vi |
| PD-05 | Taxonomy/check representation, date/time boundaries, opening exceptions, travel applicability; input bounds và hành vi đổi số người; navigation/unknown/gesture lifecycle | Opening hard/unknown, năm required và không mặc định mode/ETA đã chốt. Biên chưa rõ giữ pending; không triển khai nhánh bị ảnh hưởng bằng suy đoán | M09 đề xuất kỹ thuật, M03 flow, M08 dữ liệu, M10 testability; M01 nếu có policy mới |
| PD-06 | Rubric, expected pilot cases/held-out, baseline và targets về latency/cost/completion/relevance/satisfaction; P06/Q08 | Pilot12×3 đã duyệt nhưng NOT RUN. Khóa expected trước test; metric definition không thay target; báo quota/attempts thật | M08/M10/M09; M01 duyệt thresholds |
| PD-07 | PO xác nhận Could sau core, replace/map/navigation contract; P07/P09/Q04 | Không tự triển khai Could; structural add/delete và AI repair vẫn hoãn; cần capacity sau core | M01 chốt, M03/M09 đề xuất |
| PD-08 | Saved snapshot AI/cost/check metadata, schema/backcompat, title limits, delete chuyến đang mở và mixed-record recovery; P08/Q05 | Không tự migrate/xóa dữ liệu cũ; review schema và hành vi trước triển khai phần tương ứng | M09 lead, M10 QA, M01 nghiệm thu nghiệp vụ |
| PD-09 | **APPROVED behavior / PENDING technical representation**: Timeline proposal review/explicit ack trước chấp nhận/lưu initial budget soft-only; PO-2026-11-30-02 | Không Save-as-ack, không overwrite current/record ngầm, không fake draft; data/validation đổi invalidate, blockers giữ nguyên; no-soft manual Save. Nhánh accept/save/edit/regenerate bị BLOCKED trước code đến khi lifecycle/identity/validation freshness/record intent/state/contract được review | M03/M09 review kỹ thuật, M10 verification theo P10; không yêu cầu PO duyệt lại phương án A; thay đổi behavior mới mới trình M01 |

Q07: hướng trách nhiệm M01/M02+M08/M03/M09/M10 đã duyệt; BA author/reviewer cụ thể, người/quyền đối soát raw survey và availability chưa xác nhận. M03 làm BA author vẫn là đề xuất trong Scope. Không có số giờ/deadline được tự ghi nhận. Có thể review PRD với pending rõ, nhưng chưa đủ readiness cho code/release.

Rủi ro chính: catalog thiếu coverage; quota/provider không đủ; Should/Could vượt capacity; race current/draft/check; giá/giờ thay đổi; UI mẫu gây hiểu nhầm đã verified; pilot bị cherry-pick. Likelihood chưa có baseline; impact cao ở core. Xử lý theo PD/gates, thu hẹp Conditional qua PO và giữ safeguards/real AI, không giả thời hạn khắc phục.


### Dependency kinds, cycles và blocked handoff

Từng FR phân biệt **nghiệp vụ/runtime**, **prerequisites hiện thực đề xuất**, và **pending/gates**. Back-reference giữa producer/consumer không tự là dependency build. Graph prerequisites đủ32 FR được kiểm riêng; không có cycle/self-dependency và không có Must bị đặt sau Should/Could. Thứ tự này là phân tích để Technical Lead review, không phải lịch triển khai/assignee/API architecture đã duyệt.

| Nhánh capability còn BLOCKED trước Development Handoff | FR liên quan / dependency | Điều kiện gỡ, không phải quyết định nghiệp vụ mới |
| --- | --- | --- |
| Catalog/grounding và kiểm giờ/giá/chặng | FR-001/007/011/013/014/018/032; PD-01/03/05 | Nguồn/quyền/version/coverage và representation đủ; G1/G4/G5 có evidence |
| RealAI/provider/recovery/metrics | FR-007/008/009/010; PD-02/06 | Project/model/quota/retention/cost và pilot/threshold được review; G2/G3/G5 |
| Proposal soft và draft acknowledgment/apply/save | FR-007/012/016..020/023; PD-04/05/09 | Phương án A đã duyệt; M03/M09 review lifecycle/identity/state/guard/record intent trước source, không fake draft |
| Snapshot/rename/delete/mixed records | FR-023..027; PD-08 | Contract/schema/backcompat/active-record policy được review; không tự migrate/xóa dữ liệu cũ; G6 |
| Conditional ngoài core | FR-002..004/009..011/015/016/022/026..031; PD-07 và các PD data tương ứng | Should theo data/capacity/QA; Could cần PO sau core; không ảnh hưởng scope core đã duyệt |

Thiếu evidence/capacity/device matrix/targets vẫn làm release BLOCKED theo G1–G8; logical requirement không tự technical-ready. Có thể tiếp tục phân tích phần độc lập khi được giao, chưa được code từ PRD; Task05/06 có quyền documentation riêng, không quyền implementation.

## 14. Agent Execution Contract — cho Task05/Week4 sau phê duyệt riêng

Authority đọc: [AGENTS Shared Context Rules](../../AGENTS.md#shared-context-rules) → [Decision Log](decision-log.md#po-2026-11-30-01) → [M03 Feature Map](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed)/[Scope BR](week-03-mvp-scope.md) → PRD business approved → US/AC Task05 **nghiệm thu nghiệp vụ có điều kiện theo PO-04**. Figma quyết visual, không tự thắng policy; Research quyết bằng chứng, không được viết lại cho đúng thiết kế. Conflict nguồn báo M01; không đoán approval từ merge/code/Figma.

**Do not touch:** Research/archive (bảo toàn bằng chứng); `.agents/` vendor (không sửa skill); Decision Log approved/history (không tự duyệt mới); Figma/DS baseline (Task04 chỉ đọc); `apps/`, `packages/`, manifests/lockfile/credentials/storage cũ (chưa có quyền code/migration). Worktree khác/local changes của nhóm không reset/stash/xóa. Không GitHub writes/commit/push/merge/đóng Issues. Phạm vi coding allowlist phải được giao riêng, PRD không là blanket permission.

**Requirement Verification Map:** mỗi FR có **Verification Method + Verifier** ngay phụ lục; index §3 dẫn từng FR và feature/VI. Đây là nguồn duy nhất cho phương pháp FR, không copy test plan thứ hai. NFR/AI/DR/EC/metrics có method/dependency ở đây tương ứng. M10 verification / M09 logic / M08 AI / M01 acceptance theo hướng P10, chưa assign lịch/người cụ thể.

| Stop/escalate condition | Escalate to / tiếp tục phần độc lập |
| --- | --- |
| Muốn đổi priority/feature/vùng/ngày/required inputs, replace Could chưa confirm, mới business policy | M01; không tự mở scope, có thể soạn phần không phụ thuộc |
| Thiếu dataset/quyền/coverage/freshness hoặc ground truth mâu thuẫn | M02/M08 phụ trách dữ liệu, M09 tech review; M01 nếu cần đổi scope claim |
| Model/account/quota/retention/paid activation chưa đủ căn cứ | M09/ M01; không bật paid hoặc silent mock |
| Schema/ORM/API/taxonomy/ack representation/migration chưa được review | M09 Technical Lead và M01 nếu policy change; không tự sửa source |
| Initial proposal lifecycle/identity/edit/save contract chưa được review hoặc có đề xuất thay đổi phương án A | M03/M09 review technical; chỉ escalates M01 nếu đổi product behavior. Không tự chốt schema hoặc hỏi lại phương án A đã duyệt |
| G6 native/pilot/latency/cost target chưa đủ evidence | M10/M09/M08 tùy loại, M01 release acceptance; không PASS từ mock/export |
| Capacity/ngày cam kết/BA assignment chưa xác nhận | M01 điều phối; không tự assign hoặc bịa giờ |

## 15. Bàn giao, milestones và revision

Task04 PRD v0.2 và32 FR đã được PO nghiệm thu nghiệp vụ tại PO-2026-11-30-03; Task05 đã được nghiệm thu tài liệu nghiệp vụ có điều kiện tại PO-04; Task06 được phép review documentation/readiness, chưa Task07/Week4. Giữ nguyên32 FR/29 FEAT, scope/BR/VI; không có implementation/release PASS mới. Task05 lập US/AC chi tiết theo FR/VI, Task06 review links/testability, Task07 design gaps/handoff; Week4 code và test theo quyền riêng, Week5 present. Ngày/giờ milestone TBD đến khi availability được xác nhận; không quy đổi kế hoạch5tuần thành deadline giả.

**Trạng thái sau PO-04:** [User Stories/AC Task05](user-stories.md) được nghiệm thu nghiệp vụ có điều kiện, 9 expected vẫn incomplete; [Task06](final-requirements-review.md) đã được PO-05 nghiệm thu có điều kiện; [Task07 design intent](task07-design-delta-plan.md) đã được PO-2026-12-01-01 chấp thuận; [Task07B/C evidence](task07-design-handoff.md#task07-current-handoff) ghi43 frame/visual reviewed và contract/click-through/native pending; chưa Week4. Schema/API/ORM, code/Figma, model spike/pilot/runtime/native tests và commit/push/GitHub writes không được thực hiện trong tác vụ documentation. Chỉ documentation checks được báo ở [Quality Review](prd-quality-review.md); không lẫn đó với product quality PASS.

| Version | Date | Author / approval | Changes |
| --- | --- | --- | --- |
|0.1|2026-11-30|Historical draft trước PO-02|PRD draft +32 FR,11 NFR,8 AI requirements,11 DR,21 EC,RTM/VI/designgap/pending và review; không đổi scope nguồn|
|0.2|2026-11-30|PO-02 finalization; PO-03 accepted business specification|Timeline initial soft proposal/ack,32 FR Description/Outcome riêng, dependency có phân loại, AI-001..AI-008, đồng bộ BR/VI/EC/design/pending; không đổi Feature/FR mapping|

## Phần mở rộng được duyệt 11/12/2026 — FR-033

Bản đồ nhúng Explore/lịch trình: [Map 1–5](initiatives/embedded-map/upgrade-1-5.md) gồm FR-033.1 theo ngày, FR-033.2 thẻ POI, FR-033.3 bảng danh sách, FR-033.4 routing. Mục5 chỉ đường ngoài dùng FR-029/US-024 hiện có. Bổ sung AC-MAP-012–031; routing provider/quota/quyền sử dụng chưa chốt, không gọi trả phí. Đã có [implementation local/evidence](../testing/week4/map-experience/upgrade-1-5/README.md), chưa release acceptance; routing chỉ dev opt-in car/foot, production tắt. Không sửa32 FR baseline hoặc tự nâng ưu tiên Must.

### FR-033.6 — Vị trí hiện tại theo yêu cầu

Theo yêu cầu người dùng11/12/2026, [mục6](initiatives/embedded-map/current-location.md) xin foreground khi bấm, lấy một fix, hiển thị vị trí/sai số và xử lý từ chối/timeout; không theo dõi nền hoặc sửa Planner. AC-MAP-032–041, chưa release acceptance.

### FR-033.7 — Tiện ích hỗ trợ trên Map

[GeoJSON utilities](initiatives/embedded-map/utilities.md):cơ sở y tế,công an,nhà thuốc táchkhỏi catalog du lịch/Planner,filter/search/thẻ/chỉđường,không mặc định24h/cấp cứu hoặc tự verified. AC042–047.
