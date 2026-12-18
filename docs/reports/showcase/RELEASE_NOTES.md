# AI Travel · Bản demo ngày 18/12/2026

[Mở ứng dụng](https://ai-travel-demo-alpha.vercel.app) · [Mã nguồn adbdc97](https://github.com/AITravel-Team/ai-travel/commit/adbdc97) · [Hướng dẫn](GUIDE.md)

## Điểm nổi bật

Bạn có thể chọn địa điểm trong 71 điểm ở Đà Nẵng và Hội An, lập lịch cho nhóm, xem khoảng chi phí và lưu hành trình trên thiết bị. Bản đồ có thêm 186 điểm tiện ích. Số lượng được ghi nhận tại lần kiểm tra Cloud ngày 18/12.

## Chức năng của bản demo

- Khám phá, tìm địa điểm và đọc giới thiệu. Mở bản đồ để xem các điểm theo ngày.
- Tạo đề xuất bằng Gemini hoặc thuật toán dự phòng. Kiểm tra nguồn đề xuất, cảnh báo và khoản chưa biết trước khi nhận.
- Đăng ký, đăng nhập và dùng trợ lý hỏi đáp từ mục Cá nhân. Xem [PR #81](https://github.com/AITravel-Team/ai-travel/pull/81).

## Cải tiến và sửa lỗi

[PR #90](https://github.com/AITravel-Team/ai-travel/pull/90) bỏ hai dãy nút chọn nhanh số ngày và số người để biểu mẫu gọn hơn. Bạn vẫn có thể nhập số hoặc dùng nút tăng giảm. Giới hạn vẫn là 1–3 ngày và 1–10 người. Không ghi nhận bản sửa nghiệp vụ nào trong riêng PR này.

## Giới hạn đã biết

- Hãy kiểm tra giá và giờ mở cửa trước khi đi. Khoảng dự toán không bao gồm lưu trú và chi phí đến hoặc rời khu vực.
- Đăng nhập không đồng bộ lịch giữa các máy. Xóa dữ liệu trình duyệt có thể làm mất lịch.
- Bản đồ, định tuyến, trợ lý và tạo lịch qua API cần kết nối. Xem [báo cáo kiểm thử](TEST_REPORT.md) để biết phạm vi ngoại tuyến đã thử.
- Đây là bản demo web. Chưa xác nhận phát hành ứng dụng qua kho Android hoặc iOS.

## Phản hồi

Gửi nhóm trình bày mã tác vụ, thiết bị, bước tái hiện, mong đợi và thực tế. Che email, thông tin đăng nhập và vị trí riêng tư trước khi gửi ảnh. Nhóm ghi nhận tại [sổ UAT](UAT.md).
