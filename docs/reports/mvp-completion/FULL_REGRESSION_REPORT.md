---
artifact: full-regression-report
title: "AI Travel — Phase 9 Full Regression Report (b5d9301)"
date: 2026-12-18
baseline_commit: b5d930119ec335a7a17a84a1937e275457509dd7
status: PASS
---

# Phase 9 Full Regression Report (`b5d9301`)

## 1. Baseline Delta (`29c5338` → `b5d9301`)

- **Integrated `origin/main`:** `29c5338` (includes PRs `#64–#66`, `#69–#77`).
- **Branch `feat/mvp-final-completion` (`b68e8ed` + `b5d9301`):**
  - `b68e8ed`: `pilot-run.ts` `AC-036` tags argument fix, `pilot:rescore` helper/CLI/unit test, `ContentController` `apiError(404/503)` contract fix + test, MySQL 8 fresh-install docs (`.env.example`, `README.md`).
  - `b5d9301`: `FEAT-04` Explore preference recommendations (`exploreModel.ts`, `HeritageDestinationCard.tsx`, `HeritageExploreScreen.tsx`, `ExploreScreen.tsx`), `QA-APK-OBS-02` dark `<StatusBar />` (`_layout.tsx`), `QA-APK-OBS-01` docked Step 1 CTA (`HeritagePlannerScreen.tsx`), and component regression test coverage (`discoveryV5.test.mjs`).

## 2. Suite Execution Results (`b5d9301`)

| Suite / Command | Before Baseline (`main` ref) | Current `b5d9301` Result | Exit | Notes |
| --- | --- | --- | --- | --- |
| `pnpm --filter @ai-travel/domain build` | PASS | PASS (`tsc -p tsconfig.json`) | `0` | Built before downstream packages |
| `pnpm --filter @ai-travel/domain test` | `16 / 16` (`60ac381`), `19 / 19` (`4a5663f`) | **`19 / 19 PASS` (`0` fail)** | `0` | Full domain mapping, ledger & boundary assertions |
| `pnpm --filter @ai-travel/api exec tsc --noEmit` | PASS | **PASS** | `0` | Strict TypeScript clean |
| `pnpm --filter @ai-travel/api test` | `105 / 105` (`60ac381`), `113 / 113` (`4a5663f`) | **`116 / 116 PASS` (`0` fail)** | `0` | Includes `pilot-evaluation` (`+1`) & `content.controller` (`+2`) |
| `pnpm --filter @ai-travel/mobile exec tsc --noEmit` | PASS | **PASS** | `0` | Strict TypeScript clean |
| `pnpm --filter @ai-travel/mobile test:week4` | `320 / 320` (`60ac381`), `326 / 326` (`4a5663f`) | **`328 / 328 PASS` (`0` fail)** | `0` | Includes `AC-007..009` discovery + navigation/layout specs |
| `pnpm --filter @ai-travel/mobile test:week2` | `160 / 160` (`60ac381`), `164 / 164` (`4a5663f`) | **`165 / 165 PASS` (`0` fail)** | `0` | Zero regression in core planner/itinerary/storage suites |
| `pnpm --filter @ai-travel/mobile test:storage` | `31 / 31` (`60ac381`), `35 / 35` (`4a5663f`) | **`35 / 35 PASS` (`0` fail)** | `0` | Strict `0.2`, `listRecoverable`, `AC-089/092`, presentation archive |
| `node --experimental-strip-types --test apps/mobile/tests/components/*.test.mjs` | `111 / 111` (`60ac381`), `113 / 113` (`4a5663f`) | **`114 / 114 PASS` (`0` fail)** | `0` | Component accessibility, MASTER V5 & Explore preference tests |
| `npx expo export --platform web --output-dir <scratch>` | PASS | **PASS** (`1042` modules, `15` web bundles, `120` assets) | `0` | Web export compiles cleanly (`b5d9301`) |
| `pnpm --filter @ai-travel/api dataset:validate ../../data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json` | PASS | **PASS** | `0` | Shape/provenance/hash valid (not factual verification) |
| `node --test tests/e2e/week4-audit/audit.test.mjs` | `4 / 4` (`18cb29a`+) | **`4 / 4 PASS` (`0` fail)** | `0` | Scope & CRLF normalization unit assertions |
| `node tests/e2e/week4-audit/audit.mjs tests/qa/week4/evidence/W4-20261203-005/_tmp_verify.json` | `731/731` | **`729 PASS / 0 FAIL`** (`1965` local links) | `0` | Re-verified again after adding Phase 9 reports |
| `git diff --check` | Clean | **Clean** | `0` | Zero whitespace errors or conflict markers |

## 3. Environment & Conditional Script Notes

- `pnpm --filter @ai-travel/api readiness` exits `2` (`BLOCKED: database config/version/connection not ready`) on bare git worktrees intentionally lacking `.env` and live DB daemon; full MySQL 8 fresh-install verification ran independently on `mysqld 8.0.46` (`127.0.0.1:3318`) per [`MYSQL_FRESH_INSTALL_REPORT.md`](MYSQL_FRESH_INSTALL_REPORT.md).
- `pnpm --filter @ai-travel/api data:audit` defaults to `data/poi/readiness.json` (`INVENTORY_INVALID`) because that path expects a `.records[]` inventory file; dataset release validation uses `dataset:validate` above.
- **Exact Next Action:** Re-run `audit.mjs` after writing all final reports (`MASTER_FINAL_COMPLETION_REPORT.md` etc.) before committing `feat/mvp-final-completion`.
