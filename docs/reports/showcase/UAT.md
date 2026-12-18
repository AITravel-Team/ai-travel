# Kịch bản nghiệm thu người dùng và phiếu ghi nhận

**Chưa có kết quả người tham gia trong hồ sơ này.** Bản dự kiến adbdc97. Ghi lại phiên bản thực tế nếu trang đã cập nhật. Không quy đổi khảo sát khám phá, CI hoặc chạy bằng dữ liệu mô phỏng thành UAT.

## Tổ chức một phiên

Mời người từng tự lên kế hoạch du lịch, đề xuất 5–10 người thử riêng. Xin đồng ý trước khi ghi nhận. Dùng mã P01, P02… và tài khoản thử. Không thu mật khẩu, email, tọa độ hay ảnh chưa che dữ liệu. Người dùng có thể dừng bất kỳ lúc nào.

Mở [bản demo](https://ai-travel-demo-alpha.vercel.app). Đưa tình huống dưới đây cho người dùng, giữ bảng kỳ vọng cho người quan sát. Đo từ khi bắt đầu thao tác đến khi mở lại lịch. Ghi riêng thời gian chờ và trợ giúp.

> Hai người muốn đi Đà Nẵng và Hội An trong hai ngày từ ngày mai. Cả nhóm có 5 triệu đồng và muốn đi xe máy. Hãy tìm một điểm bạn thích, lập lịch, kiểm tra chi phí, đổi giờ một hoạt động rồi lưu để xem lại.

| Mã | Nhiệm vụ | Quan sát để đánh giá |
|---|---|---|
| U01 | Tìm Chợ Hàn và mở chi tiết | Đúng tên và khu vực, quay lại được |
| U02 | Nhập yêu cầu và tạo lịch | Đúng hai ngày, hai khách, ngân sách nhóm. Ghi nguồn Gemini hoặc dự phòng |
| U03 | Giải thích chi phí | Phân biệt tổng nhóm, ước tính, khoản thiếu và khoản ngoài phạm vi |
| U04 | Xem tuyến ngày hai, mở chi tiết và quay lại | Giữ đúng ngày, báo chặng thiếu nếu có |
| U05 | Đổi giờ và kiểm tra | Có thể hủy. Chỉ áp dụng sau kiểm tra hợp lệ và xác nhận cần thiết |
| U06 | Lưu, tải lại và mở chuyến | Đúng lịch đã lưu trên cùng thiết bị. Hỏi người dùng nghĩ lịch lưu ở đâu |
| U07 | Đăng ký tài khoản thử, đăng xuất và đăng nhập | Xác nhận đúng trạng thái sau mỗi bước, lịch khách không tự chuyển sang tài khoản |
| U08 | Hỏi trợ lý về điểm tham quan tại Hội An | Câu trả lời liên quan, đối chiếu được với chi tiết hoặc nói rõ thiếu thông tin |

## Ghi và xử lý

Dùng [CSV trống](uat-results.csv), một dòng cho mỗi người và mỗi tác vụ. Mỗi phiên ghi mức hài lòng một lần trên dòng U08 hoặc dòng cuối nếu dừng sớm. Ghi PASS, FAIL, BLOCKED hoặc NOT RUN. Nếu được gợi ý, đánh dấu hỗ trợ dù cuối cùng hoàn thành. Với lỗi, lưu bước tái hiện và mã liên kết trong [sổ theo dõi](TEST_REPORT.md). Giữ bản đã ẩn danh.

Hỏi cuối phiên “Bước nào khó nhất?”, “Khoản nào bạn còn phải tự trả?”, “Bạn có dùng lại không, vì sao?”. Cho điểm từ 1 rất khó đến 5 rất dễ. Ghi nhận cả phản hồi trái chiều.

## Biên bản chờ thực hiện

| Trường | Hiện trạng |
|---|---|
| Ngày, người điều phối, thiết bị, phiên bản | Chờ phiên thật |
| Số người và kết quả U01–U08 | Chưa thu thập |
| Lỗi chặn, cách xử lý và lần thử lại | Chờ ghi nhận |
| Kết luận PO, lý do và ngày xác nhận | Chưa quyết định |

Tổng hợp theo [cách đo](VALUE.md). Trình PO các ca thất bại và bị chặn trước khi quyết định nghiệm thu.
