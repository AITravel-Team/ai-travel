# Mobile agent instructions

Scope: apps/mobile. Inherit the root AGENTS.md. Resolve paths in this file relative to apps/mobile.

- Read ../../docs/README.md and ../../docs/research/README.md before product or design work. Read relevant approved product requirements and design documents before implementation.
- Target stack is React Native + Expo + TypeScript. No application has been initialized. Do not run generators, add app code or select product libraries without a new authorized task.
- Use the existing ../../.agents/skills/mobile-uiux-pro-max/SKILL.md for mobile design tasks; read only its task-relevant references. Preserve the installed skill.
- Reuse approved application tokens when they exist. The skill's example design system is reference material, not the app's approved visual identity.
- Plan relevant loading, empty, error, offline and permission-denied flows. Requirements for offline scope, authentication and sharing remain open until approved.
- Never import server-only packages, database drivers, credentials or API-provider secrets. MySQL access belongs behind the API.
- When implementation is authorized later, verify platform behavior and accessibility. Source validator PASS is not proof of runtime UX quality. Report checks not run accurately.
