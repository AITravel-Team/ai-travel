---
artifact: mysql-fresh-install-report
title: "AI Travel — MySQL 8 Fresh Installation & Data Import Report"
date: 2026-12-18
baseline_commit: b5d930119ec335a7a17a84a1937e275457509dd7
status: PASS
---

# MySQL Fresh Installation & Data Import Report

## 1. Scope & Objective

Verify that a new engineer can clone the repository, configure an empty MySQL 8 database without relying on any pre-existing developer database, run schema migrations (`001_catalog.sql`, `002_content.sql`), validate rollback safety, import Catalog71 v2 (`71` POIs) and content (`71` editorial guides + `186` map utilities), verify idempotency on re-execution, and serve live API endpoints via a least-privilege `SELECT`-only runtime account.

## 2. Environment & Isolation

- **Source baseline:** `feat/mvp-final-completion` (`b68e8ed` / `b5d930119ec335a7a17a84a1937e275457509dd7` on top of `origin/main` `29c5338`).
- **Database engine:** `mysqld 8.0.46` bound to an isolated temporary instance `127.0.0.1:3318`, schema `ai_travel_fresh_verify` (`utf8mb4_unicode_ci`).
- **Developer DB safety:** The existing `ai_travel_dev` instance on port `3307` remained untouched throughout verification; the temporary `3318` instance and `D:\AITravel\mysql8-fresh-verify` directory were cleanly shut down and removed after verification.

## 3. Root Cause Identified During Fresh Install

On a stock MySQL 8 server with binary logging enabled, executing [`apps/api/migrations/001_catalog.sql`](../../../apps/api/migrations/001_catalog.sql) using a non-`SUPER` schema-scoped importer account fails at **Statement 4 (`CREATE TRIGGER`)** with:

`ER_BINLOG_CREATE_ROUTINE_NEED_SUPER`

This happens because `001_catalog.sql` defines immutability/append triggers on catalog release tables and MySQL 8 restricts routine/trigger creation under binlog unless `log_bin_trust_function_creators = 1` or `SUPER` privilege is granted.

## 4. Verification Sequence & Observed Results

| Step | Command / Action | Observed Outcome | Status |
| --- | --- | --- | --- |
| 1. Partial-failure recovery | Run `db:migrate` with binlog restriction, then apply `SET GLOBAL log_bin_trust_function_creators = 1;` and rerun | Trigger failure rolled back DDL cleanly; subsequent rerun recovered without orphaned state | PASS |
| 2. Clean empty schema | Recreate empty `ai_travel_fresh_verify` (`utf8mb4_unicode_ci`) | `0` pre-existing tables | PASS |
| 3. Core catalog migration | `migrate.ts --apply` | Applied `001_catalog.sql` cleanly | PASS |
| 4. Content migration | `migrate.ts --apply --content` | Applied `002_content.sql` cleanly | PASS |
| 5. Trigger & rollback smoke test | `db-smoke.ts --rollback-only` | `{"mysqlTriggersAndRollback":"PASS","checks":8,"persistedSyntheticRows":0}` | PASS |
| 6. Dataset publish | `dataset.ts --publish` (`catalog150-planner71-20261211-v2`) | Published release `catalog150-planner71-20261211-v2` with `71` POIs | PASS |
| 7. Content import & verify | `import-content.ts --apply`, then `--verify` | `Imported 71 guides and 186 utilities`, verify exit `0` | PASS |
| 8. Idempotent re-execution | Re-run migrations + dataset publish + content import | `0` duplicate rows (`71` `poi_identity`, `71` `dataset_release_poi`, `71` `poi_guides`, `186` `map_utilities`, `1` `release_context`) | PASS |
| 9. Least-privilege runtime API | Start `@ai-travel/api` with `SELECT`-only `ai_travel_runtime` (`CATALOG_SOURCE=mysql`) | `/health`, `/v1/catalog` (`71` POIs), `/v1/catalog/catalog150-001`, `/v1/content/stories/catalog150-001`, `/v1/content/utilities` (`186` points) all returned `200 OK` | PASS |

## 5. Documentation & Repository Improvements

- Updated [`apps/api/.env.example`](../../../apps/api/.env.example) to document `CATALOG_SOURCE=file` / `mysql` cleanly alongside MySQL credentials.
- Updated [`apps/api/README.md`](../../../apps/api/README.md) with exact fresh-install prerequisites: building `@ai-travel/domain` before scripts, setting `log_bin_trust_function_creators = 1` on binlog-enabled MySQL 8 hosts, running `db:migrate`, `dataset:publish`, `dataset:content`, and `db:smoke`.
- Note on current MVP runtime choice: MVP runtime stays deterministic with `CATALOG_SOURCE=file` (`release.json` v2) by default while MySQL 8 runtime (`CATALOG_SOURCE=mysql`) is tested and ready when enabled. Post-MVP auth migration (`003`) on branch `feat/social-sign-in` was explicitly NOT integrated per MVP freeze rules.

## 6. Owner & Open Items

- **Owners:** `M09` (backend/DB setup), `M02` (`Catalog71 v2` provenance/rights review remains independent under Gate `G1`).
- **Exact Next Action:** Review and merge [`apps/api/.env.example`](../../../apps/api/.env.example) and [`apps/api/README.md`](../../../apps/api/README.md) via `feat/mvp-final-completion`.
