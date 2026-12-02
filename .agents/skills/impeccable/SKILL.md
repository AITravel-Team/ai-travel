---
name: impeccable
description: "Visual design critique and refinement for AI Travel Figma screens and React Native UI. Use for anti-slop review, composition, hierarchy, spacing, layout, typeset, distill, bolder, and polish. Preserves approved Design System and product requirements; does not enable browser live mode, hooks, or automatic source edits."
license: Apache-2.0
metadata:
  version: "4.12.1"
  upstream-commit: "d0a9235405a0e7878f6dc674679806d580fd5d8e"
  integration: "ai-travel-project-local-guidance-v1"
---

# Impeccable — AI Travel integration

This is a project adaptation of the pinned Codex skill. Original entrypoint is retained in [SKILL.upstream.md](SKILL.upstream.md); upstream references/scripts retain their source content except the whitespace adaptations recorded in UPSTREAM.json. Follow this entrypoint and the selected playbook, not upstream installer/init/live setup. Nothing here authorizes UI edits, publication, new product policy, or Week4 implementation.

## Shared context and responsibilities

Resolve project document paths from the repository root. Read `docs/product/ai-context.md`, relevant `docs/product/decision-log.md` approvals, `AGENTS.md#shared-context-rules`, and the index `docs/design/README.md#knowledge-base-week3`. Then load the task's persona/evidence, Feature/FR/US/AC/flow, `docs/design/design-system.md#design-system-v30`, and Figma target/handoff. Keep product approval, artifact location, implementation, and verification separate.

- **Impeccable:** visual hierarchy, composition, typography application, spacing, art direction and anti-slop critique.
- **mobile-uiux-pro-max:** mobile usability, accessibility, states, touch targets, keyboard, native conventions; read its skill/relevant references for mobile work.
- **DS3.0 — Electric Getaway:** authoritative palette, type roles, tokens and components. DS2.1 is historical design/legacy implementation reference only. A playbook does not replace the official DS3 system.
- **Figma MCP:** editable design execution only when authorized; actual screenshots and visual verification. Read the available Figma skills before calling their gated tools.
- **Developer/QA:** verify real Expo/RN behavior separately. Figma geometry or a web detector result is not native accessibility/runtime evidence.

Do not create PRODUCT.md, DESIGN.md, a second requirement store, new personas or survey evidence. Existing documents above fulfill those roles. Do not overwrite AGENTS.md or skill vendor libraries. Respect approved guest/local/save/check/ack behavior. Never auto-assign optional preferences, remove a required safeguard, or change typography/palette because generic guidance suggests a different default.

## Controlled execution

PO-2026-12-01-05 closes visual exploration: do not initiate redesign, new concepts or repeat prototype fixes without a new authorized task and relevant evidence. Critique may identify findings; it does not authorize changing the accepted visual direction. Reading a skill does not grant Week4 source implementation permission.

Guidance-only mode is the installed default for this project. Read context directly from the linked KB. Do not automatically run `scripts/impeccable context`, launch/download an engine, `npx impeccable`, init/document/doctor repair, hooks, pin/unpin, live/generate, browser injection, overlays, or upstream subagent registration. Upstream resources remain inert; enabling executable tooling requires a separate explicit task and inspection of its effects.

No new runtime dependencies, hooks/config, global installation, or browser extension is needed to use the design playbooks. The upstream launcher can download engine0.1.33; live mode can invoke an agent with bypass flags. This installation does not execute either path. This restriction does not prevent reading the playbooks or performing authorized Figma/design work through existing tools.

## Select a playbook

Use `$impeccable <command> <specific target>` as one skill with a requested mode; these are not separately registered Codex tools or shortcuts.

| Mode | Read | Figma / native application |
| --- | --- | --- |
| critique | [critique](reference/critique.md), [rubric](reference/critique-rubric.md) | Read-only screenshot review; evidence, prioritized findings and limits |
| layout | [layout](reference/layout.md) | Reading order, grouping, density, Auto Layout/spacing tokens; map to RN flex/gap only in an authorized code task |
| typeset | [typeset](reference/typeset.md) | Apply existing type roles, wrap/measure and hierarchy; preserve DS fonts/scale |
| distill | [distill](reference/distill.md) | Remove visual redundancy, not approved functionality/warnings/confirmation or optional-input policy |
| bolder | [bolder](reference/bolder.md) | Strengthen one scoped section using existing visual vocabulary; no unapproved brand replacement |
| polish | [polish](reference/polish.md) | Final optical consistency, clipping, spacing, states and evidence; not hidden redesign |

Other modes are reference material, not permission to run them. Read [craft-floor](reference/craft-floor.md) immediately before an authorized UI edit. Select target mode per surface: Home/Explore combine travel discovery with an Operate app shell; Planner/Timeline/Review are primarily Operate. Avoid applying a marketing-page formula to every screen.

## Adaptation and verification

For Figma and Expo native, use the native critique path: Assessment A inline with rubric. Detector/DOM overlay Assessment B is not applicable. Do not run `detect` on native TSX and interpret empty results as clean. No subagent is needed for the native review path. Do not launch subagents from other playbooks unless the user explicitly requests delegation.

Figma: inspect real target screenshots and, when authorized, layer/component/variable properties. Map CSS-oriented advice into Auto Layout/constraints/styles, not DOM/CSS snippets. React Native: map into existing theme/components, Flexbox, Text, native accessibility and dynamic insets; CSS variables/ch/rem, ARIA, DOM focus/hover, browser font loading and detector hooks are web-specific. A conceptual playbook is compatible; it is not an automatic Figma-to-code engine.

For read-only critique, do not edit Figma/code or persist upstream `.impeccable` snapshots/surface briefs. Use the requested task report. If only static frames are available, score only observable heuristics, mark behavior not observed, and label any partial score as a static design rubric, not usability/release acceptance. Prefer concrete findings over a flattering score. State source/frame/date, screenshot freshness, known prototype limits, detector not applicable, interaction/native tests NOT RUN, and unresolved decisions. End with `Questions skipped: read-only run` when no clarification is needed.

Before future edits, confirm target/scope and current authority; preserve the incumbent identity and behavior, critique, make the narrowest change, render, inspect, fix and re-render only changed areas. Stop for PO review when the task requires it. See the installation provenance in [UPSTREAM.json](UPSTREAM.json) and the project audit at `docs/design/design-skill-stack.md`.
