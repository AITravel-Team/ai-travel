# PO skills for AI Travel

Open D:\ai-travel-main as the Codex project. Skills are discoverable under .agents/skills; the root AGENTS.md describes project usage. Use them in the next turn in a chat opened on this project. If the skill list has not refreshed, reopen the project/chat.

Example prompts:
- Dùng $define-problem-statement để xác định vấn đề cho tính năng lập lịch trình AI.
- Dùng $deliver-prd để viết PRD từ yêu cầu và dữ liệu đã có.
- Dùng $deliver-user-stories và $deliver-acceptance-criteria để chuẩn bị backlog.
- Dùng $utility-pm-critic để phản biện PRD vừa tạo.

Upstream library: https://github.com/product-on-purpose/pm-skills
Snapshot: v2.35.1, commit 3456e5e309f38ac2a66943f20d4aaf8031268dfb.
All 68 skills include their templates and examples. Supporting workflow, agent, documentation, and script files preserve upstream relative paths under .agents/. Scripts are stored but were not executed. The installer helper requires Python, which is unavailable on this host, so installation used validated PowerShell copies from the pinned source checkout.

To update: inspect a new upstream version, compare it with this pinned commit, then replace the library snapshot after preserving local changes. Keep the project AGENTS.md separate from the upstream catalog. No automatic update job is configured.
