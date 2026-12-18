---
artifact: full-regression-report
title: "AI Travel — Phase 9 Full Regression Report (b819a70)"
date: 2026-12-18
baseline_commit: b819a70734a78821e73a06c3669792c02636f47b
status: PASS
---

# Phase 9 Full Regression Report (`b819a70`)

## 1. Baseline Delta (`29c5338` → `b819a70`)

- **Integrated PR `#78` (`bcb360d`):** `b68e8ed` (`pilot-run.ts` `AC-036` tags fix, `pilot:rescore`, `ContentController` error envelope), `b5d9301` (`FEAT-04`, dark `<StatusBar />`, docked Step 1 CTA), `305c5d7` (Phase 0–9 reports).
- **Integrated PR `#79` (`4834b8f`):** `FEAT-05` per-person price filter (`AC-010..012`) synced across Explore and Map.
- **Integrated PR `#80` (`b819a70`):** `FEAT-16` 1:1 POI replacement (`AC-074..076`) in Draft Editor + `SC05` diff/costLedger impact.

## 2. Suite Execution Results (`b819a70`)

| Suite / Command | `b5d9301` Baseline | Current `b819a70` Result | Exit | Notes |
| --- | --- | --- | --- | --- |
| `pnpm --filter @ai-travel/domain build` | PASS | PASS (`tsc -p tsconfig.json`) | `0` | Built before downstream packages |
| `pnpm --filter @ai-travel/domain test` | `19 / 19` | **`19 / 19 PASS` (`0` fail)** | `0` | Full domain mapping, ledger & boundary assertions |
| `pnpm --filter @ai-travel/api typecheck` | PASS | **PASS** | `0` | Strict TypeScript clean |
| `pnpm --filter @ai-travel/api test` | `116 / 116` | **`116 / 116 PASS` (`0` fail)** | `0` | Includes `pilot-evaluation` & `content.controller` |
| `pnpm --filter @ai-travel/mobile typecheck` | PASS | **PASS** | `0` | Strict TypeScript clean |
| `pnpm --filter @ai-travel/mobile test:week4` | `328 / 328` | **`333 / 333 PASS` (`0` fail)** | `0` | Includes `FEAT-05` (`AC-010..012`) & `FEAT-16` (`AC-074..076`) |
| `pnpm --filter @ai-travel/mobile test:week2` | `165 / 165` | **`168 / 168 PASS` (`0` fail)** | `0` | Zero regression in core planner/itinerary/storage suites |
| `pnpm --filter @ai-travel/mobile test:storage` | `35 / 35` | **`35 / 35 PASS` (`0` fail)** | `0` | Strict `0.2`, `listRecoverable`, `AC-089/092`, presentation archive |
| `node --experimental-strip-types --test apps/mobile/tests/components/*.test.mjs` | `114 / 114` | **`116 / 116 PASS` (`0` fail)** | `0` | Component accessibility, MASTER V5, Explore filter & `SC04`/`SC05` replace tests |
| `pnpm --filter @ai-travel/api dataset:validate ../../data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json` | PASS | **PASS** | `0` | Shape/provenance/hash valid (not factual verification) |
| `node --test tests/e2e/week4-audit/audit.test.mjs` | `4 / 4` | **`4 / 4 PASS` (`0` fail)** | `0` | Scope & CRLF normalization unit assertions |
| `git diff --check` | Clean | **Clean** | `0` | Zero whitespace errors or conflict markers |

## 3. Environment & Conditional Script Notes

- `pnpm --filter @ai-travel/api readiness` exits `2` (`BLOCKED: database config/version/connection not ready`) on bare git worktrees intentionally lacking `.env` and live DB daemon; full MySQL 8 fresh-install verification ran independently on `mysqld 8.0.46` (`127.0.0.1:3318`) per [`MYSQL_FRESH_INSTALL_REPORT.md`](MYSQL_FRESH_INSTALL_REPORT.md).
- `pnpm --filter @ai-travel/api data:audit` defaults to `data/poi/readiness.json` (`INVENTORY_INVALID`) because that path expects a `.records[]` inventory file; dataset release validation uses `dataset:validate` above.
- **Exact Next Action:** Re-run `audit.mjs` after writing all final reports (`MASTER_FINAL_COMPLETION_REPORT.md` etc.) before committing `feat/mvp-final-completion`.
