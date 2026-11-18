---
status: draft
updated: 2026-11-18
method: define-hypothesis
---

# Validation Plan — giả thuyết và kiểm tra tiếp theo

## Hypothesis Statement

| Mã | Giả thuyết đề xuất, có thể bị bác bỏ | Căn cứ và liên hệ |
| --- | --- | --- |
| H01 | Với người trực tiếp lập kế hoạch, luồng nhập cấu trúc → sinh → sửa giúp hoàn thành lịch phù hợp với ít thời gian chủ động hơn cách hiện tại. | INS-01–04, INS-07; D01, D03 |
| H02 | Dữ liệu có thể thu thập hợp lệ cho Đà Nẵng–Hội An đủ để tạo lịch 1–3 ngày đáp ứng ràng buộc được duyệt. | INS-08–09; D02, D05 |
| H03 | Người dùng hiểu thay đổi nào đang được đề xuất và có thể xác nhận hoặc từ chối mà không vô tình thay đổi lịch hiện tại. | Yêu cầu PO D09; chưa có bằng chứng usability |
| H04 | Timeline giúp người dùng hiểu thứ tự, thời gian và sửa lịch trong tác vụ MVP khi không có bản đồ. | D10; giả thuyết usability, không phải kết quả từ khảo sát |

Các INS tra tại [Evidence Register](evidence-register.md); quyết định tại [Decision Log](../product/decision-log.md). H03/H04 kiểm tra cách thực hiện quyết định đã duyệt, không mở lại quyền tự áp dụng hay biến map thành bắt buộc.

## Background & Rationale

[Problem Statement](../product/problem-statement.md) mô tả vấn đề; [Summary](summary.md), mục giả thuyết và T01–T08, gợi ý cách đo. Giải thích thay thế cần kiểm tra: người dùng có thể chỉ thiếu dữ liệu đáng tin hoặc quen công cụ hiện tại; AI có thể tăng thời gian sửa lỗi thay vì giảm công sức. Ý kiến thích AI không thay thế kết quả tác vụ (INS-10).

## Target User Segment

Đề xuất tuyển người đã trực tiếp lập chuyến ngắn ngày, phân biệt người lên kế hoạch với người chỉ đi cùng. D01 đã chốt nhóm ưu tiên sinh viên/người trẻ 18–25 đi tự túc; quy mô phân khúc chưa biết. Khảo sát n=64 không đồng nghĩa có 64 người đủ điều kiện hay đồng ý tham gia vòng tiếp theo ([Survey Methodology](survey-methodology.md)).

## Success Metrics

H01: thời gian chủ động đến lịch được chấp nhận và tỷ lệ hoàn thành không trợ giúp; H02: lỗi giờ/tuyến/thời lượng, tỷ lệ trường quan trọng được xác minh, chi phí lấy dữ liệu; H03: lần áp dụng ngoài ý muốn, khả năng phân biệt đề xuất/đã áp dụng; H04: lỗi đọc timeline và sửa thứ tự/thời gian. Chỉ số phụ: lý do từ chối, số lần sửa, thời gian chờ. Guardrails: dữ liệu bịa/thiếu nguồn, mất nội dung khi từ chối, chi phí và lỗi API. Baseline, target, MDE nếu dùng kiểm định, và mức lỗi chấp nhận đều chưa có, chờ D06; không khẳng định đủ lực thống kê.

## Validation Approach

| Thứ tự | Phương pháp đề xuất | Đầu ra cần thu | Điều kiện chuyển bước |
| --- | --- | --- | --- |
| V01 | Đối soát khảo sát và trao đổi ngữ cảnh với người thực sự lập chuyến | Biểu mẫu, dữ liệu ẩn danh, tình huống gần nhất, cách làm và ràng buộc thực | Có quyền dùng dữ liệu; tuyển đúng persona đã chốt tại D01; xử lý thiếu mẫu số |
| V02 | Kiểm tra bàn giấy một chuyến thực bằng dữ liệu có nguồn; chưa viết code | Bảng POI/giờ/thời lượng/di chuyển/giá nếu dùng, nguồn, ngày kiểm tra, trường thiếu; kiểm tra quyền sử dụng | D05 xác định nguồn và chi phí; các khoảng thiếu được xử lý theo chính sách PO đồng ý |
| V03 | Sau khi được phép làm prototype: thử tác vụ cách hiện tại và luồng đề xuất trên tình huống tương đương, cân bằng thứ tự để giảm hiệu ứng học | Thời gian chủ động/chờ, hoàn thành, trợ giúp, lỗi và lý do từ chối; nhật ký đồng thuận | Chốt cách đo/ngưỡng D06 trước đánh giá; có prototype ở một nhiệm vụ riêng |
| V04 | Kiểm tra tình huống lỗi và duyệt bằng chứng | Kết quả có nguồn, lỗi, thay đổi được đề xuất và quyết định tiếp tục/chỉnh/hoãn | Người duyệt D08 xác nhận; chưa có kết quả ở thời điểm soạn |

**Cỡ mẫu và thời gian:** chưa chốt; xác định sau D01, nguồn lực D08 và baseline thử sơ bộ. Đây là kế hoạch discovery/usability và kiểm chứng dữ liệu, chưa là thí nghiệm A/B hay cam kết thống kê. Không tuyển người, tạo prototype hoặc chạy tích hợp trong tác vụ hiện tại.

**Tình huống đề xuất:** điểm đóng cửa/giờ nghỉ; quá nhiều điểm bắt buộc; ngân sách không đủ nếu có ràng buộc ngân sách; sửa thứ tự tạo xung đột; thiếu giá/giờ; API lỗi; không cấp vị trí. Nguồn [Summary](summary.md), T01–T07; [Itinerary Research](itinerary-research.md). Thêm kiểm tra từ chối đề xuất giữ lịch cũ và chỉ áp dụng sau xác nhận (D09), đọc/sửa qua timeline không map (D10). T08 kiểm tra lưu trên thiết bị và mở lại theo D04; offline hoãn theo D07, yêu cầu mở bản local khi mất mạng vẫn cần làm rõ.

**Quy tắc kết luận đề xuất:** H01/H04 chỉ có thể coi là được ủng hộ khi đạt ngưỡng D06 định trước trên tác vụ mục tiêu và không vi phạm guardrails; kết quả ngược hướng là căn cứ bác bỏ/điều chỉnh. H02 thất bại nếu không có dữ liệu hợp lệ cho ràng buộc bắt buộc; không che thiếu bằng dữ liệu bịa. Với H03, bất kỳ thay đổi nào áp dụng khi chưa xác nhận đều không phù hợp D09. Thiếu baseline, thiếu mẫu hoặc kết quả lẫn lộn → ghi inconclusive, không đánh dấu validated.

## Risks & Assumptions

Mẫu thiên lệch tuổi, thiếu dữ liệu gốc, học lại tác vụ, cảm tình với AI, khác biệt tình huống và dữ liệu cập nhật đều có thể làm sai kết luận (INS-04–06, INS-09–10). Giả định có thể tuyển đúng người và lấy được dữ liệu hợp lệ hiện chưa chứng minh. Không lấy độ trôi chảy văn bản làm bằng chứng lịch khả thi.

## Timeline

Trình tự V01 → V02 → V03 → V04 là đề xuất; ngày, thời lượng và người thực hiện từng hoạt động chưa được giao. D01 đã chốt persona; D05 đã chốt định hướng dữ liệu/API; D06 đã chốt thứ tự đánh giá; D08 đã giao M01/PO duyệt sản phẩm, M08 kiểm tra AI, M09 kiểm tra kỹ thuật/dữ liệu, M10 kiểm thử. Nguồn/quota/chi phí cụ thể, ngưỡng đo và lịch review vẫn cần chốt trước hoạt động phụ thuộc. Tài liệu này không báo cáo tiến độ hay kết quả kiểm chứng đã hoàn thành.
