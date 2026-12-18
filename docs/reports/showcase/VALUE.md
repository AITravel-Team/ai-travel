# Đánh giá giá trị sản phẩm

**Câu hỏi trọng tâm** — Người tự tổ chức chuyến đi có lập được lịch khả thi, hiểu chi phí và tìm lại lịch mà không cần người hướng dẫn không?

## Đã quan sát được gì?

| Nhu cầu trong [khảo sát](../../research/evidence-register.md) | Đầu ra sản phẩm | Kết quả người dùng cần đo |
|---|---|---|
| 40/64 khó tìm điểm phù hợp | Tra cứu 71 điểm và xem bản đồ | Tỷ lệ tự tìm và chọn đúng điểm U01 |
| 34/64 khó xếp lịch | Đề xuất, chỉnh sửa, xác nhận | Tỷ lệ tự hoàn thành U02, U05 và U06 |
| 34/64 khó tính chi phí | Khoảng dự toán và cảnh báo | Tỷ lệ giải thích đúng tổng nhóm và phần chưa tính U03 |

[Kiểm thử kỹ thuật](TEST_REPORT.md) xác nhận 480 bài kiểm thử tự động đạt. Pilot lịch sử có 34/36 lượt tạo được đề xuất Gemini, tương đương 94,44%. Tỷ lệ này đo khả năng sinh đề xuất trong bộ thử, chưa đo sự hài lòng, độ phù hợp sở thích hay tỷ lệ người dùng nhận lịch.

## Cách tính sau UAT

- Đơn vị phân tích là phiên duy nhất theo session_id. Với mỗi tác vụ, lấy lần đầu, ghi retest riêng. Đối soát thiếu dòng trước khi tổng hợp.
- Hoàn thành độc lập bằng số phiên đạt toàn bộ U01–U06 không có trợ giúp chia số phiên bắt đầu U01. Ghi riêng bỏ cuộc, lỗi, bị chặn và chưa chạy. U07–U08 báo riêng vì luồng khách không cần tài khoản.
- Thời gian hoàn thành dùng trung vị tổng giây U01–U06 của phiên hoàn thành. Tách thời gian chờ khỏi thời gian thao tác. Báo số phiên đủ dữ liệu.
- Điểm dễ dùng lấy trung vị một câu trả lời 1–5 mỗi phiên. Báo cả phân bố điểm và số người bỏ qua. Không suy rộng từ mẫu nhỏ.
- Để so tốc độ, cùng người dùng thử hai bài tương đương bằng cách thủ công và bằng app, đổi thứ tự giữa người tham gia. Chỉ tính phần trăm tiết kiệm khi thời gian thủ công lớn hơn 0 và có cặp đo. Không dùng số ngày chuẩn bị trong khảo sát làm mốc.

**Kết luận hiện tại** — Đã có sản phẩm để kiểm tra ba giả thuyết. Chưa có số đo người dùng sau triển khai trong [phiếu UAT](UAT.md). Nếu nhiều người hiểu sai dự toán, ưu tiên sửa phần giải thích. Nếu không tìm thấy chuyến đã lưu, xem lại cách báo lưu thành công và nhãn lưu cục bộ. Đây là đề xuất, chưa phải quyết định của PO.
