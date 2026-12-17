---
artifact: story-map-and-value-flow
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


# Task05 — User Story Map & Value Flow

## Hành trình mở rộng

Đề xuất sau MVP, chờ duyệt chi tiết. [Phạm vi và trạng thái](./decision-log.md#account-chat-scope).

- **Tài khoản** — Cá nhân → đăng ký hoặc đăng nhập → cập nhật hồ sơ → đăng xuất. Có thể bỏ qua để dùng chế độ khách.
- **Chuyến đi** — Lưu trên máy → chọn chuyến đồng bộ → mở trên máy khác → xử lý khác biệt nếu đã sửa ở cả hai máy.
- **Trợ lý** — Chi tiết địa điểm hoặc Timeline → đặt câu hỏi → xem trả lời → nếu yêu cầu sửa lịch, xem khác biệt → kiểm tra → xác nhận hoặc bỏ thay đổi.

Đề xuất làm tài khoản trước hồ sơ và đồng bộ. Hỏi đáp POI có thể phát triển riêng. Chỉnh lịch qua chat phụ thuộc luồng kiểm tra hiện tại.

## Hướng hiện hành — điều chỉnh theo người dùng 07/12/2026

Áp dụng [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01) cho các phần giao diện/ngân sách dưới đây. Quyết định mới thay phần mô tả cũ mâu thuẫn đúng phạm vi này; không biến toàn bộ tài liệu hoặc kết quả kiểm thử cũ thành đã nghiệm thu.

- **Ngân sách đầu vào:** chỉ nhập tổng tiền cả nhóm. Không chọn cơ sở hoặc nhập theo người; số người chỉ dùng tính bình quân tham khảo và quantity chi phí. Đổi số người không tự nhân lại tổng nhóm.
- **Proposal/Timeline:** giữ nguồn Gemini/thuật toán và khoảng chi phí dự kiến. Không yêu cầu các khối cảnh báo giải thích lặp lại, danh sách nguồn hoặc nút Xem phạm vi và nguồn dự toán. Hệ thống vẫn lưu ledger/coverage/evidence, kiểm tra hard/unknown/error/stale, và giữ xác nhận xem lại khi có soft result. Không mặc định giá thiếu là0 hoặc dữ liệu estimated là verified.
- **POI Detail:** giá → giờ tham quan → giới thiệu đầy đủ → các đề mục câu chuyện động. Không hiển thị nhãn bản nháp, khối địa chỉ riêng, mục lục, danh sách nguồn cuối bài, nút Về đầu trang hoặc Thông tin bổ sung và bản quyền ảnh. Dữ liệu draft/địa chỉ/nguồn/quyền ảnh vẫn được lưu; không coi ẩn nhãn là đã xác minh. Không yêu cầu xóa đoạn vị trí trong câu chuyện.
- Chỉ là thay đổi yêu cầu nêu trên; các pending/gates, dữ liệu cần xác minh và kiểm thử native còn mở giữ nguyên. Các đoạn mô tả cũ chưa được sửa ở phụ lục/lịch sử phải đọc theo phạm vi override này.



Nguồn [PO acceptance Task04/Task05](decision-log.md#po-2026-11-30-03), [Approved Scope](week-03-mvp-scope.md), [PRD](prd.md)/[FR](prd-functional-requirements.md). Giữ VI-1..4, không tách UI/API/DB thành giá trị hoàn chỉnh. File này định nghĩa mapping/plan/enablers/design impact; story detail ở [Stories](user-stories.md), Given/When/Then ở [AC](acceptance-criteria.md), trace mở rộng ở [RTM](requirements-traceability.md).

Task05 được PO nghiệm thu tài liệu nghiệp vụ có điều kiện tại [PO-2026-11-30-04](decision-log.md#po-2026-11-30-04); không story/AC nào có execution PASS. Số Epic/US/AC được suy từ tác vụ và risk branches, không quota bắt buộc. Dataset/provider/contracts/capacity còn pending theo [PD register](prd.md#pending-decisions)/G1–G8; code prototype có sẵn không chứng minh release đã đạt.

## 1. Story Map — goal → activity → task → story → AC → VI

```text
Goal: chuẩn bị và dùng được một chuyến có căn cứ, tiền rõ, sửa an toàn
   |
   +-- EP-01 Tìm hiểu POI ------ xem nguồn / tìm-lọc / gợi ý / lọc giá
   +-- EP-02 Khai báo ---------- ràng buộc hợp lệ / canonical group budget
   +-- EP-03 Nhận lịch --------- real AI + kiểm / recovery / preference / travel
   +-- EP-04 Hiểu tiền --------- ledger-range / warning / proposal soft review-ack
   +-- EP-05 Điều chỉnh -------- draft -> check -> review/ack -> atomic confirm/hủy
   +-- EP-06 Giữ và dùng ------- manual Save -> đúng record -> offline; rename/delete
   +-- EP-07 Hỗ trợ ------------ điểm vào / mapngoài / guest/privacy / help

VI-1: catalog tối thiểu -> input -> real AI/requiredchecks -> Timeline/range
      -> [soft-only: proposal + review + ACK riêng + explicit chấp nhận/lưu]
      -> [no-soft: manual Save] -> local Reopen / offline
VI-2: mở bảnlịch -> draft -> check -> diff/ACK nếu soft -> atomic Confirm hoặc discard
      -> manual Save update; current cònnguyên khi chưaconfirm
VI-3: search/tag/preference + dailycost/warning/travel -> reusecore -> lưu/dùng lại
      Should07/13/19 ưu tiên khi đủ data/capacity/QA
VI-4: conditional quảnlý/hỗtrợ; Could sau core + PO xácnhận, không làmtoàn bộ
```

| User goal / Activity | User task → Story | AC | Primary VI |
| --- | --- | --- | --- |
| Hiểu lựa chọn địa điểm trước khi lập chuyến / EP-01 Khám phá và tìm hiểu | Hiểu địa điểm từ thông tin có nguồn → [US-001](user-stories.md#us-001) | [AC-001](acceptance-criteria.md#ac-001), [AC-002](acceptance-criteria.md#ac-002), [AC-003](acceptance-criteria.md#ac-003) | VI-1 |
| Hiểu lựa chọn địa điểm trước khi lập chuyến / EP-01 Khám phá và tìm hiểu | Thu hẹp địa điểm bằng tìm kiếm và bộ lọc → [US-002](user-stories.md#us-002) | [AC-004](acceptance-criteria.md#ac-004), [AC-005](acceptance-criteria.md#ac-005), [AC-006](acceptance-criteria.md#ac-006) | VI-3 |
| Hiểu lựa chọn địa điểm trước khi lập chuyến / EP-01 Khám phá và tìm hiểu | Hiểu vì sao địa điểm phù hợp sở thích → [US-003](user-stories.md#us-003) | [AC-007](acceptance-criteria.md#ac-007), [AC-008](acceptance-criteria.md#ac-008), [AC-009](acceptance-criteria.md#ac-009) | VI-3 |
| Hiểu lựa chọn địa điểm trước khi lập chuyến / EP-01 Khám phá và tìm hiểu | Lọc giá địa điểm mà không hiểu sai ngân sách → [US-004](user-stories.md#us-004) | [AC-010](acceptance-criteria.md#ac-010), [AC-011](acceptance-criteria.md#ac-011), [AC-012](acceptance-criteria.md#ac-012) | VI-4 |
| Diễn đạt ràng buộc chuyến đi chính xác / EP-02 Khai báo nhu cầu | Khai báo chuyến đi hợp lệ → [US-005](user-stories.md#us-005) | [AC-013](acceptance-criteria.md#ac-013), [AC-014](acceptance-criteria.md#ac-014), [AC-015](acceptance-criteria.md#ac-015), [AC-016](acceptance-criteria.md#ac-016), [AC-017](acceptance-criteria.md#ac-017), [AC-018](acceptance-criteria.md#ac-018), [AC-111](acceptance-criteria.md#ac-111) | VI-1 |
| Diễn đạt ràng buộc chuyến đi chính xác / EP-02 Khai báo nhu cầu | Nhập tổng ngân sách cả nhóm → [US-006](user-stories.md#us-006) | [AC-019](acceptance-criteria.md#ac-019), [AC-020](acceptance-criteria.md#ac-020), [AC-021](acceptance-criteria.md#ac-021), [AC-022](acceptance-criteria.md#ac-022) | VI-1 |
| Có lịch AI và biết vì sao có thể hoặc chưa thể dùng / EP-03 Nhận lịch có căn cứ | Nhận lịch AI thật đã được kiểm độc lập → [US-007](user-stories.md#us-007) | [AC-023](acceptance-criteria.md#ac-023), [AC-024](acceptance-criteria.md#ac-024), [AC-025](acceptance-criteria.md#ac-025), [AC-026](acceptance-criteria.md#ac-026), [AC-027](acceptance-criteria.md#ac-027), [AC-028](acceptance-criteria.md#ac-028) | VI-1 |
| Có lịch AI và biết vì sao có thể hoặc chưa thể dùng / EP-03 Nhận lịch có căn cứ | Phục hồi tạo lịch mà không mất nhu cầu → [US-008](user-stories.md#us-008) | [AC-029](acceptance-criteria.md#ac-029), [AC-030](acceptance-criteria.md#ac-030), [AC-031](acceptance-criteria.md#ac-031), [AC-032](acceptance-criteria.md#ac-032), [AC-033](acceptance-criteria.md#ac-033) | VI-1 |
| Có lịch AI và biết vì sao có thể hoặc chưa thể dùng / EP-03 Nhận lịch có căn cứ | Nhận lịch phản ánh sở thích đã chọn → [US-009](user-stories.md#us-009) | [AC-034](acceptance-criteria.md#ac-034), [AC-035](acceptance-criteria.md#ac-035), [AC-036](acceptance-criteria.md#ac-036) | VI-3 |
| Quyết định dựa trên tiền dự kiến và mức chắc chắn / EP-04 Hiểu dự toán và cảnh báo | Hiểu dự toán khác ngân sách đầu vào → [US-010](user-stories.md#us-010) | [AC-037](acceptance-criteria.md#ac-037), [AC-038](acceptance-criteria.md#ac-038), [AC-039](acceptance-criteria.md#ac-039), [AC-040](acceptance-criteria.md#ac-040), [AC-041](acceptance-criteria.md#ac-041), [AC-042](acceptance-criteria.md#ac-042) | VI-1 |
| Quyết định dựa trên tiền dự kiến và mức chắc chắn / EP-04 Hiểu dự toán và cảnh báo | Xem ngày nào dự kiến chi nhiều → [US-011](user-stories.md#us-011) | [AC-043](acceptance-criteria.md#ac-043), [AC-044](acceptance-criteria.md#ac-044), [AC-045](acceptance-criteria.md#ac-045) | VI-3 |
| Quyết định dựa trên tiền dự kiến và mức chắc chắn / EP-04 Hiểu dự toán và cảnh báo | Hiểu dự toán gọn và giữ kiểm tra ngân sách → [US-012](user-stories.md#us-012) | [AC-046](acceptance-criteria.md#ac-046), [AC-047](acceptance-criteria.md#ac-047), [AC-048](acceptance-criteria.md#ac-048) | VI-3 |
| Quyết định dựa trên tiền dự kiến và mức chắc chắn / EP-04 Hiểu dự toán và cảnh báo | Chấp nhận hoặc lưu proposal soft sau khi đã đọc → [US-013](user-stories.md#us-013) | [AC-049](acceptance-criteria.md#ac-049), [AC-050](acceptance-criteria.md#ac-050), [AC-051](acceptance-criteria.md#ac-051), [AC-052](acceptance-criteria.md#ac-052), [AC-053](acceptance-criteria.md#ac-053), [AC-054](acceptance-criteria.md#ac-054), [AC-055](acceptance-criteria.md#ac-055) | VI-1 |
| Sửa lịch có kiểm soát, không mất bản hiện hành / EP-05 Điều chỉnh và xác nhận | Sửa nhiều tên và giờ mà giữ lịch hiện hành → [US-014](user-stories.md#us-014) | [AC-056](acceptance-criteria.md#ac-056), [AC-057](acceptance-criteria.md#ac-057), [AC-058](acceptance-criteria.md#ac-058), [AC-059](acceptance-criteria.md#ac-059) | VI-2 |
| Sửa lịch có kiểm soát, không mất bản hiện hành / EP-05 Điều chỉnh và xác nhận | Biết bản sửa có đủ điều kiện xác nhận hay không → [US-015](user-stories.md#us-015) | [AC-060](acceptance-criteria.md#ac-060), [AC-061](acceptance-criteria.md#ac-061), [AC-062](acceptance-criteria.md#ac-062), [AC-063](acceptance-criteria.md#ac-063), [AC-064](acceptance-criteria.md#ac-064), [AC-065](acceptance-criteria.md#ac-065), [AC-110](acceptance-criteria.md#ac-110) | VI-2 |
| Sửa lịch có kiểm soát, không mất bản hiện hành / EP-05 Điều chỉnh và xác nhận | Review và xác nhận toàn bộ nhóm thay đổi → [US-016](user-stories.md#us-016) | [AC-066](acceptance-criteria.md#ac-066), [AC-067](acceptance-criteria.md#ac-067), [AC-068](acceptance-criteria.md#ac-068), [AC-069](acceptance-criteria.md#ac-069), [AC-070](acceptance-criteria.md#ac-070) | VI-2 |
| Sửa lịch có kiểm soát, không mất bản hiện hành / EP-05 Điều chỉnh và xác nhận | Bỏ hoặc tiếp tục bản nháp một cách an toàn → [US-017](user-stories.md#us-017) | [AC-071](acceptance-criteria.md#ac-071), [AC-072](acceptance-criteria.md#ac-072), [AC-073](acceptance-criteria.md#ac-073) | VI-2 |
| Sửa lịch có kiểm soát, không mất bản hiện hành / EP-05 Điều chỉnh và xác nhận | Thay một điểm dừng với kiểm tra lại → [US-018](user-stories.md#us-018) | [AC-074](acceptance-criteria.md#ac-074), [AC-075](acceptance-criteria.md#ac-075), [AC-076](acceptance-criteria.md#ac-076) | VI-4 |
| Lưu, tìm lại và đọc chuyến khi đang đi / EP-06 Giữ và dùng lại chuyến | Lưu rồi tìm lại đúng chuyến trên thiết bị → [US-019](user-stories.md#us-019) | [AC-077](acceptance-criteria.md#ac-077), [AC-078](acceptance-criteria.md#ac-078), [AC-079](acceptance-criteria.md#ac-079), [AC-080](acceptance-criteria.md#ac-080), [AC-081](acceptance-criteria.md#ac-081), [AC-082](acceptance-criteria.md#ac-082), [AC-083](acceptance-criteria.md#ac-083) | VI-1 |
| Lưu, tìm lại và đọc chuyến khi đang đi / EP-06 Giữ và dùng lại chuyến | Đọc chuyến đã lưu khi mất mạng → [US-020](user-stories.md#us-020) | [AC-084](acceptance-criteria.md#ac-084), [AC-085](acceptance-criteria.md#ac-085), [AC-086](acceptance-criteria.md#ac-086) | VI-1 |
| Lưu, tìm lại và đọc chuyến khi đang đi / EP-06 Giữ và dùng lại chuyến | Đặt tên để nhận ra chuyến đã lưu → [US-021](user-stories.md#us-021) | [AC-087](acceptance-criteria.md#ac-087), [AC-088](acceptance-criteria.md#ac-088), [AC-089](acceptance-criteria.md#ac-089) | VI-4 |
| Lưu, tìm lại và đọc chuyến khi đang đi / EP-06 Giữ và dùng lại chuyến | Xóa một chuyến có chủ đích → [US-022](user-stories.md#us-022) | [AC-090](acceptance-criteria.md#ac-090), [AC-091](acceptance-criteria.md#ac-091), [AC-092](acceptance-criteria.md#ac-092) | VI-4 |
| Tìm đúng chức năng và hiểu giới hạn dữ liệu / EP-07 Định hướng và hỗ trợ | Tìm điểm bắt đầu từ Trang chủ → [US-023](user-stories.md#us-023) | [AC-093](acceptance-criteria.md#ac-093), [AC-094](acceptance-criteria.md#ac-094) | VI-4 |
| Tìm đúng chức năng và hiểu giới hạn dữ liệu / EP-07 Định hướng và hỗ trợ | Mở công cụ bản đồ ngoài cho điểm dừng → [US-024](user-stories.md#us-024) | [AC-095](acceptance-criteria.md#ac-095), [AC-096](acceptance-criteria.md#ac-096), [AC-097](acceptance-criteria.md#ac-097) | VI-4 |
| Tìm đúng chức năng và hiểu giới hạn dữ liệu / EP-07 Định hướng và hỗ trợ | Hiểu dữ liệu ở chế độ khách → [US-025](user-stories.md#us-025) | [AC-098](acceptance-criteria.md#ac-098), [AC-099](acceptance-criteria.md#ac-099), [AC-100](acceptance-criteria.md#ac-100) | VI-4 |
| Tìm đúng chức năng và hiểu giới hạn dữ liệu / EP-07 Định hướng và hỗ trợ | Tìm hướng dẫn và giới hạn khi cần → [US-026](user-stories.md#us-026) | [AC-101](acceptance-criteria.md#ac-101), [AC-102](acceptance-criteria.md#ac-102) | VI-4 |
| Có lịch AI và biết vì sao có thể hoặc chưa thể dùng / EP-03 Nhận lịch có căn cứ | Có lịch được sắp theo ràng buộc có thể giải thích → [US-027](user-stories.md#us-027) | [AC-103](acceptance-criteria.md#ac-103), [AC-104](acceptance-criteria.md#ac-104), [AC-105](acceptance-criteria.md#ac-105) | VI-3 |
| Có lịch AI và biết vì sao có thể hoặc chưa thể dùng / EP-03 Nhận lịch có căn cứ | Biết thời gian chuyển điểm đã được kiểm đến đâu → [US-028](user-stories.md#us-028) | [AC-106](acceptance-criteria.md#ac-106), [AC-107](acceptance-criteria.md#ac-107), [AC-108](acceptance-criteria.md#ac-108), [AC-109](acceptance-criteria.md#ac-109) | VI-3 |

## 2. Value Increments — không là delivery dates hoặc quyền code

Entry condition và acceptance dưới là yêu cầu tương lai để kiểm chứng, **không là kết quả đã chạy**. Một story có thể dùng seed/fixture để test nhánh riêng, nhưng VI không DONE chỉ vì UI/API/database hoặc một happy-path chạy được. Reuse core và guard không bị loại khi Should/Could chưa được chọn.

<a id="vi-1"></a>

### VI-1 — Có một chuyến AI có căn cứ, hiểu tiền và mở lại khi đi

- **User Goal:** Có một chuyến AI có căn cứ, hiểu tiền và mở lại khi đi.
- **Pain Point / User Value:** INS-02/03/07 + D04/D07: sắp lịch/tính tiền/giữ thông tin rời rạc; có một chuyến ai có căn cứ, hiểu tiền và mở lại khi đi, chưa có uplift đo được.
- **End-to-End User Flow:** Input→AI thật/backend→independent validation→Timeline/estimate; soft-only proposal review/ack riêng rồi explicit chấp nhận/lưu; no-soft manual Save→local Reopen/offline.
- **Feature IDs:** [FEAT-01](../design/m03-ux-flow-screen-specification.md#feat-01), [FEAT-02](../design/m03-ux-flow-screen-specification.md#feat-02), [FEAT-06](../design/m03-ux-flow-screen-specification.md#feat-06), [FEAT-09](../design/m03-ux-flow-screen-specification.md#feat-09), [FEAT-10](../design/m03-ux-flow-screen-specification.md#feat-10), [FEAT-12](../design/m03-ux-flow-screen-specification.md#feat-12), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18), [FEAT-21](../design/m03-ux-flow-screen-specification.md#feat-21), [FEAT-22](../design/m03-ux-flow-screen-specification.md#feat-22), [FEAT-25](../design/m03-ux-flow-screen-specification.md#feat-25); priority nguồn giữ nguyên.
- **FR IDs:** [FR-001](prd-functional-requirements.md#fr-001), [FR-005](prd-functional-requirements.md#fr-005), [FR-006](prd-functional-requirements.md#fr-006), [FR-007](prd-functional-requirements.md#fr-007), [FR-008](prd-functional-requirements.md#fr-008), [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014), [FR-018](prd-functional-requirements.md#fr-018), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025), [FR-032](prd-functional-requirements.md#fr-032).
- **User Stories:** [US-001](user-stories.md#us-001), [US-005](user-stories.md#us-005), [US-006](user-stories.md#us-006), [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008), [US-010](user-stories.md#us-010), [US-013](user-stories.md#us-013), [US-019](user-stories.md#us-019), [US-020](user-stories.md#us-020). Validator/draft-check capability dùng chung TE-03; VI-1 không cần giả một draft hoặc đợi UI editor hoàn chỉnh để review proposal.
- **Acceptance Criteria:** [AC-001](acceptance-criteria.md#ac-001), [AC-002](acceptance-criteria.md#ac-002), [AC-003](acceptance-criteria.md#ac-003), [AC-013](acceptance-criteria.md#ac-013), [AC-014](acceptance-criteria.md#ac-014), [AC-015](acceptance-criteria.md#ac-015), [AC-016](acceptance-criteria.md#ac-016), [AC-017](acceptance-criteria.md#ac-017), [AC-018](acceptance-criteria.md#ac-018), [AC-111](acceptance-criteria.md#ac-111), [AC-019](acceptance-criteria.md#ac-019), [AC-020](acceptance-criteria.md#ac-020), [AC-021](acceptance-criteria.md#ac-021), [AC-022](acceptance-criteria.md#ac-022), [AC-023](acceptance-criteria.md#ac-023), [AC-024](acceptance-criteria.md#ac-024), [AC-025](acceptance-criteria.md#ac-025), [AC-026](acceptance-criteria.md#ac-026), [AC-027](acceptance-criteria.md#ac-027), [AC-028](acceptance-criteria.md#ac-028), [AC-029](acceptance-criteria.md#ac-029), [AC-030](acceptance-criteria.md#ac-030), [AC-031](acceptance-criteria.md#ac-031), [AC-032](acceptance-criteria.md#ac-032), [AC-033](acceptance-criteria.md#ac-033), [AC-037](acceptance-criteria.md#ac-037), [AC-038](acceptance-criteria.md#ac-038), [AC-039](acceptance-criteria.md#ac-039), [AC-040](acceptance-criteria.md#ac-040), [AC-041](acceptance-criteria.md#ac-041), [AC-042](acceptance-criteria.md#ac-042), [AC-049](acceptance-criteria.md#ac-049), [AC-050](acceptance-criteria.md#ac-050), [AC-051](acceptance-criteria.md#ac-051), [AC-052](acceptance-criteria.md#ac-052), [AC-053](acceptance-criteria.md#ac-053), [AC-054](acceptance-criteria.md#ac-054), [AC-055](acceptance-criteria.md#ac-055), [AC-077](acceptance-criteria.md#ac-077), [AC-078](acceptance-criteria.md#ac-078), [AC-079](acceptance-criteria.md#ac-079), [AC-080](acceptance-criteria.md#ac-080), [AC-081](acceptance-criteria.md#ac-081), [AC-082](acceptance-criteria.md#ac-082), [AC-083](acceptance-criteria.md#ac-083), [AC-084](acceptance-criteria.md#ac-084), [AC-085](acceptance-criteria.md#ac-085), [AC-086](acceptance-criteria.md#ac-086); reuse AC core khi tích hợp, không copy AC mới trùng đối tượng/intent.
- **Technical Enablers:** [TE-01](story-map-and-value-flow.md#te-01), [TE-02](story-map-and-value-flow.md#te-02), [TE-03](story-map-and-value-flow.md#te-03), [TE-04](story-map-and-value-flow.md#te-04), [TE-05](story-map-and-value-flow.md#te-05), [TE-07](story-map-and-value-flow.md#te-07).
- **Dependencies:** TE-01..07; PD-01/02/03/04/05/06/08/09, G7 availability; G1–G8 chưa vượt; mapping runtime và prerequisites FR tại phụ lụcPRD, không đồng nghĩa thứ tựsprint.
- **Entry Conditions:** Scope/PRD business approved; dataset/provider/check/ledger/snapshot contracts đủ case, quyền thực thi/test riêng được cấp; NOT đạt ở Task05.
- **Increment Acceptance Conditions:** Một request real AI được ghi evidence, đủ required checks và dự toán minh bạch, không apply hard/requiredunknown, proposal soft không Save-as-ack/currentoverwrite; lưu/mở cold-start đúng record; đủAC áp dụng theo scope và không còn expected chưa chốt trên nhánh phát hành; không báo PASS nếu chưa chạy.
- **Demo Scenario:** Dùng case 1ngày hoặc1–3ngày trong catalog đã kiểm, tạo lịch, xem range, chạy nhánh soft-safe và lưu rồi tắt mạng mở lại.
- **Verification Evidence cần thu thập:** Request/model/dataset/check versions có redaction; ledger expected; screenshots/tasktrace; guardnegative/fault logs; native offline evidence.
- **Release Gate / Pending-Blocked:** G1–G8; TE-01..07; PD-01/02/03/04/05/06/08/09, G7 availability; G1–G8 chưa vượt. Evidence hiện NOT RUN/PENDING; không tự đónggate.

<a id="vi-2"></a>

### VI-2 — Thử sửa và xác nhận đúng nhóm thay đổi

- **User Goal:** Thử sửa và xác nhận đúng nhóm thay đổi.
- **Pain Point / User Value:** INS-02/08 và D09/D13: khó điều chỉnh lịch mà giữ bản cũ; thử sửa và xác nhận đúng nhóm thay đổi, chưa có uplift đo được.
- **End-to-End User Flow:** Mở current/seed đủ nguồn→draft nhiều name/time→requiredcheck/ledgernew→Reviewdiff→ack nếu soft→atomic Confirm hoặc xác nhận bỏ→manual Saveupdate.
- **Feature IDs:** [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14), [FEAT-17](../design/m03-ux-flow-screen-specification.md#feat-17), [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18); priority nguồn giữ nguyên.
- **FR IDs:** [FR-017](prd-functional-requirements.md#fr-017), [FR-018](prd-functional-requirements.md#fr-018), [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020), [FR-021](prd-functional-requirements.md#fr-021), [FR-032](prd-functional-requirements.md#fr-032).
- **User Stories:** [US-014](user-stories.md#us-014), [US-015](user-stories.md#us-015), [US-016](user-stories.md#us-016), [US-017](user-stories.md#us-017). VI-1 core budget/validation/ack/save/offline được dùng lại; các AC core liên quan vẫn phải kiểm trong tổ hợp mới.
- **Acceptance Criteria:** [AC-056](acceptance-criteria.md#ac-056), [AC-057](acceptance-criteria.md#ac-057), [AC-058](acceptance-criteria.md#ac-058), [AC-059](acceptance-criteria.md#ac-059), [AC-060](acceptance-criteria.md#ac-060), [AC-061](acceptance-criteria.md#ac-061), [AC-062](acceptance-criteria.md#ac-062), [AC-063](acceptance-criteria.md#ac-063), [AC-064](acceptance-criteria.md#ac-064), [AC-065](acceptance-criteria.md#ac-065), [AC-110](acceptance-criteria.md#ac-110), [AC-066](acceptance-criteria.md#ac-066), [AC-067](acceptance-criteria.md#ac-067), [AC-068](acceptance-criteria.md#ac-068), [AC-069](acceptance-criteria.md#ac-069), [AC-070](acceptance-criteria.md#ac-070), [AC-071](acceptance-criteria.md#ac-071), [AC-072](acceptance-criteria.md#ac-072), [AC-073](acceptance-criteria.md#ac-073); reuse AC core khi tích hợp, không copy AC mới trùng đối tượng/intent.
- **Technical Enablers:** [TE-01](story-map-and-value-flow.md#te-01), [TE-03](story-map-and-value-flow.md#te-03), [TE-04](story-map-and-value-flow.md#te-04).
- **Dependencies:** TE-03/04/05/07; PD-01/03/04/05/08; QR-02/03 vẫn pending; mapping runtime và prerequisites FR tại phụ lụcPRD, không đồng nghĩa thứ tựsprint.
- **Entry Conditions:** VI-1 hoặc seed snapshot đủ căn cứ và contract editing/check/ack; chưa cần fullVI-3.
- **Increment Acceptance Conditions:** Current nguyên vẹn trước Confirm; revision/ack đúng đối tượng, recheck/datachanged chặn ack cũ; toàn batch apply một lần; cancel giữ current, save đúngopenedID; đủAC áp dụng theo scope và không còn expected chưa chốt trên nhánh phát hành; không báo PASS nếu chưa chạy.
- **Demo Scenario:** Sửa giờ hai hoạt động để tạo overlap, sửa lại/check, thử staleack rồi review/confirm; chạy nhánh discard độc lập.
- **Verification Evidence cần thu thập:** Before/after snapshots, diff/check/revision/ack negativecases, applyboundary tests, write-update evidence và nativeUX.
- **Release Gate / Pending-Blocked:** G4/G5/G6/G8 và data/capacity liên quan; TE-03/04/05/07; PD-01/03/04/05/08; QR-02/03 vẫn pending. Evidence hiện NOT RUN/PENDING; không tự đónggate.

<a id="vi-3"></a>

### VI-3 — Chọn phù hợp hơn và hiểu chi phí/chặng

- **User Goal:** Chọn phù hợp hơn và hiểu chi phí/chặng.
- **Pain Point / User Value:** INS-01/03/08: sàng lọc, chi phí và tính khả thi chưa rõ; chọn phù hợp hơn và hiểu chi phí/chặng, chưa có uplift đo được.
- **End-to-End User Flow:** Catalogsearch/tag→input preference→AI theo constraints→daily budget/warning details→travelcoverage→review/ack khi cần→save/reopen core.
- **Feature IDs:** [FEAT-03](../design/m03-ux-flow-screen-specification.md#feat-03), [FEAT-04](../design/m03-ux-flow-screen-specification.md#feat-04), [FEAT-07](../design/m03-ux-flow-screen-specification.md#feat-07), [FEAT-08](../design/m03-ux-flow-screen-specification.md#feat-08), [FEAT-11](../design/m03-ux-flow-screen-specification.md#feat-11), [FEAT-13](../design/m03-ux-flow-screen-specification.md#feat-13), [FEAT-19](../design/m03-ux-flow-screen-specification.md#feat-19); priority nguồn giữ nguyên.
- **FR IDs:** [FR-002](prd-functional-requirements.md#fr-002), [FR-003](prd-functional-requirements.md#fr-003), [FR-009](prd-functional-requirements.md#fr-009), [FR-010](prd-functional-requirements.md#fr-010), [FR-011](prd-functional-requirements.md#fr-011), [FR-015](prd-functional-requirements.md#fr-015), [FR-016](prd-functional-requirements.md#fr-016).
- **User Stories:** [US-002](user-stories.md#us-002), [US-003](user-stories.md#us-003), [US-009](user-stories.md#us-009), [US-011](user-stories.md#us-011), [US-012](user-stories.md#us-012), [US-027](user-stories.md#us-027), [US-028](user-stories.md#us-028). VI-1 core budget/validation/ack/save/offline được dùng lại; các AC core liên quan vẫn phải kiểm trong tổ hợp mới.
- **Acceptance Criteria:** [AC-004](acceptance-criteria.md#ac-004), [AC-005](acceptance-criteria.md#ac-005), [AC-006](acceptance-criteria.md#ac-006), [AC-007](acceptance-criteria.md#ac-007), [AC-008](acceptance-criteria.md#ac-008), [AC-009](acceptance-criteria.md#ac-009), [AC-034](acceptance-criteria.md#ac-034), [AC-035](acceptance-criteria.md#ac-035), [AC-036](acceptance-criteria.md#ac-036), [AC-043](acceptance-criteria.md#ac-043), [AC-044](acceptance-criteria.md#ac-044), [AC-045](acceptance-criteria.md#ac-045), [AC-046](acceptance-criteria.md#ac-046), [AC-047](acceptance-criteria.md#ac-047), [AC-048](acceptance-criteria.md#ac-048), [AC-103](acceptance-criteria.md#ac-103), [AC-104](acceptance-criteria.md#ac-104), [AC-105](acceptance-criteria.md#ac-105), [AC-106](acceptance-criteria.md#ac-106), [AC-107](acceptance-criteria.md#ac-107), [AC-108](acceptance-criteria.md#ac-108), [AC-109](acceptance-criteria.md#ac-109); reuse AC core khi tích hợp, không copy AC mới trùng đối tượng/intent.
- **Technical Enablers:** [TE-01](story-map-and-value-flow.md#te-01), [TE-02](story-map-and-value-flow.md#te-02), [TE-03](story-map-and-value-flow.md#te-03), [TE-04](story-map-and-value-flow.md#te-04), [TE-06](story-map-and-value-flow.md#te-06), [TE-07](story-map-and-value-flow.md#te-07).
- **Dependencies:** TE-01/02/03/04/06/07; PD-01/02/03/04/05/06 và capacity, không tự thêmETA hoặcsofttaxonomy; mapping runtime và prerequisites FR tại phụ lụcPRD, không đồng nghĩa thứ tựsprint.
- **Entry Conditions:** Core đủ gate; Should được chọn theo dữ liệu/capacity/QA, ưu tiên FEAT-07/13/19; tag/cost/mode coverage được review.
- **Increment Acceptance Conditions:** Preference có căn cứ/explanation; ngày/tổng reconcile; warning cùng ledger và không bypass blocker; full-feasibility chỉ khi đủ chặng; không làm mọiShould bằng mặc định; đủAC áp dụng theo scope và không còn expected chưa chốt trên nhánh phát hành; không báo PASS nếu chưa chạy.
- **Demo Scenario:** Dùng input có preference/mode, đối chiếu tag và ngày tốn tiền; thử missing mode để thấy claim không vượt data; lưu lịch đủđiều kiện.
- **Verification Evidence cần thu thập:** Relevance rubric/outputs; expectedledgerbyday; mode/chặngsource+validator results; task feedback và no implicit-default cases.
- **Release Gate / Pending-Blocked:** G1/G3/G4/G5/G7/G8; TE-01/02/03/04/06/07; PD-01/02/03/04/05/06 và capacity, không tự thêmETA hoặcsofttaxonomy. Evidence hiện NOT RUN/PENDING; không tự đónggate.

<a id="vi-4"></a>

### VI-4 — Quản lý và sử dụng các hỗ trợ có điều kiện

- **User Goal:** Quản lý và sử dụng các hỗ trợ có điều kiện.
- **Pain Point / User Value:** INS-07 giả thuyết quản lý + PO IA: khó nhận ra/chuyển công cụ/hiểu dữ liệu; quản lý và sử dụng các hỗ trợ có điều kiện, chưa có uplift đo được.
- **End-to-End User Flow:** Trips→rename/delete riêng→mở đúng record; Could replace→check/review; externalmap→quay lại; Home/Personal/Help chỉ hỗ trợ core.
- **Feature IDs:** [FEAT-05](../design/m03-ux-flow-screen-specification.md#feat-05), [FEAT-16](../design/m03-ux-flow-screen-specification.md#feat-16), [FEAT-23](../design/m03-ux-flow-screen-specification.md#feat-23), [FEAT-24](../design/m03-ux-flow-screen-specification.md#feat-24), [FEAT-26](../design/m03-ux-flow-screen-specification.md#feat-26), [FEAT-27](../design/m03-ux-flow-screen-specification.md#feat-27), [FEAT-28](../design/m03-ux-flow-screen-specification.md#feat-28), [FEAT-29](../design/m03-ux-flow-screen-specification.md#feat-29); priority nguồn giữ nguyên.
- **FR IDs:** [FR-004](prd-functional-requirements.md#fr-004), [FR-022](prd-functional-requirements.md#fr-022), [FR-026](prd-functional-requirements.md#fr-026), [FR-027](prd-functional-requirements.md#fr-027), [FR-028](prd-functional-requirements.md#fr-028), [FR-029](prd-functional-requirements.md#fr-029), [FR-030](prd-functional-requirements.md#fr-030), [FR-031](prd-functional-requirements.md#fr-031).
- **User Stories:** [US-004](user-stories.md#us-004), [US-018](user-stories.md#us-018), [US-021](user-stories.md#us-021), [US-022](user-stories.md#us-022), [US-023](user-stories.md#us-023), [US-024](user-stories.md#us-024), [US-025](user-stories.md#us-025), [US-026](user-stories.md#us-026). VI-1 core budget/validation/ack/save/offline được dùng lại; các AC core liên quan vẫn phải kiểm trong tổ hợp mới.
- **Acceptance Criteria:** [AC-010](acceptance-criteria.md#ac-010), [AC-011](acceptance-criteria.md#ac-011), [AC-012](acceptance-criteria.md#ac-012), [AC-074](acceptance-criteria.md#ac-074), [AC-075](acceptance-criteria.md#ac-075), [AC-076](acceptance-criteria.md#ac-076), [AC-087](acceptance-criteria.md#ac-087), [AC-088](acceptance-criteria.md#ac-088), [AC-089](acceptance-criteria.md#ac-089), [AC-090](acceptance-criteria.md#ac-090), [AC-091](acceptance-criteria.md#ac-091), [AC-092](acceptance-criteria.md#ac-092), [AC-093](acceptance-criteria.md#ac-093), [AC-094](acceptance-criteria.md#ac-094), [AC-095](acceptance-criteria.md#ac-095), [AC-096](acceptance-criteria.md#ac-096), [AC-097](acceptance-criteria.md#ac-097), [AC-098](acceptance-criteria.md#ac-098), [AC-099](acceptance-criteria.md#ac-099), [AC-100](acceptance-criteria.md#ac-100), [AC-101](acceptance-criteria.md#ac-101), [AC-102](acceptance-criteria.md#ac-102); reuse AC core khi tích hợp, không copy AC mới trùng đối tượng/intent.
- **Technical Enablers:** [TE-01](story-map-and-value-flow.md#te-01), [TE-02](story-map-and-value-flow.md#te-02), [TE-03](story-map-and-value-flow.md#te-03), [TE-04](story-map-and-value-flow.md#te-04), [TE-05](story-map-and-value-flow.md#te-05), [TE-06](story-map-and-value-flow.md#te-06), [TE-07](story-map-and-value-flow.md#te-07).
- **Dependencies:** TE-01/03/04/05/07 vàTE02privacy; PD-07/08/02; QR-02/03; không tự nhậnCouldREADY; mapping runtime và prerequisites FR tại phụ lụcPRD, không đồng nghĩa thứ tựsprint.
- **Entry Conditions:** Should còn lại theo data/capacity/QA; Could chỉ sau core và PO confirm; schema/backcompat/title/delete-active review xong.
- **Increment Acceptance Conditions:** Record khác nguyên vẹn; rename không đổiActivity.name; deletekhôngclearall; replace khôngadd/deletecấu trúc; map linkkhôngETAverified; supportingkhông mởdịchvụmới; đủAC áp dụng theo scope và không còn expected chưa chốt trên nhánh phát hành; không báo PASS nếu chưa chạy.
- **Demo Scenario:** Demo từng nhánh đã được chọn với seed/fixture riêng, không phải danh sách mọiCould đềuphải hoànthành.
- **Verification Evidence cần thu thập:** RecordcontentID comparison/failure recovery; linkpayload/platformfail evidence; copy/privacy/source review theo scope được triển khai.
- **Release Gate / Pending-Blocked:** G6/G7/G8 và gate data/contract liên quan; TE-01/03/04/05/07 vàTE02privacy; PD-07/08/02; QR-02/03; không tự nhậnCouldREADY. Evidence hiện NOT RUN/PENDING; không tự đónggate.

## 3. Technical Enablers — từ BR/PO/NFR, không giả survey need

Enabler là năng lực/dữ liệu/verification hỗ trợ story/VI, không user story “As a developer…” để lấp backlog. Các responsibility là hướng P10 đã duyệt, không assign người/giờ mới. Không chọn schema/API/taxonomy từ bảng này. Tất cả handoff còn BLOCKED/PENDING, implementation/verification mới NOT RUN.

<a id="te-01"></a>

### TE-01 — Catalog và data readiness

- **Need / source:** Nguồn/quyền/checkedAt/version/coverage, opening/cost/duration/tag/chặng được kiểm; knownzero/unknown/N-A không lẫn. Dữ liệu model không là nguồn. Nguồn: BR/PO và NFR/AI/DR tại [PRD](prd.md), không survey độc lập.
- **Supports Stories / VI:** [US-001](user-stories.md#us-001), [US-003](user-stories.md#us-003), [US-007](user-stories.md#us-007), [US-009](user-stories.md#us-009), [US-010](user-stories.md#us-010), [US-015](user-stories.md#us-015), [US-018](user-stories.md#us-018), [US-028](user-stories.md#us-028); VI-1, VI-2, VI-3, VI-4.
- **Acceptance / verification evidence:** năng lực/nguồn ở mô tả được đối chiếu contract/policy đã review và AC story tương ứng; evidence gắn version, không output mock thành real AI. Gate G1/G4/G5; field/threshold còn thiếu không được tự điền.
- **Dependencies / Readiness:** PD-01, PD-05; Chỉ có fixture mock, release dataset/source/freshness/coverage chưa verified. BLOCKED/PENDING trước handoff; không cần đóng mọi PD để review phần logic độc lập, nhưng không nghiệmthuE2E khi nhánh áp dụng còn thiếu.
- **Responsibility direction:** M02/M08 dữ liệu, M09 kỹ thuật, M10 coverage theo P10; chưa assign người/lịch. Availability/BA author-reviewer vẫnQ07pending; khônggiaoGitHubtask ởđây.

<a id="te-02"></a>

### TE-02 — Real AI/backend/quota/privacy

- **Need / source:** Spike/project/model thực, key server, payload tối thiểu, retry<=1/no billing/no silentmock; timeout/cost/retention theo evidence, không tự chọn thresholds. Nguồn: BR/PO và NFR/AI/DR tại [PRD](prd.md), không survey độc lập.
- **Supports Stories / VI:** [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008), [US-009](user-stories.md#us-009), [US-025](user-stories.md#us-025); VI-1, VI-3, VI-4.
- **Acceptance / verification evidence:** năng lực/nguồn ở mô tả được đối chiếu contract/policy đã review và AC story tương ứng; evidence gắn version, không output mock thành real AI. Gate G2/G3/G5; field/threshold còn thiếu không được tự điền.
- **Dependencies / Readiness:** PD-02; Chưa backend/model/account evidence; Gemini vẫn ứng viên; không chạy spike ở Task05. BLOCKED/PENDING trước handoff; không cần đóng mọi PD để review phần logic độc lập, nhưng không nghiệmthuE2E khi nhánh áp dụng còn thiếu.
- **Responsibility direction:** M09 Technical Lead, M08 AI/privacy, M01 policy theo P10. Availability/BA author-reviewer vẫnQ07pending; khônggiaoGitHubtask ởđây.

<a id="te-03"></a>

### TE-03 — Independent validator và identity/guard

- **Need / source:** Required checks; proposal/validation hiện hành khác draft/check/revision; acknowledgment riêng, invalidate, atomic apply/save boundary. Representation/schema/codes cần review, không fake draft. Nguồn: BR/PO và NFR/AI/DR tại [PRD](prd.md), không survey độc lập.
- **Supports Stories / VI:** [US-005](user-stories.md#us-005), [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008), [US-012](user-stories.md#us-012), [US-013](user-stories.md#us-013), [US-014](user-stories.md#us-014), [US-015](user-stories.md#us-015), [US-016](user-stories.md#us-016), [US-017](user-stories.md#us-017), [US-018](user-stories.md#us-018), [US-019](user-stories.md#us-019), [US-028](user-stories.md#us-028); VI-1, VI-2, VI-3, VI-4.
- **Acceptance / verification evidence:** năng lực/nguồn ở mô tả được đối chiếu contract/policy đã review và AC story tương ứng; evidence gắn version, không output mock thành real AI. Gate G2/G5/G6; field/threshold còn thiếu không được tự điền.
- **Dependencies / Readiness:** PD-04, PD-05, PD-09; Lifecycle/identity/check/apply state và taxonomy còn review; logical behavior approved không là field contract. BLOCKED/PENDING trước handoff; không cần đóng mọi PD để review phần logic độc lập, nhưng không nghiệmthuE2E khi nhánh áp dụng còn thiếu.
- **Responsibility direction:** M03 flow/M09 kỹ thuật, M10 tests theo P10. Availability/BA author-reviewer vẫnQ07pending; khônggiaoGitHubtask ởđây.

<a id="te-04"></a>

### TE-04 — Ledger/snapshot/contracts

- **Need / source:** Canonical groupVND và estimator độc lập; range/units/coverage; snapshot/record target/backcompat; không tự migrate0.1 hoặc chọn ORM/API/schema. Nguồn: BR/PO và NFR/AI/DR tại [PRD](prd.md), không survey độc lập.
- **Supports Stories / VI:** [US-006](user-stories.md#us-006), [US-010](user-stories.md#us-010), [US-011](user-stories.md#us-011), [US-012](user-stories.md#us-012), [US-013](user-stories.md#us-013), [US-018](user-stories.md#us-018), [US-019](user-stories.md#us-019), [US-021](user-stories.md#us-021), [US-022](user-stories.md#us-022); VI-1, VI-3, VI-4.
- **Acceptance / verification evidence:** năng lực/nguồn ở mô tả được đối chiếu contract/policy đã review và AC story tương ứng; evidence gắn version, không output mock thành real AI. Gate G4/G6; field/threshold còn thiếu không được tự điền.
- **Dependencies / Readiness:** PD-03, PD-08; Numeric representation, snapshot metadata, delete-active/read recovery pending. BLOCKED/PENDING trước handoff; không cần đóng mọi PD để review phần logic độc lập, nhưng không nghiệmthuE2E khi nhánh áp dụng còn thiếu.
- **Responsibility direction:** M09 contract, M02/M08 nguồn, M10 verification theo P10. Availability/BA author-reviewer vẫnQ07pending; khônggiaoGitHubtask ởđây.

<a id="te-05"></a>

### TE-05 — Native local/offline và storage evidence

- **Need / source:** Fixture/new-update/read/write/race/legacy tests và native cold-start airplane mode; record identity/snapshot không cần provider để đọc. Nguồn: BR/PO và NFR/AI/DR tại [PRD](prd.md), không survey độc lập.
- **Supports Stories / VI:** [US-019](user-stories.md#us-019), [US-020](user-stories.md#us-020), [US-021](user-stories.md#us-021), [US-022](user-stories.md#us-022); VI-1, VI-4.
- **Acceptance / verification evidence:** năng lực/nguồn ở mô tả được đối chiếu contract/policy đã review và AC story tương ứng; evidence gắn version, không output mock thành real AI. Gate G6/G8; field/threshold còn thiếu không được tự điền.
- **Dependencies / Readiness:** PD-08; Storage tests cũ không thay native/evidence target mới; device matrix chưa chốt. BLOCKED/PENDING trước handoff; không cần đóng mọi PD để review phần logic độc lập, nhưng không nghiệmthuE2E khi nhánh áp dụng còn thiếu.
- **Responsibility direction:** M10 QA, M09 integration theo P10; owner UI theo kế hoạch hiện có. Availability/BA author-reviewer vẫnQ07pending; khônggiaoGitHubtask ởđây.

<a id="te-06"></a>

### TE-06 — Evaluation/metrics và locked manifest

- **Need / source:** Khóa12case×3attempts khi quota cho phép; manifest/expected trước run; heldout allocation còn M08/M10. Đo rawcounts/component/latency/token-cost/task metrics, baseline/target TBD. Nguồn: BR/PO và NFR/AI/DR tại [PRD](prd.md), không survey độc lập.
- **Supports Stories / VI:** [US-003](user-stories.md#us-003), [US-007](user-stories.md#us-007), [US-009](user-stories.md#us-009), [US-026](user-stories.md#us-026), [US-027](user-stories.md#us-027), [US-028](user-stories.md#us-028); VI-1, VI-3, VI-4.
- **Acceptance / verification evidence:** năng lực/nguồn ở mô tả được đối chiếu contract/policy đã review và AC story tương ứng; evidence gắn version, không output mock thành real AI. Gate G3/G5/G7/G8; field/threshold còn thiếu không được tự điền.
- **Dependencies / Readiness:** PD-06; Chưa pilot/heldout/baseline/capacity; không sinh chi phí hoặc báo PASS. BLOCKED/PENDING trước handoff; không cần đóng mọi PD để review phần logic độc lập, nhưng không nghiệmthuE2E khi nhánh áp dụng còn thiếu.
- **Responsibility direction:** M08/M10 review/evaluate, M09 đo, M01 accept theo P10. Availability/BA author-reviewer vẫnQ07pending; khônggiaoGitHubtask ởđây.

<a id="te-07"></a>

### TE-07 — DS2.1/navigation/accessibility handoff

- **Need / source:** Reuse components/tokens/5tabs, error chữ/focus/min-target/safearea/textscale theo DS; không lấy canvas geometry làm runtime constants. Task07 mới chỉnh Figma. Nguồn: BR/PO và NFR/AI/DR tại [PRD](prd.md), không survey độc lập.
- **Supports Stories / VI:** [US-001](user-stories.md#us-001), [US-002](user-stories.md#us-002), [US-005](user-stories.md#us-005), [US-013](user-stories.md#us-013), [US-016](user-stories.md#us-016), [US-019](user-stories.md#us-019), [US-020](user-stories.md#us-020), [US-023](user-stories.md#us-023), [US-024](user-stories.md#us-024), [US-025](user-stories.md#us-025), [US-026](user-stories.md#us-026); VI-1, VI-2, VI-3, VI-4.
- **Acceptance / verification evidence:** năng lực/nguồn ở mô tả được đối chiếu contract/policy đã review và AC story tương ứng; evidence gắn version, không output mock thành real AI. Gate G6/G8; field/threshold còn thiếu không được tự điền.
- **Dependencies / Readiness:** PD-05; Prototype35 frame chỉ mock walkthrough; native focus/screenreader/keyboard/textscale chưa verified. BLOCKED/PENDING trước handoff; không cần đóng mọi PD để review phần logic độc lập, nhưng không nghiệmthuE2E khi nhánh áp dụng còn thiếu.
- **Responsibility direction:** M03 trace/M09 integration/M10 QA; M04–M07 theo kế hoạch, không assign mới. Availability/BA author-reviewer vẫnQ07pending; khônggiaoGitHubtask ởđây.

## 4. Iterative & Incremental Development — áp dụng sau khi được giao riêng

Incremental: demo VI-1 một chuyến dùng lại được, VI-2 sửa an toàn, rồi chọn Should/Conditional tạo giá trị bổ sung; không đóng increment chỉ bằng commit của một tầng. Iterative: lấy task feedback, case failures, ledger/constraint checks, native findings và evaluation theo manifest để cải thiện cùng mục tiêu trong scope.

Mỗi vòng: cố định version/input/expected → quan sát và ghi failure/feedback → phân biệt bug/wording/data gap với đề xuất nghiệp vụ mới → sửa phần được phép → chạy lại case bị ảnh hưởng và invariants liên quan → PO/QA review evidence. Không đổi expected sau khi nhìn output để “pass”, không lấy curatedpilot làm populationrate, không tự mở Feature/Should/Could hoặc đóng G1–G8. Thay đổi behavior vượt baseline chuyển M01; representation chuyển M03/M09; dữ liệu/AI/evidence theo P10.

## 5. Pending/Blocked và dependency consistency

- Nguồn PD-01..09/Q04..08 duy nhất tại [PRD Register](prd.md#pending-decisions)/Decision Log; Task05 chỉ dẫn dependency, không hỏi lại policy initial A/ack/budget/opening đã approved.
- 9 AC có expected còn thiếu ghi INCOMPLETE_EXPECTED/BLOCKED ở file AC; AC logical khác không có nghĩa test đã chạy hoặc code-ready. QR-02/03 giữ pendingtechnical/evidence; QR-04 held-out allocation chưa quyết định.
- Business/runtime sharing giữa generation/check/ack/save không là build cycle; graph32 FR đã phân loại vẫn giữ nguyên. Story có điều kiện test fixture riêng sau dependency, không cam kết “mọi story built any order” hoặc estimate giả.
- Bản đầu tư UI/DS/component prototype hiện có được reuse khi đúng scope; không xóa code hoặc đóng Issue từ story-map. Source/Figma không đổi ở Task05; Task06 đã được giao riêng theo PO-04, không tự chuyển Task07/Week4.

<a id="design-impact"></a>

## 6. Design Impact Mapping cho Task07

35 frame chínhthức được đọc MCP tạiTask05 (text/structure/reactions), không render VisualQA/native. Linktừngnode và mứcđộ hiệncó trong[Scope§8](week-03-mvp-scope.md#design-impact). DS2.1/5tabs giữ nguyên. Categories có thể áp dụng đồngthời: ReuseExisting cho foundation, UpdateRequired cho nội dung/behavior mới, NewStateRequired cho state/modal/section chưa thể hiện, PendingTechnicalContract cho identity/lifecycle chưa review, OutofScope cho behavior khôngthuộcrelease. Khôngtựcamkếtframe/route mới.

| Frames hiện có (đủ35) | Categories | Task07 change / Stories-AC |
| --- | --- | --- |
| home | Reuse Existing; Update Required có điều kiện | CTA vàclaim đúngmôi trường; không dashboardservice mới; [US-023](user-stories.md#us-023) → AC tại story |
| explore, detail, detailSea | Reuse Existing; Update Required; New State Required; Pending Technical Contract | Catalog source/giờ/giá/unknown; search/filter/noresults/tag khiShould, pricefilter/map khiCould; [US-001](user-stories.md#us-001), [US-002](user-stories.md#us-002), [US-003](user-stories.md#us-003), [US-004](user-stories.md#us-004), [US-024](user-stories.md#us-024) → AC tại story |
| input, inputPerson, inputError | Reuse Existing; Update Required; Pending Technical Contract | 5required/basis/optional/error chữ, exactgroupVND; datebounds/peoplechange không tựđiền; [US-005](user-stories.md#us-005), [US-006](user-stories.md#us-006), [US-009](user-stories.md#us-009) → AC tại story |
| generation, generationError, generationUnknown | Reuse Existing; Update Required; New State Required; Pending Technical Contract | RealAI/loading/provider/quota/refusal/unknown; retry/late-response giữ input; mock vẫnnhãn mẫu; [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008) → AC tại story |
| timeline, updated, reopened | Reuse Existing; Update Required; New State Required; Pending Technical Contract | Proposal soft kháccurrent/saved; estimate/inputbudget/coverage/source, explicit ack riêng trướcaccept/save; ack stale/blocker; không Save-as-ack/fakedraft; [US-010](user-stories.md#us-010), [US-011](user-stories.md#us-011), [US-012](user-stories.md#us-012), [US-013](user-stories.md#us-013), [US-019](user-stories.md#us-019), [US-020](user-stories.md#us-020), [US-027](user-stories.md#us-027), [US-028](user-stories.md#us-028) → AC tại story |
| draft, discardDraft, discardReview | Reuse Existing; Update Required; Pending Technical Contract | Nhiều name/time, revision/check/ackinvalid, discardgiữ current; replace pickerchỉCould sauPO; [US-014](user-stories.md#us-014), [US-017](user-stories.md#us-017), [US-018](user-stories.md#us-018) → AC tại story |
| review, soft | Reuse Existing; Update Required; New State Required; Pending Technical Contract | Draft diff+ackđúng check/draft/revision+atomic Confirm; initialproposal chỉreviewTimeline, khôngép vào batch; [US-012](user-stories.md#us-012), [US-015](user-stories.md#us-015), [US-016](user-stories.md#us-016) → AC tại story |
| checking, hard, unknown, stale, checkError | Reuse Existing; Update Required; New State Required; Pending Technical Contract | Required hours/cost unknown, closedverifiedhard, coverage/chặng/caseerror; namespace không là enumnew; [US-007](user-stories.md#us-007), [US-015](user-stories.md#us-015), [US-028](user-stories.md#us-028) → AC tại story |
| trips, empty, reading, readError | Reuse Existing; Update Required; New State Required; Pending Technical Contract | Đúngrecord/legacyprotection/race/empty; rename/delete/mixedrecovery theo PD08, khôngmigrate; [US-019](user-stories.md#us-019), [US-021](user-stories.md#us-021), [US-022](user-stories.md#us-022) → AC tại story |
| saving, saved, saveError | Reuse Existing; Update Required; Pending Technical Contract | Save proposal guards, new/updateintent, success sau write; failure/retry không duplicate vàkhôngoverwrite; [US-013](user-stories.md#us-013), [US-019](user-stories.md#us-019) → AC tại story |
| offline | Reuse Existing; Update Required; Pending Technical Contract | Đọc snapshot/freshness/coverage, không AIoffline/auto-refresh; [US-020](user-stories.md#us-020) → AC tại story |
| personal, privacy, help, credits | Reuse Existing; Update Required; Pending Technical Contract | Guest/dataflow thực, retentionpending, source ảnh khônggiá/giờ; khôngauth/chatdịchvụmới; [US-025](user-stories.md#us-025), [US-026](user-stories.md#us-026) → AC tại story |

**Out of Scope:** FEAT-15 structural add/delete, FEAT-20 AIrepair, mapnhúng/booking/payment/cloudsync/authbắtbuộc; không implementationstories/AC cho chúng. Pendingpicker/dialog/ackcontrol/unknownvariant cóthể làsection/modal chứkhôngmànmới. Technicalcontractchưa được chốt phảiđược reviewtrước Task07/handoff; đây làimpactlist, không bằng chứngđã thiết kế/chạythànhcông.

## 7. Task06 Value Flow & Agile Review

[PO-04](decision-log.md#po-2026-11-30-04) nghiệm thu Task05 có điều kiện và cho Task06 review. Review xác nhận VI-1..4 ở §2 có goal/value/E2E/Feature/FR/US/AC/TE/dependency/entry/acceptance/demo/evidence/pending; kế hoạch vẫn giữ scope/BR đã approved. Ưu tiên VI-1 rồi VI-2, cho test nhánh VI-2 bằng snapshot có căn cứ sau contract nhưng không coi đó là VI-1 release. Should07/13/19 theo data/capacity/QA; VI-4 Could sau core+POconfirm. Không hoàn thành VI chỉ bằng UI/API/DB.

§4 là nguồn iterative/incremental hiện hành: bổ sung capability dùng được và cải thiện cùng capability qua feedback/evaluation khóa expected trước run. [Task06 findings/pending](final-requirements-review.md#pending-resolution-plan), [proposed backlog](backlog.md) và [Task07 checklist](task07-design-handoff.md) chỉ đề xuất handoff, không execution/assignment. Tất cả evidence mới NOT RUN; PO-05 nghiệm thu Task06 có điều kiện và cho Task07A/design preparation. [Design Delta](task07-design-delta-plan.md)/[handoff checklist](task07-design-handoff.md) đang proposed, dừng PO review trước Figma execution/Task07C/Week4.
