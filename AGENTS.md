# AI Travel monorepo agent instructions

## Scope and confirmed technology

This is the repository root. Read application-specific AGENTS.md when entering apps/mobile or apps/api. Mobile targets React Native + Expo + TypeScript; API targets NestJS + TypeScript; the official database is MySQL 8.x. pnpm workspaces and Turborepo manage tooling.

Current phase is Week 4 — Vibe Coding, authorized by PO-2026-12-02-01 within Issues #35–#44 and their per-task dependencies. Snapshot 2026-11-28: main 3c89134 includes the Week 2 frontend prototype and DS/Figma documentation; backend, database and real AI are not implemented. See docs/product/decision-log.md#po-2026-11-28-01 and docs/product/roadmap.md#course-plan-five-weeks. The old structure-only phase is historical. Do not initialize another application, choose an ORM, create database schema/migrations, implement features, commit or push without a separately authorized task. The Week 2 mock scope is not the final product boundary.

## Document reading order

1. Read docs/product/ai-context.md for the dated state, current task boundary and links; it summarizes rather than grants approval.
2. Read the relevant D/PO records in docs/product/decision-log.md and its Week 3 Decision Queue; check scope, not only file status.
3. Use docs/design/README.md#knowledge-base-week3 as the shared index. Read docs/README.md and docs/research/README.md for the relevant evidence and integrity limits.
4. Read related Feature/Flow/Contracts/Figma for Design/BA work, or docs/architecture/README.md and approved requirements for technical work. Read application AGENTS before entering app scope.
5. Select only the skill and references required for the task. Inventorying skills does not require running or loading every workflow.

Resolve paths in this root file from the repository root. The initial setup added no approved PRD/backlog; D01–D13 and later PO records now govern approved scope by topic. Historical: the initial Week 3 KB synchronization authored no PRD/Stories. Current local Week 3 documents include PRD/32 FR business acceptance (PO-2026-11-30-03) and conditional Stories/AC acceptance (PO-2026-11-30-04); check their location and pending dependencies before use, not merged status or code readiness. Research, draft personas and proposed acceptance criteria are not product approvals. Research Markdown is the working source: start at docs/research/summary.md and read relevant topics via docs/research/README.md. The original text snapshot in docs/research/archive/original-research.md is historical reference only. The source Word files were backed up outside the repository during the authorized conversion; do not require them for normal work or maintain parallel Word edits. Preserve evidence, uncertainty and provenance when updating Markdown; do not rewrite the archive snapshot.

## Workspace boundaries

- apps/* contains independent applications; packages/* contains genuinely shared code/configuration. Use unique @ai-travel package names and workspace:* for internal dependencies when introduced.
- Do not import one app's internals from another app. Mobile must not import server dependencies, database drivers or secrets. MySQL is accessed by the API.
- Workspace globs include only apps/* and packages/*; .agents is vendor content, not an application workspace.
- Root Turbo tasks only orchestrate real package scripts. Never add no-op scripts to claim successful tests/builds. The mobile package now has real scripts and source; backend initialization remains separate. Historical notes about an empty app task graph do not describe the current mobile baseline.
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
A bundled Codex Python runtime is available on the current host, although the default python command may be unavailable. Resolve the active runtime rather than hardcoding a machine-specific path. Mobile source exists; report checks against the actual commit/build. The historical setup did not audit application runtime, and a docs-only synchronization does not produce new runtime evidence. Source heuristics and the bundled token contrast checks do not prove runtime accessibility, actual hit areas, or complete UI states. Report validator exceptions as failed checks even if the runner prints PASS. Verify rendering, screen-reader behavior, text scaling, themes, and navigation on available devices/simulators as appropriate.

Source: https://github.com/noumanzindani/mobile-app-uiux-pro-max-skill
Pinned commit: 9501388411dca7439cd2a7a066a6cf41b39808d1
Installed: 2026-11-14. Apache-2.0 LICENSE and NOTICE are preserved inside the skill directory. No scripts or hooks were executed during installation.


## Quy tắc dùng tài liệu

- Đọc docs/product/ai-context.md trước mỗi tác vụ, sau đó đọc tài liệu liên quan. Quy tắc này bổ sung điểm bắt đầu cho mục Document reading order hiện có.
- Chỉ triển khai theo nội dung có status approved; draft/proposed chỉ để tham khảo. Kiểm tra status của từng quyết định/yêu cầu, không suy ra cả file được duyệt: decision-log.md có status draft nhưng chứa các mục Dxx approved. Bản ai-context.md là tóm tắt, không tự cấp phê duyệt.
- Ưu tiên nguồn theo phạm vi tại [Shared Context Rules](#shared-context-rules). Nếu PRD hoặc Stories chưa tồn tại/chưa approved thì không tự suy yêu cầu từ chúng; phê duyệt theo task quyết định việc được soạn draft. Research giữ sự thật/giới hạn bằng chứng riêng, không bị quyết định PO biến thành kết quả validated.
- Thiếu thông tin hoặc gặp câu hỏi còn mở thì hỏi, không tự bịa. Không tự đánh dấu câu hỏi đã đóng hoặc nâng draft/proposed thành approved.
- Mỗi task phải trỏ về một mã US/FR/D. Ghi mã và đường dẫn nguồn trong mô tả task hoặc báo cáo; hiện có thể dùng Dxx approved khi chưa có US/FR approved. FR trong research không mặc định approved; không tạo mã giả để hợp thức hóa triển khai.


<a id="shared-context-rules"></a>

## Shared Context Rules — PO duyệt 28/11/2026

Nguồn: [PO-2026-11-28-01](docs/product/decision-log.md#po-2026-11-28-01). Repository này là Knowledge Base chung cho PO, Design, BA, Developer và QA. Index: [docs/design/README.md](docs/design/README.md#knowledge-base-week3). Không tạo KB thứ hai, sao chép toàn bộ Research/DS hoặc xây RAG/Vector Database chỉ để chia sẻ context.

### Ưu tiên nguồn khi mâu thuẫn

1. Chỉ dẫn PO hiện hành cho tác vụ xác định quyền thao tác và giới hạn của tác vụ; không tự xác thực nghiên cứu hoặc nghiệm thu chưa có bằng chứng.
2. Nghiệp vụ/phạm vi: D/PO approved đúng chủ đề trong Decision Log. Bản mới chỉ thay phần được nêu rõ, không lấy timestamp mới nhất của cả file thay mọi quyết định cũ.
3. Requirements sau này: PRD approved → Stories/AC approved; tất cả phải trace về quyết định/nguồn. Gặp xung đột với D/PO thì báo M01, không tự đổi quyết định hoặc nâng draft thành approved.
4. Trong scope đã duyệt: Contracts/DS/M03 quy định data/state/flow, Figma official tham chiếu visual. Design-only không thắng Decision Log về nghiệp vụ; code hiện có không tự tạo yêu cầu sản phẩm.
5. Proposed/reference/historical, PR đang review và local chỉ là đầu vào xem xét. Artifact mới hơn hoặc đã merge không tự có product approval. Nêu branch/commit/ngày và nguồn khi dùng snapshot.
6. Evidence và verification là trục riêng: PO approval không biến mock thành verified, số liệu reported thành raw data hoặc NOT RUN thành PASS. Code/tests mô tả một baseline, không thay product approval.
7. Thiếu căn cứ: ghi hai nguồn, tác động, phần độc lập có thể tiếp tục và câu hỏi/owner. M01 chốt nghiệp vụ; M09 đề xuất kỹ thuật; owner Design/QA review chuyên môn. Không tự assign hoặc tuyên bố reviewer đã xác nhận.

### Bốn trục bắt buộc tách biệt

| Trục | Nội dung cần ghi |
| --- | --- |
| Product Approval | APPROVED / DESIGN-ONLY / PROPOSED / PENDING / DEFERRED / HISTORICAL; phạm vi và D/PO nguồn |
| Artifact Location | merged main / đang review PR / local; đường dẫn, commit hoặc snapshot có ngày |
| Implementation Status | chưa triển khai / prototype-mock / đã tích hợp; không suy production-ready |
| Verification Status | kiểm tra gì, build/device, actual/evidence và PASS/FAIL/NOT RUN/BLOCKED tương ứng |

APPROVED chỉ đúng nội dung đã được PO xác nhận. DESIGN-ONLY không là cam kết MVP; DEFERRED cần căn cứ hoãn; HISTORICAL giữ để đối chiếu và phải chỉ rõ nguồn thay thế. PENDING cần owner/điều kiện đóng, không biến thành approved khi được nhắc trong code/Figma.

### Dùng chung kiến thức và traceability

```text
Research/Evidence -> Persona/Pain -> User Need -> Feature Map -> Flow/Figma
                                      -> PRD -> User Story -> AC -> Implementation/QA
```

Giữ INS/D/PO/PER/SC hiện có. User Story Mapping và Requirements Traceability dùng Markdown/ASCII/ID/link vào nguồn, không tạo mã FR/US giả hoặc viết requirements chính thức trong task KB. Khi được giao Task 02, bổ sung liên kết ở Feature Map hiện có thay vì tạo bản thứ hai.

- PO đọc Research/Decision Log và ghi nhận approval có nguồn; không sửa evidence để hợp thức thiết kế.
- Design dùng cùng Research/D/PO/Feature/Flow, giữ DS và Figma official; feature/brand lớn mới cần PO, không tự thêm để UI đẹp.
- BA dùng cùng KB, phân biệt desired/actual/pending, viết PRD/US/AC khi task cho phép. Thiếu scope/behavior/threshold thì ghi pending, không suy từ code/frame.
- Developer Week 4 đọc requirements approved, contracts, Figma và allowlist; phase Week 4 không tự cấp quyền mọi task/backend/AI.
- QA lấy expected từ requirements/decision đã duyệt, kiểm build/fixture/device, ghi evidence; không suy native PASS từ export/web/Figma.

BA Toolset chính thức: deliver-prd, deliver-user-stories, deliver-acceptance-criteria, deliver-edge-cases, define-prioritization-framework, utility-pm-critic. Chọn theo nhiệm vụ, đọc SKILL.md và references phù hợp; không gọi cả sáu cho mọi tác vụ, cài library mới, tạo BA Agent độc lập hoặc sửa vendor. PO/Research/Design Skills bổ trợ được dùng khi phù hợp và có dữ liệu.

Giới hạn nghiên cứu: khảo sát báo cáo n=64 nhưng chưa đủ raw/questionnaire/method để đối soát; không tự bù phản hồi/mẫu số hoặc gán validated. Survey analysis cần dữ liệu khảo sát; interview synthesis không thay bằng cách bịa interview. Người đối soát/BA author/reviewer còn [Q07 PENDING](docs/product/decision-log.md#week3-decision-queue).

## Điều phối nhiệm vụ Codex

Áp dụng cùng "Quy tắc dùng tài liệu" ở trên. Đây là phân vai theo nhiệm vụ, không tạo Agent mới. Giữ nguyên 68 PM/PO Skills và 1 Mobile UI/UX Skill cùng toàn bộ tài nguyên upstream.

- **PO:** Đọc docs/product/ai-context.md và docs/product/decision-log.md; chỉ lấy nội dung approved làm ràng buộc triển khai. Chọn discover-* cho Discovery, define-* cho Definition, deliver-prd cho PRD, deliver-user-stories cho Stories, deliver-acceptance-criteria cho AC và measure-* cho Metrics/Instrumentation. Nhiệm vụ PO không tự chuyển sang viết code.
- **BA:** Dùng BA Toolset chính thức nêu trong Shared Context Rules; đọc cùng Research/Decision/Feature/Design. Chỉ soạn PRD/US/AC khi được giao; không tự chốt MVP, ngưỡng AI, taxonomy hoặc phân công từ frame/code.
- **Design:** Ưu tiên mobile-uiux-pro-max cho Mobile UI/UX, Design System, Prototype và Accessibility; tuân thủ phạm vi approved, không tự thêm chức năng. Phân biệt prototype dùng đánh giá với implementation dùng trong ứng dụng; yêu cầu prototype không tự cấp quyền triển khai production.
- **Mobile:** Tuân thủ root AGENTS.md và apps/mobile/AGENTS.md; triển khai theo US/FR/D đã xác minh và được duyệt trong phạm vi nhiệm vụ. Chỉ dùng Design Skill khi có việc UI/UX; không tự gọi PO Skills cho tác vụ kỹ thuật đơn giản.
- **API:** Tuân thủ root AGENTS.md và apps/api/AGENTS.md; triển khai theo yêu cầu và API contract đã xác minh. Không tự sửa schema hoặc API contract ngoài phạm vi được giao; không dùng Mobile UI/UX Skill cho tác vụ backend.
- **Maintenance:** Chỉ dùng Skills bảo trì upstream khi được yêu cầu rõ: utility-update-pm-skills, utility-pm-skill-*, utility-pm-workflow-builder, utility-pm-release-conductor và utility-pm-changelog-curator. Không tự kích hoạt workflow nhiều bước; không chọn nhiều Skills nếu một Skill đủ. Không dùng utility-slideshow-creator để xuất file khi scripts/generate-deck.js và scripts/export-pdf.mjs cần thiết còn thiếu.

Trước, trong và sau khi code:

1. Xác định mục tiêu, phạm vi, mã US/FR/D và nguồn yêu cầu/quyết định; phân biệt approved, proposed/reference và chưa xác minh. Hỏi khi thông tin thiếu ảnh hưởng triển khai; không lấy đề xuất làm yêu cầu đã duyệt.
2. Chọn Skill nếu thực sự cần và xác định các file dự kiến thay đổi; đọc SKILL.md cùng tài nguyên liên quan trước khi áp dụng.
3. Chỉ sửa file liên quan; không tự thêm chức năng, refactor ngoài phạm vi, đổi kiến trúc hoặc ghi đè thay đổi đang có của người khác.
4. Chạy kiểm tra phù hợp; báo cáo file đã sửa, kết quả test và phần chưa xác minh. Chỉ báo PASS cho kiểm tra đã chạy thực tế và thành công.

## Current design authority — closure snapshot 2026-12-01

Electric Getaway DS3.0 is the sole official visual system: docs/design/design-system.md#design-system-v30. Official prototype Home306:284; library304:107. DS2.1 and prior node IDs are historical/archive only. Older references inside installed design skills do not override this PO-approved authority; preserve installed skill contents. No new exploration/redesign. Product PRD/FR/US/AC and traceability remain unchanged. See docs/product/week-03-final-summary.md#week3-final-closure for verification limits, including unresolved DS3-P01. Do not infer implementation/release authorization from design acceptance.

## Historical authorization boundary at Week3 acceptance — PO-2026-12-01-05

Week3 documentation ACCEPTED WITH CONDITIONS; DS3/visual ACCEPTED; Interaction QA PARTIAL. DS3-P01 stays OPEN in the proposed Week4 QA backlog. Do not repeat prototype fixes or redesign without new evidence. Week4 readiness CONDITIONAL, implementation NOT GRANTED, release NOT READY. Preserve all requirements,9 incomplete AC,technical/data dependencies,QR02/03,G1–G8. This acceptance authorizes documentation synchronization only; no commit/push/merge or Week4 execution.

## Current implementation authority — PO-2026-12-02-01

Read docs/product/decision-log.md#po-2026-12-02-01 and the assigned GitHub Issue35–44. PO has GRANTED WITH DEPENDENCIES Week4 source implementation within that Issue's scope/allowlist; do not ask again for already approved work with satisfied prerequisites. Earlier NOT GRANTED statements describe Week3 acceptance/history and are superseded only for this execution permission. Technical/data/provider/schema/policy pending items remain pending; do not choose them without review. Work on independent approved tasks while blocking only affected checklist items.

PR34 merged47372ad: installed skills are available from main. DS3 Electric Getaway is the official visual target; existing DS2.1 frontend is legacy implementation to migrate, not a reason to restart the project. M03 owns domain/contracts/independent rules, M08 AI adapter/prompts/output, M09 API/orchestration/routes/integration; review shared boundaries before edits. Keep9incompleteAC,DS3-P01,QR02/03,G1–G8 open. Release is NOT READY. No new redesign, paid services, unapproved migration, scope expansion or automatic PR merges.

## Local technical authorization — 04/12/2026

PO-2026-12-04-01 approves M09 W4-P01–P10/D01–D06 direction and local implementation on the backup branch. See docs/architecture/m09-technical-proposal.md#week4-local-completion-proposal. MySQL8/mysql2 snapshot direction, /v1 contracts and domain ack guards are no longer merely unapproved proposals for this local task. Actual dataset rights/facts, account/model/quota, native QA and owner integration review remain evidence dependencies. No push/merge/Issue closure; no live AI/billing or operational DB mutation without ready environment. Retain existing work and all open gates.
