# Mobile agent instructions

Scope: apps/mobile. Inherit root [AGENTS.md](../../AGENTS.md), nhất là [Shared Context Rules](../../AGENTS.md#shared-context-rules). Resolve application paths relative to apps/mobile.

- Đọc [AI Context](../../docs/product/ai-context.md), D/PO liên quan và [Knowledge Base index](../../docs/design/README.md#knowledge-base-week3); Research/Feature/Contracts/Figma dùng chung với PO, Design và BA.
- Snapshot 28/11/2026: main 3c89134 đã có Expo/React Native/TypeScript frontend prototype. Chỉ dẫn “chưa khởi tạo app” của đợt setup là historical; không chạy generator để làm lại project. Manifest/lockfile là nguồn phiên bản đang cài.
- PO-2026-12-02-01 đã cấp quyền source Week4 trong Issues35–44 theo allowlist/dependencies; không suy quyền từ merge/lịch. Code phần đủ contract/theme/components; giữ BLOCKED riêng nhánh pending. Read ../../docs/product/decision-log.md#po-2026-12-02-01. DS3 là visual target, DS2.1 code legacy được migrate, không khởi tạo lại app.
- Dùng [mobile-uiux-pro-max](../../.agents/skills/mobile-uiux-pro-max/SKILL.md) cho việc UI/UX khi có nhiệm vụ; chỉ đọc references cần thiết, giữ vendor nguyên vẹn. Dùng DS/tokens/components của sản phẩm, không thay bằng ví dụ trong skill.
- Prototype mock hiện có không là giới hạn cuối sản phẩm. Home/Explore/Personal trong MVP cuối, mức AI/backend thật, soft-review và data/provider/quality còn [Decision Queue](../../docs/product/decision-log.md#week3-decision-queue); không tự triển khai phần pending.
- Giữ những hành vi đã duyệt: draft/current tách biệt, không apply trước confirm; đọc lịch đã lưu local khi mất mạng theo policy, không tự mở AI offline/cloud/authentication/sharing. Pending kỹ thuật không phủ nhận phần đã approved.
- Không import server/database drivers hoặc API-provider secrets vào mobile; MySQL thuộc backend khi được giao triển khai. Không tự migrate/xóa/ghi đè dữ liệu 0.1.
- Kiểm tra thực tế theo task được phép: typecheck/tests/static/Figma/export không thay native screen reader, Dynamic Type, keyboard/safe area và offline cold-start. Ghi đúng commit/build/device/evidence; checks chưa chạy giữ NOT RUN/BLOCKED. Task KB không tạo runtime PASS mới.
