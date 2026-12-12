# API agent instructions

Scope: apps/api. Inherit the root AGENTS.md. Resolve paths in this file relative to apps/api.

- Read ../../docs/README.md, relevant approved documents in ../../docs/product/, and ../../docs/architecture/README.md before design or implementation.
- Target stack is NestJS + TypeScript with MySQL 8.x. At the authorization snapshot backend is not initialized. PO-2026-12-02-01 authorizes Week4 source work in Issues35–44 within ownership/allowlists and satisfied dependencies. NestJS foundation may proceed under M09; unreviewed ORM/schema/provider/API contracts remain blocked for affected work. Read ../../docs/product/decision-log.md#po-2026-12-02-01. M03 owns pure domain rules, M08 provider adapter/prompts/structured output, M09 API/orchestration; do not modify another owner’s files concurrently.
- ORM, API contracts, authentication and deployment remain undecided. Record proposals separately from accepted decisions.
- Keep credentials and database connections server-side. Mobile must use API contracts, not import backend internals.
- When AI itinerary work is authorized, use verified source data and deterministic checks for money, opening hours and travel constraints; never treat generated prose as verified operational data.
- Follow the existing approved PO artifacts for product scope. Use relevant existing PM skills for specifications; do not fabricate research or approval.

Current local override: PO-2026-12-04-01 approves mysql2/SQL snapshots and /v1 implementation under the M09 specification. Runtime setup in README.md supersedes historical “backend not initialized” statements. No public API/paid service or fabricated operational dataset; database/provider verification remains separate from code approval.
