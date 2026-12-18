# AI Travel · Từ nhu cầu đến chuyến đi

Bản trình bày Markdown cho 7 phút, gồm 3 phút thao tác. Mốc adbdc97, ngày 18/12/2026.

---

## 1 · Hai người, hai ngày, năm triệu đồng

Một nhóm muốn đi Đà Nẵng và Hội An. Họ cần trả lời ba câu hỏi. Đi đâu? Xếp lịch thế nào? Khoản tiền dự kiến bao gồm những gì?

---

## 2 · Những khó khăn trong 64 phản hồi

- 40 người gặp khó khăn khi tìm điểm phù hợp.
- 34 người khó sắp xếp lịch.
- 34 người khó tính chi phí.

Các câu trả lời có thể chồng lấp. [Canvas và căn cứ](../../product/opportunity-canvas.md).

---

## 3 · Nhóm chọn giải quyết việc lập lịch

Đưa sở thích và ngân sách vào cùng một lịch có thể kiểm tra, chỉnh sửa và lưu. Phạm vi demo gồm Đà Nẵng và Hội An, 1–3 ngày, 1–10 khách. [Phạm vi theo ưu tiên](../../product/week-03-mvp-scope.md).

---

## 4 · Nhóm làm việc thế nào?

Từ phát hiện khảo sát đến [User Story](../../product/user-stories.md), [AC](../../product/acceptance-criteria.md), thiết kế, PR và kiểm thử. Ví dụ [PR #90](https://github.com/AITravel-Team/ai-travel/pull/90) bỏ nút chọn nhanh nhưng giữ ô nhập và kiểm tra giới hạn. [AI hỗ trợ nhóm](AI_SKILLS_KIT.md).

---

## 5 · Hệ thống đề xuất và kiểm tra lịch

Expo trên Vercel gọi NestJS trên Railway. MySQL lưu catalog, nội dung và tài khoản. Gemini tạo đề xuất, backend kiểm tra lịch. Nếu dùng thuật toán dự phòng, người dùng cần nhìn thấy nguồn thực tế. [Sơ đồ kiến trúc và ERD](SYSTEM.md).

---

## 6 · Demo trực tiếp

[Mở AI Travel](https://ai-travel-demo-alpha.vercel.app). Tìm Chợ Hàn → chọn cả hai vùng, ngày mai, 2 ngày, 2 người, 5 triệu đồng, xe máy → tạo lịch. Chỉ ra nguồn, một cảnh báo và khoảng chi phí.

Mở ngày hai trên bản đồ, trở lại lịch, sửa giờ, kiểm tra và lưu. Mở lại ở Chuyến đi trên cùng thiết bị. Nếu còn thời gian, dùng tài khoản thử hỏi trợ lý. [Kịch bản chi tiết](GUIDE.md).

Nếu mạng lỗi, chuyển sang sơ đồ và báo cáo đã lưu. Nói rõ đây là bằng chứng lần chạy trước.

---

## 7 · Kiểm chứng kỹ thuật

19 bài domain, 128 bài API và 333 bài mobile đạt trong [CI/CD](https://github.com/AITravel-Team/ai-travel/actions/runs/50323117277). Pilot riêng ngày 17/12 có 34 đề xuất Gemini trong 36 lượt, 2 lỗi. [Giới hạn kiểm thử](TEST_REPORT.md).

---

## 8 · Điều đã biết và điều cần đo

Hệ thống trả 71 điểm tham quan và 186 tiện ích. Lần kiểm tra Cloud đã trả lịch hai ngày kèm cảnh báo ước tính. Để kết luận người dùng tiết kiệm thời gian, cần [đo đối chứng](VALUE.md) và thu [UAT](UAT.md).

---

## 9 · Bài học và bước tiếp theo

Lịch lưu trên thiết bị. Khởi động ngoại tuyến và khả năng tiếp cận cần kiểm chứng thêm trên thiết bị. Đề xuất giữ kết quả QA theo phiên bản và ghi riêng phản hồi người dùng. [Khung họp nhóm](RETRO.md).

**Câu hỏi dành cho người xem** — Sau khi xem lịch, bạn còn thiếu thông tin nào để quyết định có đi hay không?
