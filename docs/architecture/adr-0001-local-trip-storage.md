---
status: proposed
updated: 2026-11-20
owner: M09
reviewers: M01, M02, M06
note: ADR đề xuất, chưa phải quyết định đã duyệt. Chỉ chuyển accepted khi M01 xác nhận.
---

# ADR-0001 — Lưu lịch trình trên thiết bị

## Trạng thái

proposed

## Bối cảnh

D04 (approved by PO): không bắt buộc đăng nhập; lưu lịch trên thiết bị và mở lại được. D07: offline để sau, nhưng vẫn phải lưu và mở lại theo D04. D04 chưa chốt: lưu tự động hay chủ động, bản nháp có được lưu không, xóa/khôi phục, xử lý lỗi lưu.

Cần một cơ chế lưu cục bộ cho `apps/mobile` (Expo). Tài liệu architecture chưa quyết định ORM, database phía server hay đồng bộ, nên phương án này chỉ áp dụng cho dữ liệu trên thiết bị.

## Lựa chọn đã xem xét

| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| `@react-native-async-storage/async-storage` (JSON) | Đơn giản, đủ cho danh sách nhỏ, ít cấu hình | Không truy vấn/chỉ mục; ghi lại cả mảng mỗi lần; không mã hóa |
| `expo-sqlite` | Truy vấn được, phù hợp dữ liệu lớn hoặc quan hệ phức tạp | Cần thiết kế schema và migration, vượt nhu cầu D04 hiện tại |
| Ghi file JSON qua file system | Kiểm soát định dạng | Tự xử lý đọc/ghi và lỗi; không có lợi thế rõ so với AsyncStorage |

## Đề xuất

Dùng `@react-native-async-storage/async-storage`, lưu JSON, key `@ai_travel_saved_trips`.

- Giá trị: mảng `LocalRecord` (`schemaVersion`, `itinerary`, `savedAt`) theo Mock Data Schema v0.1.
- Truy cập qua một module duy nhất: `apps/mobile/src/services/storage/tripStorage.ts`.
- Chỉ lưu lịch đã xác nhận (committed). Bản nháp chưa được lưu trong phiên bản này.
- Lỗi đọc/ghi được ném ra để SC-06 hiển thị `read-error` / `write-error`.

Lý do: D04 chỉ yêu cầu lưu và mở lại, chưa có nhu cầu truy vấn hay đồng bộ. AsyncStorage đủ cho phạm vi này và dễ thay thế nếu quyết định sau khác.

## Hệ quả

- Không có đồng bộ cloud, chia sẻ, hay khôi phục sau gỡ app/đổi máy (ngoài phạm vi D04).
- Nếu sau này cần truy vấn hoặc lượng dữ liệu lớn, đánh giá lại `expo-sqlite`; việc đổi chỉ nằm trong `tripStorage.ts` nếu module khác không gọi trực tiếp AsyncStorage.
- Chưa kiểm thử trên thiết bị thật; cần M10 test mở lại sau khi M06 tích hợp vào SC-06.
- Dữ liệu lưu không mã hóa; không đưa dữ liệu nhạy cảm hay secret vào bản ghi.

## Còn mở (chờ M01)

- OQ-04: lưu tự động hay chủ động; bản nháp có được lưu không.
- Mở lịch đã lưu khi mất mạng có bắt buộc không (D04/D07).
- Xóa/khôi phục lịch đã lưu.
- Xác nhận gate trước khi code được commit.
