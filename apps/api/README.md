# AI Travel API — MVP review

NestJS/TypeScript; domain dùng chung tại `packages/domain`. PR này đưa implementation local lên nhánh review; không tự nghiệm thu toàn bộ Must hoặc import MySQL.

## Chạy local

Từ root: `pnpm install --frozen-lockfile`, sau đó `pnpm --filter @ai-travel/api build`. Copy `apps/api/.env.example` thành `.env` trong máy rồi chạy `pnpm --filter @ai-travel/api dev`. `.env` không được commit.

Example cấu hình catalog71 v2 và policy estimated đi kèm. AI mặc định tắt; Explore/Detail đọc được dữ liệu mà không cần API key. Chỉ bật Gemini sau khi đã kiểm tra tài khoản Free, model và quota, điền key riêng trong `.env`. Không điền key vào source hoặc PR.

Mobile: copy `apps/mobile/.env.example` thành `.env`, `pnpm --filter @ai-travel/mobile web`; mở localhost:8081. Android emulator cần API URL phù hợp hoặc `adb reverse tcp:3000 tcp:3000` khi dùng localhost.

## Kiểm tra

```sh
pnpm --filter @ai-travel/domain test
pnpm --filter @ai-travel/api typecheck
pnpm --filter @ai-travel/api test
pnpm --filter @ai-travel/mobile typecheck
pnpm --filter @ai-travel/mobile test:week4
```

Các test tự động dùng fixture/mock, không coi là bằng chứng AI thật. Evidence live trước đó và checklist PO/team tại [AC-001 review](../../tests/qa/week4/ac-001-review/README.md).

## Contract và giới hạn

`GET /health`, `GET /v1/catalog`, `GET /v1/catalog/:poiId`, `POST /v1/itineraries/proposals`, `POST /v1/itineraries/checks`. Giữ version/hash, idempotency và guard hard/unknown; dữ liệu estimated không là verified. Gemini bounded retry rồi thuật toán khi được bật, không silent mock. Snapshot lưu local không tự đổi theo dữ liệu mới. File repository pin một release; version cũ không có trả409 để tránh gắn ngầm snapshot sang dữ liệu mới. Lịch đã lưu vẫn đọc local, nhưng kiểm lại version cũ cần xử lý version.

Migration SQL và mysql2 adapter là source, không phải bằng chứng đã triển khai DB. Không chạy migration/publish trong PR review này. Các CLI readiness/prepare cần input review riêng, không biến dữ liệu thiếu thành operational data.

## Nạp catalog, hướng dẫn và tiện ích vào MySQL local

Tạo schema MySQL 8 tên `ai_travel_dev` (hoặc một schema kiểm thử mới bắt đầu bằng `ai_travel_`, chuẩn `utf8mb4_unicode_ci`). Điền host, cổng thực tế, tên schema và tài khoản migration/import vào `apps/api/.env`. Đặt `DATABASE_CONFIRMED_LOCAL=true` sau khi xác nhận đúng máy và schema. Với kết nối yêu cầu TLS, đặt `DATABASE_SSL_CA` trỏ tới CA của MySQL. Sao lưu trước nếu schema đã có dữ liệu.

- **Lưu ý MySQL 8 fresh install (binlog):** `001_catalog.sql` tạo các trigger chống sửa release `PUBLISHED`. Nếu chạy migration bằng tài khoản `ai_travel_importer` chỉ có quyền trên schema `ai_travel_*` (không có `SUPER`), cần DBA/root chạy trước `SET GLOBAL log_bin_trust_function_creators = 1;` để tránh lỗi `ER_BINLOG_CREATE_ROUTINE_NEED_SUPER`.
- Từ root chạy trước `pnpm install --frozen-lockfile` và `pnpm --filter @ai-travel/domain build`, sau đó tại `apps/api` chạy theo thứ tự:

```powershell
$release = '../../data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json'
pnpm db:migrate --apply
pnpm db:migrate --apply --content
pnpm db:smoke
pnpm dataset:publish $release --publish
pnpm dataset:content $release --apply
pnpm dataset:content $release --verify
```

- `001_catalog.sql` tạo bảng catalog. `002_content.sql` tạo `poi_guides`, `map_utilities` và `release_context`.
- Có thể chạy `pnpm dataset:content $release` để kiểm tra file nguồn, ID và SHA-256 ảnh trước khi ghi. Kết quả mong đợi là 71 hướng dẫn và 186 tiện ích.
- `--verify` dùng giao dịch chỉ đọc để đối chiếu dữ liệu đã nạp với file nguồn và checksum. Chạy lại `--apply` với cùng bản phát hành chỉ xác nhận dữ liệu hiện có. Nếu nội dung đã đổi, importer yêu cầu bản phát hành khác.
- Dùng tài khoản migration/import cho các lệnh ghi. Sau đó dùng tài khoản runtime chỉ có quyền đọc, và đặt `CATALOG_SOURCE=mysql` để API dùng catalog MySQL. Giữ `CATALOG_RELEASE_FILE` để nạp metadata phục vụ Planner.
- Khi CATALOG_SOURCE=mysql, POI Detail đọc bài giới thiệu qua GET /v1/content/stories/:id và lớp Tiện ích đọc qua GET /v1/content/utilities. Hai API chỉ đọc bản catalog MySQL đang phát hành. App giữ dữ liệu đóng gói khi mất mạng hoặc nội dung chưa được nạp. Ảnh bìa vẫn đóng gói trong mobile. Để đổi nội dung đã phát hành, chuẩn bị một release mới thay vì ghi đè bản đã import.
