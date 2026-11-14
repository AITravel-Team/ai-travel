# API agent instructions

Scope: apps/api. Inherit the root AGENTS.md. Resolve paths in this file relative to apps/api.

- Read ../../docs/README.md, relevant approved documents in ../../docs/product/, and ../../docs/architecture/README.md before design or implementation.
- Target stack is NestJS + TypeScript with MySQL 8.x. No backend has been initialized. Do not run generators or add endpoints, entities, schema or migrations without a new authorized task.
- ORM, API contracts, authentication and deployment remain undecided. Record proposals separately from accepted decisions.
- Keep credentials and database connections server-side. Mobile must use API contracts, not import backend internals.
- When AI itinerary work is authorized, use verified source data and deterministic checks for money, opening hours and travel constraints; never treat generated prose as verified operational data.
- Follow the existing approved PO artifacts for product scope. Use relevant existing PM skills for specifications; do not fabricate research or approval.
