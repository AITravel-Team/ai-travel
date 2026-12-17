---
artifact: prd-functional-requirements
version: "0.2"
created: 2026-11-30
status: approved_business_specification
approval: approved_by_PO_business_only
acceptance_record: PO-2026-11-30-03
product_policy_baseline: PO-2026-11-30-01
finalization_decision: PO-2026-11-30-02
amended: 2026-12-07
amendment_record: PO-2026-12-07-01
---


# AI Travel PRD — Functional Requirements

<a id="account-chat-fr"></a>

## Yêu cầu mở rộng

Đề xuất sau MVP, chờ duyệt chi tiết. [Phạm vi và trạng thái](./decision-log.md#account-chat-scope).

| ID | Khả năng | Quy tắc đề xuất |
| --- | --- | --- |
| FR-034 | Đăng ký và xác thực | Đăng ký, đăng nhập, đăng xuất và khôi phục mật khẩu. Hết phiên vẫn dùng được chế độ khách. Không tự chuyển dữ liệu khách vào tài khoản. |
| FR-035 | Hồ sơ cá nhân | Xem và sửa tên hiển thị, sở thích tùy chọn. Planner cho phép thay đổi lựa chọn từng chuyến. |
| FR-036 | Đồng bộ chuyến đi | Sau khi người dùng bật đồng bộ, ứng dụng gửi chuyến đã lưu qua API đến MySQL theo chủ sở hữu. Chọn riêng các chuyến cục bộ muốn nhập. Giữ ID ổn định, kiểm tra phiên bản và cô lập dữ liệu từng tài khoản. |
| FR-037 | Trợ lý AI | Hỏi đáp về POI trong catalog, đề xuất thay đổi lịch đang xem. Chỉ dùng ngữ cảnh cần thiết. Giữ nhãn ước lượng, báo thiếu dữ liệu. Mọi thay đổi đi qua draft, kiểm tra, xem lại và xác nhận. |

Cần duyệt phương thức xác thực, thời hạn phiên, chính sách lưu/xóa bản máy chủ, lịch sử chat và dữ liệu gửi nhà cung cấp trước khi mở dịch vụ. Không ghi mật khẩu, mã phiên, bài chat hoặc lịch vào log. AC-100 tiếp tục áp dụng cho dữ liệu hiện tại.

## Expected Must đã chốt — 08/12/2026

[PO-2026-12-08-01](decision-log.md#po-2026-12-08-01) chốt AC018/022/065/083: ngày địa phương/hôm nay–tương lai/1–3ngày; tổng nhóm nguyên VND trong giới hạn biểu diễn chính xác; biên giờ inclusive/ngoại lệ ngày ưu tiên; đọc phục hồi bản hợp lệ, giữ dữ liệu lỗi và chặn ghi đè. [AC](acceptance-criteria.md) là nguồn Given/When/Then duy nhất. Mô tả pending cũ về bốn nhánh này là lịch sử; còn5AC incomplete conditional và các phần PD/gates ngoài phạm vi vẫn mở. Không suy release PASS.


## Hướng hiện hành — điều chỉnh theo người dùng 07/12/2026

Áp dụng [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01) cho các phần giao diện/ngân sách dưới đây. Quyết định mới thay phần mô tả cũ mâu thuẫn đúng phạm vi này; không biến toàn bộ tài liệu hoặc kết quả kiểm thử cũ thành đã nghiệm thu.

- **Ngân sách đầu vào:** chỉ nhập tổng tiền cả nhóm. Không chọn cơ sở hoặc nhập theo người; số người chỉ dùng tính bình quân tham khảo và quantity chi phí. Đổi số người không tự nhân lại tổng nhóm.
- **Proposal/Timeline:** giữ nguồn Gemini/thuật toán và khoảng chi phí dự kiến. Không yêu cầu các khối cảnh báo giải thích lặp lại, danh sách nguồn hoặc nút Xem phạm vi và nguồn dự toán. Hệ thống vẫn lưu ledger/coverage/evidence, kiểm tra hard/unknown/error/stale, và giữ xác nhận xem lại khi có soft result. Không mặc định giá thiếu là0 hoặc dữ liệu estimated là verified.
- **POI Detail:** giá → giờ tham quan → giới thiệu đầy đủ → các đề mục câu chuyện động. Không hiển thị nhãn bản nháp, khối địa chỉ riêng, mục lục, danh sách nguồn cuối bài, nút Về đầu trang hoặc Thông tin bổ sung và bản quyền ảnh. Dữ liệu draft/địa chỉ/nguồn/quyền ảnh vẫn được lưu; không coi ẩn nhãn là đã xác minh. Không yêu cầu xóa đoạn vị trí trong câu chuyện.
- Chỉ là thay đổi yêu cầu nêu trên; các pending/gates, dữ liệu cần xác minh và kiểm thử native còn mở giữ nguyên. Các đoạn mô tả cũ chưa được sửa ở phụ lục/lịch sử phải đọc theo phạm vi override này.



Phụ lục chi tiết của [PRD business specification approved](prd.md), không phải Feature Map thứ hai. FEAT IDs/MoSCoW theo [M03 §0.6](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed); nguồn BR-01..10 tại [Approved Scope §3](week-03-mvp-scope.md). Tất cả32FR dưới đây **APPROVED BUSINESS SPECIFICATION** theo [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03), không là quyền code hoặc trạng thái implementation/verification DONE.

FR-001..032 là namespace PRD mới để Task05 liên kết US/AC, không đổi các mã FR lịch sử trong research. Deferred FEAT-15/20 không có FR triển khai ở release này. Should/Could là đặc tả có điều kiện; Could phải được PO xác nhận sau core. Yêu cầu safety core không được bỏ chỉ vì enhancement Should (budget warning/travel claim) chưa triển khai.

**Đọc chung:** actor chính là người dùng guest/PER-01; backend/validator thực thi logic theo role, không tự thêm auth. Logical input/output mô tả nghiệp vụ, không chốt API/database/schema. Flow dưới là PRD-level, chưa là US hoặc AC Given/When/Then. Tên/copy lỗi cuối chờ M03/M08 review, không tự tạo taxonomy từ copy. Verification là phương pháp dự kiến, mọi tests mới NOT RUN.


**Finalization v0.2:** [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02) chốt phương án A: initial budget soft-only hiển thị proposal tại Timeline; explicit acknowledgment riêng, đúng proposal/validation hiện hành trước chấp nhận/lưu; không Save-as-ack, không draft giả, không ghi đè ngầm current/record. Hard/error/unknown required vẫn chặn; no-soft giữ Timeline → manual Save. Draft vẫn dùng check/draft/revision như P04. Lifecycle/identity/contract cụ thể PENDING M03/M09 review. 32 Description/Expected Outcome được viết riêng; IDs, Feature Mapping và priority không đổi.

## Smart Discovery

<a id="fr-001"></a>

### FR-001 — Xem catalog và chi tiết có nguồn

- **Feature ID:** [FEAT-02](../design/m03-ux-flow-screen-specification.md#feat-02).
- **Requirement Name:** Xem catalog và chi tiết có nguồn.
- **Description:** Catalog và Detail liên kết đúng ID gốc; hiển thị giá, giờ, giới thiệu dài và các đề mục câu chuyện từ editorial data. Provenance/quyền dùng/trạng thái draft vẫn lưu trong dữ liệu nhưng không bắt buộc phơi thành khối trên trang chi tiết.
- **User Goal:** Hiểu căn cứ trước khi chọn chuyến.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Catalog release có version/quyền dùng được xác minh cho case phát hành.
- **Main Flow:** 1) Mở Khám phá; 2) chọn POI; 3) xem tên/khu vực, giá, giờ, giới thiệu chia đoạn và câu chuyện đánh số theo dữ liệu; 4) mở Planner không tự thêm POI vào current. Không có mục lục, khối địa chỉ riêng, khối nguồn cuối bài hoặc nút về đầu trang.
- **Alternative Flow:** Giá verified bằng0 hiện Free; giá/giờ estimated giữ nhãn ước tính hoặc khung giờ tham quan dự kiến; thiếu dữ liệu hiện chưa có, ảnh lỗi dùng placeholder. Ẩn nhãn draft không nâng dữ liệu thành verified.
- **Exception Flow:** Catalog/nguồn chưa đủ release: không gắn verified hoặc bịa thông tin; thông báo chưa tải/không đủ dữ liệu và cho thử lại.
- **Business Rules:** BR-03/10; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Danh sách và Detail cùng POI ID/version; bài dài không gửi vào Gemini; không mất nguồn/địa chỉ/draft trong dữ liệu dù UI không có các khối đó.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Nguồn catalog và quyền dùng; Planner nhận ý định người dùng, không nhận mutation ngầm từ Explore. **Prerequisites hiện thực đề xuất:** Không có FR prerequisite; vẫn cần logical contracts và pending inputs tương ứng. **Pending/gates:** PD-01; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-01/05/09. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [explore](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644), [detail](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [detailSea](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-712); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Đối chiếu từng item và detail với manifest version/source/license; thử thiếu giá/giờ/ảnh, POI không thuộc catalog; xác nhận không mutate itinerary.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-002"></a>

### FR-002 — Tìm và lọc trong catalog

- **Feature ID:** [FEAT-03](../design/m03-ux-flow-screen-specification.md#feat-03).
- **Requirement Name:** Tìm và lọc trong catalog.
- **Description:** Cho tìm theo tên và lọc khu vực/loại trong catalog kiểm soát khi Should được triển khai; thể hiện query, filter đang áp dụng và thao tác reset.
- **User Goal:** Giảm công sàng lọc địa điểm.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should đã được đưa vào kế hoạch theo dữ liệu/capacity/QA; catalog đọc được.
- **Main Flow:** 1) Nhập từ khóa tên; 2) chọn khu vực/loại có trong dataset; 3) hiển thị kết quả thỏa điều kiện và bộ lọc đang áp dụng; 4) mở detail hoặc reset.
- **Alternative Flow:** Không có kết quả: hiển thị no-results khác danh sách chưa có dữ liệu; cho bỏ bộ lọc/sửa từ khóa.
- **Exception Flow:** Lỗi dữ liệu: giữ query/filter để thử lại; không query live provider/geocoding thay thế ngầm.
- **Business Rules:** BR-03; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Kết quả khớp bộ điều kiện và expected catalog; no-results có đường sửa/reset, không bịa POI hoặc gọi search ngoài ngầm.
- **Priority:** Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Sử dụng catalog/criteria; mở detail không là prerequisite generation. **Prerequisites hiện thực đề xuất:** [FR-001](#fr-001). **Pending/gates:** PD-01/05; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-01/07; giả thuyết giải pháp. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [explore](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Seed catalog có expected set cho query/filter/combination/reset; kiểm detail giữ đúng POI ID.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-003"></a>

### FR-003 — Gợi ý khám phá theo tag sở thích

- **Feature ID:** [FEAT-04](../design/m03-ux-flow-screen-specification.md#feat-04).
- **Requirement Name:** Gợi ý khám phá theo tag sở thích.
- **Description:** Xếp gợi ý khám phá theo tag sở thích do người dùng chọn rõ ràng và giải thích bằng tag có nguồn; không xây hồ sơ sở thích ngầm.
- **User Goal:** Nhìn thấy lý do gợi ý phù hợp nhu cầu.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should đủ điều kiện; người dùng đã chọn tag rõ ràng và catalog có tag được kiểm.
- **Main Flow:** 1) Dùng lựa chọn tường minh để sắp danh sách POI liên quan; 2) nêu căn cứ tag; 3) mở detail; 4) không ghi lựa chọn vào lịch hiện hành.
- **Alternative Flow:** Chưa chọn sở thích: xem catalog không cá nhân hóa; tag không có kết quả: nêu thiếu lựa chọn, cho đổi/xóa lựa chọn.
- **Exception Flow:** Tag thiếu/sai nguồn: không khẳng định recommendation phù hợp hoặc suy hồ sơ ngầm.
- **Business Rules:** BR-01/03; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** POI được gợi ý và lý do khớp tag đã chọn; bỏ lựa chọn thì không còn claim cá nhân hóa; không thay itinerary khi mở gợi ý.
- **Priority:** Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Tag tường minh và relevance evidence; recommendation không là dependency core. **Prerequisites hiện thực đề xuất:** [FR-001](#fr-001), [FR-002](#fr-002). **Pending/gates:** PD-01/06; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-01; PER-01; giải pháp giả định. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [explore](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644), [detail](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** So sánh bộ kết quả với tag có nguồn; input rỗng không có preference mặc định; người review đánh giá relevance, không tự hứa uplift.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-004"></a>

### FR-004 — Lọc giá POI có đơn vị rõ

- **Feature ID:** [FEAT-05](../design/m03-ux-flow-screen-specification.md#feat-05).
- **Requirement Name:** Lọc giá POI có đơn vị rõ.
- **Description:** Nếu Could được xác nhận, cho lọc POI bằng giá đã biết có cùng đơn vị/coverage; phân biệt range, known zero và unknown, không suy tổng chuyến từ vé một POI.
- **User Goal:** Tránh hiểu sai khả năng chi trả.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Could được PO xác nhận sau core; có giá/coverage/units phù hợp để so sánh.
- **Main Flow:** 1) Chọn điều kiện giá được hỗ trợ; 2) so sánh trên cùng đơn vị/coverage; 3) hiển thị POI phù hợp và giá range/nguồn; 4) người dùng biết đây không phải tổng tiền cả chuyến.
- **Alternative Flow:** Giá unknown hiện riêng theo representation được review, không tự tính 0 hoặc gắn nhãn rẻ.
- **Exception Flow:** Không đủ unit/range: không thực hiện phép lọc sai hoặc khẳng định within-budget; giữ điều kiện để sửa.
- **Business Rules:** BR-02/03/06; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Kết quả lọc không so chéo tổng nhóm/giá người hoặc coi unknown là 0; giá và giới hạn được hiển thị cùng POI.
- **Priority:** Could; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Unit/cost semantics của ledger, không đòi toàn bộ trip planner để lọc một POI. **Prerequisites hiện thực đề xuất:** [FR-001](#fr-001), [FR-013](#fr-013). **Pending/gates:** PD-01/03/07; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-03/09; giải pháp giả định. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [explore](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Bộ expected known-zero/unknown/range/per-person/per-group; kiểm không so giá vé với toàn bộ ngân sách chuyến.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

## AI Trip Planner

<a id="fr-005"></a>

### FR-005 — Nhập và kiểm tra nhu cầu chuyến đi

- **Feature ID:** [FEAT-01](../design/m03-ux-flow-screen-specification.md#feat-01).
- **Requirement Name:** Nhập và kiểm tra nhu cầu chuyến đi.
- **Description:** Thu nhận và kiểm năm trường bắt buộc cùng optional tường minh, giới hạn Đà Nẵng–Hội An, 1–3 ngày, 1–10 người và VND nguyên dương trước khi gửi generation.
- **User Goal:** Khai báo ràng buộc một lần.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Người dùng guest mở SC-01.
- **Main Flow:** 1) Nhập khu vực, ngày đi, số ngày, số người, ngân sách; 2) chỉ nhận vùng Đà Nẵng–Hội An, days1/2/3, people1–10, VND nguyên>0; 3) optional sở thích/phương tiện/điểm xuất phát chỉ ghi nếu chọn; 4) chỉ gửi khi đủ và hợp lệ.
- **Alternative Flow:** Sửa trường lỗi tại chỗ, giữ các trường khác; optional rỗng không trở thành giá trị mặc định.
- **Exception Flow:** Thiếu/sai định dạng/ngoài phạm vi: có thông báo chữ gắn trường, không gửi generation; ngày/bounds chưa chốt không tự đặt rule mới.
- **Business Rules:** BR-01/02; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Chỉ input đủ/hợp lệ theo policy được gửi; input lỗi bị chặn và báo chữ đúng trường, dữ liệu khác được giữ, optional rỗng không bị gán ngầm.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Ràng buộc đầu vào và policy dữ liệu; generation là bên tiêu thụ input, không prerequisite nhập liệu. **Prerequisites hiện thực đề xuất:** Không có FR prerequisite; vẫn cần logical contracts và pending inputs tương ứng. **Pending/gates:** PD-05; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-02/03; D02/D11/D12. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [input](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [inputPerson](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1064), [inputError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1156); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Boundary 1/3days và 1/10people; ngoài phạm vi, rỗng, VND0/âm/thập phân; optional rỗng; ngày/bounds theo PD-05 trước khi khóa test.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-006"></a>

### FR-006 — Nhập tổng ngân sách nhóm và xem bình quân

- **Feature ID:** [FEAT-01](../design/m03-ux-flow-screen-specification.md#feat-01).
- **Requirement Name:** Nhập tổng ngân sách nhóm và xem bình quân.
- **Description:** Số tiền mới nhập luôn là tổng nhóm nguyên VND. Không có control chuyển cơ sở ngân sách. Bình quân mỗi người chỉ là giá trị tham khảo dẫn xuất.
- **User Goal:** Ngân sách không đổi ngoài ý muốn.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Form có số người hợp lệ và giá trị ngân sách mới do người dùng nhập.
- **Main Flow:** 1) Nhập tổng ngân sách cả nhóm; 2) kiểm tra tiền nguyên dương/an toàn; 3) hiển thị bình quân = tổng nhóm / số người, có nhãn xấp xỉ khi làm tròn; 4) gửi tổng nhóm vào lập lịch, không nhân lại số người.
- **Alternative Flow:** Đổi số người chỉ cập nhật bình quân và quantity dự toán, không thay tổng ngân sách đã nhập. Bản nháp cũ theo người phải giữ tổng nhóm tương đương khi được đọc; không tự sửa record đã lưu.
- **Exception Flow:** Input không biểu diễn an toàn hoặc không hợp lệ: báo lỗi, không tính tổng bằng số làm tròn; không dùng display/person để tính ngược.
- **Business Rules:** BR-02; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Tổng nhóm đúng số tiền người dùng nhập, không drift khi đổi số người; giá bình quân không dùng tính ngược tổng.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Số người và giá trị mới người dùng nhập; switching basis khác sửa people. **Prerequisites hiện thực đề xuất:** [FR-005](#fr-005). **Pending/gates:** PD-03/05; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-02/03; D02/D11/D12. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [input](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [inputPerson](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1064); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Nhập tổng4triệu/2người được tổng4triệu, bình quân2triệu; đổi4người vẫn tổng4triệu, bình quân1triệu; chia lẻ/nhập mới/tiền không an toàn và bản nháp cũ giữ tổng.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** Điều chỉnh nghiệp vụ theo [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); không là xác nhận implementation/native/release PASS.

<a id="fr-007"></a>

### FR-007 — Tạo lịch bằng AI thật qua backend

- **Feature ID:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06).
- **Requirement Name:** Tạo lịch bằng AI thật qua backend.
- **Description:** Gọi AI thật qua NestJS bằng constraints và shortlist POI kiểm soát, rồi kiểm đầu ra độc lập. Kết quả initial generation có budget soft-only được trình bày như proposal trên Timeline để review/ack riêng trước chấp nhận hoặc lưu; không ghi đè current/saved record ngầm.
- **User Goal:** Có lịch khởi đầu có căn cứ để xem và chỉnh.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Input hợp lệ; backend/provider/dataset và required validators đủ điều kiện; G1–G5.
- **Main Flow:** 1) Gửi constraints tới NestJS; 2) chọn POI shortlist kiểm soát, gọi model thật; 3) independent validation schema/whitelist/input/time/opening/budget; 4) hard/error/unknown required chặn theo policy; 5) nếu chỉ budget soft, hiển thị proposal tại Timeline với estimate/budget/warnings/coverage; 6) người dùng review rồi explicit ack riêng đúng proposal/validation trước chấp nhận/lưu; 7) không-soft giữ Timeline → manual Save, không ép mọi generation qua draft batch-confirm.
- **Alternative Flow:** Người dùng có thể quay lại chỉnh sửa hoặc tạo lại lịch. Proposal soft chưa được chấp nhận không tự ghi đè current/record; khi data/validation thay đổi, ack cũ vô hiệu. Lifecycle và intent chỉnh proposal chờ M03/M09 review, không tự gán current=proposal để tái sử dụng editor.
- **Exception Flow:** Malformed/output ngoài whitelist/provider lỗi/unknown required: không publish là lịch hợp lệ và không ghi đè current; phục hồi FR-008. Budget soft đủ dữ liệu không bị giả thành hard.
- **Business Rules:** BR-01/03/04/05/06/08/10; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Output sai/hard/error/unknown required không được công bố như lịch đạt. Soft-only đủ dữ liệu hiện là proposal có dự toán/cảnh báo/coverage; chỉ tiếp tục chấp nhận/lưu khi acknowledgment còn hợp lệ và có user intent riêng; no-soft giữ luồng Timeline → manual Save.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Phối hợp recovery, presentation, required checks, ledger và acknowledgment khi soft; không yêu cầu user tạo draft giả. **Prerequisites hiện thực đề xuất:** [FR-005](#fr-005), [FR-006](#fr-006), [FR-008](#fr-008), [FR-012](#fr-012), [FR-014](#fr-014), [FR-018](#fr-018), [FR-019](#fr-019). **Pending/gates:** PD-01/02/03/04/05/09; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-02/04/07; D03/D05; Task03 PO. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01); [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [generation](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1233), [generationError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1260), [generationUnknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1284), [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Evidence một request thật server-side và output/catalog version; kết quả model và validator chấm riêng; unknown/invalid không được promoted; không dùng mock cho G2.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-008"></a>

### FR-008 — Phục hồi generation và xử lý kết quả muộn

- **Feature ID:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06).
- **Requirement Name:** Phục hồi generation và xử lý kết quả muộn.
- **Description:** Quản lý loading, lỗi, unknown, retry có giới hạn và response identity của một ý định generation; quay lại form giữ input và không để kết quả muộn điều hướng/ghi đè dữ liệu.
- **User Goal:** Không mất dữ liệu hoặc bị kết quả cũ kéo sang màn khác.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Có request generation hoặc yêu cầu tạo lại do người dùng.
- **Main Flow:** 1) Hiển thị loading/busy; 2) phân biệt error/unknown với success; 3) tối đa 1 retry tự động có kiểm soát cho lỗi tạm thời; 4) cho thử lại thủ công hoặc về form giữ input; 5) chỉ response đúng request/input phiên đang hoạt động mới được xem xét.
- **Alternative Flow:** Hủy/quay form giữ input; response về sau không tự điều hướng/apply. Cách phục hồi generation unknown ngoài policy đã duyệt giữ PD-05.
- **Exception Flow:** Timeout/429/offline: giữ dữ liệu; không retry vô hạn/đổi paid provider/silent mock. Retry cap tính theo logical generation request, cơ chế cụ thể pending.
- **Business Rules:** BR-04/08/10; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Không quá một auto-retry cho lỗi tạm thời theo logical request; lỗi/quota không kích hoạt paid hoặc silent mock; response không còn hiện hành không cập nhật proposal/current hoặc tái dùng acknowledgment cũ.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Logical request/input/proposal/validation identity; producer generation và recovery trao đổi hai chiều ở runtime, không là dependency build vòng. **Prerequisites hiện thực đề xuất:** Không có FR prerequisite; vẫn cần logical contracts và pending inputs tương ứng. **Pending/gates:** PD-02/09; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-02/04/07; D03/D05; Task03 PO. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01); [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [generation](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1233), [generationError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1260), [generationUnknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1284); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Fault injection timeout/429/double-submit/cancel+late result; đếm auto retries≤ 1, user retry tạo intent rõ; kiểm current không đổi khi lỗi.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-009"></a>

### FR-009 — Cá nhân hóa lịch bằng sở thích đã chọn

- **Feature ID:** [FEAT-07](../design/m03-ux-flow-screen-specification.md#feat-07).
- **Requirement Name:** Cá nhân hóa lịch bằng sở thích đã chọn.
- **Description:** Khi Should ưu tiên cao đủ điều kiện, dùng sở thích optional đã chọn để chọn POI/tag và giải thích ảnh hưởng trong lịch; không hạ constraints hay safety để đạt personalization.
- **User Goal:** Lịch phản ánh nhu cầu thay vì mẫu chung.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should ưu tiên cao đủ dữ liệu/tag/QA; người dùng chọn sở thích optional.
- **Main Flow:** 1) Truyền lựa chọn tường minh vào planning; 2) chọn POI phù hợp tag trong whitelist; 3) giải thích ảnh hưởng của lựa chọn; 4) giữ constraints/checks core.
- **Alternative Flow:** Optional rỗng không suy sở thích; thiếu POI phù hợp: nêu giới hạn, không gán thích ngầm hoặc bịa POI.
- **Exception Flow:** Output giải thích không khớp POI/tag: không nhận là grounded personalization; lỗi cần review theo AI rubric, không bỏ qua safety checks.
- **Business Rules:** BR-01/03/04; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Lựa chọn/tag/giải thích có thể đối chiếu với input và catalog; optional rỗng không thành sở thích mặc định; không đủ lựa chọn được nêu rõ thay vì bịa POI.
- **Priority:** Should — ưu tiên cao trong Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Dùng core generation và catalog tags; không bypass required validators. **Prerequisites hiện thực đề xuất:** [FR-007](#fr-007). **Pending/gates:** PD-01/06; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-01/02; D11 optional; tác động chưa đo. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [input](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Cặp input cùng constraints khác preference, kiểm tag/whitelist và giải thích; M08 relevance rubric trước chạy; safety không đánh đổi cho fit.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-010"></a>

### FR-010 — Sắp lịch có kiểm tra ràng buộc

- **Feature ID:** [FEAT-08](../design/m03-ux-flow-screen-specification.md#feat-08).
- **Requirement Name:** Sắp lịch có kiểm tra ràng buộc.
- **Description:** Khi triển khai Should, sắp các hoạt động theo ngày, thời gian, ngân sách và mode đã chọn nếu có, rồi kiểm bằng logic độc lập; không cam kết nghiệm tối ưu toàn cục.
- **User Goal:** Giảm lịch không thể thực hiện.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should đủ coverage; input và POI/time/cost data hợp lệ.
- **Main Flow:** 1) Dùng thời gian/ngân sách và phương tiện đã chọn nếu có; 2) đề xuất phân bố hoạt động theo ngày; 3) validator kiểm ràng buộc; 4) công bố đúng phạm vi đã kiểm.
- **Alternative Flow:** Không có mode/ETA: không mặc định; nêu chưa kiểm chặng và không full-feasibility claim. Không có nghiệm hợp lệ: không bịa lịch đạt.
- **Exception Flow:** Có overlap/ngoài giờ/required cost unknown: block theo check; không đổi budget hoặc giảm constraints ngầm.
- **Business Rules:** BR-01/04/05/06; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Lịch được công bố không vi phạm required checks; thiếu mode/chặng không có ETA ngầm hoặc full-feasibility claim; không có nghiệm thì không nới constraints âm thầm.
- **Priority:** Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Dùng core generation/checks, checker chặng là tích hợp có điều kiện để full claim. **Prerequisites hiện thực đề xuất:** [FR-007](#fr-007), [FR-018](#fr-018). **Pending/gates:** PD-01/05; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-02/03/08. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [input](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** So output với expected constraint set; không yêu cầu optimum toàn cục; kiểm missingmode và không thể xếp lịch không giả success.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-011"></a>

### FR-011 — Kiểm tra thời gian di chuyển khi đủ điều kiện

- **Feature ID:** [FEAT-19](../design/m03-ux-flow-screen-specification.md#feat-19).
- **Requirement Name:** Kiểm tra thời gian di chuyển khi đủ điều kiện.
- **Description:** Kiểm đủ khoảng chuyển điểm theo mode tường minh và dữ liệu chặng có nguồn khi Should được triển khai; kết quả là điều kiện cho claim kiểm tính khả thi đầy đủ.
- **User Goal:** Biết lịch đã được kiểm chuyển điểm đến đâu.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should ưu tiên cao; có mode do người dùng chọn và dữ liệu chặng có nguồn, coverage/version được review.
- **Main Flow:** 1) Xác định chặng giữa hai hoạt động; 2) kiểm khoảng trống với thời gian có căn cứ theo mode; 3) hiển thị phạm vi/kết quả; 4) chỉ full-feasibility claim khi chặng và required checks đủ.
- **Alternative Flow:** Thiếu mode/chặng: nêu chưa kiểm, không ETA mặc định. Applicability/representation kết quả và taxonomy lỗi chặng PD-05; không tự gán severity mới.
- **Exception Flow:** Dữ liệu chặng lỗi/không phù hợp mode: không PASS check hoặc dùng external map link làm bằng chứng; unknown nếu check đó required cho claim.
- **Business Rules:** BR-01/04/05; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Chặng và khoảng trống thời gian được đối chiếu theo contract; thiếu mode/nguồn nêu chưa kiểm, không được full claim; kết quả không bị thay bằng việc mở link map.
- **Priority:** Should — ưu tiên cao trong Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Nguồn chặng/mode và contract applicability; core validator gọi extension khi có điều kiện, không biến Should thành Must toàn cục. **Prerequisites hiện thực đề xuất:** [FR-018](#fr-018). **Pending/gates:** PD-01/05; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-08/09. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Chặng đủ/thừa/thiếu thời gian, mode khác/rỗng, source missing; xác nhận claim không vượt coverage; biên chuyển chặng theo contract được duyệt.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-012"></a>

### FR-012 — Trình bày Timeline và căn cứ kiểm tra

- **Feature ID:** [FEAT-09](../design/m03-ux-flow-screen-specification.md#feat-09).
- **Requirement Name:** Trình bày Timeline và căn cứ kiểm tra.
- **Description:** Hiển thị Timeline, ngân sách đầu vào, dự toán và phạm vi kiểm tra đúng trạng thái. Với initial budget soft-only, phân biệt proposal đang chờ review/ack với current và saved trip, cho quay lại chỉnh sửa/tạo lại.
- **User Goal:** Hiểu căn cứ trước hành động.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Có kết quả được công bố hoặc check result cho draft.
- **Main Flow:** 1) Hiển thị ngày/hoạt động/giờ và ngân sách đầu vào tách dự toán; 2) giữ nguồn tạo Gemini/thuật toán và trạng thái proposal; 3) soft cần xác nhận đã xem lại lịch/chi phí riêng trước nhận/lưu; 4) cho quay lại chỉnh/tạo lại; 5) current/saved chỉ đổi sau intent và guard hợp lệ. Không có các banner cảnh báo/nguồn dự toán mở rộng đã bỏ.
- **Alternative Flow:** Mock/test vẫn nhãn mẫu; kết quả AI thật không bị gọi verified toàn diện chỉ vì JSON hợp lệ.
- **Exception Flow:** Check error/unknown/stale không thành success; nếu bắt buộc thiếu thì không có đường apply bypass.
- **Business Rules:** BR-04/05/06/08; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Đúng ngày/hoạt động, nguồn tạo và trạng thái proposal; khoảng dự toán vẫn là dự kiến. Không nhầm proposal với current, không coi ẩn banner là bỏ kiểm tra.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Nhận kết quả generation/validation/cost và user intent; trình bày proposal không đồng nghĩa sửa current. **Prerequisites hiện thực đề xuất:** [FR-014](#fr-014), [FR-018](#fr-018). **Pending/gates:** PD-05/09; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-08/09; D06/D09; Task03. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01); [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [updated](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1795), [reopened](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541), [checking](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1768), [hard](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780), [stale](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1338), [checkError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1369); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Đối chiếu text/coverage với actual check results/dataset version; kiểm thiếu chặng/unknown không full claim; không hiển thị ký hiệu kỹ thuật như tên màn.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

## Smart Budget

<a id="fr-013"></a>

### FR-013 — Lập ledger hoạt động và chặng

- **Feature ID:** [FEAT-12](../design/m03-ux-flow-screen-specification.md#feat-12).
- **Requirement Name:** Lập ledger hoạt động và chặng.
- **Description:** Lập ledger chi phí ăn uống, nội vùng và vé theo activity/chặng/ngày, đơn vị và quantity; giá có nguồn, range hoặc trạng thái known-zero/unknown/not-applicable rõ ràng.
- **User Goal:** Giải thích được từng khoản dự toán.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Có POI/activity/chặng và dữ liệu giá có quyền dùng/units.
- **Main Flow:** 1) Ghi khoản ăn/nội vùng/vé theo nguồn, đơn vị, quantity và range; 2) phân biệt per-group/per-person; 3) knownzero có bằng chứng, unknown riêng, not-applicable có lý do; 4) tham chiếu khoản đúng ngày/hoạt động/chặng.
- **Alternative Flow:** Khoản unknown không góp0; hiển thị phần đã biết và khoản required còn thiếu. Các trường dữ liệu đề xuất không tự là schema approved.
- **Exception Flow:** Units/coverage/source sai hoặc thiếu: không tạo aggregate như đầy đủ; required missing dẫn unknown. Không nhân khoản nhóm hai lần.
- **Business Rules:** BR-03/06; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Mỗi khoản đối chiếu được nguồn/đơn vị, không nhân trùng khoản nhóm; required missing được giữ trong kết quả thiếu dữ liệu, không được cộng như 0.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Ledger logical contract và dữ liệu nguồn; API/generation là khách sử dụng kết quả, không prerequisite xây estimator. **Prerequisites hiện thực đề xuất:** Không có FR prerequisite; vẫn cần logical contracts và pending inputs tương ứng. **Pending/gates:** PD-01/03; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-03/09; PO-20/11 coverage; Task03. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [detail](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Bộ expected ledger do người kiểm: knownzero/unknown/N-A/range/group/person; kiểm không dùng input budget làm cost.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-014"></a>

### FR-014 — Tính dự toán tổng và kết luận ngân sách

- **Feature ID:** [FEAT-10](../design/m03-ux-flow-screen-specification.md#feat-10).
- **Requirement Name:** Tính dự toán tổng và kết luận ngân sách.
- **Description:** Tổng hợp low/high cùng coverage từ ledger, tách khỏi input budget và phân loại within/over/at-risk theo P03; budget soft chỉ khi đủ required costs, required unknown chặn xác nhận.
- **User Goal:** Hiểu tiền dự kiến và mức chắc chắn.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Có ledger/input tổng nhóm và coverage policy.
- **Main Flow:** 1) Cộng cùng đơn vị thành low/high nhóm khi required costs đủ; 2) so budget: high<=budget trong range, low>budget vượt, low<=budget<high nguycơ; 3) hiện tổng/range/coverage và input budget riêng; 4) budget over/risk là soft đủ data, không tự đổi tiền.
- **Alternative Flow:** Required cost unknown: known subtotal khác total đủ, không báo within-budget; checkunknown chặn confirm. Display warning tối thiểu là safety core theo P03, dù FEAT-13Should enhancement chưa làm.
- **Exception Flow:** Low/high không hợp lệ/cộng sai/đơn vị không khớp: không kết luận đạt, đưa lỗi để phục hồi dữ liệu.
- **Business Rules:** BR-02/05/06/08; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Tổng/range và ba nhánh so ngân sách khớp expected ledger; thiếu required cost không có total đầy đủ/within-budget giả. Budget soft trên initial proposal phải qua review/ack theo quyết định mới trước chấp nhận/lưu.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Canonical group budget và ledger; warning/validator dùng phân loại, không phải prerequisite của phép cộng/so sánh. **Prerequisites hiện thực đề xuất:** [FR-006](#fr-006), [FR-013](#fr-013). **Pending/gates:** PD-03/09; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-03; Task03 budget direction. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01); [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780), [soft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Expected ledger và ba biên high==budget, low==budget<high, low>budget; missing1required không0; đơn vị nhóm/người đúng.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-015"></a>

### FR-015 — Phân bố dự toán theo ngày

- **Feature ID:** [FEAT-11](../design/m03-ux-flow-screen-specification.md#feat-11).
- **Requirement Name:** Phân bố dự toán theo ngày.
- **Description:** Khi Should được triển khai, dẫn xuất dự toán từng ngày từ cùng ledger hoạt động/chặng và trình bày phần đã biết/unknown; không dùng ngân sách chia số ngày làm dự toán.
- **User Goal:** Nhận biết ngày tốn kém để cân nhắc sửa.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should được triển khai; ledger gắn ngày và aggregate.
- **Main Flow:** 1) Tổng low/high theo ngày từ ledger; 2) hiển thị unknown theo ngày; 3) đối chiếu tổng toàn chuyến; 4) xem chi tiết hoạt động/chặng.
- **Alternative Flow:** Ngày có unknown required không hiển thị tổng đủ; không lấy input budget chia số ngày hoặc lập spendingcap mới.
- **Exception Flow:** Khoản gắn nhiều ngày/đếm trùng: báo inconsistency, không bịa phân bổ.
- **Business Rules:** BR-06; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Tổng ngày khớp toàn chuyến trên cùng ledger và không lặp khoản chặng; ngày thiếu required cost vẫn hiện unknown, không biến thành daily spending cap.
- **Priority:** Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Ledger cùng nguồn aggregate; không yêu cầu warning trước khi tính tổng ngày. **Prerequisites hiện thực đề xuất:** [FR-013](#fr-013), [FR-014](#fr-014). **Pending/gates:** PD-03; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-03; giả thuyết trình bày. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Ledger nhiều ngày có expected group sums; tổng ngày reconciles toàn chuyến, unknown không mất và không duplicate chặng.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-016"></a>

### FR-016 — Phân loại ngân sách nội bộ, không yêu cầu khối cảnh báo mở rộng

- **Feature ID:** [FEAT-13](../design/m03-ux-flow-screen-specification.md#feat-13).
- **Requirement Name:** Phân loại ngân sách nội bộ, không yêu cầu khối cảnh báo mở rộng.
- **Description:** Theo hướng hiện hành, không triển khai các khối warning/nguồn dự toán mở rộng trên Proposal/Timeline. Giữ phân loại ngân sách, ledger và guard nội bộ.
- **User Goal:** Cân nhắc vượt tiền có chủ đích.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should ưu tiên cao đủ data/capacity/QA; budget classification core đã chạy.
- **Main Flow:** 1) Tính khoảng dự toán theo ledger; 2) giữ kết luận budget trong kết quả kiểm tra; 3) trình bày khoảng chi phí dự kiến gọn; 4) giữ bước xác nhận xem lại và nhận/lưu riêng theo FR-019/020/023.
- **Alternative Flow:** Không có nút Xem phạm vi và nguồn dự toán hoặc danh sách cảnh báo lặp lại. Không thay kiểm tra bằng việc ẩn UI.
- **Exception Flow:** Required price unknown không trở thành soft; state hard/error/unknown/stale khác vẫn chặn dù người dùng chấp nhận vượt tiền.
- **Business Rules:** BR-05/06/08; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Giao diện gọn; budget classification và required blockers vẫn tác động đúng điều kiện nhận/lưu/confirm.
- **Priority:** Should — ưu tiên cao trong Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Budget classification và guard/ack có sẵn; enhancement không thay safety core. **Prerequisites hiện thực đề xuất:** [FR-014](#fr-014), [FR-018](#fr-018), [FR-019](#fr-019). **Pending/gates:** PD-03/04/09; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-03; policy mới. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01); [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [soft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Kiểm over/at-risk/within/unknown trong kết quả hệ thống; màn hình không có các khối/nút đã bỏ; hard/unknown/error/stale không vượt guard.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** UI enhancement cũ được thay thế theo [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); không đóng data/QA gates.

## Adaptive Itinerary

<a id="fr-017"></a>

### FR-017 — Chỉnh sửa nhiều tên và giờ trong draft

- **Feature ID:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14).
- **Requirement Name:** Chỉnh sửa nhiều tên và giờ trong draft.
- **Description:** Cho người dùng sửa nhiều name/start/end trong draft riêng, giữ poiId và current; thay đổi dữ liệu thực tăng revision và vô hiệu check/ack trước đó.
- **User Goal:** Tùy chỉnh mà không phá lịch hiện hành.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Có current và người dùng chọn edit.
- **Main Flow:** 1) Tạo/tiếp tục draft riêng; 2) sửa name/start/end nhiều hoạt động; 3) tăng revision khi dữ liệu thực đổi, vô hiệu check/ack cũ; 4) giữ poiId/tên POI gốc; 5) chuyển kiểm tra/review.
- **Alternative Flow:** Sửa tiếp chỉ điều hướng giữ draft/revision nếu không đổi data; đổi tên không đồng nghĩa thay địa điểm/giá vé.
- **Exception Flow:** Input edit lỗi hoặc đổi ngoài scope: không mutate current; hiển thị lỗi hoặc chặn thao tác chưa duyệt.
- **Business Rules:** BR-07/08; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Diff chỉ gồm các thay đổi được phép, current/saved record còn nguyên trước confirm; no-op hoặc chỉ Sửa tiếp không tự tăng revision; đổi name không thay POI gốc.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Current hoặc ngữ cảnh chỉnh sửa được duyệt, draft contract; validation là cộng tác runtime, không prerequisite tạo bản nháp riêng. **Prerequisites hiện thực đề xuất:** Không có FR prerequisite; vẫn cần logical contracts và pending inputs tương ứng. **Pending/gates:** PD-04/05; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-02/08; D09/D13; PO-21/11. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [draft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1713), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [updated](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1795); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** So snapshot current trước/sau edit; multiplechanges, no-op, rename poi ID unchanged; revision/check/ack invalidation đúng.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-018"></a>

### FR-018 — Kiểm tra draft đúng revision và tập required checks

- **Feature ID:** [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17).
- **Requirement Name:** Kiểm tra draft đúng revision và tập required checks.
- **Description:** Kiểm schema/whitelist/input/ngày-giờ/overlap/opening/budget bằng logic độc lập và chỉ dùng kết quả còn đúng đối tượng/phiên bản. Draft gắn ID/revision; initial proposal gắn đúng proposal và validation hiện hành, representation chờ review.
- **User Goal:** Chỉ cân nhắc bản đã kiểm đúng dữ liệu.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Draft có ID/revision hiện hành; input/dataset policy xác định.
- **Main Flow:** 1) Kiểm required schema/whitelist/input/date-time/overlap/opening/budget; 2) gắn kết quả với đúng đối tượng hiện hành: proposal/validation hoặc draft/revision; 3) hard/unknown theo policy; 4) data/check đổi làm kết quả/ack cũ mất hiệu lực; 5) kết quả ready/soft-only không tự apply, publish-overwrite hoặc save.
- **Alternative Flow:** Chặng xử lý theo FR-011/claim; non-required chưa kiểm phải nêu rõ, không lách missing required. Check dùng cho generation có identity/input tương ứng, không ép tạo draft giả.
- **Exception Flow:** notChecked/checking/error/unknown/stale/hard chặn apply; response check cũ không thay check hiện hành; không gộp Generation Status với Check Status.
- **Business Rules:** BR-04/05/07/08; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Hard/error/unknown required/notChecked/checking hoặc kết quả hết hiệu lực không cho apply/accept/save proposal. Response check cũ không thay check hiện hành, trạng thái hợp lệ không tự áp dụng lịch.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Input/ledger/window semantics; draft hoặc proposal cấp identity theo ngữ cảnh; edit/Confirm là bên tiêu thụ validator, không prerequisite validator. **Prerequisites hiện thực đề xuất:** [FR-013](#fr-013), [FR-014](#fr-014), [FR-032](#fr-032). **Pending/gates:** PD-01/03/04/05/09; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-08; D09/D13; PO-21/11. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01); [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [checking](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1768), [hard](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780), [stale](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1338), [checkError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1369), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Deterministic tests invalidtime/overlap/closed/missingcost-hours/oldrevision/request mismatch; ready không tự apply; taxonomy/representation phải review trước hiện thực.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-019"></a>

### FR-019 — Xác nhận đã xem lại proposal/draft có soft result

- **Feature ID:** [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17).
- **Requirement Name:** Xác nhận đã xem lại proposal/draft có soft result.
- **Description:** Giữ acknowledgment riêng gắn đúng target/revision/check khi có soft result. Người dùng xác nhận đã xem lại lịch và chi phí dự kiến; không bắt đọc các banner/nguồn đã bỏ.
- **User Goal:** Review có chủ đích trước áp dụng.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Có kết quả validation/check hiện hành chỉ có soft và không blocker. Initial generation có proposal trên Timeline; draft có ID/revision ở luồng chỉnh sửa.
- **Main Flow:** 1) Hiển thị lịch và khoảng chi phí dự kiến; 2) người dùng chọn Tôi đã xem lại lịch trình và chi phí dự kiến; 3) kiểm ack đúng target/revision/validation hiện hành; 4) nhận/lưu/confirm bằng intent riêng. Không tự sinh ack khi nhấn Save.
- **Alternative Flow:** Không-soft không cần ack mới; no-soft initial giữ Timeline → manual Save. Với proposal soft, người dùng quay lại chỉnh sửa/tạo lại thay vì chấp nhận; data/validation đổi luôn invalidate ack.
- **Exception Flow:** Ack thiếu/khác proposal/check/revision hoặc validation đã đổi không cho accept/save/confirm; hard/error/unknown required/stale không được bypass. Lifecycle/identity/state representation vẫn PD-04/09 pending, không tự chốt schema.
- **Business Rules:** BR-05/08; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Ack không tự apply/save, không vượt hard/unknown/error/stale; data/check đổi làm ack cũ vô hiệu. Không yêu cầu UI cảnh báo mở rộng.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Kết quả soft hiện hành và đúng đối tượng; Confirm/Save sử dụng ack, không là prerequisite tạo ack. **Prerequisites hiện thực đề xuất:** [FR-018](#fr-018). **Pending/gates:** PD-04/09; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-08; D09/D13; PO-21/11. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01); [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [soft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Negative boundary tests cho cả proposal và draft: ack missing/wrong target/old validation, data đổi/recheck/late response/double press. Save không phát sinh ack ngầm; initial proposal không cần draft giả; no-soft không bị ép ack; mọi blocker vẫn chặn.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-020"></a>

### FR-020 — Review và atomic batch confirmation

- **Feature ID:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17).
- **Requirement Name:** Review và atomic batch confirmation.
- **Description:** Trong luồng chỉnh sửa draft, hiển thị diff/hệ quả và chỉ áp dụng atomic batch sau explicit Confirm và kiểm lại mọi guard tại boundary; không ép initial generation qua luồng này.
- **User Goal:** Người dùng quyết định đúng nhóm thay đổi.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Draft hiện hành; check đúng ID/revision; softack hợp lệ nếu có; không blocker.
- **Main Flow:** 1) Xem diff cũ/mới và hệ quả/chi phí/coverage; 2) bấm Confirm rõ ràng; 3) boundary kiểm lại mọi guard; 4) áp toàn bộ batch một lần vào current; 5) chỉ hiện updated sau thành công, save vẫn thủ công.
- **Alternative Flow:** Chọn Sửa tiếp giữ draft; Hủy/Từ chối theo FR-021. Confirm không phải automatic-save hoặc đồng ý mọi check chưa chạy.
- **Exception Flow:** Race sửa/recheck sau khi mở review, repeatedconfirm hoặc checkinvalid: không partialapply/ghi đè current; yêu cầu kiểm/review lại.
- **Business Rules:** BR-05/07/08/09; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Current chỉ thay đúng toàn bộ batch đã review một lần; không partial apply, không dùng check/ack cũ, không tự Save. Initial proposal sử dụng luồng Timeline riêng theo policy mới.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Draft/check/ack và snapshot current; storage nhận current sau đó, không là prerequisite atomic confirm. **Prerequisites hiện thực đề xuất:** [FR-017](#fr-017), [FR-018](#fr-018), [FR-019](#fr-019). **Pending/gates:** PD-04/05; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-02/08; D09/D13; PO-21/11.; PER-01; INS-08; D09/D13; PO-21/11. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [soft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402), [updated](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1795), [stale](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1338); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Snapshot trước/sau chứng minh all-or-none; direct reducer/service call guard; race ack/checkrevision và repeatedpress không applyhai lần.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-021"></a>

### FR-021 — Bỏ draft có xác nhận

- **Feature ID:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14).
- **Requirement Name:** Bỏ draft có xác nhận.
- **Description:** Khi Hủy draft hoặc Từ chối tại Review, hỏi xác nhận bỏ; chọn tiếp tục thì giữ draft, chọn bỏ thì loại trạng thái draft/check/ack mà không đổi current.
- **User Goal:** Hủy an toàn và có thể tiếp tục sửa.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Có draft, người dùng Hủy SC-04 hoặc Từ chối SC-05.
- **Main Flow:** 1) Hỏi xác nhận bỏ thay đổi; 2) chọn bỏ thì hủy draft/check/ack và giữ current; 3) chọn tiếp tục sửa giữ draft; 4) quay về ngữ cảnh flow hợp lệ.
- **Alternative Flow:** Chỉ Sửa tiếp từ Review không coi là thay dữ liệu. Gestures/background/routeguard ngoài flow đã duyệt còn PD-05.
- **Exception Flow:** Điều hướng hoặc check muộn không được resurrect/apply draft đã bỏ hoặc đổi current.
- **Business Rules:** BR-07/08; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Cả hai điểm vào cho cùng lựa chọn có chủ đích; bỏ thay đổi không sửa current/saved data, response muộn không hồi sinh draft đã bỏ.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Draft và current; check muộn phải bị loại bỏ, không cần check thành công để hủy draft. **Prerequisites hiện thực đề xuất:** [FR-017](#fr-017). **Pending/gates:** PD-05; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-02/08; D09/D13; PO-21/11. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [discardDraft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1824), [discardReview](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1844), [draft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1713), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Test cả haientry, chọn bỏ/tiếp tục, latecheck; current equality; không tự đặt full app lifecycle policy.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-022"></a>

### FR-022 — Thay thế POI một-một trong draft

- **Feature ID:** [FEAT-16](../design/m03-ux-flow-screen-specification.md#feat-16).
- **Requirement Name:** Thay thế POI một-một trong draft.
- **Description:** Chỉ khi Could được PO nhận sau core, thay một POI bằng một POI whitelist trong draft, tính lại hệ quả giá/giờ/chặng và vô hiệu check/ack trước khi review.
- **User Goal:** Đổi điểm phù hợp hơn mà vẫn kiểm soát.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Could đã được PO xác nhận sau core; catalog và contract thay POI được review.
- **Main Flow:** 1) Chọn hoạt động; 2) chọn POI whitelist thay một-một; 3) giữ current, đổi draft; 4) tính lại giờ/giá/chặng/check/ack; 5) reviewdiff trước confirm.
- **Alternative Flow:** Không chọn thì giữ draft; không tự thêm/xóa/reorder hoặc giả đổi POI chỉ bằng name.
- **Exception Flow:** Không đủ dữ liệu của POI/chặng mới: unknown required chặn; chưa được PO nhận Could thì không triển khai.
- **Business Rules:** BR-03/04/07/08; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Số hoạt động không đổi do thao tác thay một-một; current nguyên vẹn đến confirm, POI ID và hệ quả được review, thiếu required data chặn áp dụng.
- **Priority:** Could; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Catalog và editor/check/review đủ core; Could chỉ sau PO xác nhận. **Prerequisites hiện thực đề xuất:** [FR-001](#fr-001), [FR-017](#fr-017), [FR-018](#fr-018), [FR-020](#fr-020), [FR-032](#fr-032). **Pending/gates:** PD-07/08; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-01/02/08; giải pháp giả định. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** draft + picker mới (DG-08); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Test số hoạt động không đổi/current không đổi, POI IDdiff, recheckcost/hours/travel, discard/confirm; source schema pending.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-032"></a>

### FR-032 — Kiểm tra giờ mở cửa theo ngày hoạt động

- **Feature ID:** [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18).
- **Requirement Name:** Kiểm tra giờ mở cửa theo ngày hoạt động.
- **Description:** Kiểm thời gian hoạt động với opening window theo ngày và ngoại lệ từ nguồn xác minh cho generation/draft; ngoài giờ verified là hard và required opening hours chưa biết là unknown.
- **User Goal:** Tránh đến điểm lúc đóng cửa.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** POI liên quan có trạng thái giờ/nguồn, ngày hoạt động đã biết.
- **Main Flow:** 1) Xác định opening window áp dụng cho ngày; 2) đối chiếu thời gian hoạt động theo contract; 3) ngoài giờ đã xác minh là hard; 4) required hours chưa biết là unknown; 5) đưa kết quả vào check generation/draft và diffreview.
- **Alternative Flow:** Giờ có ngoại lệ/không biết: nêu giới hạn không mặc định24h. Knownnot-applicable cần policy/datareview có lý do, không dùng để nécheck.
- **Exception Flow:** Invalid/missingwindow/biên giờ chưa chốt: không PASS giả; taxonomycode/intervalboundary/timezone/date exception representation PD-05.
- **Business Rules:** BR-03/04/05; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Closed-verified hoặc missing-required-hours không bị publish/apply như lịch đạt; sửa giờ phải check lại, không suy POI mở 24h hoặc lấy giờ model tự sinh làm ground truth.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Opening data/date/time contract; checker dùng độc lập cho generation hoặc draft, không đòi editor trước. **Prerequisites hiện thực đề xuất:** Không có FR prerequisite; vẫn cần logical contracts và pending inputs tương ứng. **Pending/gates:** PD-01/05; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-08/09; Task03 kiểm tra độc lập. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [hard](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Casesclosedverified/missinghours/windowexceptions/boundaries theo contract, changedtimeafteredit; raw model hours không là source.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

## Trip Management

<a id="fr-023"></a>

### FR-023 — Lưu thủ công đúng record

- **Feature ID:** [FEAT-21](../design/m03-ux-flow-screen-specification.md#feat-21).
- **Requirement Name:** Lưu thủ công đúng record.
- **Description:** Lưu thủ công lịch đủ điều kiện theo record identity: chuyến mới tạo mới, chuyến đã mở cập nhật đúng ID. Proposal initial soft chỉ được chấp nhận/lưu sau ack riêng hợp lệ và explicit user intent; write hoặc hiển thị proposal không được ghi đè ngầm current/record cũ.
- **User Goal:** Giữ được bản lịch đã chấp nhận.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Có current đủ điều kiện hoặc initial proposal được phép chấp nhận/lưu theo quyết định mới. Proposal soft phải có explicit ack riêng còn hiệu lực và không blocker; không lưu draft chưa confirm.
- **Main Flow:** 1) Người dùng bấm Lưu thủ công tại Timeline theo intent hiện hành; 2) nếu proposal soft, kiểm ack đúng proposal/validation và mọi blocker tại boundary, không tạo ack từ Save; 3) xác định new/update đúng record theo BR-09 và lifecycle/identity đã review; 4) write snapshot và chặn bấm lặp; 5) success chỉ sau write thành công. Generation/validation/ack riêng không tự ghi đè current hoặc record cũ.
- **Alternative Flow:** Write lỗi giữ current và trạng thái đã mở để retry đúng record, không tạo bản sao ngầm.
- **Exception Flow:** Dữ liệu/schema không tương thích hoặc writefail: không overwrite dữ liệu cũ, không tự migrate/delete; nêu lỗi và retry theo điều kiện an toàn.
- **Business Rules:** BR-05/08/09; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Record chỉ được ghi sau guard và hành động lưu rõ ràng; write thành công mới báo saved. Soft proposal chưa ack hoặc có blocker không ghi storage/current; lỗi giữ dữ liệu và retry không nhân record hoặc cập nhật nhầm.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Snapshot đủ điều kiện, record identity và guard; Save không là ack; storage có thể thiết kế/test bằng fixture trước tích hợp UI. **Prerequisites hiện thực đề xuất:** Không có FR prerequisite; vẫn cần logical contracts và pending inputs tương ứng. **Pending/gates:** PD-04/08/09; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-07; D04; PO-20/11. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01); [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [saving](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1453), [saved](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1479), [saveError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1800), [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Storage queue/new-update/failure retry/concurrency và legacy protection; thêm tests proposal soft thiếu/old/wrong ack, Save không tạo ack, data/validation đổi vô hiệu ack, current/record không bị ghi đè do generation; no-soft manual Save giữ đúng flow.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-024"></a>

### FR-024 — Danh sách và mở đúng chuyến đã lưu

- **Feature ID:** [FEAT-22](../design/m03-ux-flow-screen-specification.md#feat-22).
- **Requirement Name:** Danh sách và mở đúng chuyến đã lưu.
- **Description:** Đọc danh sách chuyến local và mở snapshot đúng record ID; giữ ngữ cảnh để lần lưu cập nhật đúng chuyến, có empty/read-error/unsupported-version states.
- **User Goal:** Tìm lại đúng chuyến và tiếp tục dùng.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Thiết bị có storage local; người dùng mở Chuyến đi.
- **Main Flow:** 1) Đọc danh sách record; 2) hiển thị các chuyến đọc được; 3) chọn record theo ID; 4) load snapshot sang Timeline; 5) lưu tiếp cập nhật record đó.
- **Alternative Flow:** Không có record: empty/CTAPlanner; read-error: giữ dữ liệu và cho thử lại; incompatible không tự chuyển đổi/xóa.
- **Exception Flow:** Race mở record khác, malformed/unsupporteddata: không hiện nhầm current hoặc success giả. Partial recovery/cách hiện mixed records còn PD-08.
- **Business Rules:** BR-09; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Record được chọn, snapshot Timeline và opened identity tương ứng; race/lỗi không mở nhầm hoặc báo thành công giả; record không tương thích vẫn được bảo toàn.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Storage read contract và record identity; reopen/offline cùng dùng khả năng đọc, không mutual build dependency. **Prerequisites hiện thực đề xuất:** [FR-023](#fr-023). **Pending/gates:** PD-08; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-07; record policy PO-20/11. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [trips](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846), [empty](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1698), [reading](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1869), [readError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1747), [reopened](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Seed nhiều record, chọnA/B,race/readfail/legacy; openedID/currentcorrespondence và nguồn snapshot không auto AI.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-025"></a>

### FR-025 — Đọc lịch local khi mất mạng

- **Feature ID:** [FEAT-25](../design/m03-ux-flow-screen-specification.md#feat-25).
- **Requirement Name:** Đọc lịch local khi mất mạng.
- **Description:** Mở lại lịch đã lưu từ local khi mất mạng, kể cả cold-start, không phụ thuộc đăng nhập, provider hoặc yêu cầu gọi AI để đọc snapshot.
- **User Goal:** Giá trị chuyến đi còn dùng được khi mất mạng.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Một record hợp lệ đã được lưu trên thiết bị.
- **Main Flow:** 1) Tắt mạng và cold-start app; 2) mở Trips/chọn record; 3) đọc snapshot lịch đã lưu và thông tin version/freshness được duyệt; 4) không cần auth/provider để đọc.
- **Alternative Flow:** Chưa có record thì empty; nhãn offline nêu chỉ đọc dữ liệu đã lưu; kết nối lại không tự ghi đè snapshot bằng AI.
- **Exception Flow:** Đọc lỗi/unsupported schema: bảo toàn storage, không xóa; generation/refresh cần mạng không bị giả thành khả dụng offline.
- **Business Rules:** BR-09/10; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Lịch đúng record/nội dung đọc được trong airplane mode sau khởi động lại; giới hạn freshness/online được nêu rõ, reconnect không tự overwrite dữ liệu.
- **Priority:** Must; core target còn phải qua gates.
- **Dependencies:** **Nghiệp vụ/runtime:** Record snapshot có sẵn; offline read không phụ thuộc provider/generation online. **Prerequisites hiện thực đề xuất:** [FR-024](#fr-024). **Pending/gates:** PD-08; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-07; D04/D07; PO-20/11. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [offline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1639), [trips](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846), [reopened](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541), [readError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1747); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Native airplane-mode cold-start/reopen sau killapp, compare snapshot; ngoại lệ readerror và không network request bắt buộc.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-026"></a>

### FR-026 — Đổi tên một chuyến đã lưu

- **Feature ID:** [FEAT-23](../design/m03-ux-flow-screen-specification.md#feat-23).
- **Requirement Name:** Đổi tên một chuyến đã lưu.
- **Description:** Khi Should đủ điều kiện và contract được review, đổi title một chuyến theo ID mà không thay Activity.name, POI hoặc nội dung lịch.
- **User Goal:** Nhận ra chuyến dễ hơn.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should đủ điều kiện; schema/titlepolicy đã review; chọn record cụ thể.
- **Main Flow:** 1) Mở đổi tên; 2) nhập tên theo policy; 3) cập nhật title đúng record; 4) danh sách/màn đang mở nhất quán; không đổi activitynames hay itinerary content.
- **Alternative Flow:** Hủy giữ tên cũ; textinvalid báo chữ và cho sửa, giới hạn tên chưa được tự đặt.
- **Exception Flow:** Writefailed hoặc record không còn: không tự tạo record mới/ghi đè bản khác; giữ input để xử lý theo PD-08.
- **Business Rules:** BR-09; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Chỉ title của record đích thay đổi sau write thành công; hủy/lỗi giữ title cũ và record khác không đổi; active-record behavior tuân policy được chốt.
- **Priority:** Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Record ID và title/schema policy; không phụ thuộc tính năng delete. **Prerequisites hiện thực đề xuất:** [FR-024](#fr-024). **Pending/gates:** PD-08; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-07; giả thuyết hỗ trợ quản lý. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** trips + dialog mới (DG-08); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Record/title/contentcomparison; cancel,invalidtitle,writefail,openedrecord; schema/backcompat review trước code.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-027"></a>

### FR-027 — Xóa một chuyến có xác nhận

- **Feature ID:** [FEAT-24](../design/m03-ux-flow-screen-specification.md#feat-24).
- **Requirement Name:** Xóa một chuyến có xác nhận.
- **Description:** Khi Should đủ điều kiện và active-record policy được review, cho xóa đúng một chuyến sau xác nhận, không dùng clear-all hoặc tự dọn dữ liệu không tương thích.
- **User Goal:** Kiểm soát danh sách dữ liệu của mình.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should đủ điều kiện; policyrecord đang mở và schema/backcompat đã review.
- **Main Flow:** 1) Chọn đúng chuyến; 2) hỏi xác nhận; 3) chỉ xóa record được chọn sau đồng ý; 4) cập nhật danh sách; 5) các record khác nguyên vẹn.
- **Alternative Flow:** Hủy không xóa; chuyến đang mở/current/save-later cần theo PD-08 đã quyết định, không tự chọn behavior.
- **Exception Flow:** Deletefail giữ record/thông báo retry; không clear-all,không xóa dữ liệu cũ không tương thích để làm danh sách đẹp.
- **Business Rules:** BR-09; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Chỉ record đã được chọn/xác nhận bị xóa khi thao tác thành công; hủy/lỗi giữ record, các record khác nguyên vẹn, không tự quyết cách xử lý current đang mở.
- **Priority:** Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Record identity/delete-active policy; không phụ thuộc rename. **Prerequisites hiện thực đề xuất:** [FR-024](#fr-024). **Pending/gates:** PD-08; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-07; giả thuyết quản lý dữ liệu. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** trips + dialog mới (DG-08); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** SeedA/B,delete A/cancel/fail/active A,assert Bunchanged; policyclosed trước testactive current.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

## Supporting Features

<a id="fr-028"></a>

### FR-028 — Trang chủ dẫn vào core

- **Feature ID:** [FEAT-26](../design/m03-ux-flow-screen-specification.md#feat-26).
- **Requirement Name:** Trang chủ dẫn vào core.
- **Description:** Giữ Trang chủ là điểm vào Planner/Explore/Trips đúng IA và năng lực hiện có; nâng cấp Could không thêm dashboard service hoặc tự tạo chuyến từ CTA.
- **User Goal:** Biết bắt đầu tác vụ ở đâu.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Giữ UI đã có; nâng cấp Could chỉ sau core/POconfirm.
- **Main Flow:** 1) Nêu giá trị sản phẩm đúng năng lực; 2) CTA vào Planner; 3) dẫn Khám phá/Trips theo IA; 4) không thêm dashboardservice ngoài scope.
- **Alternative Flow:** Mockdemo còn nhãn mẫu; không giả cá nhân hóa hoặc weather/booking.
- **Exception Flow:** Điểm đến/ảnh không đủ nguồn: không claimverified; không auto tạo chuyến từ CTA.
- **Business Rules:** BR-03/10; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** CTA dẫn đúng luồng và nhãn mock/AI thật đúng môi trường; Home không mutate itinerary, quảng bá năng lực chưa có hoặc nhân đôi màn nghiệp vụ.
- **Priority:** Could; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** IA và các đường vào core; core không phụ thuộc việc nâng cấp Home Could. **Prerequisites hiện thực đề xuất:** [FR-001](#fr-001), [FR-005](#fr-005), [FR-024](#fr-024). **Pending/gates:** PD-07; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-07; giả thuyết IA PO-24/11. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [home](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Walkthrough CTA/back/nav,claimvsreal AI/mock,consistent DS 2.1; không nhân màn nghiệp vụ.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-029"></a>

### FR-029 — Mở bản đồ ngoài

- **Feature ID:** [FEAT-27](../design/m03-ux-flow-screen-specification.md#feat-27).
- **Requirement Name:** Mở bản đồ ngoài.
- **Description:** Khi Could được PO xác nhận, mở công cụ bản đồ ngoài với POI/tọa độ đã kiểm, xử lý trường hợp không mở được mà không mất lịch.
- **User Goal:** Giảm công chuyển địa chỉ sang công cụ chỉ đường.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Could được POconfirm sau core; POI/tọa độ có nguồn.
- **Main Flow:** 1) Người dùng chọn mở bản đồ; 2) chuyển đến ứng dụng/trình duyệt ngoài với POI/tọa độ đúng; 3) app không gọi đây là embeddedmap hoặc ETA đã kiểm.
- **Alternative Flow:** Không ứng dụng bản đồ/thất bại link: báo không mở được, vẫn giữ lịch; không tự yêu cầu GPS hay bật paid API.
- **Exception Flow:** Tọa độ unknown: không đoán vị trí, link không được xây sai; không suy route check PASS từ link.
- **Business Rules:** BR-03/05/10; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Đích link/POI đúng dữ liệu nguồn; lỗi mở link giữ lịch, tọa độ unknown không bị đoán; không nhận map link là ETA/route validation.
- **Priority:** Could; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** POI/tọa độ và link policy; map ngoài không là prerequisite validator chặng. **Prerequisites hiện thực đề xuất:** [FR-001](#fr-001). **Pending/gates:** PD-01/07; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-08; D10; giải pháp hỗ trợ. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [detail](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), timeline + link mới (DG-08); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Quan sát deeplink/URLparameters, platformfallback và failedopen, tọa độ unknown; không tự activate service.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-030"></a>

### FR-030 — Cá nhân chế độ khách và thông tin dữ liệu

- **Feature ID:** [FEAT-28](../design/m03-ux-flow-screen-specification.md#feat-28).
- **Requirement Name:** Cá nhân chế độ khách và thông tin dữ liệu.
- **Description:** Giữ Cá nhân ở chế độ khách và dẫn tới privacy/help/credits; giải thích đúng phần dữ liệu local và phần được gửi backend/provider, không tự thêm auth/cloud.
- **User Goal:** Hiểu dữ liệu và giới hạn tài khoản.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Giữ Personal đại diện; nâng cấp Could cần POconfirm; guest không login.
- **Main Flow:** 1) Mở Cá nhân; 2) xem thông tin guest/local và lối vào help/privacy/credits; 3) giải thích phần dữ liệu lưu local và phần gửi backend/provider nếu có AI thật.
- **Alternative Flow:** Không tài khoản/cloud không hiện nhưđã có; metadata/privacy thay theo release policy sau review.
- **Exception Flow:** Không nêu mọi dữ liệu chỉ ở thiết bị khi có network AI; không yêu cầu auth để mở lịch.
- **Business Rules:** BR-09/10; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Người dùng đọc thông tin dữ liệu mà không cần login; copy không nói mọi dữ liệu chỉ ở thiết bị khi có AI qua mạng, attribution và giới hạn nhất quán release policy.
- **Priority:** Could; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Guest/privacy/help content policy; core không cần auth hoặc nâng cấp Personal. **Prerequisites hiện thực đề xuất:** [FR-031](#fr-031). **Pending/gates:** PD-02/07; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; D04; PO-24/11; không có insight riêng cho tab. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [personal](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-772), [privacy](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-954), [credits](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1009); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Kiểm copyvsdata flow thực khi integration, guest/offlineaccess, attribution; retentionpolicy còn pending.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

<a id="fr-031"></a>

### FR-031 — Trợ giúp và giới hạn AI/dự toán

- **Feature ID:** [FEAT-29](../design/m03-ux-flow-screen-specification.md#feat-29).
- **Requirement Name:** Trợ giúp và giới hạn AI/dự toán.
- **Description:** Khi triển khai Should, cung cấp hướng dẫn lập/sửa/lưu và giải thích estimate/coverage/AI/unknown/offline với recovery phù hợp; không mở chatbot hoặc live support.
- **User Goal:** Giảm hiểu nhầm và giúp tự phục hồi.
- **Actor:** Người dùng guest/PER-01; backend/validator/storage thực thi phần tương ứng, không yêu cầu đăng nhập.
- **Preconditions:** Should đủ điều kiện; core safety messages không phụ thuộc trang help nâng cấp.
- **Main Flow:** 1) Nêu bước lập/sửa/lưu; 2) giải thích AI/data/estimate/coverage; 3) hướng dẫn unknown/error/retry/offline; 4) nguồn ảnh khác nguồn giá/giờ.
- **Alternative Flow:** Các nội dung chưa verified phải nêu giới hạn; không live support/chatbot mới.
- **Exception Flow:** Copy quảng bá vượt năng lực hoặc sai data flow: chưa phát hành như hướng dẫn sản phẩm, chuyển ownercopy review.
- **Business Rules:** BR-03/05/06/09/10; dẫn [nguồn BR](week-03-mvp-scope.md), không tạo bộ BR song song.
- **Expected Outcome:** Nội dung hướng dẫn đối chiếu được các luồng thực, phân biệt ảnh minh họa với nguồn giá/giờ và input budget với estimate; core error messages vẫn có khi chưa nâng cấp Help.
- **Priority:** Should; conditional, không mặc định cam kết triển khai.
- **Dependencies:** **Nghiệp vụ/runtime:** Scope/AI/data/recovery policy; help content không là prerequisite triển khai safety messages trong core. **Prerequisites hiện thực đề xuất:** Không có FR prerequisite; vẫn cần logical contracts và pending inputs tương ứng. **Pending/gates:** PD-02/06; xem [register](prd.md#pending-decisions). Prerequisites phân tích để review, không là quyền code hoặc lịch cam kết.
- **Research/Decision Reference:** PER-01; INS-05/09; D06; Task03. [Evidence Register](../research/evidence-register.md); [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01). Evidence kỹ thuật/safety có thể là BR/PO, không giả có survey riêng.
- **Screen/Flow/Figma Reference:** [help](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-903), [privacy](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-954), [credits](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1009); [M03 flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2); [design gaps](prd.md#design-alignment).
- **Verification Method:** Contentreview bằng scenario usertask; liên kếtFR-008/012/014/025, không dùng ảnh/model làm bằng chứng POI.
- **Verifier:** M10 kiểm thử; M09 review logic/contract; M08 dữ liệu/AI khi liên quan; M01 nghiệm thu scope. Đây là hướng trách nhiệm P10, không assign mới.
- **Specification Status:** APPROVED BUSINESS SPECIFICATION theo PO-2026-11-30-03; technical contract/implementation/verification chưa được nghiệm thu.

## Dependency interpretation và kết quả rà soát

**Nghiệp vụ/runtime** mô tả dữ liệu/guard/hành động trao đổi khi chạy. Ví dụ generation dùng recovery, check trả kết quả cho editor, Confirm/Save kiểm ack; đây không phải yêu cầu phải triển khai A xong mới được đặc tả B rồi ngược lại.

**Prerequisites hiện thực đề xuất** ở từng FR là graph có hướng để phân tích và Technical Lead review thứ tự chuẩn bị capability/contract. Guard, ledger và validation được mô tả độc lập với UI consumer; không chọn ORM/API hoặc lập lịch/assign thành viên. Prerequisite rỗng không có nghĩa đủ release: PD/data/contract/gates vẫn áp dụng; không bỏ safety core chỉ vì một module có thể xây trước UI.

Đã phát hiện các tham chiếu vòng dễ hiểu sai trong bản0.1 (generation/recovery, draft/check/confirm/ack, save/reopen/offline). Bản0.2 tách chúng thành cộng tác runtime và prerequisites; graph prerequisites được kiểm tự động, không có chu trình/self-dependency, không có Must phụ thuộc Should/Could trong graph build. Đây là kết quả phân tích tài liệu, không xác nhận code/state architecture đã hoàn thành.

Nhánh readiness vẫn BLOCKED: real AI/catalog/giờ/giá/chặng chờ dữ liệu và spike; proposal/ack/apply-boundary chờ lifecycle/identity/contract; rename/delete/snapshot chờ schema/backcompat; metric/release chờ G1–G8. Các ID dependency cụ thể ở từng FR và [PRD register](prd.md#pending-decisions), không coi các pending này là việc PO phải duyệt lại behavior đã chốt.
