# AI Travel

Ứng dụng hỗ trợ lập và chỉnh sửa lịch trình du lịch. Research, quyết định sản phẩm, thiết kế và requirements dùng chung một repository; không suy phạm vi cuối cùng chỉ từ code hoặc prototype.

## Bản demo 18/12/2026 · adbdc97

[Web Vercel](https://ai-travel-demo-alpha.vercel.app) · [Hồ sơ 36 mục](docs/reports/showcase/README.md) · [Hướng dẫn](docs/reports/showcase/GUIDE.md) · [Kiểm thử](docs/reports/showcase/TEST_REPORT.md)

Expo Web gọi API NestJS trên Railway với MySQL và Gemini. Lịch đã lưu nằm trên thiết bị. Xem [sơ đồ](docs/reports/showcase/SYSTEM.md) và [triển khai](deploy/README.md). Các thông tin tháng 11 bên dưới chỉ mô tả phiên bản cũ.

## Trạng thái — snapshot 28/11/2026

Main đã xác minh: [`3c89134`](https://github.com/AITravel-Team/ai-travel/commit/3c89134349eccdd9fada480517b1e215e6416113), gồm tài liệu [PR #29](https://github.com/AITravel-Team/ai-travel/pull/29) và frontend [PR #30](https://github.com/AITravel-Team/ai-travel/pull/30). Đây là snapshot nguồn, không là bảng trạng thái GitHub tự cập nhật.

- Mobile Expo/React Native/TypeScript: đã có frontend prototype, luồng SC-01–SC-06 và năm mục điều hướng. Không phải sản phẩm cuối cùng hoặc bằng chứng toàn bộ yêu cầu đã nghiệm thu.
- Figma/Design System v2.1: baseline thiết kế; xem [Design & Knowledge Base index](docs/design/README.md#knowledge-base-week3).
- Backend NestJS, database MySQL 8.x và AI thật: chưa triển khai trong baseline này. Định hướng công nghệ không tự cấp quyền chọn provider/ORM, tạo schema hoặc tích hợp dịch vụ.
- Native runtime, accessibility và offline cold-start: còn phần chưa nghiệm thu; dùng [evidence theo baseline](tests/qa/w2-10/frontend-v21/README.md), không suy PASS từ merge/export/web tests.
- Week 3: Product Requirements. PO đã duyệt BA Toolset và cơ chế Shared Knowledge Base tại [PO-2026-11-28-01](docs/product/decision-log.md#po-2026-11-28-01); phạm vi MVP cuối và mức tích hợp AI/backend tiếp tục [pending](docs/product/decision-log.md#week3-decision-queue).

Mock prototype Week 2 mô tả mức triển khai hiện có, không phải giới hạn cuối cùng của sản phẩm AI Travel.

## Cấu trúc

```text
apps/mobile/                 Frontend prototype Expo + React Native + TypeScript
apps/api/                    Hướng dẫn NestJS; chưa có backend implementation
packages/typescript-config/  Cấu hình TypeScript dùng chung
docs/research/               Research, evidence, persona và giới hạn phương pháp
docs/product/                Quyết định PO, context, roadmap; requirements theo task được duyệt
docs/design/                 Knowledge Base index, Feature/Flow/Contracts và Figma
tests/qa/                    Hồ sơ QA: kế hoạch, case, execution, evidence theo commit/build/device
tests/e2e/                   Automation Android/Appium và audit hồ sơ QA
.agents/                    68 PM Skills + 1 Mobile UI/UX Skill; giữ nguyên vendor
```

## Lịch môn học và công cụ

Kế hoạch hiện hành: [5 tuần](docs/product/roadmap.md#course-plan-five-weeks) — Research & Discovery → Design System & Prototype → Product Requirements → Vibe Coding → Present Full Product. Roadmap 12 tuần cũ là historical/proposed reference, không phải lịch triển khai hiện hành hoặc cam kết ngày giao.

Monorepo dùng pnpm workspaces và Turborepo. Phiên bản công cụ lấy từ [package.json](package.json), [lockfile](pnpm-lock.yaml) và manifests ứng dụng, không từ ghi chú khởi tạo cũ.

```sh
pnpm install --frozen-lockfile
pnpm typecheck
pnpm --filter @ai-travel/mobile test:week2
pnpm --filter @ai-travel/mobile exec expo start --lan
```

Các lệnh phục vụ chạy/kiểm tra prototype; không phải kết quả test mới của đợt đồng bộ tài liệu. `pnpm lint` chỉ có ý nghĩa khi package có lint task thật. Không tự khởi tạo lại project hoặc thêm dependency vì hướng dẫn cũ nói chưa có app.

## Nguồn chung cho Agent và thành viên

Đọc [AGENTS.md](AGENTS.md) → [AI Context](docs/product/ai-context.md) → [Decision Log](docs/product/decision-log.md) → [Knowledge Base index](docs/design/README.md#knowledge-base-week3), rồi chọn tài liệu/skill cần cho task. [Docs index](docs/README.md) và [PO Skills](PO-SKILLS.md) tiếp tục là tài liệu tra cứu.

Research Markdown là nguồn làm việc; archive là lịch sử. Dữ liệu khảo sát/nguồn chưa xác minh phải giữ giới hạn. Không có PRD/User Stories chính thức được tạo trong lần đồng bộ này. Phân biệt approval, vị trí artifact, implementation và verification theo [Shared Context Rules](AGENTS.md#shared-context-rules).
