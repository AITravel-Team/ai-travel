# Issue taxonomy — AI Travel mobile QA

Chỉnh từ [UPSTREAM/dogfood/references/issue-taxonomy.md](../UPSTREAM/dogfood/references/issue-taxonomy.md). Severity và category giữ nguyên ý nghĩa upstream; thêm trục nguyên nhân và trạng thái theo quy tắc dự án.

## Trục nguyên nhân (thêm cho dự án)

| Nguyên nhân | Dấu hiệu | Ghi thế nào |
| --- | --- | --- |
| **App finding** | Assertion đúng expected nguồn bị vi phạm trên UI/hành vi thật | `FAIL` + `QA-W4-OBS-NN`; chờ owner triage, chưa gọi defect |
| **Harness** | Locator/chuỗi cũ, stale element, assertion rộng hơn expected | `NOT RUN` hoặc FAIL giả; sửa harness, chạy lượt mới, giữ lượt cũ |
| **Environment** | Expo Go/Metro/IME/Gboard, file sinh tự động, engine Node | `NOT RUN`; ghi cách khắc phục |
| **Dependency** | Thiếu APK, fixture, contract, quyết định PO, provider | `BLOCKED` + owner/điều kiện |
| **Dây chuyền** | Case sau fail vì precondition của case trước | Ghi theo case gốc; không tính là lỗi app |

## Severity

| Severity | Định nghĩa |
| --- | --- |
| **critical** | Chặn luồng cốt lõi, mất dữ liệu (ví dụ ghi đè record đã lưu), crash/treo |
| **high** | Tính năng chính hỏng, không có cách vòng |
| **medium** | Chạy được nhưng sai một phần hoặc gây hiểu nhầm có hệ quả (ví dụ nhãn nguồn dữ liệu sai) |
| **low** | Lỗi thẩm mỹ nhỏ |

Severity là đề xuất của QA; ưu tiên xử lý do owner/M01 quyết định.

## Category

Giữ 8 nhóm upstream: Visual/UI, Functional, UX, Content, Performance, Diagnostics/Logs, Permissions/Platform, Accessibility. Bổ sung ví dụ đặc thù AI Travel:

- **Content / trung thực dữ liệu:** thiếu nhãn mock `Dữ liệu mẫu`, nói "gửi đến AI" khi đang mock, nói "đã lưu" khi chưa lưu, giá/giờ không có nguồn hay trạng thái kiểm tra.
- **Functional / storage:** lưu mới vs cập nhật, mở lại, dữ liệu 0.1 không bị xoá/ghi đè, lỗi đọc/ghi giữ bản hiện tại.
- **Functional / lifecycle:** draft → check → review → confirm/discard; current không đổi trước confirm.
- **Permissions / Platform:** quyền vị trí bị từ chối, offline, background-resume.
- **Accessibility:** font 2.0, focus sau lỗi, bàn phím/IME, TalkBack.

## Exploration checklist

1. Visual: ảnh chụp; layout, safe area, chữ, icon.
2. Interaction: nút, menu, modal, dialog xác nhận.
3. Form/input: hợp lệ, rỗng, biên (1–3 ngày, 1–10 người, ngày quá khứ, ngân sách 0/âm/vượt trần).
4. Navigation: các tab chính và đường quay lại.
5. State: loading, empty, error, offline, permission-denied, background-resume.
6. Logs: Metro/logcat khi hành vi bất thường.
7. Platform: Android API 37 (iOS NOT RUN khi chưa có thiết bị).
8. Accessibility cơ bản: nhãn, vùng chạm, font 2.0. Cây accessibility không chứng minh TalkBack.
