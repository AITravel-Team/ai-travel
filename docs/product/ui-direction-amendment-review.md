# Review điều chỉnh tài liệu 07/12/2026

Phạm vi: [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01). Dùng deliver-prd / deliver-user-stories / deliver-acceptance-criteria; utility-pm-critic thực hiện inline theo quy tắc Codex. Không thay source code.

## Findings

- P1 — FR-006/US-006/AC-019–022 cũ vẫn yêu cầu nhập theo người/switch basis. Đã sửa thành tổng nhóm, đổi số người không thay tổng, bình quân chỉ tham khảo. Không xóa ID hoặc đóng numerical boundary pending.
- P1 — FR-012/016/019 và US-012/013 còn mô tả đọc banner/nguồn đã bị bỏ. Đã sửa phần trình bày; giữ phân loại/ledger và ack xem lại theo target/check, không cho UI change bypass blocker.
- P1 — FR-001/AC-001 chưa mô tả bài dài và còn yêu cầu nguồn trên Detail. Đã cập nhật giới thiệu/câu chuyện động, liệt kê chính xác các phần UI bị bỏ; provenance/draft/giấy phép không bị xóa hay nâng trạng thái.
- P2 — Phụ lục nghiên cứu, Figma lịch sử và các note QA cũ còn mô tả UI trước amendment. Giữ nguyên để không sửa lịch sử; thêm override hiện hành tại PRD/FR/US/AC/Story Map/RTM/Scope và AI Context. Các link inputPerson chỉ là tham chiếu lịch sử, không yêu cầu làm lại control.

## Status Summary

Đã đồng bộ phạm vi thay đổi được người dùng nêu và giữ ID truy vết. Đây là kiểm tra nhất quán tài liệu, không kiểm thử app/native, không thay kết quả QA trước đó hoặc đóng release gates. Không đổi API/database schema, không commit/push.

## Status

```yaml
status: amended_for_current_user_direction
blocking_findings_in_amendment: 0
verification: document_consistency_only
runtime_acceptance: not_claimed
historical_references: retained_with_scoped_override
```
