---
status: proposed
updated: 2026-11-21
owner: M09
reviewers: M01, M02, M06, M07
note: Phương án kỹ thuật nền cho mobile prototype. AsyncStorage và route mapping đã được M01 đồng ý; các contract cụ thể chỉ được mở sau owner review.
---

# M09 — Phương án kỹ thuật mobile

## 1. Phạm vi

Tài liệu mô tả nền kỹ thuật của `apps/mobile` cho MVP theo Decision Log: nhập nhu cầu có cấu trúc, sinh lịch trình (mock), chỉnh sửa bản nháp, lưu và mở lại trên thiết bị.

Không nằm trong phạm vi (theo D03/D04/D07/D10): đăng nhập, đồng bộ cloud, cộng tác, chatbot ngân sách, offline AI, bản đồ.

Tài liệu này không tạo yêu cầu mới. Quyết định PO-2026-11-20-01/02 được áp dụng trực tiếp cho lưu trữ và luồng xác nhận.

## 2. Công nghệ

Theo `apps/mobile/package.json` và README của repo.

| Hạng mục | Lựa chọn |
|---|---|
| Framework | React Native + Expo, TypeScript |
| Điều hướng | expo-router (theo file trong `src/app/`) |
| Lưu trữ cục bộ | `@react-native-async-storage/async-storage` (JSON) |
| Quản lý repo | pnpm workspaces + Turborepo |
| Môi trường | Node.js 24.x, pnpm 11.25.0 |

Dữ liệu trong giai đoạn này là mock/fixture, không gọi API hay database thật (D05: AI sẽ gọi qua backend ở giai đoạn sau).

## 3. Cấu trúc thư mục

```
apps/mobile/src/
  app/
    trip-input.tsx          route SC-01, SC-02
    timeline.tsx            route SC-03, SC-04, SC-05
    saved-trips.tsx         route SC-06
  components/
    PlaceholderScreen.tsx   màn tạm, thay khi M06/M07 bàn giao
  contracts/
    types.ts                kiểu dữ liệu theo Mock Data Schema v0.3
  services/storage/
    tripStorage.ts          lưu/đọc lịch đã xác nhận
```

Các file sẵn có của nhóm không bị sửa ngoài phạm vi này.

## 4. Route mapping

Đề xuất ba route đã được M01 đồng ý cho nền prototype:

| Route | Màn | Owner | Ghi chú |
|---|---|---|---|
| `/trip-input` | SC-01 Trip Input, SC-02 Mock Generation | M06 | SC-02 là state sau khi gửi form |
| `/timeline` | SC-03 Timeline, SC-04 Draft Editing, SC-05 Review & Confirmation | M07 | Bản nháp không đổi lịch hiện hành trước xác nhận |
| `/saved-trips` | SC-06 Save & Reopen | M06 | Mở lịch đã lưu và cung cấp trạng thái đọc/lưu |

`/` vẫn là Foundation. Truyền id lịch trình giữa các route bằng query param khi cần.

## 5. Lưu trữ cục bộ

AsyncStorage, JSON, key `@ai_travel_saved_trips` đã được M01 đồng ý cho prototype Tuần 2.

- Giá trị là mảng `LocalRecord`: `{ schemaVersion, itinerary, savedAt, saveStatus }`.
- API duy nhất: `tripStorage.list()`, `get(id)`, `save(itinerary)`, `clear()`.
- Module khác không gọi `AsyncStorage` hay tự dùng key.
- `save` chỉ nhận lịch đã xác nhận (committed).
- Lưu thủ công từ Timeline theo PO-2026-11-20-01/02; không lưu khi bản nháp chưa xác nhận.
- Cho phép mở lịch đã lưu local khi mất mạng. D07 không biến luồng sinh/chỉnh AI thành offline.
- Đọc phải kiểm tra từng record và `schemaVersion`. Record sai cấu trúc hoặc version không hỗ trợ ném lỗi, không âm thầm bỏ qua hoặc ghi đè.
- Các thao tác lưu được tuần tự hóa để tránh hai cập nhật đồng thời mất dữ liệu.
- Lỗi đọc/ghi được ném ra để SC-06 hiển thị `read-error` / `write-error`.
- Không có chức năng xóa từng lịch và khôi phục; chưa thuộc phần được duyệt này.
- Không bao gồm đồng bộ cloud, chia sẻ hoặc khôi phục sau gỡ app/đổi máy.

## 6. Contracts

`src/contracts/types.ts` dịch từ Mock Data Schema v0.3 (owner M02). Consumer không tự sửa interface; thay đổi đi qua owner, kèm version và changelog.

Các chi tiết contract chưa được owner duyệt vẫn để mở tại interface tương ứng. Không suy ra hoặc đổi policy trong scope này.

## 7. Chính sách PO đã đồng bộ

- D12: ngân sách chuyến đi theo tổng ngân sách, có cơ sở tính theo người hoặc cả nhóm.
- D13/D09: thay đổi chỉ áp dụng sau khi người dùng xác nhận; Timeline chỉ lưu lịch đã xác nhận bằng thao tác thủ công.
- Chính sách ngân sách và conflict đã được PO-2026-11-20-01/02 duyệt. Các chi tiết hiển thị và contract được owner tương ứng xác nhận trước tích hợp.
- Bất kỳ thay đổi nào trái với Decision Log không được tự bổ sung ở tài liệu này.

## 8. Quy tắc tích hợp và review

Chạy ở thư mục gốc repo.

| Kiểm tra | Lệnh | Lỗi trả về |
|---|---|---|
| Type khớp contracts | `pnpm typecheck` | Module sai (M04–M07) |
| Không gọi API/DB thật | `git grep -nE "fetch\|axios\|firebase" -- apps/mobile/src` | M06/M07; M02 nếu nằm trong fixture |
| Chỉ lưu qua `tripStorage` | `git grep -n "AsyncStorage" -- apps/mobile/src` (chỉ được thấy trong `tripStorage.ts`) | M06 |
| Chưa xác nhận không áp dụng | sửa ở draft rồi thoát mà không xác nhận thì lịch hiện hành không đổi | M07 |
| Chạy được | `pnpm dev`, mở lần lượt các route | báo kèm bước tái hiện |

## 9. Việc chờ quyết định còn lại

| # | Nội dung | Người quyết | Ảnh hưởng |
|---|---|---|---|
| 1 | Xóa/khôi phục lịch đã lưu | M01 | `tripStorage` |
| 2 | Chi tiết contract owner duyệt | M02 và owner sử dụng | M06/M07 |
| 3 | Kiểm thử thiết bị, mở lại local offline | M10 | SC-06 |

## 10. Hướng dẫn chạy

```bash
git clone https://github.com/AITravel-Team/ai-travel.git
cd ai-travel
pnpm install --frozen-lockfile
cd apps/mobile
pnpm dev
```

- Mở `/trip-input`, `/timeline`, `/saved-trips` trên web.
- Kiểm tra kiểu: `pnpm typecheck` ở gốc hoặc `apps/mobile`.
- Xóa dữ liệu đã lưu khi test: gọi `tripStorage.clear()`.

Môi trường đã chạy thử: Windows, Expo web. Chưa kiểm tra Android/iOS.

## 11. Changelog

| Ngày | Thay đổi | Trạng thái |
|---|---|---|
| 2026-11-20 | Route 3 màn, AsyncStorage, contract v0.1 | proposed |
| 2026-11-20 | Đồng bộ quyết định PO lưu thủ công/offline và tăng validation, tuần tự lưu | proposed |


## Đồng bộ PO-2026-11-21-01

[Bốn baseline](../product/decision-log.md#po-2026-11-21-01) approved đúng phạm vi. Contract chung thêm Activity.name, canonical budget.groupTotalVnd/VND, Conflict object và draft/check revision; generation unknown tách check. Storage schema "0.2" bắt buộc name/groupTotalVnd/currency; "0.1" thiếu trường bị báo lỗi và giữ nguyên, không tự migrate/xóa/ghi đè. Migration/recovery bản cũ vẫn pending; schema validation không phải kiểm chứng ràng buộc nghiệp vụ. Không thêm UI hoặc tự mở toàn bộ Day 3. Kết quả kiểm tra 20/11 phản ánh commit cũ; phải chạy lại cho diff này.
