---
status: draft
updated: 2026-12-18
---

# Architecture documentation

## Kiến trúc demo 18/12/2026

[Sơ đồ hệ thống, ERD và API tại adbdc97](../reports/showcase/SYSTEM.md) · [Vận hành](../../deploy/README.md). Phần tháng 11 bên dưới là tài liệu lịch sử.

## Snapshot hiện trạng — 28/11/2026

Baseline đã đọc: main [`3c89134`](https://github.com/AITravel-Team/ai-travel/commit/3c89134349eccdd9fada480517b1e215e6416113), frontend tích hợp qua [PR #30](https://github.com/AITravel-Team/ai-travel/pull/30). Không dùng snapshot này như trạng thái PR/Issue tự cập nhật. Quyền và scope hiện hành lấy từ [Decision Log](../product/decision-log.md), [AI Context](../product/ai-context.md) và [Shared Context Rules](../../AGENTS.md#shared-context-rules).

| Thành phần | Công nghệ / hiện trạng | Ranh giới |
| --- | --- | --- |
| Mobile | React Native + Expo + TypeScript, đã có prototype | Năm mục navigation/SC-01–06; mock generation và local state/storage, không phải sản phẩm cuối |
| Backend | Định hướng NestJS + TypeScript; apps/api hiện có hướng dẫn | Chưa có implementation API/AI thật trong baseline; chưa tự mở quyền code |
| Database | MySQL 8.x là định hướng đã xác nhận | Chưa có database/schema/ORM/migrations được triển khai |
| Workspace | pnpm workspaces + Turborepo; apps/* và packages/* | Package dùng chung chỉ thêm khi có mục đích và quyền phù hợp |

Mobile provider/state/routes/storage đã có source trong `apps/mobile`; store schema 0.2 khác phiên bản DS hoặc Mock Contract. Đọc [M09 proposal](m09-technical-proposal.md), [ADR-0001](adr-0001-local-trip-storage.md) và contracts liên quan; frontmatter proposed của tài liệu kỹ thuật không tự thành accepted toàn bộ do source đã merge. Không sửa hai proposal này trong đợt KB sync.

## Đầu vào technical review và verification

BA/Developer/QA dùng cùng [Knowledge Base index](../design/README.md#knowledge-base-week3). Requirements chính thức và phạm vi MVP cuối sẽ được review ở các task Week 3 sau; code prototype không tự tạo requirements approved.

[Báo cáo frontend/evidence](../../tests/qa/w2-10/frontend-v21/README.md) ghi typecheck/tests/web E2E/export theo baseline xuất bản, cùng FAIL/NOT RUN/BLOCKED. Không suy native runtime, accessibility hoặc offline cold-start PASS từ các kết quả đó. Task đồng bộ tài liệu 28/11 không chạy tests app hoặc kết nối MySQL.

## Các lựa chọn còn pending

[Q04–Q08](../product/decision-log.md#week3-decision-queue) giữ phạm vi MVP Home/Explore/Personal, mức AI/backend thật, soft-review, BA/research ownership, dataset/provider/quota/metrics và chất lượng ở PENDING. D05 đã chốt định hướng AI qua backend và nhóm xác minh POI; không tự chọn nhà cung cấp, ngưỡng, fallback, release scope hoặc ngân sách từ nghiên cứu/ảnh Figma. Deployment, ORM và migration cũng không được tự quyết ở task này.

Phiên bản dependency hiện có lấy từ [mobile package.json](../../apps/mobile/package.json), [root package.json](../../package.json) và [lockfile](../../pnpm-lock.yaml); không coi phiên bản Expo đã cài là lựa chọn kiến trúc mới cần khởi tạo lại. Thay đổi kiến trúc sau này cần ADR/owner/approval đúng phạm vi; secrets nằm ngoài repo.

## Historical — lần thiết lập nền

Khi tạo skeleton, hai app chưa có source/manifests, dry-run task graph chưa có app tasks, chưa có kiểm thử ứng dụng/database. Ghi chú đó chỉ áp dụng thời điểm setup, không mô tả mobile hiện tại. Node.js 24.x, pnpm 11.25.0 và Turborepo 2.11.11 là công cụ được ghi nhận khi setup; manifests/lockfile quyết định cấu hình thực tế của baseline đang làm.
