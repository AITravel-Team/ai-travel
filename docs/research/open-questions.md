---
status: draft
updated: 2026-11-18
---

# Các điểm cần xác nhận

Trạng thái: nghiên cứu và đề xuất, chưa mặc định được phê duyệt.

Nguồn chuyển đổi: bản biên tập ngày 14/11/2026; chuyển sang Markdown ngày 17/11/2026.

[Chỉ mục nghiên cứu](README.md)

## Phụ lục những điểm cần xác nhận

| Nội dung | Trạng thái và hành động |
| --- | --- |
| Giá kịch bản A B C | Giữ các tổng 4,334 triệu/người; 8,745 triệu/người; 44,735 triệu/nhóm như ví dụ số học. Chưa xác nhận là giá mua thực tế. |
| Buffer 10–15 phần trăm | Quy tắc minh họa cần hiệu chỉnh; không mặc định 15 phần trăm cho mọi gia đình. |
| Ngưỡng transfer và giờ đến | Các ngưỡng mẫu 90 phút hoặc 20 giờ cần xác định theo tình huống, không dùng làm quy tắc phổ quát. |
| Điểm dữ liệu và ranking | Bảng 1–5 và trọng số chỉ minh họa; cần đo trên dataset khu vực đã chọn. |
| Sơ đồ | File Word đầu vào không có ảnh nhúng cho các chú thích sơ đồ. Cần bổ sung sơ đồ gốc hoặc dựng lại và duyệt với nhóm. |
| Synthesis liên kết | Giữ các link Drive và Sheets ở chương cuối; cần nhập quyết định và kết quả chấm điểm thực từ đó trước khi coi là đã hoàn tất. |
| Thị trường và đối thủ | Cần đối chiếu số liệu, kỳ thống kê, tên địa phương, ngày kiểm tra tính năng và phạm vi thị trường. |
| Kế hoạch sprint | Story point và sprint trong nghiên cứu là dự thảo; chỉ chốt sau khi đội triển khai đánh giá phụ thuộc và năng lực. |

### Các chỉnh sửa đã thực hiện

Bổ sung tổng hợp, evidence register khởi đầu, phạm vi MVP đề xuất, business rules, trạng thái mobile, kế hoạch đo và sổ quyết định. Làm sạch ký tự HTML; sửa số đếm đối thủ; sửa số nhóm yêu cầu phi chức năng; đánh số lại mục đầu ra và chức năng của phần Itinerary; diễn đạt lại công thức ranking bị mất định dạng; chuyển các bảng quá rộng thành bản ghi dễ đọc. Không tự sửa giá trị nghiên cứu chưa có bằng chứng thay thế.

## Cập nhật quyết định PO ngày 18/11/2026

Nguồn: PO-2026-11-18-02 và PO-2026-11-18-03 tại [Decision Log](../product/decision-log.md). Bảng lịch sử phía trên giữ nguyên; đóng quyết định không đồng nghĩa đã thực hiện hay kiểm chứng nghiên cứu. Tám câu hỏi được tách phần đã trả lời và phần chi tiết còn mở, tránh đóng toàn bộ D05/D06 khi mới chốt định hướng.

| Câu | Trạng thái phần đã hỏi/đã trả lời | Điều kiện đóng đã đạt | Quyết định | Chi tiết còn mở |
| --- | --- | --- | --- | --- |
| 1. Persona | closed | PO chọn sinh viên/người trẻ 18–25 du lịch tự túc; lý do phù hợp mẫu hiện tại | D01 | Kiểm chứng nhu cầu và tiêu chí tuyển, không mở lại lựa chọn persona |
| 2. Đầu vào | closed về danh sách trường | PO chốt điểm đến/khu vực, ngày đi, số ngày, số người, ngân sách bắt buộc; trường khác tùy chọn | D11, D02 | Mặc định, dữ liệu không hợp lệ và cách hỏi lại |
| 3. Ngân sách | closed về cơ sở nhập; partial về phạm vi chi | PO chốt tổng ngân sách, chọn theo người/cả nhóm | D12 | Khoản bao gồm, tiền tệ, trẻ em/nhóm, thuế/phí, dự phòng |
| 4. Lưu lịch | closed về phạm vi chính | PO chốt không bắt buộc đăng nhập; lưu thiết bị và mở lại; offline để sau | D04, D07 | Lưu chủ động/tự động, bản nháp, mở local khi mất mạng |
| 5. Dữ liệu/API | partial | PO chốt nhóm xác minh POI; AI qua backend; ưu tiên miễn phí có giới hạn | D05 | Provider, quota, trần chi phí, quyền dùng và quy tắc xác minh/fallback |
| 6. Đánh giá | closed về thứ tự; partial về ngưỡng/lịch | PO chốt khả thi → phù hợp → tốc độ | D06 | Baseline, ngưỡng, tập kiểm thử, cỡ mẫu và ngày review |
| 7. Chỉnh sửa | closed về cách xác nhận | PO chốt bản nháp nhiều mục → kiểm tra/hiện hệ quả/xung đột → xác nhận cả nhóm; chưa xác nhận không áp dụng | D13, D09, D03 | Xung đột nào chặn xác nhận, lỗi kiểm tra và hủy bản nháp |
| 8. Người duyệt | closed về mã và nhiệm vụ | PO chốt M01/PO sản phẩm, M08 AI, M09 kỹ thuật/dữ liệu, M10 kiểm thử; xác nhận đây là hệ mã mới | D08 | Danh tính nếu cần giao việc, lịch review và đầu ra kiểm tra |

## Các câu còn mở và điều kiện đóng

| Mã | Câu hỏi / việc còn thiếu | Điều kiện đóng cần có | Liên quan |
| --- | --- | --- | --- |
| OQ-01 | Ngân sách gồm những khoản nào, dùng tiền tệ nào; quy đổi theo nhóm/trẻ em ra sao? | PO xác nhận phạm vi chi, đơn vị và quy tắc quy đổi | D12 |
| OQ-02 | Thiếu phương tiện/điểm xuất phát/sở thích thì dùng mặc định gì; xử lý đầu vào sai thế nào? | PO duyệt mặc định, giới hạn và cách hỏi lại; không tự bắt buộc trường tùy chọn | D11 |
| OQ-03 | Xung đột cứng/mềm là gì; có chặn xác nhận lịch xung đột không? | PO duyệt ràng buộc và hành vi khi kiểm tra thất bại/không đủ dữ liệu | D13, D06 |
| OQ-04 | Lưu khi nào, có lưu nháp không; mở lịch đã lưu khi mất mạng có bắt buộc không? | PO làm rõ ranh giới lưu local và hoãn offline, cùng hành vi lỗi lưu | D04, D07 |
| OQ-05 | Chọn provider/model/nguồn nào, quota và chi phí trần bao nhiêu; hết hạn mức xử lý ra sao? | Có điều khoản thực, chi phí/quota được xác minh và PO duyệt lựa chọn/ngân sách | D05 |
| OQ-06 | Ai xác minh từng nguồn, tiêu chí chất lượng và lịch cập nhật là gì? | Nhóm lập bằng chứng nguồn/quyền dùng; M09 kiểm tra kỹ thuật/dữ liệu, M08 kiểm tra AI theo phân công; M01/PO duyệt yêu cầu sản phẩm | D05, D08 |
| OQ-07 | Ngưỡng đạt về khả thi/phù hợp/tốc độ, baseline và lịch review là gì? | Có kế hoạch đo, tập kiểm thử, cỡ mẫu phù hợp, ngưỡng và ngày được PO xác nhận | D06 |
| OQ-08 | Tám khoảng trống nghiên cứu trong bảng lịch sử đã được xử lý chưa? | Có bằng chứng về giá thực, buffer/ngưỡng, ranking, sơ đồ, nội dung Sheets, thị trường/đối thủ và ước lượng; đóng riêng từng hạng mục, không tự đánh dấu hoàn tất | Bảng phụ lục phía trên |
| OQ-09 | Dữ liệu khảo sát gốc và phương pháp đã đối soát chưa? | Có biểu mẫu, dữ liệu ẩn danh, mẫu số được giải thích và nguồn quote theo [Survey Methodology](survey-methodology.md) | INS-01–06, INS-12 |
| OQ-10 | Có cần chia sẻ chỉ đọc, và các chi tiết ngoài phạm vi đã chốt không? | PO quyết định riêng nếu cần; không tự thêm vào MVP, cộng tác vẫn hoãn | D04, D03 |

## Nội dung lệch/chưa đồng bộ được báo cáo, chưa tự sửa

Research synthesis, summary, survey methodology, evidence register, validation plan và roadmap vẫn có câu “chưa chốt” về các quyết định nay đã được PO trả lời. Itinerary research có diễn đạt tự thay thế, khác D09/D13. Các file đó giữ nguyên; tra quyết định hiện hành tại decision-log. M10 là mã mới, không đồng nhất với Member 10 trong research. Khoảng tuổi mẫu 18–22 khác persona 18–25 là giới hạn bằng chứng, không tự điều chỉnh số liệu nguồn.
