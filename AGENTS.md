# AI Travel: Product Owner working instructions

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
The installation environment currently has no working Python runtime. Report validators as not run until a working runtime is available. Source heuristics and the bundled token contrast checks do not prove runtime accessibility, actual hit areas, or complete UI states. Report validator exceptions as failed checks even if the runner prints PASS. Verify rendering, screen-reader behavior, text scaling, themes, and navigation on available devices/simulators as appropriate.

Source: https://github.com/noumanzindani/mobile-app-uiux-pro-max-skill
Pinned commit: 9501388411dca7439cd2a7a066a6cf41b39808d1
Installed: 2026-11-14. Apache-2.0 LICENSE and NOTICE are preserved inside the skill directory. No scripts or hooks were executed during installation.

