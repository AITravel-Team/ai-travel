---
artifact: user-stories
version: "0.1"
created: 2026-11-30
status: conditionally_accepted_business_documentation
approval: accepted_by_PO_with_pending_dependencies
acceptance_record: PO-2026-11-30-04
baseline: PO-2026-11-30-03
execution_authorized: documentation_only_Task05
amended: 2026-12-07
amendment_record: PO-2026-12-07-01
---


# Task05 — User Stories

## Câu chuyện người dùng mở rộng

Đề xuất sau MVP, chờ duyệt chi tiết. [Phạm vi và trạng thái](./decision-log.md#account-chat-scope).

| ID | Là người dùng, tôi muốn… | Yêu cầu | Nghiệm thu |
| --- | --- | --- | --- |
| US-030 | Đăng ký để có tài khoản riêng mà vẫn giữ lịch khách. | FR-034 | AC-112 |
| US-031 | Đăng nhập và đăng xuất để dùng thiết bị chung an toàn. | FR-034 | AC-113–114 |
| US-032 | Đặt lại mật khẩu khi quên để lấy lại quyền truy cập. | FR-034 | AC-115 |
| US-033 | Cập nhật tên và sở thích để giảm nhập lại khi lập lịch. | FR-035 | AC-116 |
| US-034 | Chọn chuyến để đồng bộ và tiếp tục trên thiết bị khác. | FR-036 | AC-117–119 |
| US-035 | Hỏi trợ lý về điểm đang xem để quyết định có ghé thăm. | FR-037 | AC-120 |
| US-036 | Nhờ trợ lý chỉnh lịch và xem trước tác động để tự quyết định. | FR-037 | AC-121–122 |

## Expected Must đã chốt — 08/12/2026

[PO-2026-12-08-01](decision-log.md#po-2026-12-08-01) chốt AC018/022/065/083: ngày địa phương/hôm nay–tương lai/1–3ngày; tổng nhóm nguyên VND trong giới hạn biểu diễn chính xác; biên giờ inclusive/ngoại lệ ngày ưu tiên; đọc phục hồi bản hợp lệ, giữ dữ liệu lỗi và chặn ghi đè. [AC](acceptance-criteria.md) là nguồn Given/When/Then duy nhất. Mô tả pending cũ về bốn nhánh này là lịch sử; còn5AC incomplete conditional và các phần PD/gates ngoài phạm vi vẫn mở. Không suy release PASS.


## Hướng hiện hành — điều chỉnh theo người dùng 07/12/2026

Áp dụng [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01) cho các phần giao diện/ngân sách dưới đây. Quyết định mới thay phần mô tả cũ mâu thuẫn đúng phạm vi này; không biến toàn bộ tài liệu hoặc kết quả kiểm thử cũ thành đã nghiệm thu.

- **Ngân sách đầu vào:** chỉ nhập tổng tiền cả nhóm. Không chọn cơ sở hoặc nhập theo người; số người chỉ dùng tính bình quân tham khảo và quantity chi phí. Đổi số người không tự nhân lại tổng nhóm.
- **Proposal/Timeline:** giữ nguồn Gemini/thuật toán và khoảng chi phí dự kiến. Không yêu cầu các khối cảnh báo giải thích lặp lại, danh sách nguồn hoặc nút Xem phạm vi và nguồn dự toán. Hệ thống vẫn lưu ledger/coverage/evidence, kiểm tra hard/unknown/error/stale, và giữ xác nhận xem lại khi có soft result. Không mặc định giá thiếu là0 hoặc dữ liệu estimated là verified.
- **POI Detail:** giá → giờ tham quan → giới thiệu đầy đủ → các đề mục câu chuyện động. Không hiển thị nhãn bản nháp, khối địa chỉ riêng, mục lục, danh sách nguồn cuối bài, nút Về đầu trang hoặc Thông tin bổ sung và bản quyền ảnh. Dữ liệu draft/địa chỉ/nguồn/quyền ảnh vẫn được lưu; không coi ẩn nhãn là đã xác minh. Không yêu cầu xóa đoạn vị trí trong câu chuyện.
- Chỉ là thay đổi yêu cầu nêu trên; các pending/gates, dữ liệu cần xác minh và kiểm thử native còn mở giữ nguyên. Các đoạn mô tả cũ chưa được sửa ở phụ lục/lịch sử phải đọc theo phạm vi override này.



Nguồn: [Task04 business acceptance/Task05 authorization](decision-log.md#po-2026-11-30-03), [PRD v0.2](prd.md), [32 FR](prd-functional-requirements.md), [M03 Feature Map](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed), [Scope/BR/VI](week-03-mvp-scope.md). PRD/FR đã được PO nghiệm thu **đặc tả nghiệp vụ**, không là technical contract, implementation hoặc release PASS.

Stories và AC đã được **nghiệm thu tài liệu nghiệp vụ có điều kiện** tại [PO-2026-11-30-04](decision-log.md#po-2026-11-30-04). Không tự phân công, estimate giờ/points, tạo tickets hoặc mở quyền code. IDs US-001..028 được lập theo tác vụ/giá trị, không theo màn hoặc một-FR-một-story. FEAT-15/20 deferred không có implementation story; Conditional không được nâng thành Must.

Nguồn duy nhất: file này định nghĩa story; [AC](acceptance-criteria.md) định nghĩa Given/When/Then; [Story Map/Value Flow/TE/Design Impact](story-map-and-value-flow.md) định nghĩa mapping/kế hoạch; [RTM](requirements-traceability.md) định nghĩa truy vết mở rộng; [Quality Review](task05-quality-review.md) ghi findings. Không sao chép AC chi tiết vào story cards.

**Trạng thái:** Approval = conditional business-document acceptance; Spec readiness = có AC logical hoặc AC expected còn thiếu được nêu; Development readiness = BLOCKED theo dependency; Verification = NOT RUN. Frontend prototype đã có không chứng minh story scope mới đã DONE. Một PD của ngữ cảnh story không tự ngăn mọi kiểm logic bằng fixture, nhưng integration/handoff phải qua đúng dependency.

## Epic / User Activity index

| Epic | Hoạt động | User goal | Stories |
| --- | --- | --- | --- |
| EP-01 | Khám phá và tìm hiểu | Hiểu lựa chọn địa điểm trước khi lập chuyến | [US-001](user-stories.md#us-001), [US-002](user-stories.md#us-002), [US-003](user-stories.md#us-003), [US-004](user-stories.md#us-004) |
| EP-02 | Khai báo nhu cầu | Diễn đạt ràng buộc chuyến đi chính xác | [US-005](user-stories.md#us-005), [US-006](user-stories.md#us-006) |
| EP-03 | Nhận lịch có căn cứ | Có lịch AI và biết vì sao có thể hoặc chưa thể dùng | [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008), [US-009](user-stories.md#us-009), [US-027](user-stories.md#us-027), [US-028](user-stories.md#us-028) |
| EP-04 | Hiểu dự toán và cảnh báo | Quyết định dựa trên tiền dự kiến và mức chắc chắn | [US-010](user-stories.md#us-010), [US-011](user-stories.md#us-011), [US-012](user-stories.md#us-012), [US-013](user-stories.md#us-013) |
| EP-05 | Điều chỉnh và xác nhận | Sửa lịch có kiểm soát, không mất bản hiện hành | [US-014](user-stories.md#us-014), [US-015](user-stories.md#us-015), [US-016](user-stories.md#us-016), [US-017](user-stories.md#us-017), [US-018](user-stories.md#us-018) |
| EP-06 | Giữ và dùng lại chuyến | Lưu, tìm lại và đọc chuyến khi đang đi | [US-019](user-stories.md#us-019), [US-020](user-stories.md#us-020), [US-021](user-stories.md#us-021), [US-022](user-stories.md#us-022) |
| EP-07 | Định hướng và hỗ trợ | Tìm đúng chức năng và hiểu giới hạn dữ liệu | [US-023](user-stories.md#us-023), [US-024](user-stories.md#us-024), [US-025](user-stories.md#us-025), [US-026](user-stories.md#us-026) |

## INVEST reading rule

- **I — Independent:** một mục tiêu có thể review/test bằng ngữ cảnh/fixture riêng sau khi capability cần thiết sẵn có; không hứa làm mọi thứ theo thứ tự bất kỳ.
- **N — Negotiable:** cách hiện thực có thể review; policy đã duyệt, blocker và scope không được tự thương lượng lại.
- **V — Valuable:** câu So that thể hiện giá trị; tác động thời gian/relevance/độ tin chưa có baseline thì là mục tiêu, không claim đã cải thiện.
- **E — Estimable:** **PENDING**, cần contract/dataset/capacity trước estimate; không tự điền points/giờ.
- **S — Small:** một mục tiêu người dùng/nhánh state, nhưng khả năng hoàn thành trong sprint **PENDING capacity**. Không chứng nhận “small enough” chỉ vì ít dòng.
- **T — Testable:** AC có expected logical rõ; AC có expected chưa chốt được đánh dấu INCOMPLETE/BLOCKED. Không có test PASS ở Task05.

Chi tiết review từng story tại [INVEST matrix](task05-quality-review.md#invest-review). Tách technical enablers khỏi câu chuyện người dùng, xem TE-01..07 ở Value Flow; không giả enabler là nhu cầu survey trực tiếp.

<a id="us-001"></a>

## US-001 — Hiểu địa điểm từ thông tin có nguồn

> Cập nhật hiện hành: [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01). Các bước “đọc cảnh báo/nguồn” cũ được hiểu là xem lại lịch và khoảng chi phí; không yêu cầu khối UI đã bỏ. Provenance/draft và guard vẫn lưu nội bộ.

- **User Story ID:** US-001.
- **Epic / User Activity / User Task:** EP-01 — Khám phá và tìm hiểu; task: Hiểu địa điểm từ thông tin có nguồn.
- **Value Increment:** VI-1; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-02](../design/m03-ux-flow-screen-specification.md#feat-02).
- **Functional Requirement IDs:** [FR-001](prd-functional-requirements.md#fr-001).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** xem danh sách và thông tin có nguồn của địa điểm, **So that** tôi cân nhắc lựa chọn mà không nhầm dữ liệu thiếu với dữ liệu đã xác minh.
- **Context & User Value:** Hiểu lựa chọn địa điểm trước khi lập chuyến; tôi cân nhắc lựa chọn mà không nhầm dữ liệu thiếu với dữ liệu đã xác minh. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Catalog có nguồn/version/coverage cho trường hợp phát hành.
- **Acceptance Criteria references:** [AC-001](acceptance-criteria.md#ac-001), [AC-002](acceptance-criteria.md#ac-002), [AC-003](acceptance-criteria.md#ac-003). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-03, BR-10; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** POI chưa có một trường không-required cho việc đọc: hiện unknown và nguồn còn thiếu; ảnh lỗi dùng placeholder, không thay bằng ảnh nhận là bằng chứng.
- **Exception / Edge Cases:** EC-03, EC-21; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01; TE-01, TE-07. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-01/05/09. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [explore](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644), [detail](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [detailSea](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-712); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không review/rating live, không thêm POI vào current từ Explore.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-002"></a>

## US-002 — Thu hẹp địa điểm bằng tìm kiếm và bộ lọc

- **User Story ID:** US-002.
- **Epic / User Activity / User Task:** EP-01 — Khám phá và tìm hiểu; task: Thu hẹp địa điểm bằng tìm kiếm và bộ lọc.
- **Value Increment:** VI-3; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-03](../design/m03-ux-flow-screen-specification.md#feat-03).
- **Functional Requirement IDs:** [FR-002](prd-functional-requirements.md#fr-002).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** tìm theo tên và lọc khu vực/loại trong catalog, **So that** tôi giảm công sàng lọc và biết cách bỏ bộ lọc khi không có kết quả.
- **Context & User Value:** Hiểu lựa chọn địa điểm trước khi lập chuyến; tôi giảm công sàng lọc và biết cách bỏ bộ lọc khi không có kết quả. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should; conditional theo data/capacity/QA.
- **Preconditions:** Should được chọn theo dữ liệu/capacity/QA; catalog đọc được.
- **Acceptance Criteria references:** [AC-004](acceptance-criteria.md#ac-004), [AC-005](acceptance-criteria.md#ac-005), [AC-006](acceptance-criteria.md#ac-006). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-03; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Không có kết quả: hiển thị no-results khác danh sách chưa có dữ liệu; cho bỏ bộ lọc/sửa từ khóa.
- **Exception / Edge Cases:** EC-21; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-05; TE-01, TE-07. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-01/07; giả thuyết giải pháp. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [explore](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không geocoding hoặc search ngoài ngầm.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-05; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-003"></a>

## US-003 — Hiểu vì sao địa điểm phù hợp sở thích

- **User Story ID:** US-003.
- **Epic / User Activity / User Task:** EP-01 — Khám phá và tìm hiểu; task: Hiểu vì sao địa điểm phù hợp sở thích.
- **Value Increment:** VI-3; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-04](../design/m03-ux-flow-screen-specification.md#feat-04).
- **Functional Requirement IDs:** [FR-003](prd-functional-requirements.md#fr-003).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** xem gợi ý theo sở thích tôi đã chọn cùng lý do, **So that** tôi biết căn cứ phù hợp thay vì nhận một danh sách chung.
- **Context & User Value:** Hiểu lựa chọn địa điểm trước khi lập chuyến; tôi biết căn cứ phù hợp thay vì nhận một danh sách chung. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should; conditional theo data/capacity/QA.
- **Preconditions:** Should đủ điều kiện; người dùng chọn tag tường minh.
- **Acceptance Criteria references:** [AC-007](acceptance-criteria.md#ac-007), [AC-008](acceptance-criteria.md#ac-008), [AC-009](acceptance-criteria.md#ac-009). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-01, BR-03; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Chưa chọn sở thích: xem catalog không cá nhân hóa; tag không có kết quả: nêu thiếu lựa chọn, cho đổi/xóa lựa chọn.
- **Exception / Edge Cases:** EC-03; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-06; TE-01, TE-06. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-01; PER-01; giải pháp giả định. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [explore](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644), [detail](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không hồ sơ ngầm hoặc tự chọn preference rỗng.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-06; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-004"></a>

## US-004 — Lọc giá địa điểm mà không hiểu sai ngân sách

- **User Story ID:** US-004.
- **Epic / User Activity / User Task:** EP-01 — Khám phá và tìm hiểu; task: Lọc giá địa điểm mà không hiểu sai ngân sách.
- **Value Increment:** VI-4; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-05](../design/m03-ux-flow-screen-specification.md#feat-05).
- **Functional Requirement IDs:** [FR-004](prd-functional-requirements.md#fr-004).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** lọc POI theo giá có đơn vị và coverage rõ, **So that** tôi không nhầm vé một điểm với tổng tiền chuyến đi.
- **Context & User Value:** Hiểu lựa chọn địa điểm trước khi lập chuyến; tôi không nhầm vé một điểm với tổng tiền chuyến đi. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Could; conditional theo data/capacity/QA; Could còn PO xác nhận sau core.
- **Preconditions:** Could được PO xác nhận sau core; có dữ liệu giá so sánh được.
- **Acceptance Criteria references:** [AC-010](acceptance-criteria.md#ac-010), [AC-011](acceptance-criteria.md#ac-011), [AC-012](acceptance-criteria.md#ac-012). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-02, BR-03, BR-06; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Giá unknown hiện riêng theo representation được review, không tự tính 0 hoặc gắn nhãn rẻ.
- **Exception / Edge Cases:** EC-07; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-03, PD-07; TE-01, TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-03/09; giải pháp giả định. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [explore](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không coi giá unknown bằng 0, không booking.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-03, PD-07; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-005"></a>

## US-005 — Khai báo chuyến đi hợp lệ

- **User Story ID:** US-005.
- **Epic / User Activity / User Task:** EP-02 — Khai báo nhu cầu; task: Khai báo chuyến đi hợp lệ.
- **Value Increment:** VI-1; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-01](../design/m03-ux-flow-screen-specification.md#feat-01).
- **Functional Requirement IDs:** [FR-005](prd-functional-requirements.md#fr-005).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** nhập nhu cầu bắt buộc và sửa lỗi ngay tại trường, **So that** tôi gửi đúng ràng buộc mà không mất dữ liệu đã điền.
- **Context & User Value:** Diễn đạt ràng buộc chuyến đi chính xác; tôi gửi đúng ràng buộc mà không mất dữ liệu đã điền. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Guest mở Planner, chưa cần tài khoản.
- **Acceptance Criteria references:** [AC-013](acceptance-criteria.md#ac-013), [AC-014](acceptance-criteria.md#ac-014), [AC-015](acceptance-criteria.md#ac-015), [AC-016](acceptance-criteria.md#ac-016), [AC-017](acceptance-criteria.md#ac-017), [AC-018](acceptance-criteria.md#ac-018), [AC-111](acceptance-criteria.md#ac-111). Expected còn thiếu: AC-018.
- **Business Rules references:** BR-01, BR-02; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Sửa trường lỗi tại chỗ, giữ các trường khác; optional rỗng không trở thành giá trị mặc định.
- **Exception / Edge Cases:** EC-01, EC-09, EC-21; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-05; TE-03, TE-07. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-02/03; D02/D11/D12. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [input](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [inputError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1156); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không thêm trường bắt buộc ngoài năm trường hiện có.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-05; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-006"></a>

## US-006 — Nhập tổng ngân sách cả nhóm

- **User Story ID:** US-006.
- **Epic / User Activity / User Task:** EP-02 — Khai báo nhu cầu; task: Nhập tổng ngân sách cả nhóm.
- **Value Increment:** VI-1; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-01](../design/m03-ux-flow-screen-specification.md#feat-01).
- **Functional Requirement IDs:** [FR-006](prd-functional-requirements.md#fr-006).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** nhập một tổng ngân sách cho tất cả người tham gia và xem bình quân, **So that** tôi không phải chọn cơ sở hoặc tính lại số tiền cả nhóm.
- **Context & User Value:** Diễn đạt ràng buộc chuyến đi chính xác; tổng ngân sách không đổi chỉ vì thao tác xem. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Có số người và giá trị ngân sách nhập hợp lệ.
- **Acceptance Criteria references:** [AC-019](acceptance-criteria.md#ac-019), [AC-020](acceptance-criteria.md#ac-020), [AC-021](acceptance-criteria.md#ac-021), [AC-022](acceptance-criteria.md#ac-022). Expected còn thiếu: AC-022.
- **Business Rules references:** BR-02; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Đổi số người giữ nguyên tổng nhóm, chỉ cập nhật bình quân tham khảo; bản nháp cũ theo người được đọc theo tổng tương đương, không ghi đè lịch lưu.
- **Exception / Edge Cases:** EC-02; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-03, PD-05; TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-02/03; D02/D11/D12. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [input](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [inputPerson](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1064); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không có lựa chọn ngân sách mỗi người hoặc switch basis; không dùng bình quân làm tròn để tính ngược tổng.
- **Approval Status:** Điều chỉnh đúng phạm vi theo [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); không đổi status nghiệm thu các story khác.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-03, PD-05; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-007"></a>

## US-007 — Nhận lịch AI thật đã được kiểm độc lập

- **User Story ID:** US-007.
- **Epic / User Activity / User Task:** EP-03 — Nhận lịch có căn cứ; task: Nhận lịch AI thật đã được kiểm độc lập.
- **Value Increment:** VI-1; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18).
- **Functional Requirement IDs:** [FR-007](prd-functional-requirements.md#fr-007), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** nhận lịch từ POI được kiểm soát với kết quả kiểm rõ, **So that** tôi có điểm khởi đầu có căn cứ và không dùng lịch sai như lịch đạt.
- **Context & User Value:** Có lịch AI và biết vì sao có thể hoặc chưa thể dùng; tôi có điểm khởi đầu có căn cứ và không dùng lịch sai như lịch đạt. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Input hợp lệ; dataset/backend/validator có contract được review.
- **Acceptance Criteria references:** [AC-023](acceptance-criteria.md#ac-023), [AC-024](acceptance-criteria.md#ac-024), [AC-025](acceptance-criteria.md#ac-025), [AC-026](acceptance-criteria.md#ac-026), [AC-027](acceptance-criteria.md#ac-027), [AC-028](acceptance-criteria.md#ac-028). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-01, BR-03, BR-04, BR-05, BR-06, BR-07, BR-08, BR-10; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Người dùng có thể quay lại chỉnh sửa hoặc tạo lại lịch. Proposal soft chưa được chấp nhận không tự ghi đè current/record; khi data/validation thay đổi, ack cũ vô hiệu. Lifecycle và intent chỉnh proposal chờ M03/M09 review, không tự gán current=proposal để tái sử dụng editor.; Chặng xử lý theo FR-011/claim; non-required chưa kiểm phải nêu rõ, không lách missing required. Check dùng cho generation có identity/input tương ứng, không ép tạo draft giả.; Giờ có ngoại lệ/không biết: nêu giới hạn không mặc định24h. Knownnot-applicable cần policy/datareview có lý do, không dùng để nécheck.
- **Exception / Edge Cases:** EC-03, EC-04, EC-05, EC-07, EC-08, EC-09, EC-19; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-02, PD-03, PD-04, PD-05, PD-09; TE-01, TE-02, TE-03, TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-02/04/07; D03/D05; Task03 PO.; PER-01; INS-08; D09/D13; PO-21/11.; PER-01; INS-08/09; Task03 kiểm tra độc lập. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [generation](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1233), [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [hard](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không silent mock, không bịa POI/giá/giờ, không tự nới constraints.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-02, PD-03, PD-04, PD-05, PD-09; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-008"></a>

## US-008 — Phục hồi tạo lịch mà không mất nhu cầu

- **User Story ID:** US-008.
- **Epic / User Activity / User Task:** EP-03 — Nhận lịch có căn cứ; task: Phục hồi tạo lịch mà không mất nhu cầu.
- **Value Increment:** VI-1; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06).
- **Functional Requirement IDs:** [FR-008](prd-functional-requirements.md#fr-008).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** thử lại hoặc quay về form khi tạo lịch lỗi, **So that** tôi tiếp tục tác vụ mà không bị kết quả cũ kéo sang màn khác.
- **Context & User Value:** Có lịch AI và biết vì sao có thể hoặc chưa thể dùng; tôi tiếp tục tác vụ mà không bị kết quả cũ kéo sang màn khác. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Có ý định/request generation và input cần giữ.
- **Acceptance Criteria references:** [AC-029](acceptance-criteria.md#ac-029), [AC-030](acceptance-criteria.md#ac-030), [AC-031](acceptance-criteria.md#ac-031), [AC-032](acceptance-criteria.md#ac-032), [AC-033](acceptance-criteria.md#ac-033). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-04, BR-08, BR-10; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Hủy/quay form giữ input; response về sau không tự điều hướng/apply. Cách phục hồi generation unknown ngoài policy đã duyệt giữ PD-05.
- **Exception / Edge Cases:** EC-06, EC-17; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-02, PD-09; TE-02, TE-03. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-02/04/07; D03/D05; Task03 PO. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [generation](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1233), [generationError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1260), [generationUnknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1284); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không paid activation, không retry vô hạn hoặc tự dùng mock.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-02, PD-09; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-009"></a>

## US-009 — Nhận lịch phản ánh sở thích đã chọn

- **User Story ID:** US-009.
- **Epic / User Activity / User Task:** EP-03 — Nhận lịch có căn cứ; task: Nhận lịch phản ánh sở thích đã chọn.
- **Value Increment:** VI-3; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-07](../design/m03-ux-flow-screen-specification.md#feat-07).
- **Functional Requirement IDs:** [FR-009](prd-functional-requirements.md#fr-009).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** thấy sở thích tường minh ảnh hưởng POI và lời giải thích, **So that** tôi nhận được lịch phù hợp hơn nhưng vẫn giữ ràng buộc an toàn.
- **Context & User Value:** Có lịch AI và biết vì sao có thể hoặc chưa thể dùng; tôi nhận được lịch phù hợp hơn nhưng vẫn giữ ràng buộc an toàn. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should — ưu tiên cao FEAT-07/13/19 theo PO; conditional theo data/capacity/QA.
- **Preconditions:** Should ưu tiên FEAT-07 đủ dữ liệu/tag/QA.
- **Acceptance Criteria references:** [AC-034](acceptance-criteria.md#ac-034), [AC-035](acceptance-criteria.md#ac-035), [AC-036](acceptance-criteria.md#ac-036). Expected còn thiếu: AC-036.
- **Business Rules references:** BR-01, BR-03, BR-04; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Optional rỗng không suy sở thích; thiếu POI phù hợp: nêu giới hạn, không gán thích ngầm hoặc bịa POI.
- **Exception / Edge Cases:** EC-03, EC-05; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-06; TE-01, TE-02, TE-06. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-01/02; D11 optional; tác động chưa đo. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [input](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không suy preference mặc định hoặc hứa mức relevance chưa đo.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-06; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-010"></a>

## US-010 — Hiểu dự toán khác ngân sách đầu vào

> Cập nhật hiện hành: [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01). Các bước “đọc cảnh báo/nguồn” cũ được hiểu là xem lại lịch và khoảng chi phí; không yêu cầu khối UI đã bỏ. Provenance/draft và guard vẫn lưu nội bộ.

- **User Story ID:** US-010.
- **Epic / User Activity / User Task:** EP-04 — Hiểu dự toán và cảnh báo; task: Hiểu dự toán khác ngân sách đầu vào.
- **Value Increment:** VI-1; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-09](../design/m03-ux-flow-screen-specification.md#feat-09), [FEAT-10](../design/m03-ux-flow-screen-specification.md#feat-10), [FEAT-12](../design/m03-ux-flow-screen-specification.md#feat-12).
- **Functional Requirement IDs:** [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** xem khoản tính, nguồn, khoảng tổng và phần còn thiếu, **So that** tôi biết tiền dự kiến chi thay vì tưởng tiền nhập là giá chuyến đi.
- **Context & User Value:** Quyết định dựa trên tiền dự kiến và mức chắc chắn; tôi biết tiền dự kiến chi thay vì tưởng tiền nhập là giá chuyến đi. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Có itinerary/ledger hoặc trạng thái thiếu nguồn rõ.
- **Acceptance Criteria references:** [AC-037](acceptance-criteria.md#ac-037), [AC-038](acceptance-criteria.md#ac-038), [AC-039](acceptance-criteria.md#ac-039), [AC-040](acceptance-criteria.md#ac-040), [AC-041](acceptance-criteria.md#ac-041), [AC-042](acceptance-criteria.md#ac-042). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-02, BR-03, BR-04, BR-05, BR-06, BR-08; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Mock/test vẫn nhãn mẫu; kết quả AI thật không bị gọi verified toàn diện chỉ vì JSON hợp lệ.; Khoản unknown không góp0; hiển thị phần đã biết và khoản required còn thiếu. Các trường dữ liệu đề xuất không tự là schema approved.; Required cost unknown: known subtotal khác total đủ, không báo within-budget; checkunknown chặn confirm. Display warning tối thiểu là safety core theo P03, dù FEAT-13Should enhancement chưa làm.
- **Exception / Edge Cases:** EC-07, EC-10; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-03, PD-05; TE-01, TE-03, TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-08/09; D06/D09; Task03.; PER-01; INS-03/09; PO-20/11 coverage; Task03.; PER-01; INS-03; Task03 budget direction. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [detail](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không thêm lưu trú/đi-đến vùng/chi cá nhân vào coverage đã chốt.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-03, PD-05; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-011"></a>

## US-011 — Xem ngày nào dự kiến chi nhiều

- **User Story ID:** US-011.
- **Epic / User Activity / User Task:** EP-04 — Hiểu dự toán và cảnh báo; task: Xem ngày nào dự kiến chi nhiều.
- **Value Increment:** VI-3; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-11](../design/m03-ux-flow-screen-specification.md#feat-11).
- **Functional Requirement IDs:** [FR-015](prd-functional-requirements.md#fr-015).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** xem phân bố chi phí từng ngày từ cùng ledger, **So that** tôi cân nhắc điều chỉnh ngày tốn kém mà không bị tổng sai.
- **Context & User Value:** Quyết định dựa trên tiền dự kiến và mức chắc chắn; tôi cân nhắc điều chỉnh ngày tốn kém mà không bị tổng sai. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should; conditional theo data/capacity/QA.
- **Preconditions:** Should đủ điều kiện, ledger gắn ngày/chặng.
- **Acceptance Criteria references:** [AC-043](acceptance-criteria.md#ac-043), [AC-044](acceptance-criteria.md#ac-044), [AC-045](acceptance-criteria.md#ac-045). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-06; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Ngày có unknown required không hiển thị tổng đủ; không lấy input budget chia số ngày hoặc lập spendingcap mới.
- **Exception / Edge Cases:** EC-07; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-03; TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-03; giả thuyết trình bày. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không ngân sách/số ngày hoặc daily spending cap mới.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-03; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-012"></a>

## US-012 — Hiểu dự toán gọn và giữ điều kiện kiểm tra ngân sách

> Cập nhật hiện hành: [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01). Các bước “đọc cảnh báo/nguồn” cũ được hiểu là xem lại lịch và khoảng chi phí; không yêu cầu khối UI đã bỏ. Provenance/draft và guard vẫn lưu nội bộ.

- **User Story ID:** US-012.
- **Epic / User Activity / User Task:** EP-04 — Hiểu dự toán và cảnh báo; task: Hiểu dự toán gọn và giữ điều kiện kiểm tra ngân sách.
- **Value Increment:** VI-3; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-13](../design/m03-ux-flow-screen-specification.md#feat-13).
- **Functional Requirement IDs:** [FR-016](prd-functional-requirements.md#fr-016).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01, **I want** thấy khoảng chi phí dự kiến gọn và xem lại lịch trước khi nhận, **So that** tôi quyết định mà không phải đọc nhiều khối cảnh báo và nguồn lặp lại.
- **Context & User Value:** Quyết định dựa trên tiền dự kiến và mức chắc chắn; tôi quyết định vượt tiền có chủ đích thay vì bỏ qua cảnh báo. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should — ưu tiên cao FEAT-07/13/19 theo PO; conditional theo data/capacity/QA.
- **Preconditions:** Should ưu tiên FEAT-13 đủ điều kiện; core classification đã chạy.
- **Acceptance Criteria references:** [AC-046](acceptance-criteria.md#ac-046), [AC-047](acceptance-criteria.md#ac-047), [AC-048](acceptance-criteria.md#ac-048). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-05, BR-06, BR-08; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Không yêu cầu enhancement cảnh báo/nguồn hiển thị. Core vẫn phân loại ngân sách, lưu ledger và chặn hard/unknown/error/stale; soft vẫn cần xác nhận xem lại riêng.
- **Exception / Edge Cases:** EC-07, EC-08, EC-09, EC-10, EC-12; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-03, PD-04, PD-09; TE-03, TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-03; policy mới. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [soft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không khôi phục các banner và nút nguồn đã bỏ; không bỏ validator hoặc acknowledgment bằng thay đổi UI.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-03, PD-04, PD-09; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-013"></a>

## US-013 — Chấp nhận hoặc lưu proposal soft sau khi đã đọc

> Cập nhật hiện hành: [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01). Các bước “đọc cảnh báo/nguồn” cũ được hiểu là xem lại lịch và khoảng chi phí; không yêu cầu khối UI đã bỏ. Provenance/draft và guard vẫn lưu nội bộ.

- **User Story ID:** US-013.
- **Epic / User Activity / User Task:** EP-04 — Hiểu dự toán và cảnh báo; task: Chấp nhận hoặc lưu proposal soft sau khi đã đọc.
- **Value Increment:** VI-1; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06), [FEAT-09](../design/m03-ux-flow-screen-specification.md#feat-09), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-21](../design/m03-ux-flow-screen-specification.md#feat-21).
- **Functional Requirement IDs:** [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** xem lại proposal và chi phí dự kiến rồi xác nhận riêng trước nhận/lưu, **So that** tôi quyết định có chủ đích mà không ghi đè lịch cũ.
- **Context & User Value:** Quyết định dựa trên tiền dự kiến và mức chắc chắn; tôi chọn chấp nhận/lưu có chủ đích mà không bị ghi đè lịch cũ. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Initial generation chỉ budget soft, đủ required data và không blocker.
- **Acceptance Criteria references:** [AC-049](acceptance-criteria.md#ac-049), [AC-050](acceptance-criteria.md#ac-050), [AC-051](acceptance-criteria.md#ac-051), [AC-052](acceptance-criteria.md#ac-052), [AC-053](acceptance-criteria.md#ac-053), [AC-054](acceptance-criteria.md#ac-054), [AC-055](acceptance-criteria.md#ac-055). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-01, BR-03, BR-04, BR-05, BR-06, BR-08, BR-09, BR-10; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Người dùng có thể quay lại chỉnh sửa hoặc tạo lại lịch. Proposal soft chưa được chấp nhận không tự ghi đè current/record; khi data/validation thay đổi, ack cũ vô hiệu. Lifecycle và intent chỉnh proposal chờ M03/M09 review, không tự gán current=proposal để tái sử dụng editor.; Mock/test vẫn nhãn mẫu; kết quả AI thật không bị gọi verified toàn diện chỉ vì JSON hợp lệ.; Không-soft không cần ack mới; no-soft initial giữ Timeline → manual Save. Với proposal soft, người dùng quay lại chỉnh sửa/tạo lại thay vì chấp nhận; data/validation đổi luôn invalidate ack.; Write lỗi giữ current và trạng thái đã mở để retry đúng record, không tạo bản sao ngầm.
- **Exception / Edge Cases:** EC-07, EC-08, EC-09, EC-10, EC-11, EC-12, EC-17; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-04, PD-08, PD-09; TE-03, TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-02/04/07; D03/D05; Task03 PO.; PER-01; INS-08/09; D06/D09; Task03.; PER-01; INS-08; D09/D13; PO-21/11.; PER-01; INS-07; D04; PO-20/11. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [soft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402), [saveError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1800); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không Save-as-ack, không draft giả, không ép initial qua batch-confirm.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-04, PD-08, PD-09; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-014"></a>

## US-014 — Sửa nhiều tên và giờ mà giữ lịch hiện hành

- **User Story ID:** US-014.
- **Epic / User Activity / User Task:** EP-05 — Điều chỉnh và xác nhận; task: Sửa nhiều tên và giờ mà giữ lịch hiện hành.
- **Value Increment:** VI-2; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14).
- **Functional Requirement IDs:** [FR-017](prd-functional-requirements.md#fr-017).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** chỉnh nhiều hoạt động trong một bản nháp riêng, **So that** tôi thử thay đổi mà chưa làm mất lịch đang dùng.
- **Context & User Value:** Sửa lịch có kiểm soát, không mất bản hiện hành; tôi thử thay đổi mà chưa làm mất lịch đang dùng. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Có current hoặc ngữ cảnh chỉnh sửa đã được duyệt.
- **Acceptance Criteria references:** [AC-056](acceptance-criteria.md#ac-056), [AC-057](acceptance-criteria.md#ac-057), [AC-058](acceptance-criteria.md#ac-058), [AC-059](acceptance-criteria.md#ac-059). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-07, BR-08; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Sửa tiếp chỉ điều hướng giữ draft/revision nếu không đổi data; đổi tên không đồng nghĩa thay địa điểm/giá vé.
- **Exception / Edge Cases:** EC-09, EC-11, EC-12; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-04, PD-05; TE-03. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-02/08; D09/D13; PO-21/11. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [draft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1713), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không thêm/xóa/reorder/đổi POI trong thao tác name/time.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-04, PD-05; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-015"></a>

## US-015 — Biết bản sửa có đủ điều kiện xác nhận hay không

- **User Story ID:** US-015.
- **Epic / User Activity / User Task:** EP-05 — Điều chỉnh và xác nhận; task: Biết bản sửa có đủ điều kiện xác nhận hay không.
- **Value Increment:** VI-2; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18).
- **Functional Requirement IDs:** [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** kiểm tra đúng bản nháp hiện hành và xem vấn đề cụ thể, **So that** tôi không áp dụng bản sửa sai hoặc kết quả đã cũ.
- **Context & User Value:** Sửa lịch có kiểm soát, không mất bản hiện hành; tôi không áp dụng bản sửa sai hoặc kết quả đã cũ. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Có draft ID/revision và dữ liệu/check policy.
- **Acceptance Criteria references:** [AC-060](acceptance-criteria.md#ac-060), [AC-061](acceptance-criteria.md#ac-061), [AC-062](acceptance-criteria.md#ac-062), [AC-063](acceptance-criteria.md#ac-063), [AC-064](acceptance-criteria.md#ac-064), [AC-065](acceptance-criteria.md#ac-065), [AC-110](acceptance-criteria.md#ac-110). Expected còn thiếu: AC-065.
- **Business Rules references:** BR-03, BR-04, BR-05, BR-07, BR-08; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Chặng xử lý theo FR-011/claim; non-required chưa kiểm phải nêu rõ, không lách missing required. Check dùng cho generation có identity/input tương ứng, không ép tạo draft giả.; Giờ có ngoại lệ/không biết: nêu giới hạn không mặc định24h. Knownnot-applicable cần policy/datareview có lý do, không dùng để nécheck.
- **Exception / Edge Cases:** EC-08, EC-09, EC-11; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-03, PD-04, PD-05; TE-01, TE-03, TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-08; D09/D13; PO-21/11.; PER-01; INS-08/09; Task03 kiểm tra độc lập. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [checking](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1768), [hard](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780), [stale](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1338), [checkError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1369); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không dùng ready làm chứng nhận khả thi toàn diện.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-03, PD-04, PD-05; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-016"></a>

## US-016 — Review và xác nhận toàn bộ nhóm thay đổi

> Cập nhật hiện hành: [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01). Các bước “đọc cảnh báo/nguồn” cũ được hiểu là xem lại lịch và khoảng chi phí; không yêu cầu khối UI đã bỏ. Provenance/draft và guard vẫn lưu nội bộ.

- **User Story ID:** US-016.
- **Epic / User Activity / User Task:** EP-05 — Điều chỉnh và xác nhận; task: Review và xác nhận toàn bộ nhóm thay đổi.
- **Value Increment:** VI-2; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17).
- **Functional Requirement IDs:** [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** xem diff, acknowledgment nếu có soft rồi Confirm, **So that** tôi quyết định đúng cả nhóm thay đổi chỉ sau khi đã review.
- **Context & User Value:** Sửa lịch có kiểm soát, không mất bản hiện hành; tôi quyết định đúng cả nhóm thay đổi chỉ sau khi đã review. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Draft/check hiện hành; soft-only cần ack đúng binding.
- **Acceptance Criteria references:** [AC-066](acceptance-criteria.md#ac-066), [AC-067](acceptance-criteria.md#ac-067), [AC-068](acceptance-criteria.md#ac-068), [AC-069](acceptance-criteria.md#ac-069), [AC-070](acceptance-criteria.md#ac-070). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-05, BR-07, BR-08, BR-09; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Không-soft không cần ack mới; no-soft initial giữ Timeline → manual Save. Với proposal soft, người dùng quay lại chỉnh sửa/tạo lại thay vì chấp nhận; data/validation đổi luôn invalidate ack.; Chọn Sửa tiếp giữ draft; Hủy/Từ chối theo FR-021. Confirm không phải automatic-save hoặc đồng ý mọi check chưa chạy.
- **Exception / Edge Cases:** EC-11, EC-12; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-04, PD-05; TE-03. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-08; D09/D13; PO-21/11.; PER-01; INS-02/08; D09/D13; PO-21/11.; PER-01; INS-08; D09/D13; PO-21/11. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [soft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402), [updated](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1795), [stale](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1338); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không partial apply hoặc auto Save từ Confirm.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-04, PD-05; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-017"></a>

## US-017 — Bỏ hoặc tiếp tục bản nháp một cách an toàn

- **User Story ID:** US-017.
- **Epic / User Activity / User Task:** EP-05 — Điều chỉnh và xác nhận; task: Bỏ hoặc tiếp tục bản nháp một cách an toàn.
- **Value Increment:** VI-2; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14).
- **Functional Requirement IDs:** [FR-021](prd-functional-requirements.md#fr-021).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** xác nhận bỏ thay đổi hoặc tiếp tục sửa, **So that** tôi không mất lịch hiện hành vì bấm Hủy/Từ chối.
- **Context & User Value:** Sửa lịch có kiểm soát, không mất bản hiện hành; tôi không mất lịch hiện hành vì bấm Hủy/Từ chối. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Có draft và người dùng chọn Hủy hoặc Từ chối.
- **Acceptance Criteria references:** [AC-071](acceptance-criteria.md#ac-071), [AC-072](acceptance-criteria.md#ac-072), [AC-073](acceptance-criteria.md#ac-073). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-07, BR-08; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Chỉ Sửa tiếp từ Review không coi là thay dữ liệu. Gestures/background/routeguard ngoài flow đã duyệt còn PD-05.
- **Exception / Edge Cases:** EC-13, EC-17; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-05; TE-03. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-02/08; D09/D13; PO-21/11. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [discardDraft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1824), [discardReview](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1844), [draft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1713); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không tự chốt mọi gesture/background lifecycle mới.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-05; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-018"></a>

## US-018 — Thay một điểm dừng với kiểm tra lại

- **User Story ID:** US-018.
- **Epic / User Activity / User Task:** EP-05 — Điều chỉnh và xác nhận; task: Thay một điểm dừng với kiểm tra lại.
- **Value Increment:** VI-4; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-16](../design/m03-ux-flow-screen-specification.md#feat-16).
- **Functional Requirement IDs:** [FR-022](prd-functional-requirements.md#fr-022).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** thay một POI bằng lựa chọn whitelist rồi review hệ quả, **So that** tôi có điểm phù hợp hơn mà không tự đổi cấu trúc lịch.
- **Context & User Value:** Sửa lịch có kiểm soát, không mất bản hiện hành; tôi có điểm phù hợp hơn mà không tự đổi cấu trúc lịch. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Could; conditional theo data/capacity/QA; Could còn PO xác nhận sau core.
- **Preconditions:** Could được PO xác nhận sau core và contract đã review.
- **Acceptance Criteria references:** [AC-074](acceptance-criteria.md#ac-074), [AC-075](acceptance-criteria.md#ac-075), [AC-076](acceptance-criteria.md#ac-076). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-03, BR-04, BR-07, BR-08; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Không chọn thì giữ draft; không tự thêm/xóa/reorder hoặc giả đổi POI chỉ bằng name.
- **Exception / Edge Cases:** EC-07, EC-08, EC-11, EC-12; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-05, PD-07, PD-08; TE-01, TE-03, TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-01/02/08; giải pháp giả định. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [draft](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1713); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không structural add/delete, AI repair hoặc đổi tên để giả thay POI.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-05, PD-07, PD-08; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-019"></a>

## US-019 — Lưu rồi tìm lại đúng chuyến trên thiết bị

- **User Story ID:** US-019.
- **Epic / User Activity / User Task:** EP-06 — Giữ và dùng lại chuyến; task: Lưu rồi tìm lại đúng chuyến trên thiết bị.
- **Value Increment:** VI-1; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-21](../design/m03-ux-flow-screen-specification.md#feat-21), [FEAT-22](../design/m03-ux-flow-screen-specification.md#feat-22).
- **Functional Requirement IDs:** [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** lưu thủ công và chọn đúng bản để mở lại, **So that** tôi giữ được chuyến đã chấp nhận mà không cập nhật nhầm bản.
- **Context & User Value:** Lưu, tìm lại và đọc chuyến khi đang đi; tôi giữ được chuyến đã chấp nhận mà không cập nhật nhầm bản. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Current đủ điều kiện hoặc proposal đã đủ guard/intent; storage contract.
- **Acceptance Criteria references:** [AC-077](acceptance-criteria.md#ac-077), [AC-078](acceptance-criteria.md#ac-078), [AC-079](acceptance-criteria.md#ac-079), [AC-080](acceptance-criteria.md#ac-080), [AC-081](acceptance-criteria.md#ac-081), [AC-082](acceptance-criteria.md#ac-082), [AC-083](acceptance-criteria.md#ac-083). Expected còn thiếu: AC-083.
- **Business Rules references:** BR-05, BR-08, BR-09; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Write lỗi giữ current và trạng thái đã mở để retry đúng record, không tạo bản sao ngầm.; Không có record: empty/CTAPlanner; read-error: giữ dữ liệu và cho thử lại; incompatible không tự chuyển đổi/xóa.
- **Exception / Edge Cases:** EC-14, EC-15; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-04, PD-08, PD-09; TE-03, TE-04, TE-05. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-07; D04; PO-20/11.; PER-01; INS-07; record policy PO-20/11. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [saving](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1453), [saved](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1479), [saveError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1800), [trips](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846), [reading](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1869), [reopened](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541), [empty](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1698), [readError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1747); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không cloud sync hoặc tự migrate/xóa dữ liệu cũ.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-04, PD-08, PD-09; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-020"></a>

## US-020 — Đọc chuyến đã lưu khi mất mạng

- **User Story ID:** US-020.
- **Epic / User Activity / User Task:** EP-06 — Giữ và dùng lại chuyến; task: Đọc chuyến đã lưu khi mất mạng.
- **Value Increment:** VI-1; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-22](../design/m03-ux-flow-screen-specification.md#feat-22), [FEAT-25](../design/m03-ux-flow-screen-specification.md#feat-25).
- **Functional Requirement IDs:** [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** mở snapshot chuyến trên thiết bị khi không có Internet, **So that** tôi vẫn dùng được lịch đã lưu trong chuyến đi.
- **Context & User Value:** Lưu, tìm lại và đọc chuyến khi đang đi; tôi vẫn dùng được lịch đã lưu trong chuyến đi. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Must; core target còn release gates.
- **Preconditions:** Có record hợp lệ đã được lưu local.
- **Acceptance Criteria references:** [AC-084](acceptance-criteria.md#ac-084), [AC-085](acceptance-criteria.md#ac-085), [AC-086](acceptance-criteria.md#ac-086). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-09, BR-10; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Không có record: empty/CTAPlanner; read-error: giữ dữ liệu và cho thử lại; incompatible không tự chuyển đổi/xóa.; Chưa có record thì empty; nhãn offline nêu chỉ đọc dữ liệu đã lưu; kết nối lại không tự ghi đè snapshot bằng AI.
- **Exception / Edge Cases:** EC-15, EC-16; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-08; TE-05, TE-07. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-07; record policy PO-20/11.; PER-01; INS-07; D04/D07; PO-20/11. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [offline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1639), [trips](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846), [reopened](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541), [readError](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1747); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không AI/routing/catalog live offline.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-08; business behavior đã chốt, contract/data/evidence chưa sẵn sàng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-021"></a>

## US-021 — Đặt tên để nhận ra chuyến đã lưu

- **User Story ID:** US-021.
- **Epic / User Activity / User Task:** EP-06 — Giữ và dùng lại chuyến; task: Đặt tên để nhận ra chuyến đã lưu.
- **Value Increment:** VI-4; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-23](../design/m03-ux-flow-screen-specification.md#feat-23).
- **Functional Requirement IDs:** [FR-026](prd-functional-requirements.md#fr-026).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** đổi title một chuyến cụ thể, **So that** tôi tìm đúng chuyến dễ hơn mà không đổi hoạt động.
- **Context & User Value:** Lưu, tìm lại và đọc chuyến khi đang đi; tôi tìm đúng chuyến dễ hơn mà không đổi hoạt động. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should; conditional theo data/capacity/QA.
- **Preconditions:** Should đủ điều kiện; title/schema/backcompat đã review.
- **Acceptance Criteria references:** [AC-087](acceptance-criteria.md#ac-087), [AC-088](acceptance-criteria.md#ac-088), [AC-089](acceptance-criteria.md#ac-089). Expected còn thiếu: AC-089.
- **Business Rules references:** BR-09; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Hủy giữ tên cũ; textinvalid báo chữ và cho sửa, giới hạn tên chưa được tự đặt.
- **Exception / Edge Cases:** EC-20; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-08; TE-04, TE-05. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-07; giả thuyết hỗ trợ quản lý. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [trips](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không đổi Activity.name hoặc record ID.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-08; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-022"></a>

## US-022 — Xóa một chuyến có chủ đích

- **User Story ID:** US-022.
- **Epic / User Activity / User Task:** EP-06 — Giữ và dùng lại chuyến; task: Xóa một chuyến có chủ đích.
- **Value Increment:** VI-4; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-24](../design/m03-ux-flow-screen-specification.md#feat-24).
- **Functional Requirement IDs:** [FR-027](prd-functional-requirements.md#fr-027).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** xác nhận xóa đúng chuyến không còn muốn giữ, **So that** tôi kiểm soát danh sách mà không mất chuyến khác.
- **Context & User Value:** Lưu, tìm lại và đọc chuyến khi đang đi; tôi kiểm soát danh sách mà không mất chuyến khác. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should; conditional theo data/capacity/QA.
- **Preconditions:** Should đủ điều kiện; active-record/delete policy đã review.
- **Acceptance Criteria references:** [AC-090](acceptance-criteria.md#ac-090), [AC-091](acceptance-criteria.md#ac-091), [AC-092](acceptance-criteria.md#ac-092). Expected còn thiếu: AC-092.
- **Business Rules references:** BR-09; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Hủy không xóa; chuyến đang mở/current/save-later cần theo PD-08 đã quyết định, không tự chọn behavior.
- **Exception / Edge Cases:** EC-20; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-08; TE-04, TE-05. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-07; giả thuyết quản lý dữ liệu. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [trips](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không clear-all hoặc tự xóa dữ liệu không tương thích.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-08; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-023"></a>

## US-023 — Tìm điểm bắt đầu từ Trang chủ

- **User Story ID:** US-023.
- **Epic / User Activity / User Task:** EP-07 — Định hướng và hỗ trợ; task: Tìm điểm bắt đầu từ Trang chủ.
- **Value Increment:** VI-4; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-26](../design/m03-ux-flow-screen-specification.md#feat-26).
- **Functional Requirement IDs:** [FR-028](prd-functional-requirements.md#fr-028).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** mở Planner/Explore/Trips từ các đường vào rõ, **So that** tôi bắt đầu đúng tác vụ mà không tự tạo lịch ngoài ý muốn.
- **Context & User Value:** Tìm đúng chức năng và hiểu giới hạn dữ liệu; tôi bắt đầu đúng tác vụ mà không tự tạo lịch ngoài ý muốn. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Could; conditional theo data/capacity/QA; Could còn PO xác nhận sau core.
- **Preconditions:** Giữ UI đã có; nâng cấp Could chỉ sau core và PO xác nhận.
- **Acceptance Criteria references:** [AC-093](acceptance-criteria.md#ac-093), [AC-094](acceptance-criteria.md#ac-094). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-03, BR-10; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Mockdemo còn nhãn mẫu; không giả cá nhân hóa hoặc weather/booking.
- **Exception / Edge Cases:** Giới hạn dữ liệu/nhánh thay thế ở AC; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-07; TE-07. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-07; giả thuyết IA PO-24/11. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [home](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không dashboard service hoặc feature mới cho đẹp.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-07; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-024"></a>

## US-024 — Mở công cụ bản đồ ngoài cho điểm dừng

- **User Story ID:** US-024.
- **Epic / User Activity / User Task:** EP-07 — Định hướng và hỗ trợ; task: Mở công cụ bản đồ ngoài cho điểm dừng.
- **Value Increment:** VI-4; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-27](../design/m03-ux-flow-screen-specification.md#feat-27).
- **Functional Requirement IDs:** [FR-029](prd-functional-requirements.md#fr-029).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** mở địa điểm có tọa độ nguồn trong công cụ ngoài, **So that** tôi giảm công sao chép địa chỉ và vẫn giữ lịch khi link lỗi.
- **Context & User Value:** Tìm đúng chức năng và hiểu giới hạn dữ liệu; tôi giảm công sao chép địa chỉ và vẫn giữ lịch khi link lỗi. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Could; conditional theo data/capacity/QA; Could còn PO xác nhận sau core.
- **Preconditions:** Could được PO nhận và tọa độ được kiểm.
- **Acceptance Criteria references:** [AC-095](acceptance-criteria.md#ac-095), [AC-096](acceptance-criteria.md#ac-096), [AC-097](acceptance-criteria.md#ac-097). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-03, BR-05, BR-10; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Không ứng dụng bản đồ/thất bại link: báo không mở được, vẫn giữ lịch; không tự yêu cầu GPS hay bật paid API.
- **Exception / Edge Cases:** EC-21; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-07; TE-01, TE-07. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-08; D10; giải pháp hỗ trợ. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [detail](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652), [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không map nhúng, không coi link là ETA validation hoặc tự xin GPS.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-07; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-025"></a>

## US-025 — Hiểu dữ liệu ở chế độ khách

- **User Story ID:** US-025.
- **Epic / User Activity / User Task:** EP-07 — Định hướng và hỗ trợ; task: Hiểu dữ liệu ở chế độ khách.
- **Value Increment:** VI-4; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-28](../design/m03-ux-flow-screen-specification.md#feat-28).
- **Functional Requirement IDs:** [FR-030](prd-functional-requirements.md#fr-030).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** đọc thông tin guest/local/provider và nguồn sử dụng, **So that** tôi biết dữ liệu đi đâu mà không cần đăng nhập.
- **Context & User Value:** Tìm đúng chức năng và hiểu giới hạn dữ liệu; tôi biết dữ liệu đi đâu mà không cần đăng nhập. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Could; conditional theo data/capacity/QA; Could còn PO xác nhận sau core.
- **Preconditions:** Giữ Personal hiện có; nâng cấp Could cần PO xác nhận.
- **Acceptance Criteria references:** [AC-098](acceptance-criteria.md#ac-098), [AC-099](acceptance-criteria.md#ac-099), [AC-100](acceptance-criteria.md#ac-100). Expected còn thiếu: AC-100.
- **Business Rules references:** BR-09, BR-10; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Không tài khoản/cloud không hiện nhưđã có; metadata/privacy thay theo release policy sau review.
- **Exception / Edge Cases:** Giới hạn dữ liệu/nhánh thay thế ở AC; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-02, PD-07; TE-02, TE-07. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; D04; PO-24/11; không có insight riêng cho tab. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [personal](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-772), [privacy](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-954), [credits](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1009); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không auth/cloud mới hoặc tự chọn retention.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-02, PD-07; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-026"></a>

## US-026 — Tìm hướng dẫn và giới hạn khi cần

- **User Story ID:** US-026.
- **Epic / User Activity / User Task:** EP-07 — Định hướng và hỗ trợ; task: Tìm hướng dẫn và giới hạn khi cần.
- **Value Increment:** VI-4; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-29](../design/m03-ux-flow-screen-specification.md#feat-29).
- **Functional Requirement IDs:** [FR-031](prd-functional-requirements.md#fr-031).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** đọc cách lập/sửa/lưu và xử lý unknown/offline, **So that** tôi tự phục hồi và không hiểu nhầm AI là luôn đúng.
- **Context & User Value:** Tìm đúng chức năng và hiểu giới hạn dữ liệu; tôi tự phục hồi và không hiểu nhầm AI là luôn đúng. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should; conditional theo data/capacity/QA.
- **Preconditions:** Should được triển khai; core error messages vẫn bắt buộc riêng.
- **Acceptance Criteria references:** [AC-101](acceptance-criteria.md#ac-101), [AC-102](acceptance-criteria.md#ac-102). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-03, BR-05, BR-06, BR-09, BR-10; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Các nội dung chưa verified phải nêu giới hạn; không live support/chatbot mới.
- **Exception / Edge Cases:** Giới hạn dữ liệu/nhánh thay thế ở AC; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-02, PD-06; TE-06, TE-07. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-05/09; D06; Task03. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [help](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-903), [privacy](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-954), [credits](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1009); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không chatbot tự do/live support; ảnh không là nguồn giá/giờ.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-02, PD-06; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-027"></a>

## US-027 — Có lịch được sắp theo ràng buộc có thể giải thích

- **User Story ID:** US-027.
- **Epic / User Activity / User Task:** EP-03 — Nhận lịch có căn cứ; task: Có lịch được sắp theo ràng buộc có thể giải thích.
- **Value Increment:** VI-3; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-08](../design/m03-ux-flow-screen-specification.md#feat-08).
- **Functional Requirement IDs:** [FR-010](prd-functional-requirements.md#fr-010).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** nhận phân bố hoạt động theo constraints mà tôi đã khai báo, **So that** tôi không phải ghép một lịch đẹp nhưng sai giờ/tiền.
- **Context & User Value:** Có lịch AI và biết vì sao có thể hoặc chưa thể dùng; tôi không phải ghép một lịch đẹp nhưng sai giờ/tiền. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should; conditional theo data/capacity/QA.
- **Preconditions:** Should đủ data/capacity/QA, validator core hoạt động.
- **Acceptance Criteria references:** [AC-103](acceptance-criteria.md#ac-103), [AC-104](acceptance-criteria.md#ac-104), [AC-105](acceptance-criteria.md#ac-105). Expected logical được đặc tả; chưa có execution evidence.
- **Business Rules references:** BR-01, BR-04, BR-05, BR-06; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Không có mode/ETA: không mặc định; nêu chưa kiểm chặng và không full-feasibility claim. Không có nghiệm hợp lệ: không bịa lịch đạt.
- **Exception / Edge Cases:** EC-03, EC-09, EC-18; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-05; TE-01, TE-02, TE-03, TE-04. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-02/03/08. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [input](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658), [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không hứa optimum toàn cục hoặc nới constraints ngầm.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-05; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

<a id="us-028"></a>

## US-028 — Biết thời gian chuyển điểm đã được kiểm đến đâu

- **User Story ID:** US-028.
- **Epic / User Activity / User Task:** EP-03 — Nhận lịch có căn cứ; task: Biết thời gian chuyển điểm đã được kiểm đến đâu.
- **Value Increment:** VI-3; dùng lại core ở increment khác theo [Value Flow](story-map-and-value-flow.md).
- **Feature ID:** [FEAT-19](../design/m03-ux-flow-screen-specification.md#feat-19).
- **Functional Requirement IDs:** [FR-011](prd-functional-requirements.md#fr-011).
- **Persona:** PER-01, người trẻ 18–25 tự lập chuyến, guest; [persona là mô hình tổng hợp](../research/personas.md), không interview mới.
- **User Story:** **As a** người dùng PER-01 tự lập chuyến, **I want** xem kiểm tra chặng theo mode và nguồn phù hợp, **So that** tôi không tưởng lịch đã đủ tính khả thi khi chưa có ETA căn cứ.
- **Context & User Value:** Có lịch AI và biết vì sao có thể hoặc chưa thể dùng; tôi không tưởng lịch đã đủ tính khả thi khi chưa có ETA căn cứ. Đây là giá trị nhắm tới, chưa là kết quả usability/AI/native đã đo.
- **Priority:** Should — ưu tiên cao FEAT-07/13/19 theo PO; conditional theo data/capacity/QA.
- **Preconditions:** Should ưu tiên FEAT-19; mode do người dùng chọn nếu có.
- **Acceptance Criteria references:** [AC-106](acceptance-criteria.md#ac-106), [AC-107](acceptance-criteria.md#ac-107), [AC-108](acceptance-criteria.md#ac-108), [AC-109](acceptance-criteria.md#ac-109). Expected còn thiếu: AC-109.
- **Business Rules references:** BR-01, BR-04, BR-05; [nguồn BR-01..10](week-03-mvp-scope.md), không tạo BR mới.
- **Alternative Flow:** Thiếu mode/chặng: nêu chưa kiểm, không ETA mặc định. Applicability/representation kết quả và taxonomy lỗi chặng PD-05; không tự gán severity mới.
- **Exception / Edge Cases:** EC-18; các error/recovery/guard được đặc tả tại AC liên kết và [EC nguồn](prd.md#edge-case-analysis).
- **Dependencies / Technical Notes:** PD-01, PD-05; TE-01, TE-03. Đây là data/contract/evidence/gate, không task FE/BE/DB độc lập hoàn tất value; [register nguồn](prd.md#pending-decisions). Logical contract không tự là fields/enums/API approved.
- **Research/Decision references:** PER-01; INS-08/09. [Evidence Register](../research/evidence-register.md); PO-2026-11-30-01/02 và [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03). Không có insight trực tiếp cho một control/technical enabler thì truy từ BR/PO, không bịa survey.
- **Screen/Flow/Figma / Design Notes:** [timeline](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685), [review](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750), [unknown](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780); [M03 initial flow](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow); [Task07 impact](story-map-and-value-flow.md#design-impact). DS2.1 giữ nguyên; không sửa Figma ở Task05.
- **Out of Scope:** Không mặc định mode/ETA hoặc dùng map link thay route check.
- **Approval Status:** CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — PO-2026-11-30-04; không là technical/code/release approval.
- **Readiness Status / Open Questions:** BLOCKED_FOR_DEVELOPMENT: PD-01, PD-05; Conditional scope còn điều kiện riêng; estimate và sprint size PENDING. Không yêu cầu PO chốt lại policy đã approved.
- **Verification Status:** NOT RUN; AC không có PASS chỉ vì được viết hoặc liên kết.

## US-029 — Xem địa điểm và lịch trình trên bản đồ

Là khách du lịch, tôi muốn xem địa điểm/thứ tự theo ngày, thẻ giá/giờ và danh sách kéo đồng bộ, cùng tuyến theo phương tiện, để hiểu hành trình trước khi đi. [Map 1–5](initiatives/embedded-map/upgrade-1-5.md), FR-033.1–.4, [AC-MAP-012–031](initiatives/embedded-map/acceptance-criteria.md). Chỉ đường ngoài liên kết US-024/FR-029; không tạo story trùng. Thời lượng route là ước tính, chưa chọn provider; không thay lịch/validation. Yêu cầu được giao11/12/2026, chưa nghiệm thu nâng cấp, tách baseline28 stories.

### US-029 — Bổ sung mục6

Là khách du lịch, tôi muốn chủ động xem mình đang ở đâu trên Map và có thể từ chối quyền mà vẫn khám phá được. [FR-033.6 / AC-MAP-032–041](initiatives/embedded-map/current-location.md). Không tự định vị, theo dõi nền hoặc lưu tọa độ vào chuyến.

### US-029 — Lớp tiện ích hỗ trợ

Người dùng có thể mở Tiện ích trên Map để tìm cơ sở y tế, công an và nhà thuốc từ GeoJSON được cung cấp, xem thông tin nguồn và mở chỉ đường. [FR-033.7 / AC042–047](initiatives/embedded-map/utilities.md). Không đưa tiện ích vào lịch tham quan hoặc AI Planner, không coi dữ liệu thiếu là mở24/7 hoặc có cấp cứu.
