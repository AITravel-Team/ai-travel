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

Các test tự động dùng fixture/mock, không coi là bằng chứng AI thật. Evidence live trước đó và checklist PO/team tại [AC-001 review](../../docs/testing/week4/ac-001-review/README.md).

## Contract và giới hạn

`GET /health`, `GET /v1/catalog`, `GET /v1/catalog/:poiId`, `POST /v1/itineraries/proposals`, `POST /v1/itineraries/checks`. Giữ version/hash, idempotency và guard hard/unknown; dữ liệu estimated không là verified. Gemini bounded retry rồi thuật toán khi được bật, không silent mock. Snapshot lưu local không tự đổi theo dữ liệu mới. File repository pin một release; version cũ không có trả409 để tránh gắn ngầm snapshot sang dữ liệu mới. Lịch đã lưu vẫn đọc local, nhưng kiểm lại version cũ cần xử lý version.

Migration SQL và mysql2 adapter là source, không phải bằng chứng đã triển khai DB. Không chạy migration/publish trong PR review này. Các CLI readiness/prepare cần input review riêng, không biến dữ liệu thiếu thành operational data.
