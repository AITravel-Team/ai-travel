---
status: proposed
date: 2026-11-30
task: W3-T02
approval: pending_PO_choice
implementation_baseline: d7bc5c8a70fd24d16bd21c1ec4a7728ebc0b29ba
knowledge_base_branch: docs/week3-shared-knowledge-base
---

# Week 3 Task 02 — Product Feature Review & MVP Enhancement

## 1. Kết luận đề xuất, không phải quyết định sản phẩm

**Đề xuất B — Balanced MVP, có gate dữ liệu/kỹ thuật/capacity trước khi cam kết.** Giữ core Planner → Timeline → Draft/Review/Confirm → Save/Reopen và đầu tư vào một luồng AI có dữ liệu kiểm soát, dự toán minh bạch, thay vì mở rộng mọi tab/thêm nhiều màn. B phải có một luồng model thực nếu PO chọn định vị AI thật; mock/cached demo phải được ghi rõ, không được dùng để giả đã tích hợp model.

Nếu gate không đạt, quay lại PO chọn/thu hẹp A hoặc điều chỉnh deadline; Agent không tự hạ B thành mock rồi tuyên bố hoàn thành. C không được khuyến nghị với thông tin nguồn lực hiện có. Việc có 10 thành viên không chứng minh có 10 người làm full-time hoặc lịch Week 4 đủ cho mọi tích hợp.

Đây là assessment và proposed feature list để Task 03 chọn scope, **không phải PRD, User Stories, AC chính thức hoặc Feature Map nguồn thứ hai**. M03 §0 vẫn là Feature Map hiện hành. Mã `T2-Fxx` chỉ định danh hàng phân tích, không FR/US approved; MoSCoW dưới đây là đề xuất cho phương án B, không cấp quyền code/Figma/API.

### Nguồn và trạng thái đọc

- Implementation: `repository-main`, main `d7bc5c8` đã có #29/#30/#32. #32 thêm legacy-save feedback/tests, không tạo dữ liệu POI verified hoặc AI engine.
- Knowledge Base: worktree `local-worktree`; 10 file KB sync đã chỉnh local theo PO approval, chưa commit/merge. HEAD nhánh vẫn `3c89134`; delta main mới hơn chỉ 2 file storage tests/provider. Không gọi KB sync local là đã có trên main.
- [Decision Log](decision-log.md): D01–D13, PO-20/11-01/02, PO-21/11-01, PO-24/11-01, PO-25/11-02, PO-26/11 và PO-28/11-01. Q04–Q08 giữ nguyên PENDING; task hiện tại không sửa Decision Log.
- [Evidence Register](../research/evidence-register.md): INS-01–12; [Survey Methodology](../research/survey-methodology.md) ghi giới hạn raw/method/mẫu. N=64 là reported, không đại diện thị trường hoặc xác nhận uplift. Không sửa số liệu/suy diễn interview.
- [Personas](../research/personas.md), [Problem](problem-statement.md), [Journey](../research/user-journey.md), [Synthesis](../research/research-synthesis.md), [Budget Research](../research/budget-research.md), [Data Feasibility](../research/data-feasibility.md), [Competitor](../research/competitor-research.md), [AI research](../research/ai-technology.md).
- [M03 §0](../design/m03-ux-flow-screen-specification.md#product-architecture-v2), [DS/Contracts](../design/design-system.md), [Figma official](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626). Node inventory/reading dùng audit MCP 28/11, không kiểm lại/chỉnh Figma trong Task 02.
- [Frontend QA](../../tests/qa/w2-10/frontend-v21/README.md): evidence cũ theo commit và phạm vi, không phải kết quả native mới. Task 02 không chạy app/tests hoặc API dịch vụ có side effects.

Skills áp dụng: `define-prioritization-framework` cho MoSCoW theo yêu cầu PO, `deliver-edge-cases` để phân tích failure/constraints; `utility-pm-critic` rà kết luận. Chỉ dùng phần liên quan, không viết PRD/US hay chạy workflow nhiều bước. Không chấm ICE/RICE/weighted scoring vì thiếu capacity/reach/effort và PO yêu cầu MoSCoW; không tạo điểm chính xác giả. Phần market/API bổ sung chỉ kiểm tài liệu chính thức ở §7.

## 2. Current Feature Assessment và Feature Gap Analysis

| Nhóm | Đã có trong main | Mức đáp ứng và khoảng trống chính |
| --- | --- | --- |
| Input/budget basis | 5 trường, validation, optional, tổng nhóm exact | Có thể nhập đúng; chưa đồng nghĩa chi phí lịch đầu ra đã tính/đúng budget |
| Discovery | 2 card Hội An/Mỹ Khê, detail/ảnh/attribution | Đại diện cảm hứng; chưa search/filter/ranking/catalog verified |
| Generation | Request identity, mock loading/error/unknown/retry/cancel-safe | Không có LLM; fixtures xoay vòng 3 POI, sở thích/transport chưa tác động chọn lịch |
| Timeline/Draft | 1–3 ngày, sửa name/time, diff, stale/reducer guard/discard | Có core control; không add/delete/replace POI hoặc full feasibility; soft-review còn Q06 |
| Validation | HH:mm/range/overlap và gắn ID/revision | Không kiểm giờ mở cửa/chặng/chi phí; ready không phải feasible thực địa |
| Smart Budget | Budget input/groupTotal và priceEstimate mock trong Activity | Chưa estimator tổng/ngày/hoạt động, chưa budget-overrun rule; tiền nhập không phải tiền chi dự kiến |
| Trips | List nhiều record, save mới/update đúng ID, error preservation, schema0.2/legacy rejection | Có local storage; chưa rename/delete riêng, native cold-start offline còn thiếu evidence |
| Home/Personal/Help | UI representative và guest/privacy/credits | Không phải approval toàn bộ MVP; không có auth/cloud/live support |
| Backend/data/AI/maps | Định hướng NestJS/MySQL và tài liệu | Chưa implementation backend/database/LLM/routing; 3 POI đều mock, coordinates/openingHours null, travelEstimate cố định là ví dụ |

### Khoảng trống ưu tiên

1. **Data readiness:** thông tin có nguồn/quyền dùng/units/freshness chưa đủ cho tuyên bố budget/giờ/chặng thực. Không chữa bằng cách thêm prompt “hãy chính xác”.
2. **Functional gap:** sinh lịch theo nhu cầu, dự toán và feasibility hiện chỉ là mục tiêu/đề xuất; cần source kiểm được, không mô tả mock như năng lực có thật.
3. **Control gap:** invariants core có nhưng soft-review, unknown required-for-check và các structural edit mới cần policy/schema review trước code.
4. **Verification gap:** web/storage/reducer evidence không thay task usability hay native/offline/keyboard/a11y; không đánh giá “hoàn thiện 100%” theo số màn.
5. **Scope gap:** 5 tab không phải 5 sản phẩm; Home/Explore/Personal là điểm hỗ trợ value flow, scope dịch vụ thực chưa duyệt.

### Điểm khác biệt có thể theo đuổi

Một kế hoạch ngắn ngày **có dữ liệu kiểm soát, dự toán rõ coverage và thay đổi có review**, ưu tiên Đà Nẵng–Hội An. Đây là giả thuyết định vị kết hợp D02/D06/D09/D13; **chưa chứng minh unique hoặc tốt hơn đối thủ** (INS-11). Không dùng số tính năng, nhãn AI hoặc ảnh đẹp làm bằng chứng differentiation. Cần cùng tác vụ/đầu vào và independent check khi đến validation.

## 3. Proposed Feature List — từng chức năng và chuỗi giá trị

Mức effort là tương đối trên nền code hiện có, chưa là person-day hoặc cam kết. Cost là driver/loại chi phí, không báo giá. “Must” ở bảng B có thể là năng lực mới **được đề xuất phải có nếu PO chọn B**, không biến PROPOSED thành APPROVED. Phần approved giữ đúng D/PO và giới hạn từng giai đoạn.

### T2-F01 — Khai báo nhu cầu và cơ sở ngân sách (Core Input)

- **Research → Pain → Feature → Value:** INS-02/03/07 → PER-01 khó tổng hợp nhu cầu/thời gian/chi phí → đầu vào có cấu trúc → giảm phải giải thích lại và tránh nhầm ngân sách người/nhóm.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** APPROVED: D11/D12 và PO-20/11/21; không tự thêm trường bắt buộc.
- **Hiện tại / đáp ứng nhu cầu:** Đã có form/validation 5 trường, 1–3 ngày, 1–10 người, VND nguyên >0 và canonical tổng nhóm; optional chỉ ghi khi nhập. Mức đáp ứng tác vụ nhập khá rõ trong prototype, chưa có usability thực.
- **Gap / nâng cấp đề xuất:** Input hợp lệ chưa chứng minh itinerary phù hợp. Điểm xuất phát/giờ bắt đầu/phương tiện nếu cần để tính route phải có policy riêng, không tự gán optional.
- **Khác biệt:** Minh bạch phạm vi chi phí và quyền kiểm soát; chưa chứng minh hơn đối thủ.
- **Data/API:** Không cần API cho form; các input được phép gửi backend khi release scope được duyệt.
- **Effort / chi phí:** Thấp khi tái sử dụng; Không thêm phí API ở form; vẫn có công sức UX/test.
- **Rủi ro:** Thiếu optional bị suy thành mặc định; biến số/người làm tròn tính ngược tổng.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F02 — Khám phá và chi tiết POI (Smart Discovery)

- **Research → Pain → Feature → Value:** INS-01/05/07 → khó chọn lọc địa điểm và đánh giá thông tin → xem danh mục/chi tiết có nguồn → rút ngắn việc chọn ứng viên cho lịch.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** DESIGN-ONLY cho Explore/Detail đại diện; functionality MVP cuối Q04 PENDING.
- **Hiện tại / đáp ứng nhu cầu:** Explore chỉ hai card Hội An/Mỹ Khê và mô tả/ảnh, không search/live rating; đáp ứng cảm hứng ở mức mẫu.
- **Gap / nâng cấp đề xuất:** Cần phân biệt city/area và POI/activity, có ID/nguồn/độ mới, không xem ảnh là bằng chứng giá/giờ.
- **Khác biệt:** Có thể nổi bật ở dữ liệu thí điểm giải thích được, không ở số lượng card.
- **Data/API:** Danh mục tự xác minh/được phép dùng; không bắt buộc Places API nếu có nguồn hợp lệ.
- **Effort / chi phí:** Trung bình: UI có sẵn, dữ liệu mới là phần thiếu; Ít request nếu dùng catalog hợp lệ; chi phí xác minh/ảnh vẫn có.
- **Rủi ro:** Danh mục quá nhỏ/không đủ loại nhu cầu; nhầm source ảnh với dữ liệu địa điểm.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F03 — Tìm kiếm và lọc trong danh mục thí điểm (Smart Discovery)

- **Research → Pain → Feature → Value:** INS-01/07 → nhiều thông tin khó chọn → tìm theo tên/nhóm địa điểm → tìm ứng viên nhanh hơn.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED; không được PO duyệt chỉ vì có tab Explore.
- **Hiện tại / đáp ứng nhu cầu:** Chưa có trong code main; nhu cầu tìm điểm có tín hiệu nhưng kiểu filter chưa validated.
- **Gap / nâng cấp đề xuất:** Đề xuất chỉ search/filter catalog đã duyệt, không tìm toàn thị trường. Chốt tag/empty/unknown, không bịa khoảng cách hay filter giá thiếu dữ liệu.
- **Khác biệt:** Giảm nhiễu trong một vùng; lợi thế hiệu quả cần task test.
- **Data/API:** Name/category/region và tags; local hoặc NestJS query, không cần autocomplete API toàn cầu.
- **Effort / chi phí:** Thấp–trung bình sau khi catalog sẵn sàng; Không thêm API per-keystroke nếu tìm trong catalog của nhóm.
- **Rủi ro:** Không có kết quả/typo/khác dấu; lọc nhầm missing price thành rẻ.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F04 — Gợi ý địa điểm theo sở thích (Smart Discovery)

- **Research → Pain → Feature → Value:** INS-01 + mong muốn trong Persona (tổng hợp) → khó chọn điểm phù hợp → gợi ý có lý do → giảm công sức so sánh.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED cho ranking; D11 chỉ duyệt optional preference, chưa duyệt thuật toán.
- **Hiện tại / đáp ứng nhu cầu:** Có input sở thích và tags mẫu nhưng createMockItinerary chưa dùng để chọn điểm; đáp ứng cá nhân hóa còn thấp.
- **Gap / nâng cấp đề xuất:** Đề xuất ranking dựa tags khai báo, không học hành vi/profile; không nhập sở thích thì không tự suy.
- **Khác biệt:** Lý do gợi ý đọc được và có nguồn có giá trị hơn nhãn “AI” chung chung.
- **Data/API:** Tags có định nghĩa/coverage; rule-based ranking có thể đủ, LLM chỉ giải thích nếu chọn B.
- **Effort / chi phí:** Trung bình; Chủ yếu dữ liệu; thêm token nếu giải thích bằng AI.
- **Rủi ro:** Tags nghèo nàn, stereotype người dùng, lý do AI không khớp điểm.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F05 — Lọc/gợi ý POI theo ngân sách (Smart Discovery)

- **Research → Pain → Feature → Value:** INS-03 + persona ngân sách tham khảo → khó cân đối chi phí → xem ứng viên có ước tính phù hợp → tránh chọn điểm vượt khả năng chi.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED; Q08 data/units và policy thiếu giá chưa chốt.
- **Hiện tại / đáp ứng nhu cầu:** Có budget input/priceEstimate mẫu, chưa có bộ lọc ngân sách hay pricing thực.
- **Gap / nâng cấp đề xuất:** Không chia tổng nhóm thành trần từng POI tùy ý. Thiếu giá là unknown, không bằng 0; cân nhắc tổng hoạt động + meal + transport.
- **Khác biệt:** Rõ coverage/exclusions là lợi thế tiềm năng; chưa chứng minh pricing accuracy.
- **Data/API:** Khoảng giá/đơn vị người/nhóm/chuyến, nguồn/ngày và inclusions; không bắt buộc price API.
- **Effort / chi phí:** Trung bình–cao theo chất lượng giá; Chi phí kiểm chứng giá/cập nhật; API tùy nguồn chưa chọn.
- **Rủi ro:** Sai đơn vị, chi phí kép hoặc giá biến động khiến gợi ý “rẻ” sai.
- **MoSCoW cho B — PROPOSED:** Could.

### T2-F06 — Sinh lịch theo nhu cầu (AI Trip Planner)

- **Research → Pain → Feature → Value:** INS-02/04/07 → mất công ghép lịch → tạo đề xuất theo đầu vào → có bản lịch để xem/chỉnh thay vì bắt đầu từ trang trắng.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** APPROVED ở mục tiêu D03; release AI/provider/backend thực Q05/Q08 PENDING.
- **Hiện tại / đáp ứng nhu cầu:** Đã có generation state machine/retry/late-result guard; nội dung sinh vẫn cố định theo ngày và 3 POI mock, không phải AI thật.
- **Gap / nâng cấp đề xuất:** Đề xuất B: backend gọi một provider để chọn/sắp ID từ catalog có nguồn, validate trước hiển thị; cấm sinh POI/giá/giờ từ trí nhớ.
- **Khác biệt:** Lịch có căn cứ + đổi có review là hướng khác biệt, chưa có benchmark cạnh tranh.
- **Data/API:** Catalog đủ hành trình, NestJS endpoint, structured output và validator; MySQL theo quyết định kiến trúc sau, không dùng thay local Trips ngầm.
- **Effort / chi phí:** Cao so với nền hiện có vì backend/AI chưa triển khai; Model tokens + backend/hosting, quota, retry và vận hành.
- **Rủi ro:** Hallucination, JSON đúng nhưng semantic sai, quota/latency, kết quả trễ.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F07 — Cá nhân hóa theo sở thích/phong cách (AI Trip Planner)

- **Research → Pain → Feature → Value:** INS-01/02 và Persona tổng hợp → lịch chung chung khó phù hợp → khai báo tùy chọn và ưu tiên lịch → tăng độ liên quan theo nhu cầu người lập.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED cho effect/ranking; optional D11 APPROVED, không mặc định style.
- **Hiện tại / đáp ứng nhu cầu:** Lưu được optional nhưng chưa chứng minh tác động lên lịch; chưa có learning/profile.
- **Gap / nâng cấp đề xuất:** B chỉ đề xuất dùng sở thích khai báo và tốc độ trải nghiệm nếu PO duyệt danh mục; style mới không trở thành trường bắt buộc.
- **Khác biệt:** Giải thích trade-off giữa sở thích và thời gian/budget thay vì hứa “hiểu bạn”.
- **Data/API:** Tags/độ phù hợp, constraint rõ; rule engine + AI giải thích tùy B.
- **Effort / chi phí:** Trung bình sau core generation; Data annotation + token tăng theo phần giải thích.
- **Rủi ro:** Không đủ lựa chọn trong catalog hoặc tự điền preference.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F08 — Sắp lịch theo thời gian, ngân sách, phương tiện (AI Trip Planner)

- **Research → Pain → Feature → Value:** INS-02/03/08 → khó cân thời gian/chi phí/chặng nối → đề xuất lịch tuân ràng buộc đã có dữ liệu → giảm phải chỉnh thủ công.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** Mục tiêu phù hợp/khả thi D06 APPROVED; bộ tối ưu/constraints mới PROPOSED và Q08 PENDING.
- **Hiện tại / đáp ứng nhu cầu:** Có giới hạn input/hard time check; travelEstimate hiện là dữ liệu mẫu cố định, không có routing/budget optimization.
- **Gap / nâng cấp đề xuất:** Đề xuất B heuristic có phạm vi nhỏ thay vì tối ưu toàn cục; chỉ kiểm mode/giờ có dữ liệu. Optional trống không được tự gán phương tiện.
- **Khác biệt:** Minh bạch ràng buộc và cái chưa kiểm được; không hứa shortest/cheapest/best.
- **Data/API:** Opening windows, visit duration, price coverage, route estimates/mode hoặc matrix có nguồn được phép.
- **Effort / chi phí:** Cao, phụ thuộc critical path data + backend; Matrix/route calls hoặc công xác minh manual; cost tăng theo số điểm/chặng.
- **Rủi ro:** Dữ liệu sai, biến động giao thông, bài toán infeasible, “tối ưu” không có tiêu chí.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F09 — Đánh giá/giải thích mức khả thi (AI Trip Planner)

- **Research → Pain → Feature → Value:** INS-08/09 + D06 → khó tin lịch có đi được thật không → hiển thị kiểm tra và phần chưa xác minh → quyết định có hiểu biết.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** Ưu tiên feasibility D06 APPROVED; ngưỡng/chứng nhận feasibility Q08 PENDING.
- **Hiện tại / đáp ứng nhu cầu:** Ready hiện chỉ là không có hard time conflict trong mock; có disclaimer, chưa đủ dữ liệu thực địa.
- **Gap / nâng cấp đề xuất:** B bắt buộc nói rõ đã kiểm gì/chưa kiểm gì, chặn trạng thái unsafe theo policy. Không nhãn “khả thi thực tế” khi còn required check unknown.
- **Khác biệt:** Traceable checks/nguồn, không tự định vị là thuật toán đáng tin hơn thị trường.
- **Data/API:** Checklist điều kiện theo chuyến, freshness/source và đánh giá independent; không cần API riêng cho explanation nếu rules đủ.
- **Effort / chi phí:** Trung bình–cao tùy phạm vi check; Công QA/dữ liệu quan trọng hơn phí hiển thị.
- **Rủi ro:** False assurance từ dấu xanh, bỏ qua giờ/mode/giá thiếu.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F10 — Ước tính tổng chi phí trong coverage đã duyệt (Smart Budget)

- **Research → Pain → Feature → Value:** INS-03 → khó dự toán tổng → thấy số chi dự kiến và phần chưa biết → cân đối kế hoạch trước quyết định.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** Budget coverage/canonical input APPROVED; cost estimator tổng là PROPOSED, không đồng nhất D12 với engine đã hoàn thiện.
- **Hiện tại / đáp ứng nhu cầu:** Hiển thị tổng ngân sách đầu vào, chưa tổng hợp chi phí thật; tiền đầu vào không phải dự toán đầu ra.
- **Gap / nâng cấp đề xuất:** Tách budget limit, estimated cost và unknown cost. Tính ăn uống/di chuyển nội vùng/vé; loại trừ lưu trú/đi-đến khu vực/chi cá nhân đúng policy.
- **Khác biệt:** Coverage rõ và dự toán có provenance là lợi thế có thể kiểm chứng.
- **Data/API:** Giá theo nhóm/người/chặng, số người, included/excluded, nguồn/ngày/độ chắc chắn.
- **Effort / chi phí:** Trung bình cho phép cộng; cao ở coverage/đơn vị dữ liệu; Nguồn giá và kiểm chứng/cập nhật; không cần LLM để cộng tiền.
- **Rủi ro:** Thiếu khoản bị coi bằng 0, đếm meal/transport hai lần, sai person/group.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F11 — Phân rã chi phí theo ngày (Smart Budget)

- **Research → Pain → Feature → Value:** INS-03 (khó dự toán, chưa hỏi riêng theo ngày) → khó biết ngày nào đắt → cộng chi phí hoạt động/chặng theo ngày → dễ điều chỉnh lựa chọn.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED; evidence cho bố cục theo ngày là suy luận sản phẩm.
- **Hiện tại / đáp ứng nhu cầu:** Chưa có tổng chi phí/ngày; timeline có phân ngày.
- **Gap / nâng cấp đề xuất:** Đề xuất B Should: hiển thị tổng ước tính theo ngày khi data đủ, không tự chia đều tổng budget để tạo chi phí giả.
- **Khác biệt:** Liên kết chi phí với hoạt động dễ review hơn một số tổng khó giải thích.
- **Data/API:** Cùng ledger ước tính T2-F10/F12, quy tắc phân bổ khoản chung cần PO duyệt.
- **Effort / chi phí:** Thấp–trung bình sau estimator; Không cần API riêng; phát sinh test/UX.
- **Rủi ro:** Tổng ngày không khớp tổng chuyến hoặc phân bổ khoản chung tùy ý.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F12 — Chi phí từng hoạt động/chặng và nguồn (Smart Budget)

- **Research → Pain → Feature → Value:** INS-03/05/09 → không rõ tiền dùng vào đâu/nguồn nào → xem chi phí cấu thành → hiểu và so sánh trade-off.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED cho ledger/UI cuối; priceEstimate trong schema không xác nhận giá verified.
- **Hiện tại / đáp ứng nhu cầu:** Mock Activity có priceEstimate, TimelineCard hiện không trình bày bảng chi phí; chưa coverage/units đầy đủ.
- **Gap / nâng cấp đề xuất:** Mỗi khoản có đơn vị/range/source; tách POI ticket, ăn uống và transport; unknown giữ unknown.
- **Khác biệt:** Minh bạch provenance có ích; không đồng nhất với real-time prices hoặc quote mua được.
- **Data/API:** Data rights, units, checkedAt và source; có thể curated trước, không tự scrape Places.
- **Effort / chi phí:** Trung bình, phụ thuộc schema review; Chi phí thu thập/đối soát; API chưa chọn.
- **Rủi ro:** Nhầm hoạt động với POI, giá thay theo thời điểm/đối tượng.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F13 — Thông báo chi dự kiến vượt ngân sách (Smart Budget)

- **Research → Pain → Feature → Value:** INS-03 → dễ vượt mức dự tính → so sánh dự toán với budget đã khai báo → biết cần điều chỉnh trước confirm.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED; severity, threshold và canConfirm effects là Q06/Q08 PENDING, không tự thêm soft taxonomy.
- **Hiện tại / đáp ứng nhu cầu:** Chưa có budget-overrun rule; canonical total không phải tổng tiêu thực tế.
- **Gap / nâng cấp đề xuất:** B đề xuất chênh lệch khi cost coverage đủ; khi thiếu giá báo chưa đủ dữ liệu, không kết luận trong/vượt budget. PO chốt warn/block/tolerance trước code.
- **Khác biệt:** Thông báo có lý do và gợi ý tùy chọn thay vì âm thầm đổi lịch.
- **Data/API:** Estimator F10/F12, budget group, coverage check; rule deterministic, không LLM tự phân loại severity.
- **Effort / chi phí:** Trung bình sau dữ liệu đủ; Không API mới ngoài estimator; thêm QA policy.
- **Rủi ro:** Gọi budget warning là rule đã duyệt hoặc đánh dấu “trong ngân sách” khi thiếu khoản.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F14 — Sửa tên/giờ nhiều hoạt động và review nhóm (Adaptive Itinerary)

- **Research → Pain → Feature → Value:** INS-02/08 + D09/D13 (nguồn PO) → thay đổi dễ gây sai lịch → draft/diff/review nhóm → người dùng chủ động và giữ lịch cũ tới khi xác nhận.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** APPROVED cho Week 2 name/time và invariants confirm; khả năng chỉnh rộng hơn cần duyệt mới.
- **Hiện tại / đáp ứng nhu cầu:** Đã có reducer, revision, stale guard, diff, discard; phần soft-review/native chưa nghiệm thu đủ.
- **Gap / nâng cấp đề xuất:** Giữ implementation, bổ sung kiểm chứng dữ liệu thật/soft-review theo quyết định; không rebuild UI.
- **Khác biệt:** Change control rõ là lợi thế tiềm năng, chưa qua benchmark/usability.
- **Data/API:** Core draft/current IDs/revision, gate và test; không cần API AI để sửa tay.
- **Effort / chi phí:** Thấp–trung bình khi giữ scope; QA/UX và integration; không cần model call cho mỗi phím nhập.
- **Rủi ro:** Mất draft, check sai revision, thay POI metadata qua sửa tên.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F15 — Thêm/xóa hoạt động (Adaptive Itinerary)

- **Research → Pain → Feature → Value:** INS-02 và nhu cầu chỉnh trong Persona (gián tiếp) → lịch không đủ/không thích một mục → đổi danh sách → phù hợp hơn.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** DEFERRED ở Week 2; PROPOSED cho final MVP, chưa phải cấm vĩnh viễn.
- **Hiện tại / đáp ứng nhu cầu:** Chưa có schema/reducer/diff cho structural edits ở app; không nên coi input name/time đủ đáp ứng.
- **Gap / nâng cấp đề xuất:** Đề xuất C; B không đưa vào Must vì thêm/xóa kéo theo ID/diff/position/budget/travel/empty-day và rollback.
- **Khác biệt:** Giá trị thực nhưng chưa có evidence mức ưu tiên so với sửa/đổi một mục.
- **Data/API:** Catalog + day capacity, structural draft changes, recompute; contract review M09.
- **Effort / chi phí:** Cao; Nhiều QA và có thể thêm AI/route calls sau chỉnh.
- **Rủi ro:** Index/ID sai, mất hoạt động, lịch trống, kiểm tra cũ còn hiệu lực.
- **MoSCoW cho B — PROPOSED:** Won’t this release.

### T2-F16 — Thay thế POI theo lựa chọn người dùng (Adaptive Itinerary)

- **Research → Pain → Feature → Value:** INS-01/02 → một điểm không phù hợp nhưng muốn giữ phần còn lại → chọn ứng viên khác → điều chỉnh có mục tiêu thay vì sinh lại toàn bộ.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** DEFERRED Week 2; PROPOSED final MVP, Explore hiện không được thêm/thay POI.
- **Hiện tại / đáp ứng nhu cầu:** Chưa có hành vi replace/POI picker; sửa name vẫn giữ poiId là đúng policy hiện tại.
- **Gap / nâng cấp đề xuất:** B chỉ stretch Could: thay 1 đổi 1, giữ user approval, check/diff budget/time/revision; không mở quyền bằng cách đổi tên. C mới mở rộng.
- **Khác biệt:** Nếu chứng minh tốt, local repair có kiểm soát tạo giá trị; chưa có test nhu cầu riêng.
- **Data/API:** Candidate eligibility và fallback khi không có; identity metadata/diff/validator cần review.
- **Effort / chi phí:** Trung bình–cao sau generation/ledger ổn; Data + optional route/model request; integration tests lớn hơn UI đơn thuần.
- **Rủi ro:** Lẫn rename/replace, mất constraints, dùng check cũ cho POI mới.
- **MoSCoW cho B — PROPOSED:** Could.

### T2-F17 — Kiểm tra giờ sai/chồng giờ và stale (Adaptive Itinerary)

- **Research → Pain → Feature → Value:** INS-08 + D13 → chỉnh gây xung đột → kiểm tra deterministic trước confirm → ngăn áp dụng lịch tự mâu thuẫn theo giờ.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** APPROVED; không tự mở taxonomy khác.
- **Hiện tại / đáp ứng nhu cầu:** Có HH:mm strict/range/overlap, draftId/revision và guard tại reducer; tests hiện có. Chỉ chứng minh hard time rules.
- **Gap / nâng cấp đề xuất:** Giữ làm core; thêm regression cho dữ liệu thực/structural edits chỉ khi được duyệt.
- **Khác biệt:** An toàn và giải thích được, không chứng minh lịch khả thi cả thực địa.
- **Data/API:** Giờ hoạt động hiện tại; không cần dịch vụ bên ngoài để phát hiện overlap.
- **Effort / chi phí:** Thấp để duy trì; QA vẫn cần; Công test, không phí API riêng.
- **Rủi ro:** Nhầm ready với feasible hoặc bỏ stale khi dữ liệu đổi.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F18 — Kiểm tra giờ mở cửa theo ngày (Adaptive Itinerary)

- **Research → Pain → Feature → Value:** INS-08/09 → lịch có thể tới lúc đóng cửa → đối chiếu thời gian dự kiến với nguồn theo ngày → tránh chuyến không thực hiện được.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED chi tiết; D06 ưu tiên feasibility không phê duyệt sẵn mọi required field/severity.
- **Hiện tại / đáp ứng nhu cầu:** POI mock openingHours=null; chưa có check mở cửa.
- **Gap / nâng cấp đề xuất:** B Must có điều kiện dữ liệu trên tập POI release: normal hours/ngoại lệ/timezone/source; thiếu dữ liệu hiện rõ unknown và không gắn nhãn lịch khả thi đầy đủ.
- **Khác biệt:** Dữ liệu có ngày xác minh/điều kiện cụ thể đáng giá hơn cảnh báo chung.
- **Data/API:** Nguồn địa điểm được phép dùng; holiday/date exceptions, visit interval trọn vẹn; xác minh manual hoặc provider đã duyệt.
- **Effort / chi phí:** Trung bình–cao; Thu thập/cập nhật dữ liệu, có thể provider calls.
- **Rủi ro:** Giờ cũ/ngoại lệ không có, khoảng nghỉ, timezone, null bị coi là mở.
- **MoSCoW cho B — PROPOSED:** Must (gated).

### T2-F19 — Ước lượng/kiểm tra chặng di chuyển (Adaptive Itinerary)

- **Research → Pain → Feature → Value:** INS-08/09 → điểm không chồng giờ nhưng không đủ thời gian di chuyển → đánh giá chặng nối → lịch thực dụng hơn.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED chi tiết/mode/source; map không bắt buộc D10 không loại nhu cầu route estimates.
- **Hiện tại / đáp ứng nhu cầu:** Coordinates null, travelEstimate mẫu 15 phút; chưa có routing thực.
- **Gap / nâng cấp đề xuất:** B Should với mode/phạm vi PO chốt; có thể matrix nhỏ được phép dùng. Nếu thiếu thời gian/mode thì báo chưa đánh giá, không tự gán phương tiện.
- **Khác biệt:** Tách tính khả thi di chuyển khỏi việc phải có map đẹp.
- **Data/API:** Tọa độ, mode và thời điểm; nguồn route API/ước tính manual có phương pháp, freshness và uncertainty.
- **Effort / chi phí:** Cao, phụ thuộc dữ liệu và vendor; Routing/matrix hoặc công xác minh; all-pairs có thể tăng số phần tử O(n²).
- **Rủi ro:** Giao thông thực tế khác, mode không hỗ trợ, gọi API quá nhiều.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F20 — AI đề xuất điều chỉnh/repair lịch (Adaptive Itinerary)

- **Research → Pain → Feature → Value:** INS-02/08 và H03 (chưa validated) → khó tự sửa nhiều hệ quả → AI đề xuất phương án sửa → giảm thao tác mà vẫn giữ quyền quyết định.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED; D09/D13 APPROVED việc người dùng confirm, không duyệt mọi AI repair/auto-replan.
- **Hiện tại / đáp ứng nhu cầu:** Chưa có AI repair, chỉ sửa tay; không tự áp dụng thay đổi.
- **Gap / nâng cấp đề xuất:** C; B có thể giải thích lỗi bằng rule, không gọi model lặp cho mọi edit. Nếu chọn repair phải tái check và review diff, không auto apply.
- **Khác biệt:** Khả năng khác biệt cao về control, nhưng rủi ro “sửa sai thêm” lớn.
- **Data/API:** Issue context, whitelist POI, constraints, bounded candidate generation và độc lập validator.
- **Effort / chi phí:** Rất cao; Thêm model/route calls và bộ evaluation riêng.
- **Rủi ro:** Mất điểm đã chọn, thay đổi quá nhiều, apply âm thầm, vòng lặp API.
- **MoSCoW cho B — PROPOSED:** Won’t this release.

### T2-F21 — Lưu thủ công và mở lại đúng record (Trip Management)

- **Research → Pain → Feature → Value:** D04/PO-20/11 là căn cứ sản phẩm; thiếu insight khảo sát trực tiếp riêng → không phải lập lại lịch mỗi lần → tái sử dụng kế hoạch đã xác nhận.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** APPROVED; không đồng nghĩa cloud/account hoặc migration.
- **Hiện tại / đáp ứng nhu cầu:** Local storage schema 0.2, queue/new-update, retry/bảo toàn lỗi; #32 thêm legacy message/tests. Native chưa đủ evidence.
- **Gap / nâng cấp đề xuất:** Giữ current data khi lỗi, không auto migrate/xóa0.1; test reopen sau lifecycle thực.
- **Khác biệt:** Độ tin cậy/bảo toàn lịch là value cần chứng minh, không claim unique.
- **Data/API:** AsyncStorage local không cần account/backend cho Trips hiện tại.
- **Effort / chi phí:** Thấp–trung bình: hoàn thiện integration/QA; Thiết bị và test; không phí cloud per-save ở scope local.
- **Rủi ro:** Lỗi ghi/đọc, incompatible records chặn, false success.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F22 — Danh sách nhiều chuyến trên thiết bị (Trip Management)

- **Research → Pain → Feature → Value:** D04 + policy save-new/update-record → giữ nhiều kế hoạch → mở đúng chuyến thay vì ghi đè tất cả.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** APPROVED trong Save/Reopen/record policy đã chốt; feature mở rộng như folders/share chưa duyệt.
- **Hiện tại / đáp ứng nhu cầu:** Có records list, chọn/mở và update ID; chưa account/cloud.
- **Gap / nâng cấp đề xuất:** Cần phân biệt các chuyến cùng vùng/ngày bằng nhãn hiện có; rename riêng ở F23.
- **Khác biệt:** Giảm nhầm record, chủ yếu hoàn thiện task end-to-end.
- **Data/API:** Local records/index; không MySQL/cloud cho chức năng local hiện tại.
- **Effort / chi phí:** Thấp khi giữ list cơ bản; Không API bổ sung.
- **Rủi ro:** Nhầm selected record hoặc lưu mới thành update sai ID.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F23 — Đổi tên chuyến đi (Trip Management)

- **Research → Pain → Feature → Value:** Suy luận từ nhiều chuyến, chưa có INS riêng → khó nhận ra chuyến cùng vùng → đặt nhãn dễ nhớ → giảm nhầm chọn.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED; Activity.name không phải Trip.title.
- **Hiện tại / đáp ứng nhu cầu:** Chưa có trip title/schema/UI đổi tên.
- **Gap / nâng cấp đề xuất:** B Should sau core; cần M09 chọn metadata/schema tương thích, không tự migrate0.1 hoặc đổiversion trong Task02.
- **Khác biệt:** Usability nhỏ nhưng rõ, không là định vị AI.
- **Data/API:** Tên record/local metadata, validation và update policy.
- **Effort / chi phí:** Thấp–trung bình; contract change có thể tăng effort; Không API nếu local; có chi phí regression/schema.
- **Rủi ro:** Đổi nhầm tên hoạt động, làm mất record hoặc version lỗi.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F24 — Xóa một chuyến có xác nhận (Trip Management)

- **Research → Pain → Feature → Value:** Suy luận quản lý local nhiều chuyến, chưa INS riêng → danh sách tích lũy → bỏ đúng chuyến không cần → kiểm soát dữ liệu.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** PROPOSED; privacy page không tự phê duyệt delete operation.
- **Hiện tại / đáp ứng nhu cầu:** Storage có clear toàn bộ ở tầng kỹ thuật, chưa delete từngrecord/UX. Không dùng clear để giả xóa một chuyến.
- **Gap / nâng cấp đề xuất:** B Should: confirm target cụ thể, fail giữ data, không mở cloud/account; recovery/undo nếu muốn cần scope riêng.
- **Khác biệt:** Giá trị data control, không phải chỉ có thêm nút.
- **Data/API:** Local deletion boundary, ID selection và confirmation/retest.
- **Effort / chi phí:** Trung bình vì phá hủy dữ liệu cần test; Không API bổ sung nếu local.
- **Rủi ro:** Xóa toàn bộ khi chỉ chọn một, thao tác nhầm/ghi lỗi.
- **MoSCoW cho B — PROPOSED:** Should.

### T2-F25 — Đọc lịch đã lưu khi không mạng (Trip Management)

- **Research → Pain → Feature → Value:** D04/D07/PO-20/11 là căn cứ, chưa survey proof riêng → cần xem kế hoạch khi kết nối yếu → truy cập lịch đã có.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** APPROVED cho đọc local; full offline AI/map DEFERRED.
- **Hiện tại / đáp ứng nhu cầu:** Có local read path và loaded-web offline E2E; cold-start native/offline chưa nghiệm thu, nhận biết kết nối native chưa có module.
- **Gap / nâng cấp đề xuất:** B/A Must test bản app thực sau đóng/mở không mạng; Metro/Expo Go lúc dev không tự chứng minh app phân phối cold-start offline.
- **Khác biệt:** Lợi ích thực dụng, không được claim đã đạt từ Figma.
- **Data/API:** Local payload đủ nội dung, assets/bundle có sẵn; không cần gọi AI lại để mở lịch.
- **Effort / chi phí:** Trung bình về device/build testing; Thiết bị/build/distribution, không route/API nếu chỉ đọc snapshot.
- **Rủi ro:** Không có JS bundle khi offline dev, phụ thuộc mạng ngầm, ảnh không cache.
- **MoSCoW cho B — PROPOSED:** Must.

### T2-F26 — Trang chủ làm điểm vào luồng chính (Supporting Features)

- **Research → Pain → Feature → Value:** INS-07 + giả thuyết thiết kế → thiếu điểm bắt đầu rõ → CTA vào Planner/Trips → tiếp cận tác vụ nhanh.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** DESIGN-ONLY/representative và code prototype; Q04 final scope PENDING.
- **Hiện tại / đáp ứng nhu cầu:** Có Home/CTA/ảnh/card; chưa personal dashboard/historyfeed.
- **Gap / nâng cấp đề xuất:** B giữ Home gọn làm điểm vào, không dashboard tổng hợp “cho đẹp”; nghiệm thu qua task completion.
- **Khác biệt:** Hierarchy rõ, không phải điểm khác biệt cạnh tranh đã chứng minh.
- **Data/API:** Dùng content/catalog đã duyệt, không thêm APIfeed.
- **Effort / chi phí:** Thấp nếu tận dụng; Attribution/ảnh; không thêm dịch vụ nếu content local.
- **Rủi ro:** Màn nhiều card phân tán core task.
- **MoSCoW cho B — PROPOSED:** Could.

### T2-F27 — Bản đồ và tuyến đường (Supporting Features)

- **Research → Pain → Feature → Value:** INS-08/09 và journey tham khảo → khó hình dung vị trí/chặng → xem trên map hoặc mở chỉ đường → hiểu hành trình.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** D10 map không bắt buộc; PROPOSED. Routing check là F19, không tự bắt buộc map nhúng.
- **Hiện tại / đáp ứng nhu cầu:** Chưa có map, GPS/permission, directions API.
- **Gap / nâng cấp đề xuất:** B Could chỉ mở app bản đồ ngoài cho điểm/chặng đã xác định; C mới map nhúng/matrix/live. Không auto đưa GPS/live tracking vào scope.
- **Khác biệt:** Giá trị spatial clarity nhưng chưa phải moat; có lựa chọn ít tích hợp hơn.
- **Data/API:** Tọa độ/identity; Maps URL cho deep link, SDK/tiles/directions theo license nếu nhúng.
- **Effort / chi phí:** Thấp–trung bình cho link; cao nếu nhúng/điều hướng; Maps URL không cần API key; map/route APIs khác không suy miễn phí.
- **Rủi ro:** Sai điểm, attribution/caching policy, permission, phí matrix/tile.
- **MoSCoW cho B — PROPOSED:** Could (external link only).

### T2-F28 — Cá nhân/chế độ khách (Supporting Features)

- **Research → Pain → Feature → Value:** D04 và giả thuyết thiết kế, không insight riêng đòi Personal tab → cần hiểu dữ liệu local/chế độ khách → không tưởng phải đăng nhập hoặc có cloud backup.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** Guest không bắt buộc login APPROVED; nhóm Personal/5-tab DESIGN-ONLY về scope MVP cuối.
- **Hiện tại / đáp ứng nhu cầu:** Có Personal/Privacy/Credits tĩnh, không auth/profile/sync.
- **Gap / nâng cấp đề xuất:** B giữ giải thích local/guest trong cấu trúc sẵn có; không build account để “đủ tab”.
- **Khác biệt:** Minh bạch data/control, không phải khả năng cá nhân hóa model.
- **Data/API:** Content policy và attribution; không API auth mới.
- **Effort / chi phí:** Thấp nếu giữ đại diện; Chủ yếu content/QA.
- **Rủi ro:** UI hứa bảo mật/cloud/recovery chưa có, gửi preferences/PII vô tội vạ.
- **MoSCoW cho B — PROPOSED:** Could.

### T2-F29 — Trợ giúp và nguồn dữ liệu/ảnh (Supporting Features)

- **Research → Pain → Feature → Value:** INS-05 + D05 và giả thuyết usability → khó hiểu giới hạn/chất lượng → hướng dẫn luồng/nguồn → dùng đúng và không nhầm mock/verified.
- **Persona:** PER-01 — người trẻ 18–25 tự lập chuyến; các persona tổng hợp khác chỉ là nguồn tham khảo.
- **Approval:** Representative design có sẵn; mở rộng content support là PROPOSED, không đồng nghĩa live support/chat.
- **Hiện tại / đáp ứng nhu cầu:** Có Help/Privacy/Credits và source ảnh, chưa helpdesk/contact backend.
- **Gap / nâng cấp đề xuất:** B Should cập nhật copy theo mode AI thật/mock và evidence thực; source ảnh không chứng minh POI.
- **Khác biệt:** Trust bằng provenance/giới hạn cụ thể, không số sao review giả.
- **Data/API:** Hướng dẫn/attribution/source links đã kiểm tra; không chatbot support mới.
- **Effort / chi phí:** Thấp; Biên tập/test comprehension, không model call riêng.
- **Rủi ro:** Ghi “đã xác minh/khả thi” quá phạm vi hoặc hướng dẫn sai trạng thái.
- **MoSCoW cho B — PROPOSED:** Should.

## 4. MoSCoW — đề xuất cho Balanced MVP, chưa phải cam kết sprint

| Ưu tiên | Tính năng | Lý do / rủi ro khi bỏ |
| --- | --- | --- |
| Must | F01 input; F06 generation; F09 giải thích checks/giới hạn; F10/F12 dự toán/cấu thành; F14/F17 draft/confirm/time gate; F18 kiểm giờ trong catalog release (gated); F21/F22/F25 lưu/list/offline read | Thiếu thì B mất một phần giá trị chính: lịch phù hợp có căn cứ, dự toán hoặc quyền kiểm soát/tái sử dụng. F06 AI thật và F18 là gap mới phải vượt gate, không có bằng chứng sẵn |
| Should | F02 catalog; F03 search/filter nội bộ; F04/F07 sở thích khai báo; F08 heuristic constraints; F11 tổng ngày; F13 chênh lệch budget theo policy; F19 chặng; F23/F24 rename/delete; F29 help | Tăng rõ ràng/usability; giảm trước nếu capacity/data không đủ. Trường hợp bỏ F19 thì không claim đầy đủ feasibility di chuyển; bỏ F13 không claim đã kiểm vượt ngân sách |
| Could | F05 discovery theo ngân sách; F16 replace 1-đổi-1; F26 Home gọn; F27 link map ngoài; F28 Personal đại diện | Không chặn core loop; không xóa UI hỗ trợ sẵn có chỉ vì Could, chỉ không đầu tư capability mới trước core |
| Won’t this release | F15 structural add/delete; F20 AI repair; map nhúng/live directions, realtime adaptation, behavioral personalization, multi-region/auth/cloud/collaboration/booking/thực chi/chatbot ngân sách | Dependencies/evaluation/QA lớn, thiếu nhu cầu hoặc đã deferred. Đây là đề xuất hoãn release mới; không thay quyết định PO hiện hành hoặc cấm vĩnh viễn |

Số thứ tự Fxx ở bảng là rút gọn T2-Fxx. Các constraint “giờ mở cửa/di chuyển/coverage giá” nếu chưa đủ để đánh giá phải minh bạch; không hạ ưu tiên rồi giữ nhãn “lịch khả thi” như đã đạt toàn bộ. Không có mặc định Must chiếm bao nhiêu % capacity: chưa có dữ liệu team-hours.

Sensitivity: nếu raw/catalog giá không đủ, F10/F12/F13 không thể hứa tổng cost hoặc “trong ngân sách”; PO cần chọn phạm vi dữ liệu hoặc giảm claim. Nếu capacity thấp hơn dự kiến, giảm Should/Could trước; không bỏ preservation/confirm/unsafe-blocking để thêm màn. Nếu bài chấm bắt buộc AI thật, A không đáp ứng phần đó; B phải giữ một luồng AI được chứng minh, không thay bằng mock không thông báo.

## 5. So sánh A / B / C

| Tiêu chí | A — Essential MVP | B — Balanced MVP (khuyến nghị có gate) | C — Advanced MVP |
| --- | --- | --- | --- |
| Nội dung | Planner đáng tin trên catalog được phép dùng, sinh bằng rule/template có data thật; time checks, draft/confirm, dự toán cơ bản nếu đủ giá, save/reopen | A + một luồng AI qua backend có whitelist/validator; catalog search/filter, preference có kiểm soát, dự toán chi tiết, giờ theo catalog và đánh giá chặng trong phạm vi; Should/Could giảm theo gate | B + replace/add/delete, AI repair/replan, ranking nhiều tín hiệu, routing/map nhúng và nhiều kịch bản/thời điểm |
| AI/backend | Không coi mock là AI. A ưu tiên deterministic/rule-based; có thể cần backend/data plumbing tùy D05 được PO làm rõ | Một provider/model sau review Q05/Q08; NestJS endpoint/protection/error handling, dữ liệu release. MySQL responsibility M09 đề xuất, không thay local Trips ngầm | Nhiều service/flows; cần backend/data/DB/AI integration và evaluation rộng hơn |
| User Value | Hoàn tất một kế hoạch và chỉnh/lưu an toàn; thấp hơn về cá nhân hóa thật | Cân bằng giá trị theo nhu cầu + minh bạch budget/constraints + người dùng kiểm soát | Linh hoạt/giảm chỉnh tay nhiều hơn nếu làm đúng, nhưng thêm lỗi có thể mất trust |
| Research Evidence | Mạnh nhất tương đối ở tác vụ core INS-01–04; hiệu quả giải pháp vẫn chưa validated | Cùng core + INS-05/08/09; thứ tự upgrade cụ thể còn giả thuyết | Bằng chứng trực tiếp cho nhiều tính năng advanced yếu; không có survey proof AI repair/live map là ưu tiên |
| Differentiation | Reliable regional planner, chưa phải định vị AI đã chứng minh | Data-bounded AI + giải thích giới hạn + review thay đổi; cần benchmark | Potential cao nhưng chưa có evidence cạnh tranh và dễ scope creep |
| Complexity | Trung bình; vẫn không “xong vì code mock có sẵn” | Cao nhưng có thể giới hạn critical path; chưa thể cam kết theo ngày | Rất cao, nhiều dependency mới cùng lúc |
| Data availability | Vẫn thiếu catalog verified; ít yêu cầu signals hơn B | Catalog có license/source/giá/giờ/chặng cần đủ phạm vi release; chưa đạt hiện tại | Thiếu history/ranking signals/route-real-time/POI coverage; gap lớn nhất |
| Cost | Không có model-call bắt buộc; vẫn data/QA/build/hosting nếu có | AI tokens/requests, data, backend/DB hosting; ưu tiên ít API bên ngoài, không hứa free hoàn toàn | Routing/matrix, model repair/retries, hosting/data và QA cao/khó dự đoán |
| Risk | Mất điểm kỳ vọng AI nếu demo deterministic; PO phải chọn rõ positioning | Hallucination/quota/data accuracy được giảm bằng gate nhưng không bị xóa; native/policy còn phải nghiệm thu | Fail cả luồng vì nhiều tích hợp, dữ liệu thiếu, khóa provider và trễ demo |
| Development Effort | Nhỏ nhất trong ba nhưng còn dữ liệu/QA/logic thực | Vừa–lớn, phụ thuộc M09/data/AI nhiều hơn số người | Lớn nhất; chưa có basis để cam kết trong lịch môn học |
| Tác động Figma | Giữ phần lớn; đổi mock labels phù hợp mode deterministic/data, pricing/limits nếu scope có | Chỉnh POI/filter/cost/check provenance và states thật; không vẽ lại cả 35 frame | Thêm picker, structural diff, map/repair và nhiều failure states |

### B phải vượt các gate nào?

1. **PO scope:** chọn B và Must/Should/Could cụ thể ở Task 03; chốt budget policy, soft-review, required-for-check, source/age tolerance và target AI/backend. Task 02 chưa cấp các quyền này.
2. **Data:** có một tập hành trình demo hợp lệ Đà Nẵng–Hội An/1–3 ngày và candidate đủ khác biệt; POI identity/region/category, source/license/checkedAt, price units/coverage, opening window/exception và chặng theo mode được chọn. Chưa có bằng chứng thì không chỉ gán nhãn verified; số POI phải suy từ coverage/case, không tùy ý đặt một số lớn cho đẹp.
3. **AI/backend:** chạy một vertical spike có cấu trúc đầu ra, ID allowlist và kiểm semantic độc lập; kiểm unsupported POI/giá/giờ, provider error/429/timeout/late result; model không giữ API key trong mobile. Scope spike/implementation cần lệnh riêng, không chạy trong assessment.
4. **Evaluation/demo:** tập tình huống có reference do người kiểm tra, cách chấm feasibility/fit/latency/cost trước chạy; prompt/dataset/model version, kết quả repeatability và limits. Ngưỡng/số lần lặp/cỡ mẫu chưa duyệt giữ Q08, không bịa 90% hoặc SLA từ timer mẫu.
5. **Capacity/budget:** 10 thành viên xác nhận giờ khả dụng và dependency; M09/data/AI không thành bottleneck đơn. Có owner release, giới hạn chi/quota/fallback/deploy và thời gian QA được PO chốt.
6. **Native safety:** đường tạo→sửa→confirm→lưu/mở lại được kiểm chứng thiết bị; không coi web/export là đủ. Chỉ đổi sang phạm vi A nếu PO duyệt, không giấu thiếu AI trong demo.

### Không biến B thành C

B dùng catalog kiểm soát, bộ lọc đơn giản và sở thích do người dùng nhập. Không live web scraping, không embeddings/RAG infrastructure chỉ để gọi là AI; truyền ứng viên có nguồn vào model đủ cho đề xuất ban đầu. Không recommender học hành vi, không add/delete toàn bộ, không automatic repair. “Tối ưu” chỉ được mô tả là heuristic theo ràng buộc/đánh giá cụ thể; không guarantee tối ưu toàn cục.

Nếu cần tiết kiệm thời gian, trước tiên bỏ F05/F16/map/Home enhancements; sau đó giảm Should theo gate. Giữ safety, provenance và kết quả thật đúng mode. Nếu AI thật hoặc data gate không khả thi trong capacity đã xác nhận, trình PO trade-off A/B thay vì tiếp tục thêm giao diện.

**Cut line đề xuất:** chọn B không có nghĩa giao đồng loạt 29 feature. Đợt đầu chỉ cam kết Must sau khi PO duyệt scope/gates; từ Should ưu tiên catalog/filter đơn giản, giải thích sở thích và tổng theo ngày khi cùng dữ liệu đã đủ. Rename/delete và các kiểm tra phụ thuộc nguồn route không được chạy như các dự án song song chưa có contract. Chỉ kéo thêm một nhóm Should khi dữ liệu, capacity còn lại và thời gian regression được xác nhận. Could là stretch, không phải tiêu chí demo bắt buộc; không tự đặt ngày hoặc số giờ cho các đợt này.

## 6. Tính khả thi: con người, công nghệ và dữ liệu

### 6.1. Công nghệ hiện có dùng lại được gì?

Expo/React Native/TypeScript tái dùng form, components, navigation, state/draft, diff/gate, storage và tests. NestJS/MySQL mới là định hướng, chưa implementation; schema API, deployment, DB ownership và provider chưa chọn. Scope backend tối thiểu B nên phục vụ catalog/query/generation/validation; **đây là đề xuất trách nhiệm, không API contract, schema hoặc lệnh code**.

Local Trips tiếp tục là lựa chọn đã duyệt. Đưa MySQL vào stack không đồng nghĩa phải cloud-sync lịch/có tài khoản; nếu DB dùng catalog có nguồn cần M09 đề xuất schema/version/seed và data rights. Không migrate schema0.1 hoặc auto-clear vì muốn demo nhanh.

### 6.2. Dataset readiness

Hiện kiểm tra được `src/mocks/fixtures.ts` có 3 POI `evidence.status=mock`, coordinates/openingHours null. Không thấy catalog production/verified đã đủ khả năng dùng cho tối ưu/ranking/estimate. Dữ liệu nghiên cứu và ảnh có CC không tự là dataset đã xác minh.

| Phần dữ liệu cần nếu chọn B | Cần chứng minh | Thiếu thì làm gì trong đề xuất |
| --- | --- | --- |
| ID/identity/region/tags | Không lẫn city/POI/activity; tag gắn nhu cầu cụ thể | Không cho model tạo ID mới; không rank bằng tag không có |
| Source/license/checkedAt | Được phép dùng/lưu/hiển thị và có ngày kiểm tra | Không nhập dữ liệu từ provider vào MySQL/offline ngoài quyền |
| Giá/coverage/units | Ăn/transport/vé, người/nhóm/chặng; range/null và thời điểm | Unknown không bằng 0; không badge trong ngân sách khi coverage chưa đủ |
| Giờ/visit duration | Theo ngày/ngoại lệ, cả khoảng visit nằm trong cửa sổ | Báo phần chưa kiểm; không suy POI “mở 24h” từ null |
| Chặng/mode/uncertainty | Tọa độ có đích, mode được user/PO xác định, nguồn estimate | Không default optional phương tiện; không claim route feasible |
| Trường hợp test | Valid plan, không đủ budget/data, chồng giờ, đóng cửa, timeout/quota, edit stale, save failure | Gắn expected và source; fallback mock phải được đánh dấu, không success thật |

Việc thu thập không nhất thiết làm lại toàn bộ Research. Đề xuất xác minh một phạm vi release nhỏ có chủ đích và đối soát raw khảo sát khi sẵn có; owner cụ thể vẫn Q07 PENDING.

### 6.3. Nhóm 10 người — phương án phối hợp đề xuất, chưa giao task

- M01: quyết định scope/gates/cost và nghiệm thu.
- M02/M08: data/evidence/labels và AI quality cases; cần PO xác nhận owner đối soát/BA author, không tự assign.
- M03/M04/M05: flow/Figma/DS/components cho phần upgrade được chọn, tận dụng hiện có.
- M06/M07: input/trips/planner UI và draft/gate, chỉ code khi scope mới approved.
- M09: tích hợp catalog/backend/AI/state/storage; cần người phối hợp kỹ thuật do PO xác nhận, tránh gom mọi việc mới vào một người.
- M10: thiết bị, regression/data/AI evaluation và evidence, có thời gian độc lập với demo.

Không có số giờ mỗi người, lịch kiểm thử, hosting/account/keys hoặc deadline chính xác trong KB; vì vậy không đưa tổng giờ/person-day/ETA thành cam kết. Critical path dự kiến: scope -> data -> backend/AI spike -> end-to-end -> device/evaluation. Discovery/filter/content có thể chuẩn bị độc lập sau PO duyệt, không làm phần phụ thuộc giả như đã ready.

## 7. Nghiên cứu bổ sung chọn lọc — nguồn chính thức, kiểm ngày 30/11/2026

Không nghiên cứu lại toàn thị trường hoặc thêm chức năng vì đối thủ có. Các nhận định dưới là **thông tin nhà cung cấp**, không phải user evidence của nhóm, và không quyết định chọn vendor/model.

| Câu hỏi KB chưa đủ | Nguồn kiểm tra trực tiếp | Kết luận giới hạn / ảnh hưởng đề xuất |
| --- | --- | --- |
| AI free tier có đủ demo? | [Gemini pricing](https://ai.google.dev/gemini-api/docs/pricing), [rate limits](https://ai.google.dev/gemini-api/docs/rate-limits) | Free tier chỉ cho một số model và có giới hạn; quota theo project/model. Chưa kiểm account/model/quota của nhóm nên chưa cam kết miễn phí/đủ demo. Chính sách xử lý nội dung free/paid khác nhau, cần review trước gửi dữ liệu người dùng |
| JSON output có giải quyết chất lượng AI? | [Structured outputs](https://ai.google.dev/gemini-api/docs/structured-output) | Có cơ chế schema output; không thay kiểm ID, giờ/giá, feasibility và evaluation. Việc provider hỗ trợ JSON không chứng minh lịch đúng |
| Có được lưu dữ liệu Places vào DB/offline tùy ý? | [Places policies](https://developers.google.com/maps/documentation/places/web-service/policies) | Có hạn chế caching/storage và yêu cầu attribution; Place IDs có ngoại lệ. Không giả định Google Places content được copy làm catalog/offline. Đây là rủi ro source choice, không phải tư vấn pháp lý hoàn chỉnh |
| Có thể dùng Nominatim public làm autocomplete POI miễn phí? | [OSMF policy](https://operations.osmfoundation.org/policies/nominatim/) | Endpoint public giới hạn tổng tải và cấm client autocomplete. Không dùng như POI search service mặc định; policy này không đại diện mọi dịch vụ OSM/self-host |
| Có cách xem bản đồ ít tích hợp hơn SDK? | [Maps URLs](https://developers.google.com/maps/documentation/urls/get-started) | URL có thể mở bản đồ/chỉ đường ngoài app và không cần API key. Không đồng nghĩa đã có map nhúng, routing engine, offline map hoặc bảo đảm phí mọi map API bằng 0 |
| Route API có endpoint/giới hạn gì? | [Openrouteservice restrictions](https://giscience.github.io/openrouteservice/hosted-api-restrictions) | Có hosted Directions/Matrix với restrictions. Chưa xác minh account quota, price, độ phủ/chất lượng mode tại Đà Nẵng–Hội An; chưa chọn làm provider hoặc coi free routing đủ dùng |

Không gọi model/Places/routing thực, tạo account, cài SDK hoặc dùng API key trong Task 02. Không xác minh giờ/giá từng POI bằng các nguồn này; audit policy/capability không biến catalog mock thành verified.

### Cost model để PO duyệt sau, không phải báo giá

```text
N_attempts = N_generate + N_repair + N_retry
C_model = N_attempts * (T_input * P_input + T_output * P_output) / 1_000_000
C_total = C_model + C_routing + C_data + C_host_database + C_media_build
```

`P` là giá/token theo model/tier thực, `T` phải đo; công thức đơn giản chưa tính mọi tool/cache/grounding/batch SKU. Maps/matrix có thể tính phần tử/chặng theo nhà cung cấp, không mặc định một request bằng một itinerary. Free quota không là budget approval; host/DB/storage/egress/build và công sức xác minh dữ liệu vẫn có chi phí.

Trước cam kết B cần giới hạn chi project, quota/retry tối đa, cắt request trùng, timeout và chế độ lỗi rõ ràng. Khi hết quota có thể giữ lịch cũ/cho thử lại hoặc demo cache có nhãn; không lặng lẽ dùng mock và báo AI success. Không expose key trong Expo; dữ liệu raw khảo sát/PII không cần đưa vào prompt.

## 8. Các màn Figma cần điều chỉnh nếu PO chọn phương án

Không chỉnh ở Task 02. Đây là danh sách change candidates, tận dụng DS/35 frame hiện có; không tạo thêm tab hoặc palette mới.

| Khu vực/frame | A | B | C |
| --- | --- | --- | --- |
| input/inputPerson | Chỉnh copy mode rule/data, giữ required/optional/canonical budget | Làm rõ preference/style/mode nếu được duyệt; thiếu điều kiện check phải nói rõ | Thêm ràng buộc nâng cao chỉ khi scope có |
| explore/detail/detailSea | Có thể giữ giới thiệu giới hạn | Catalog/filter/empty/result detail, provenance/giá range/unknown | Ranked alternatives, nhiều vùng/tín hiệu |
| generation/error/unknown | Tên chế độ deterministic, không gọi AI thật | Real AI progress/rate-limit/retry và nguồn đầu ra; tách cached/mock khỏi live | Repair/replan pending/errors riêng |
| timeline/updated | Dữ liệu/giới hạn thật theo A | Cost/activity/day/coverage và check summary/source; không badge feasible toàn diện thiếu dữ liệu | Spatial/rich route alternatives |
| draft/review/hard/soft/stale | Giữ name/time, confirm/discard | Soft-review theo quyết định; cost/check impacts trước-sau | Structural diff/add/delete/replace/AI repair |
| trips/saved/empty/readError/offline | Hoàn thiện current safe flow | Rename/delete confirm/error nếu PO chọn Should | Cloud/account không mặc định; cần scope riêng |
| Home/Personal/Help | Entry/guest/copy giới hạn | Chỉnh copy đúng capability và data/AI mode; không làm dashboard mới | Chỉ mở chức năng nếu chứng minh value |

Các node tham chiếu đã có tại M03/DS/Figma; report này không thay chúng. Sau Task 03 mới lập allowlist Figma change và review trạng thái liên quan, không viết đè bản official bằng đề xuất.

## 9. Câu hỏi PO cần quyết định — đề xuất cho Task 03

Không sửa queue nguồn Q04–Q08 trong Decision Log. Các câu hỏi này giúp PO trả lời scope cụ thể, không là approval của Agent.

1. **Chọn A/B/C và fallback:** B có một luồng AI thật là điều kiện chấm/định vị không? Nếu spike/data/capacity chưa đạt, chọn A, thu hẹp B hay đổi mốc? Không mặc định mock là sản phẩm cuối.
2. **Q04 discovery/support:** Chỉ catalog đã kiểm chứng trong Đà Nẵng–Hội An hay search ngoài? Giữ Home/Personal representative đến mức nào? Có cần filter hay chỉ list để release?
3. **Q05/Q08 AI/backend:** Ai đề xuất provider/model/tier, triển khai/hosting, chi trần và cách chấp nhận model? MySQL dùng catalog gì, không tự mở cloud Trips/auth. Có đủ account/keys được phép dùng chưa?
4. **Budget policy:** Dự toán là range hay một giá trị? Coverage thiếu thì hiển thị/cho confirm thế nào? Vượt budget là thông tin/cảnh báo/chặn, tolerance bao nhiêu? Không tự thêm hard/soft taxonomy.
5. **Q06 soft-review:** Bước Review đủ hay cần cơ chế acknowledgment tại apply boundary; yêu cầu kiểm chứng nào? Không mặc định checkbox là câu trả lời.
6. **Check/data:** Trường nào required-for-check, giá/giờ chấp nhận cũ đến mức nào, mode/chặng tính theo cách nào? Optional preference/transport vẫn không bị tự gán hoặc biến bắt buộc nếu chưa PO duyệt.
7. **Adaptive scope:** B chỉ name/time hay thêm replace một-đổi-một? Add/delete/AI repair có đồng ý để C/deferred release không? Các defer W2 không tự cấm final release.
8. **Trip management:** Rename/delete local có thuộc B không? Contract/schema/recovery cần M09 đề xuất; dữ liệu0.1 vẫn không migrate/xóa/ghi đè ngầm.
9. **Q07/capacity:** BA author/reviewer, data verification, AI, backend, device QA ai phụ trách và giờ khả dụng trước demo? Có người phối hợp M09 cho critical path không? Chưa tự assign 10 người.
10. **Q08 acceptance:** Các task kiểm chứng feasibility/fit/speed/cost dùng tập case nào, ai chấm, baseline/threshold/thiết bị/điều kiện offline nào? Không dùng tests đơn vị hoặc ảnh Figma thay evidence này.

Task 03 cần một bảng In/Out/Deferred/Pending có nguồn và phạm vi mỗi feature; chỉ sau đó mới viết PRD/Stories/AC và lập task implementation riêng. Các capabilities “có thể làm” không tự trở thành “sẽ làm”.

## 10. Kết quả review và mức độ sẵn sàng

Đã sửa các suy luận dễ sai trong assessment: ngân sách input khác dự toán cost, schema output khác correctness, sửa Activity.name khác replace POI, map UI khác route feasibility, 10 thành viên khác capacity, nhiều frame khác product value, closed/merged khác native acceptance. Không coi public geocoding/AI free tier như dịch vụ vô hạn hoặc chọn provider từ nghiên cứu cũ.

Review không phát hiện quyết định mới đã bị tự nâng APPROVED trong report; khuyến nghị B vẫn phụ thuộc gates và PO selection. Chưa có benchmark cạnh tranh, dataset verified/capacity/runtime/AI evidence để cam kết triển khai. Các khoảng trống này được đưa thành decision/gate, không giấu trong điểm số ưu tiên.

**Sẵn sàng để PO chọn/thu hẹp phương án cho Task 03; chưa phải final MVP scope approved.** Không viết PRD/User Stories, sửa Decision Log, code/Figma/Research/vendor, commit/push hoặc thay Issues/PR. File này là phân tích PROPOSED duy nhất của Task 02; không copy lại nguồn canonical Feature Map/Research.
