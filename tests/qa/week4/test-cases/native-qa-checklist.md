---
artifact: native-qa-checklist
status: draft
owner: M10
issue: 44
---

# W4-10 — Checklist Android, iOS và DS3

**Hiện tại: đã kiểm một phần trên Android API 37.** [Execution W4-20261203-004](../executions/W4-20261203-004.md) và [catalog native](android-api37-test-cases.md) có actual/ảnh/case. Nền là React Native/Expo mock; target visual vẫn DS3. Chưa có full accessibility/DS3/iOS hoặc cold-start offline PASS.

## Điều kiện trước lượt chạy

- Có commit/build, app/package ID, runtime tương thích; emulator được ADB nhận.
- Có tooling/dependencies theo manifest; ghi OS/API level, viewport, mật độ, locale/timezone và network setting thực.
- Có fixture QA/version và trigger/reset do owner review; không dùng dữ liệu cá nhân.
- Chọn case đủ expected; ghi phần legacy/DS3 và phần mới chưa tích hợp riêng.

## Input → Generation → Timeline

Theo TC-W4-013–021/029/031–033/055/111: required/optional, biên đã duyệt, canonical budget, busy/retry/unknown/late result; current/input trước–sau; không coi mock là lịch AI thực tế khả thi.

## Draft → Check → Review → Confirm/Discard

Theo TC-W4-056–073/110: name/time nhiều mục, poiId/current giữ nguyên trước Confirm, no-op/revision, stale/wrong-target/checking/hard/unknown, atomic batch, double action, bỏ/tiếp tục sửa. Ack/lifecycle Week4 chỉ chạy trên contract/build tương ứng; không dùng gate soft cũ để chứng minh explicit ack mới.

## Save/Reopen/offline

Theo TC-W4-077–086: lưu mới/update đúng ID, đọc/ghi lỗi, retry; tắt mạng và đóng tiến trình thật rồi mở lại đúng snapshot 0.2. Ghi package/runtime và phương pháp đóng tiến trình được bàn giao. Fixture 0.1 phải giữ raw; không clear data/gỡ app/migrate để test qua. Web reload hoặc memory adapter không thay cold-start native.

## Accessibility trên màn đã bàn giao

| Kiểm tra | Cách ghi nhận | Trạng thái |
| --- | --- | --- |
| TalkBack/VoiceOver | Nhãn/role/state được đọc; thứ tự focus và error focus; ghi phiên bản/setting, video hoặc observation thực | NOT RUN; TalkBack service bound nhưng focus không chuyển tới target |
| Text scaling và keyboard | Có assertion lỗi chữ/nhãn/state; font 1.0/2.0 evidence; TAB focus PASS subset. IME hide assertion FAIL ở harness, Gboard toolbar che một phần ảnh | PARTIAL; không tự kết luận full AC-017/111 |
| Busy/error | Không nhân action; trạng thái disabled/busy và thông báo ngoài màu có thể nhận biết | PARTIAL; error text quan sát được, busy NOT RUN vì cửa sổ 700ms không được collector bắt |
| Vùng chạm | 8 bounds mẫu được đo trên runtime, nhỏ nhất 72.38dp × 56dp; không đại diện mọi hitSlop/control | PARTIAL |
| Contrast | Màu thực rendered, cặp foreground/background và cách đo theo yêu cầu approved | NOT RUN |
| Navigation | Back/cancel/modal/focus khi quay lại, bảo toàn form/draft/record | PARTIAL; TAB trong dialog và giữ draft PASS; back/cancel/focus restore chưa kiểm đầy đủ |
| DS3 visual | So official frame và màn thực, ghi version/state; không coi metadata/export là runtime PASS | NOT RUN |
| iOS | Cần build và thiết bị/simulator tương ứng; Android không đại diện iOS | NOT RUN |

Validator source chạy lại vẫn FAIL với raw riêng. Kết quả native mới nằm trong [W4-004](../executions/W4-20261203-004.md), warm offline chỉ mở record trong process đã chạy. Các dòng NOT RUN chưa được xác minh đầy đủ; dữ liệu/điều hướng/busy được kiểm tới đâu xem từng assertion trong catalog. Không tự mở dark mode, auth/permission mới hoặc offline ngoài scope để lấp checklist.

## DS3-P01 — Present đối chứng riêng

Nhận môi trường Figma/browser khác hoặc evidence mới trước khi lặp thao tác: ghi browser/version, Figma node/version, bước mở initial-soft acknowledgment, actual và ảnh/video. Nếu công cụ không thao tác Present được, người kiểm thử chạy checklist thủ công và điền execution. Giữ OPEN cho đến khi root cause/fix/retest đủ bằng chứng; không sửa prototype/redesign/bypass guard trong task QA này.
