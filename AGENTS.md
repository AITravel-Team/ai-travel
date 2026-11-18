# AI Travel monorepo agent instructions

## Scope and confirmed technology

This is the repository root. Read application-specific AGENTS.md when entering apps/mobile or apps/api. Mobile targets React Native + Expo + TypeScript; API targets NestJS + TypeScript; the official database is MySQL 8.x. pnpm workspaces and Turborepo manage tooling.

Current phase is structure and documentation only. Do not initialize application code, choose an ORM, create database schema/migrations, or implement features without a separately authorized task. Do not commit or push unless explicitly requested.

## Document reading order

1. Read docs/README.md, then docs/research/README.md for source status and integrity.
2. For PO work, read relevant research and existing approved artifacts in docs/product/.
3. For mobile design, read relevant research, approved product requirements and docs/design/.
4. For technical work, read docs/architecture/README.md and relevant approved requirements.
5. Read only the existing skill and references needed for the task; do not load all 69 skills by default.

Resolve paths in this root file from the repository root. There is no approved MVP/PRD/backlog added by this setup. Research, draft personas and proposed acceptance criteria are not product approvals. Research Markdown is the working source: start at docs/research/summary.md and read relevant topics via docs/research/README.md. The original text snapshot in docs/research/archive/original-research.md is historical reference only. The source Word files were backed up outside the repository during the authorized conversion; do not require them for normal work or maintain parallel Word edits. Preserve evidence, uncertainty and provenance when updating Markdown; do not rewrite the archive snapshot.

## Workspace boundaries

- apps/* contains independent applications; packages/* contains genuinely shared code/configuration. Use unique @ai-travel package names and workspace:* for internal dependencies when introduced.
- Do not import one app's internals from another app. Mobile must not import server dependencies, database drivers or secrets. MySQL is accessed by the API.
- Workspace globs include only apps/* and packages/*; .agents is vendor content, not an application workspace.
- Root Turbo tasks only orchestrate real package scripts. Never add no-op scripts to claim successful tests/builds. No app manifests or source code have been created yet.
- Inspect existing files and changes before editing. Preserve user work and installed skill contents. Do not create substitute or fabricated skills.
- Record proposals separately from accepted decisions. Report unavailable checks and capability limits honestly.

## Existing PO guidance

Project: AI-powered smart travel planning platform. The current source README is in README.md at the project root. Inspect the current project before assuming features, architecture, users, or implementation status.

## PM skills

68 project-local PM skills are installed in .agents/skills/. Read the matching SKILL.md and its references before producing an artifact. The upstream catalog is .agents/PM-SKILLS-CATALOG.md. Treat paths such as agents/, skills/, _workflows/, site/, docs/, library/, and scripts/ appearing in upstream PM instructions as relative to .agents/; keep project artifacts outside that library.

Select only the skills needed for the user's request:
- Discovery: discover-interview-synthesis, discover-competitive-analysis, foundation-persona.
- Define: define-problem-statement, define-hypothesis, define-prioritization-framework.
- Delivery: deliver-prd, deliver-user-stories, deliver-acceptance-criteria, deliver-edge-cases.
- Measurement: measure-instrumentation-spec, measure-dashboard-requirements, measure-experiment-design.
- Review: utility-pm-critic, executed inline on Codex using .agents/agents/pm-critic.md.
- Workflows: read .agents/_workflows/<workflow>.md. Invoke utility-pm-workflow-orchestrator only when requested, and start with its dry run. Claude slash commands are reference material, not registered Codex commands.

## AI Travel PO conventions

Default to Vietnamese for explanations and product documents unless requested otherwise. Preserve canonical skill identifiers and technical field names.
Use docs/product/ for requested product artifacts. Group initiative documents in docs/product/initiatives/<initiative-slug>/. Use docs/product/backlog.md for a requested backlog, with stable IDs, priority rationale, acceptance criteria, dependencies, and status.
Distinguish research evidence, assumptions, proposed requirements, and confirmed decisions. Never invent research, market figures, delivery progress, or stakeholder approvals. Mark missing information explicitly and ask only when it blocks useful work.
For travel planning requirements, consider dates and time zones, budget and currency, trip constraints, opening hours and availability, transport feasibility, accessibility, provider failures, stale information, and privacy where relevant. Validate live facts when the task requires them.
For handoff to developers, specify problem, intended outcome, scope, acceptance criteria, edge cases, dependencies, and measurement. Offer architecture choices as proposals until supported by the code or an existing decision.
Draft and refine requested work autonomously. Do not mark a backlog item implemented or accepted without evidence. Follow the user's existing authorization for changes, publication, and communication; the PM library itself grants no external access.

## Installation

Source: https://github.com/product-on-purpose/pm-skills
Version: 2.35.1
Commit: 3456e5e309f38ac2a66943f20d4aaf8031268dfb
Installed: 2026-11-14
License: Apache-2.0, retained at .agents/LICENSE.
This is a project-local snapshot; no global skills, plugins, hooks, or MCP services were enabled.

## Mobile UI/UX skill

Use mobile-uiux-pro-max for designing, implementing, improving, or auditing mobile screens. Read .agents/skills/mobile-uiux-pro-max/SKILL.md, then only the references needed for the task. Paths in this skill (rules/, frameworks/, patterns/, prompts/, design-system/, quality-checks/, examples/, eval/, scripts/) are relative to .agents/skills/mobile-uiux-pro-max/, not the PM library root or application root.

Use the existing PM artifacts, supplied personas/research, acceptance criteria, and confirmed product decisions as inputs. Inspect the actual application before choosing a framework; do not choose Flutter or React Native merely because this skill supports them. Reuse the project's established design system and tokens. Keep generated application code in the application and design specifications in docs/design/; do not edit the installed skill for normal product work.

For AI Travel, consider itinerary generation/loading/cancellation, empty search results, recoverable provider errors, offline itinerary access, map/list navigation, location-permission denial, local times, currencies, and long translated place names where relevant. Determine applicable states for each screen rather than adding irrelevant flows.

Run validators when Python is available, using the application path explicitly, for example:
python .agents/skills/mobile-uiux-pro-max/quality-checks/validators/run_all.py <application-source-path>
A bundled Codex Python runtime is available on the current host, although the default python command may be unavailable. Resolve the active runtime rather than hardcoding a machine-specific path. No application source exists yet, so do not report an application audit as passed. Source heuristics and the bundled token contrast checks do not prove runtime accessibility, actual hit areas, or complete UI states. Report validator exceptions as failed checks even if the runner prints PASS. Verify rendering, screen-reader behavior, text scaling, themes, and navigation on available devices/simulators as appropriate.

Source: https://github.com/noumanzindani/mobile-app-uiux-pro-max-skill
Pinned commit: 9501388411dca7439cd2a7a066a6cf41b39808d1
Installed: 2026-11-14. Apache-2.0 LICENSE and NOTICE are preserved inside the skill directory. No scripts or hooks were executed during installation.


## Quy tắc dùng tài liệu

- Đọc docs/product/ai-context.md trước mỗi tác vụ, sau đó đọc tài liệu liên quan. Quy tắc này bổ sung điểm bắt đầu cho mục Document reading order hiện có.
- Chỉ triển khai theo nội dung có status approved; draft/proposed chỉ để tham khảo. Kiểm tra status của từng quyết định/yêu cầu, không suy ra cả file được duyệt: decision-log.md có status draft nhưng chứa các mục Dxx approved. Bản ai-context.md là tóm tắt, không tự cấp phê duyệt.
- Thứ tự ưu tiên khi mâu thuẫn: decision-log > prd > user-stories > research. Nếu PRD hoặc user stories chưa tồn tại/chưa approved thì không tự tạo hoặc suy ra yêu cầu từ chúng. Các ghi chú lịch sử trong hướng dẫn hiện có không thay thế quyết định approved hiện hành.
- Thiếu thông tin hoặc gặp câu hỏi còn mở thì hỏi, không tự bịa. Không tự đánh dấu câu hỏi đã đóng hoặc nâng draft/proposed thành approved.
- Mỗi task phải trỏ về một mã US/FR/D. Ghi mã và đường dẫn nguồn trong mô tả task hoặc báo cáo; hiện có thể dùng Dxx approved khi chưa có US/FR approved. FR trong research không mặc định approved; không tạo mã giả để hợp thức hóa triển khai.

## Điều phối nhiệm vụ Codex

Áp dụng cùng "Quy tắc dùng tài liệu" ở trên. Đây là phân vai theo nhiệm vụ, không tạo Agent mới. Giữ nguyên 68 PM/PO Skills và 1 Mobile UI/UX Skill cùng toàn bộ tài nguyên upstream.

- **PO:** Đọc docs/product/ai-context.md và docs/product/decision-log.md; chỉ lấy nội dung approved làm ràng buộc triển khai. Chọn discover-* cho Discovery, define-* cho Definition, deliver-prd cho PRD, deliver-user-stories cho Stories, deliver-acceptance-criteria cho AC và measure-* cho Metrics/Instrumentation. Nhiệm vụ PO không tự chuyển sang viết code.
- **Design:** Ưu tiên mobile-uiux-pro-max cho Mobile UI/UX, Design System, Prototype và Accessibility; tuân thủ phạm vi approved, không tự thêm chức năng. Phân biệt prototype dùng đánh giá với implementation dùng trong ứng dụng; yêu cầu prototype không tự cấp quyền triển khai production.
- **Mobile:** Tuân thủ root AGENTS.md và apps/mobile/AGENTS.md; triển khai theo US/FR/D đã xác minh và được duyệt trong phạm vi nhiệm vụ. Chỉ dùng Design Skill khi có việc UI/UX; không tự gọi PO Skills cho tác vụ kỹ thuật đơn giản.
- **API:** Tuân thủ root AGENTS.md và apps/api/AGENTS.md; triển khai theo yêu cầu và API contract đã xác minh. Không tự sửa schema hoặc API contract ngoài phạm vi được giao; không dùng Mobile UI/UX Skill cho tác vụ backend.
- **Maintenance:** Chỉ dùng Skills bảo trì upstream khi được yêu cầu rõ: utility-update-pm-skills, utility-pm-skill-*, utility-pm-workflow-builder, utility-pm-release-conductor và utility-pm-changelog-curator. Không tự kích hoạt workflow nhiều bước; không chọn nhiều Skills nếu một Skill đủ. Không dùng utility-slideshow-creator để xuất file khi scripts/generate-deck.js và scripts/export-pdf.mjs cần thiết còn thiếu.

Trước, trong và sau khi code:

1. Xác định mục tiêu, phạm vi, mã US/FR/D và nguồn yêu cầu/quyết định; phân biệt approved, proposed/reference và chưa xác minh. Hỏi khi thông tin thiếu ảnh hưởng triển khai; không lấy đề xuất làm yêu cầu đã duyệt.
2. Chọn Skill nếu thực sự cần và xác định các file dự kiến thay đổi; đọc SKILL.md cùng tài nguyên liên quan trước khi áp dụng.
3. Chỉ sửa file liên quan; không tự thêm chức năng, refactor ngoài phạm vi, đổi kiến trúc hoặc ghi đè thay đổi đang có của người khác.
4. Chạy kiểm tra phù hợp; báo cáo file đã sửa, kết quả test và phần chưa xác minh. Chỉ báo PASS cho kiểm tra đã chạy thực tế và thành công.
