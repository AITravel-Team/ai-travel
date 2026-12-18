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

Tạo schema MySQL 8 tên `ai_travel_dev` hoặc một schema kiểm thử mới bắt đầu bằng `ai_travel_`. Điền host, cổng thực tế, tên schema và tài khoản migration/import vào `apps/api/.env`. Đặt `DATABASE_CONFIRMED_LOCAL=true` sau khi xác nhận đúng máy và schema. Với kết nối yêu cầu TLS, đặt `DATABASE_SSL_CA` trỏ tới CA của MySQL. Sao lưu trước nếu schema đã có dữ liệu.

Từ `apps/api`, chạy theo thứ tự.

```powershell
$release = '../../data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json'
pnpm db:migrate --apply
pnpm db:migrate --apply --content
pnpm dataset:publish $release --publish
pnpm dataset:content $release --apply
pnpm dataset:content $release --verify
```

- `001_catalog.sql` tạo bảng catalog. `002_content.sql` tạo `poi_guides`, `map_utilities` và `release_context`.
- Có thể chạy `pnpm dataset:content $release` để kiểm tra file nguồn, ID và SHA-256 ảnh trước khi ghi. Kết quả mong đợi là 71 hướng dẫn và 186 tiện ích.
- `--verify` dùng giao dịch chỉ đọc để đối chiếu dữ liệu đã nạp với file nguồn và checksum. Chạy lại `--apply` với cùng bản phát hành chỉ xác nhận dữ liệu hiện có. Nếu nội dung đã đổi, importer yêu cầu bản phát hành khác.
- Dùng tài khoản migration/import cho các lệnh ghi. Sau đó dùng tài khoản runtime chỉ có quyền đọc, và đặt `CATALOG_SOURCE=mysql` để API dùng catalog MySQL. Giữ `CATALOG_RELEASE_FILE` để nạp metadata phục vụ Planner.
- Khi CATALOG_SOURCE=mysql, POI Detail đọc bài giới thiệu qua GET /v1/content/stories/:id và lớp Tiện ích đọc qua GET /v1/content/utilities. Hai API chỉ đọc bản catalog MySQL đang phát hành. App giữ dữ liệu đóng gói khi mất mạng hoặc nội dung chưa được nạp. Ảnh bìa vẫn đóng gói trong mobile. Để đổi nội dung đã phát hành, chuẩn bị một release mới thay vì ghi đè bản đã import.

## Tài khoản và trợ lý hỏi đáp POI

Phạm vi theo [USER-2026-12-18-AUTH-CHAT](../../docs/product/decision-log.md#user-2026-12-18-auth-chat): đăng ký, đăng nhập và đăng xuất bằng tên tài khoản + mật khẩu; trợ lý hỏi đáp về POI trong catalog bằng Gemini free tier. Chưa có khôi phục mật khẩu, hồ sơ, đồng bộ chuyến hay sửa lịch bằng chat.

**Endpoint**

| Route | Mô tả |
| --- | --- |
| `POST /v1/auth/register` | Body `{username, password}`. Trả `201 {user:{username}}` và chỉ tạo tài khoản; người dùng cần đăng nhập riêng để tạo phiên. Tên trùng trả `409 USERNAME_TAKEN`. |
| `POST /v1/auth/login` | Cùng body. Sai thông tin trả `401 INVALID_CREDENTIALS`; sai 5 lần/15 phút theo tên + IP trả `429 AUTH_RATE_LIMIT`. |
| `POST /v1/auth/logout` | Header `Authorization: Bearer <token>`. Thu hồi phiên, trả `204`. |
| `GET /v1/auth/me` | Trả `{user:{username}}`; phiên sai/hết hạn/đã thu hồi trả `401 SESSION_INVALID`. |
| `POST /v1/chat/messages` | Cần Bearer token. Body `{requestId, poiId?, messages:[{role:'user'\|'model', text}]}` (≤10 lượt, ≤1000 ký tự/lượt, lượt đầu và cuối là `user`). Trả `{requestId, answer, referencedPoiIds, dataGaps, datasetVersion}`. |

Quy tắc: tên tài khoản 3–32 ký tự `a-z0-9_.` (tự chuyển chữ thường), mật khẩu 8–72 ký tự, băm bằng scrypt. Token là chuỗi ngẫu nhiên 32 byte; DB chỉ lưu SHA-256 của token. Phiên mặc định 30 ngày (`AUTH_SESSION_DAYS`). Không log mật khẩu, token, nội dung chat. Máy chủ không lưu lịch sử chat và không gửi tên tài khoản sang Gemini.

**Chuẩn bị DB:** chạy `pnpm db:migrate --apply --accounts` (tạo `users`, `auth_sessions`). Tài khoản runtime cần quyền `SELECT, INSERT, UPDATE` trên hai bảng này. Không có `DATABASE_HOST` thì mọi route auth trả `503 AUTH_UNAVAILABLE`. Khi chưa có DB, có thể đặt `AUTH_STORAGE=memory` để thử local: tài khoản nằm trong bộ nhớ tiến trình và mất khi khởi động lại API; không dùng cho môi trường thật.

**Bật trợ lý với key Gemini miễn phí**

1. Tạo API key tại Google AI Studio (aistudio.google.com → Get API key) bằng tài khoản Google ở chế độ Free tier.
2. Trong `apps/api/.env` (không commit): `AI_ENABLED=true`, `AI_ACCOUNT_VERIFIED=true`, `AI_FREE_TIER_CONFIRMED=true`, `AI_PROVIDER=gemini`, `AI_API_KEY=<key>`, `AI_MODEL=<model free tier>`; tùy chọn `CHAT_MODEL` để dùng model khác cho chat.
3. Giới hạn trong bộ nhớ tiến trình (reset khi khởi động lại): `CHAT_DAILY_LIMIT_PER_USER` (mặc định 30), `CHAT_REQUESTS_PER_MINUTE` (10), `CHAT_DAILY_REQUEST_LIMIT` (200). Vượt giới hạn hoặc Gemini trả 429 thì API trả `429 AI_QUOTA_LIMIT`. Chat và Planner dùng chung quota của cùng một key ở phía Google; cần đặt giới hạn thấp hơn quota thực tế của tài khoản.

Thiếu một trong các cờ trên thì chat trả `503 AI_DISABLED_OR_UNCONFIGURED`. Gemini lỗi hoặc trả JSON sai thì trả `502 AI_CHAT_FAILED`, không trả câu trả lời mock.
