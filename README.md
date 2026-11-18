# AI Travel

AI-powered smart travel planning platform.

Monorepo sử dụng pnpm workspaces và Turborepo. Giai đoạn hiện tại chỉ thiết lập cấu trúc, công cụ và tài liệu; chưa có mã mobile/backend hoặc database schema.

## Cấu trúc

```text
apps/mobile/                 React Native + Expo + TypeScript, chưa khởi tạo
apps/api/                    NestJS + TypeScript, chưa khởi tạo
packages/typescript-config/  Cấu hình TypeScript dùng chung
docs/research/               Nghiên cứu Markdown theo chủ đề và bản chụp gốc
docs/product/                Yêu cầu và quyết định sản phẩm
docs/design/                 Thiết kế ứng dụng
docs/architecture/           Công nghệ và quyết định kỹ thuật
.agents/                    68 PO skill và 1 Mobile UI/UX skill hiện có
```

Database chính thức: **MySQL 8.x**. Chưa lựa chọn ORM, thiết kế schema hoặc migrations.

## Công cụ và cài dependency

Sử dụng Node.js 24.x và pnpm 11.25.0 như trường packageManager. Sau khi pnpm đã khả dụng:

```sh
pnpm install --frozen-lockfile
pnpm list -r --depth -1
pnpm exec turbo run build lint typecheck --dry=json
```

Turborepo được ghim ở 2.11.11. Các root script `dev`, `build`, `lint`, `typecheck` điều phối script tương ứng của workspace package khi chúng tồn tại. Hiện hai thư mục ứng dụng chưa có package.json; package TypeScript chỉ chứa JSON nên không có script build hoặc typecheck. Dry-run chưa có task ứng dụng là kết quả dự kiến, không chứng minh ứng dụng chạy được.

Không chạy `pnpm dev` để khởi động app ở giai đoạn này. Các generator Expo/NestJS sẽ chỉ được dùng trong công việc khởi tạo được xác nhận riêng.

## Tài liệu và agent

Bắt đầu ở [docs/README.md](docs/README.md). Quy tắc chung ở [AGENTS.md](AGENTS.md); mỗi ứng dụng có AGENTS.md riêng. Hướng dẫn skill ở [PO-SKILLS.md](PO-SKILLS.md).

Bắt đầu từ [tổng hợp nghiên cứu](docs/research/summary.md), rồi đọc chuyên đề qua [chỉ mục nghiên cứu](docs/research/README.md). Markdown là bản làm việc; bản chụp gốc chỉ để đối chiếu lịch sử. Các đề xuất không tự động trở thành phạm vi sản phẩm đã duyệt.
