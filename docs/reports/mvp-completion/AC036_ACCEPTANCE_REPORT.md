---
artifact: ac036-acceptance-report
title: "AI Travel — AC-036 Preference Relevance Acceptance Report"
date: 2026-12-18
baseline_commit: b5d930119ec335a7a17a84a1937e275457509dd7
status: PASS_TECHNICAL_PENDING_OWNER_SIGN_OFF
---

# AC-036 Preference Relevance Acceptance Report

## 1. Root Cause Diagnosed & Fixed

- Earlier live pilot runs on `PR #73` reported `notScored` or understated preference matching because [`apps/api/scripts/pilot-run.ts`](../../../apps/api/scripts/pilot-run.ts) omitted the 5th `catalogTags` `Map<string, readonly string[]>` argument when calling `scorePilotResponse(...)`.
- Fix committed in `b68e8ed` on `feat/mvp-final-completion`: build `catalogTags` directly from the locked dataset release and pass it into `scorePilotResponse`, plus expose a pure read-only [`rescorePilotRecords`](../../../apps/api/src/travel/pilot-evaluation.ts) helper and [`apps/api/scripts/pilot-rescore.ts`](../../../apps/api/scripts/pilot-rescore.ts) CLI (`pnpm --filter @ai-travel/api pilot:rescore`) covered by [`apps/api/test/travel/pilot-evaluation.test.ts`](../../../apps/api/test/travel/pilot-evaluation.test.ts).

## 2. Clean Rescore vs Live Run Accounting

| Dataset / Run | Commit | Scored Denominator (`evaluated`) | Passed (`>= 0.50`) | Pass Rate | Mean Match Ratio | Not Scored | Unmapped / NoPref | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Historical `PR #73` (read-only rescore) | `155a455` / `PR #73` | `28` | `18` | `64.29%` | `62.90%` | `8` (`2` errors + `6` unknown) | `0 / 0` | Baseline prior to `b68e8ed` / `b5d9301` fixes |
| Partial `4a5663f` (read-only rescore) | `4a5663f` | `12` | `12` | `100.00%` | `97.92%` | `0` | `0 / 0` | Incomplete interrupted session (`12` of `36`) |
| **Locked `pilot-20261218-v2` (Live Gemini)** | **`b5d9301`** | **`30`** | **`30`** | **`100.00%`** | **`92.98%`** | **`6`** (`EV-11`, `EV-12`) | **`0 / 0`** | **Official 36-run live completion** |

## 3. Exact `pilot-20261218-v2` Denominator & Distinction Notice

Per quality accounting discipline, itinerary generation success rate and preference relevance rate are kept strictly separate:
- **Generation completion:** `36 / 36` logical runs produced valid proposals (`36` Gemini, `0` errors, `0` safety failures).
- **AC-036 eligible denominator (`evaluated`):** `30` runs (`EV-01` through `EV-10`, each `3` rounds). The remaining `6` held-out runs (`EV-11` cycling speed, `EV-12` omitted transport) intentionally resolve to validation status `unknown` and are excluded (`notScored: 6`) rather than inflated into the numerator or masked as failures.
- **Threshold target:** `thresholdPerTrip = 0.50`, `target = 0.80`. Every single scored run (`30/30`) ranged between `0.625` (`5/8` on `EV-07 r3`) and `1.000`, giving `rate = 1.0` (`100%`), `meanMatchRatio = 0.9298280423280424` (`92.98%`), `verdict: "PASS"`.

## 4. Acceptance Boundary & Owner Sign-Off

- Technically verified with `0` hard constraint violations, `0` foreign POIs, and `0` fallback substitutions.
- Formal rubric lock in automated `summary.json` remains `formalAcceptance: "NOT_EVALUATED_NO_APPROVED_THRESHOLDS"` pending explicit human review by **M08 / M10 / M01**.
- **Exact Next Action:** M08/M10/M01 review [`GEMINI_RELIABILITY_REPORT.md`](GEMINI_RELIABILITY_REPORT.md) and confirm `AC-036` formal acceptance for `G5`.
