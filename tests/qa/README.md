# Hồ sơ QA

Hồ sơ kiểm thử (kế hoạch, case, execution, evidence, báo cáo) theo commit/build/device. Code automation nằm cạnh ở [tests/e2e](../e2e/), gồm harness Android/Appium và script audit hồ sơ.

| Thư mục | Nội dung |
| --- | --- |
| [week4/](week4/README.md) | QA Week 4 / W4-10 (Issue #44): case, traceability, execution, evidence, báo cáo, [skill QA](week4/qa-skill/README.md) |
| [w2-10/](w2-10/README.md) | QA Week 2 / W2-10 (Issue #22), giữ làm lịch sử |

## Lịch sử vị trí

Ngày 16/12/2026, M10 chuyển thư mục này từ `docs/testing/` sang `tests/qa/` để mọi thứ về test nằm chung một gốc `tests/`.

- Link Markdown trỏ vào đây từ tài liệu khác đã được sửa. URL GitHub cố định theo commit hoặc branch cũ vẫn trỏ đúng bản lịch sử.
- Evidence thô và tài liệu Week 2 được giữ nguyên byte, vì audit bảo vệ các file này. Vì vậy:
  - Đường dẫn `docs/testing/...` ghi trong log và JSON cũ là đường dẫn tại thời điểm chạy.
  - 43 link tương đối trong `w2-10/` trỏ ra ngoài (ví dụ `../../product/...`) hiện không mở được. Audit ghi nhận chúng ở mục `historicalLinks`, không tính là FAIL.
- Issue #44 vẫn ghi allowlist `docs/testing/week4/**`. Allowlist tương ứng ở vị trí mới là `tests/qa/week4/**` và cần M01 xác nhận.
