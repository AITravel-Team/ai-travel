# Kiểm tra hồ sơ QA W4-10 / #44

Chạy từ repository root bằng Node có sẵn, không cài package:

```powershell
node tests/e2e/week4-audit/audit.mjs docs/testing/week4/evidence/<execution-id>/document-validation.json
```

Thư mục evidence phải có trước; tên output chưa được dùng. Script đọc source AC/RTM, đối chiếu 111 case, FR/US, matrix, expected, ID, trạng thái, liên kết Markdown và checksum bảo toàn. Phần bảo toàn file dùng manifest lịch sử `W4-20261203-003`; native lịch sử lấy từ `W4-20261203-002`. Khi chạy cho `W4-20261203-004`, raw 7 attempts mới được đối chiếu riêng và tổng hợp lại thành 44 latest variant groups. Các manifest đầu vào lịch sử không thay thế baseline kiểm tra tiếp theo.

Kết quả kiểm cấu trúc không chứng minh assertion bao phủ đầy đủ nghiệp vụ hoặc ứng dụng đạt nghiệm thu. Source chính thức của automation nằm trong `apps/mobile/tests/` và `tests/e2e/`; snapshot dưới evidence chỉ dùng đối soát lịch sử.

`node tests/e2e/week4-audit/review-package.mjs W4-YYYYMMDD-NNN` cập nhật danh sách file để người dùng tự review/stage trong đúng execution. Ví dụ `node tests/e2e/week4-audit/review-package.mjs W4-20261203-004`. Script chỉ ghi `review-files.json` trong evidence tương ứng, không chạy Git. Danh sách bắt đầu từ tài liệu hiện hành và file QA, theo liên kết tới evidence và raw stdout/stderr; bỏ cache và ảnh startup/debug không được tham chiếu. Phải kiểm `missing` rỗng và staged diff trước commit; không xóa các file bị loại khỏi gói.

Xem [báo cáo audit](../../../docs/testing/week4/reports/audit-report.md), [coverage](../../../docs/testing/week4/traceability/coverage-report.md) và ví dụ [validation W4-004](../../../docs/testing/week4/evidence/W4-20261203-004/document-validation-6.json).
