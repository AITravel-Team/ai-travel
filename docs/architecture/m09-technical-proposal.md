---
status: proposed
updated: 2026-11-20
owner: M09
reviewers: M01, M02, M06, M07
note: Draft phương án kỹ thuật cho mobile. Chưa phải quyết định đã duyệt; ưu tiên Decision Log khi có mâu thuẫn.
---

# M09 — Phương án kỹ thuật mobile (draft)

## 1. Phạm vi

Tài liệu mô tả nền kỹ thuật của `apps/mobile` cho MVP theo Decision Log: nhập nhu cầu có cấu trúc, sinh lịch trình (mock), chỉnh sửa bản nháp, lưu và mở lại trên thiết bị.

Không nằm trong phạm vi (theo D03/D04/D07/D10): đăng nhập, đồng bộ cloud, cộng tác, chatbot ngân sách, offline AI, bản đồ.

Tài liệu này không phải PRD và không tạo yêu cầu mới. Mọi mục chưa có quyết định được ghi ở mục 8.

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

## 3. Cấu trúc thư mục (phần M09 thêm)

```
apps/mobile/src/
  app/
    trip-input.tsx          route SC-01, SC-02
    timeline.tsx            route SC-03, SC-04, SC-05
    saved-trips.tsx         route SC-06
  components/
    PlaceholderScreen.tsx   màn tạm, xóa khi M06/M07 bàn giao
  contracts/
    types.ts                kiểu dữ liệu theo Mock Data Schema v0.1
  services/storage/
    tripStorage.ts          lưu/đọc lịch đã xác nhận
```

Các file có sẵn của nhóm (`app/_layout.tsx`, `app/index.tsx`, `components/ui/`, `features/foundation/`, `theme/`, `mocks/`) không bị sửa.

## 4. Route mapping (đề xuất)

Screen Contracts v0.1 cho phép SC-02/04/05 là state hoặc panel. Đề xuất dùng 3 route:

| Route | Màn | Owner | Ghi chú |
|---|---|---|---|
| `/trip-input` | SC-01 Trip Input, SC-02 Mock Generation | M06 | SC-02 là state sau khi gửi form |
| `/timeline` | SC-03 Timeline, SC-04 Draft Editing, SC-05 Review & Confirmation | M07 | SC-04/05 là panel; chưa xác nhận thì không áp dụng (D09/D13) |
| `/saved-trips` | SC-06 Save & Reopen | M06 | |

`/` vẫn là Foundation của nhóm. Truyền id lịch trình giữa các route bằng query param khi cần.

Trạng thái: **proposed**, chờ M01 duyệt và M06/M07 review trước khi họ làm UI.

## 5. Lưu trữ cục bộ

Đề xuất của M09 (chi tiết và các phương án đã xem xét ở ADR-0001, trạng thái proposed): AsyncStorage, JSON, key `@ai_travel_saved_trips`.

- Giá trị là mảng `LocalRecord`: `{ schemaVersion, itinerary, savedAt }`.
- API duy nhất cho phần còn lại của app: `tripStorage.list()`, `get(id)`, `save(itinerary)`, `clear()`.
- Module khác không gọi `AsyncStorage` hay tự dùng key. Kiểm tra bằng `git grep` ở mục 7.
- `save` chỉ nhận lịch đã xác nhận (committed). Bản nháp không được lưu trong phiên bản này.
- Lỗi đọc/ghi được ném ra để SC-06 hiển thị `read-error` / `write-error` thật, không nuốt lỗi.
- Không có chức năng xóa từng lịch và khôi phục vì D04 chưa chốt.
- Cơ chế này chưa được kiểm thử trên thiết bị; cần M10 test mở lại sau khi M06 tích hợp vào SC-06.

Không bao gồm: đồng bộ cloud, chia sẻ, khôi phục sau gỡ app hoặc đổi máy (D04).

## 6. Contracts

`src/contracts/types.ts` dịch trực tiếp từ Mock Data Schema v0.1 (owner M02). Quy tắc đồng bộ contracts áp dụng: consumer (M06/M07) không tự sửa interface; thay đổi đi qua owner, kèm version và changelog.

Các điểm chưa có policy được để tùy chọn hoặc TBD trong kiểu dữ liệu: `currency`, `coverage` (OQ-01), format ngày/timezone (OQ-02), đơn vị `visitDuration`/`estimatedPrice`, phân loại xung đột cứng/mềm (OQ-03).

## 7. Quy tắc tích hợp và review (D5, D7)

Chạy ở thư mục gốc repo.

| Kiểm tra | Lệnh | Lỗi trả về |
|---|---|---|
| Type khớp contracts | `pnpm typecheck` | Module sai (M04–M07) |
| Không gọi API/DB thật | `git grep -nE "fetch\(\|axios\|firebase" -- apps/mobile/src` | M06/M07; M02 nếu nằm trong fixture |
| Chỉ lưu qua `tripStorage` | `git grep -n "AsyncStorage" -- apps/mobile/src` (chỉ được thấy trong `tripStorage.ts`) | M06 |
| Component dùng đúng token | rà màu hex, `fontSize` cứng trong màn hình | M04/M05; M06/M07 nếu tự dùng giá trị ngoài contract |
| Nhãn dữ liệu | fixture phải có `evidence.status` là mock/verified/unknown; mock không được ghi verified | M02 |
| Chưa xác nhận không áp dụng | sửa ở draft rồi thoát mà không xác nhận thì lịch hiện hành không đổi | M07 |
| Chạy được | `pnpm dev`, mở lần lượt các route | báo kèm bước tái hiện |

Issue ghi rõ: module, file/dòng, expected/actual, bước tái hiện, và gửi đúng owner.

## 8. Việc chờ quyết định

| # | Nội dung | Người quyết | Ảnh hưởng |
|---|---|---|---|
| 1 | Duyệt route mapping 3 route | M01, review M06/M07 | Cấu trúc `src/app/` |
| 2 | OQ-04: lưu tự động hay chủ động; bản nháp có lưu không | M01 | `tripStorage.save`, SC-06 |
| 3 | D04/D07: mở lịch đã lưu khi mất mạng có bắt buộc không | M01 | SC-06, test M10 |
| 4 | OQ-01/02: tiền tệ, cách tính ngày, validation | M01 | `MoneyInput`, `TripInput` |
| 5 | OQ-03: chặn xác nhận khi xung đột cứng | M01 | `MockCheck`, SC-05 |
| 6 | Xóa/khôi phục lịch đã lưu | M01 | `tripStorage` |
| 7 | Duyệt `types.ts` | M02 | Mọi module dùng contracts |
| 8 | Xác nhận gate bắt đầu code | M01 | Việc push và PR |

## 9. Hướng dẫn chạy

Yêu cầu: Node.js 24.x, pnpm 11.25.0, Git. Điện thoại cần Expo Go nếu chạy trên thiết bị.

```bash
git clone https://github.com/AITravel-Team/ai-travel.git
cd ai-travel
pnpm install --frozen-lockfile
cd apps/mobile
pnpm dev
```

- Quét QR bằng Expo Go (điện thoại và máy cùng Wi-Fi), hoặc chạy `pnpm web` rồi mở `http://localhost:8081`.
- Mở trực tiếp các route trên web: `/trip-input`, `/timeline`, `/saved-trips`. Mỗi màn tạm có link sang các màn còn lại.
- Kiểm tra kiểu: `pnpm typecheck` (ở thư mục gốc hoặc `apps/mobile`).
- Xóa dữ liệu đã lưu khi test: gọi `tripStorage.clear()`.

Môi trường đã chạy thử: Windows, Expo web. Chưa kiểm tra Android/iOS.

## 10. Changelog

| Ngày | Thay đổi | Trạng thái |
|---|---|---|
| 2026-11-20 | Bản draft đầu: route 3 màn, AsyncStorage, types v0.1 | proposed |
