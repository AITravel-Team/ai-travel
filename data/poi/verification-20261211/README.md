# Catalog 71 POI — source review 11/12/2026

Release dùng trong `.env.example`: [catalog150-planner71-20261211-v2](releases/catalog150-planner71-20261211-v2/release.json). 71ID gốc giữ nguyên, 68POI không đổi so với bản07/12. Bản07/12 còn trong repo để làm baseline test, không phải default runtime.

- Bảo tàng Di sản Vô giá: giá0VND/người và giờ08:00–20:00 hằng ngày được đối chiếu [website chính chủ](https://www.rehahnphotographer.com/precious-heritage-museum/); chỉ hai nhóm trường này verified. Duration và broader costCoverage vẫn estimated. validUntil là deadline rà soát nội bộ, không bảo đảm của nhà cung cấp.
- Chợ đêm Sơn Trà: khung đề xuất18:00–22:00; Chợ đêm Nguyễn Hoàng17:00–23:00. Sửa heuristic ban ngày sai nhưng giữ estimated vì chưa xác minh vận hành/ngoại lệ hiện hành.
- Nguồn Sơn Trà có khoảng giờ khác nhau. Dòng18:00–22:00 của bài VietnamAirlines nói về du thuyền, không phải giờ mở cửa chợ; bản này không dùng nó làm bằng chứng verified.

[Source evidence](source-evidence.json) lưu phạm vi, loại nguồn, ngày đọc và phần chưa xác minh; ngày hiệu lực chưa biết giữ null. [Verification report](verification-report.json) là kiểm tra cấu trúc/regression, không phải reviewer ký duyệt. Eligible trong input regression tăng67→69, không có nghĩa69POIverified.

Editorial sidecar trong `handoff/` phục vụ summary/địa chỉ/constraints; bài dài và ảnh mobile ghép theo ID, không gửi cả câu chuyện/ảnh vào Gemini. Ảnh có xác nhận user cho phép dùng trong app, license độc lập vẫn UNKNOWN, publicReleaseApproved=false.

Review và file checklist tại [AC-001](../../../docs/testing/week4/ac-001-review/README.md). Bằng chứng pilot36lượt thuộc bản cũ67candidate, chỉ có1smokeGemini thật trênv2/69candidate; không suy toàn bộ Must/release PASS. Không importDB khi review file này.
