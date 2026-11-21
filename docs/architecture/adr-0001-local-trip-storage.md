---
status: proposed
updated: 2026-11-21
owner: M09
reviewers: M01, M02, M06
note: ADR đề xuất cho prototype. AsyncStorage đã được M01 đồng ý; văn bản chỉ chuyển accepted sau review/merge nền kỹ thuật.
---

# ADR-0001 — Lưu lịch trình trên thiết bị

## Trạng thái

proposed

## Bối cảnh

- D04 (approved by PO): không bắt buộc đăng nhập; lưu lịch trên thiết bị và mở lại được.
- D07 (approved by PO): offline để sau, nhưng vẫn phải lưu và mở lại theo D04.
- PO-2026-11-20-01/02 (approved): lưu thủ công từ `/timeline`; bản ghi đã xác nhận được mở lại từ local storage khi mất mạng.
- Ngân sách và chính sách xử lý xung đột đã được PO duyệt; các chi tiết contract liên quan được phối hợp với owner trước khi tích hợp.

Cần một cơ chế lưu cục bộ cho `apps/mobile` (Expo). Phương án này chỉ áp dụng cho dữ liệu trên thiết bị trong prototype; không đồng bộ hoặc lưu dữ liệu trên backend.

## Lựa chọn đã xem xét

| Phương án | Ưu điểm | Nhược điểm |
|---|---|---|
| `@react-native-async-storage/async-storage` (JSON) | Đơn giản, đủ cho danh sách nhỏ, ít cấu hình | Không truy vấn/chỉ mục; ghi lại cả mảng mỗi lần; không mã hóa |
| `expo-sqlite` | Truy vấn được, phù hợp dữ liệu lớn hoặc quan hệ phức tạp | Cần thiết kế schema và migration, vượt nhu cầu prototype hiện tại |
| Ghi file JSON qua file system | Kiểm soát định dạng | Tự xử lý đọc/ghi và lỗi; không có lợi thế rõ so với AsyncStorage |

## Đề xuất

Dùng `@react-native-async-storage/async-storage`, lưu JSON, key `@ai_travel_saved_trips`.

- Giá trị: mảng `LocalRecord` (`schemaVersion`, `itinerary`, `savedAt`, `saveStatus`) theo Mock Data Schema v0.3.
- Truy cập qua một module duy nhất: `apps/mobile/src/services/storage/tripStorage.ts`.
- Chỉ lưu lịch đã xác nhận (committed). Bản nháp không được lưu trong phiên bản này.
- Lưu theo thao tác thủ công từ Timeline; không tự động ghi khi đang chỉnh sửa hoặc chưa xác nhận.
- Cho phép mở lại lịch đã lưu từ local storage khi mất mạng. Sinh/chỉnh bằng AI không được suy ra là hoạt động offline.
- Khi đọc, kiểm tra từng record, `schemaVersion` hiện hỗ trợ và cấu trúc itinerary tối thiểu; record không hợp lệ hoặc không hỗ trợ phải ném lỗi thay vì âm thầm ghi đè dữ liệu.
- Các thao tác `list/get/save/clear` được tuần tự hóa để cập nhật tránh mất dữ liệu do hai lần lưu đồng thời.
- Lỗi đọc/ghi được ném ra để SC-06 hiển thị `read-error` / `write-error`.

Lý do: D04/D07 chỉ yêu cầu lưu và mở lại, chưa có nhu cầu truy vấn hay đồng bộ. AsyncStorage đủ cho phạm vi này và dễ thay thế nếu quyết định sau khác.

## Hệ quả

- Không có đồng bộ cloud, chia sẻ, hay khôi phục sau gỡ app/đổi máy (ngoài phạm vi D04).
- Nếu sau này cần truy vấn hoặc lượng dữ liệu lớn, đánh giá lại `expo-sqlite`; việc đổi chỉ nằm trong `tripStorage.ts` nếu module khác không gọi trực tiếp AsyncStorage.
- Chưa kiểm thử trên thiết bị thật; cần M10 test mở lại sau khi M06 tích hợp SC-06.
- Dữ liệu lưu không mã hóa; không đưa dữ liệu nhạy cảm hay secret vào bản ghi.
- Xóa từng lịch và khôi phục vẫn nằm ngoài phạm vi đã duyệt nền kỹ thuật này.

## Việc chờ quyết định còn lại

- Xóa/khôi phục lịch đã lưu.
- Chi tiết contract còn lại do owner tương ứng phối hợp trước khi tích hợp phần sử dụng.


## Đồng bộ PO-2026-11-21-01

[Bốn baseline](../product/decision-log.md#po-2026-11-21-01) approved đúng phạm vi. Contract chung thêm Activity.name, canonical budget.groupTotalVnd/VND, Conflict object và draft/check revision; generation unknown tách check. Storage schema "0.2" bắt buộc name/groupTotalVnd/currency; "0.1" thiếu trường bị báo lỗi và giữ nguyên, không tự migrate/xóa/ghi đè. Migration/recovery bản cũ vẫn pending; schema validation không phải kiểm chứng ràng buộc nghiệp vụ. Không thêm UI hoặc tự mở toàn bộ Day 3. Kết quả kiểm tra 20/11 phản ánh commit cũ; phải chạy lại cho diff này.
