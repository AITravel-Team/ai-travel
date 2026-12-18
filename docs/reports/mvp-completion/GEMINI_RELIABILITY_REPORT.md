---
artifact: gemini-reliability-report
title: "AI Travel — Gemini Reliability & 12x3 Live Pilot Report"
date: 2026-12-18
baseline_commit: b5d930119ec335a7a17a84a1937e275457509dd7
status: PASS_TECHNICAL_PENDING_OWNER_THRESHOLD_SIGN_OFF
---

# Gemini Reliability & 12x3 Live Pilot Report

## 1. Execution Scope & Baseline

- **Code commit:** `b5d930119ec335a7a17a84a1937e275457509dd7` (`sourceHash`: `47492a231df73514bf25a81ad53445397a1cbe4008a698aa3cfd1464ca3a4c4f`)
- **Dataset release:** `catalog150-planner71-20261211-v2` (`71` POIs, `69` planner-eligible, `manifestHash`: `6e0474ad71e4ca4f0f2d252da4d9e0c60ad81ce0ab59237ed147695e7cada6a6`)
- **Cost policy:** `danang-hoian-v1`
- **Model & runtime flags:** `gemini-3.5-flash-lite`, `outputTokenCap=4096`, `AI_SAMPLE_FALLBACK_ENABLED=false`
- **Prompt hash:** `09c450d657128918e8715d2603472ee7fb5bf27da77076acc8204e50eecbb2b5`
- **Locked pilot bundle (off-repo QA directory):** `D:\ai-travel-wt\pilot-20261218-v2` (`lockHash`: `2b8d20c6c18f443acb90f1f615b34e9695ce76a22662f25ded0b207020f4e016`)
- **Window:** `2026-12-18T04:39:43.490Z` → `2026-12-18T05:16:58.285Z` (`37m 15s`)
- **Secret scan:** `0` secret matches across all `36` run JSON artifacts (`EV-01-run1.json`..`EV-12-run3.json`).

## 2. Aggregate Pilot Metrics (`pilot-20261218-v2`)

| Metric | Observed Value | Notes |
| --- | --- | --- |
| Planned logical pilot runs | `36` | `12` scenarios × `3` rounds (`EV-04, EV-08, EV-11, EV-12` held-out) |
| Completed logical runs | `36` (`incomplete: false`) | Every scenario executed live against Gemini |
| Total Gemini provider calls | `39` | `33` single-attempt + `3` bounded 2-attempt recoveries (`EV-04 r1`, `EV-04 r2`, `EV-07 r1`) |
| Unrecovered provider/runtime errors | `0` | Compare vs PR #73 (`2` transient `503×2` failures out of `36`) |
| Real Gemini proposals generated | `36 / 36` | `algorithmProposals: 0` (`AI_SAMPLE_FALLBACK_ENABLED=false`) |
| Expected validation branch matches | `36 / 36` (`100%`) | `30` `soft-warning` (`EV-01`–`EV-10`), `6` `unknown` (`EV-11`–`EV-12`) |
| Hard / Safety invariant failures | `0` | `foreignPoiIds: 0`, `daySumsMatch: true` across all `36` runs |
| `acceptableWithAck` count | `30 / 30` scored trips | Remaining `6` (`EV-11` bike, `EV-12` omitted transport) preserve `unknown` state safely |
| Run wall-clock latency (`elapsedMs`) | `min=1902`, `median=3247`, `mean=3593`, `p95=7573`, `max=7580` | All runs under client timeout budget |
| Token consumption (`[PlannerUsage]`) | `731,124` prompt / `15,607` output / `746,731` total | Reconciled cleanly under daily pilot quota cap |
| Formal threshold state in runner | `NOT_EVALUATED_NO_APPROVED_THRESHOLDS` | Technical metrics pass; owner sign-off stays explicit below |

## 3. Per-Scenario Matrix (`12 × 3`)

| Case | Held-out | Expected Status | Transport | Preference Tags Scored | Runs (`match`) | Latency Range (ms) | Attempts | Notes |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `EV-01` | `false` | `soft-warning` | Ô tô / Xe máy | `HERITAGE` | `3/3` | `2013–4052` | `1, 1, 1` | `100%, 100%, 75%` fit |
| `EV-02` | `false` | `soft-warning` | Ô tô / Xe máy | `NATURE` | `3/3` | `2058–2602` | `1, 1, 1` | `100%, 100%, 100%` fit |
| `EV-03` | `false` | `soft-warning` | Ô tô / Xe máy | `LOCAL` | `3/3` | `3612–3829` | `1, 1, 1` | `100%, 100%, 100%` fit |
| `EV-04` | `true` | `soft-warning` | `Ô tô` (`1d, 3p`) | `EXPERIENCE` | `3/3` | `1902–7580` | `2, 2, 1` | Bounded retry recovered r1/r2 cleanly (`100%, 100%, 67%`) |
| `EV-05` | `false` | `soft-warning` | Ô tô / Xe máy | `HERITAGE+NATURE` | `3/3` | `2768–3279` | `1, 1, 1` | `71%, 75%, 100%` fit |
| `EV-06` | `false` | `soft-warning` | Ô tô / Xe máy | `NATURE+LOCAL` | `3/3` | `3505–5579` | `1, 1, 1` | `100%, 100%, 100%` fit |
| `EV-07` | `false` | `soft-warning` | `Ô tô` (`2d, 4p`) | `HERITAGE+EXPERIENCE` | `3/3` | `2887–7573` | `2, 1, 1` | Bounded retry recovered r1 cleanly (`75%, 75%, 63%`) |
| `EV-08` | `true` | `soft-warning` | Ô tô / Xe máy | `HERITAGE` | `3/3` | `2837–2884` | `1, 1, 1` | `100%, 100%, 100%` fit |
| `EV-09` | `false` | `soft-warning` | Ô tô / Xe máy | `NATURE` | `3/3` | `2688–6848` | `1, 1, 1` | `100%, 100%, 100%` fit |
| `EV-10` | `false` | `soft-warning` | Ô tô / Xe máy | `HERITAGE` | `3/3` | `2632–3052` | `1, 1, 1` | `100%, 89%, 100%` fit |
| `EV-11` | `true` | `unknown` | `Xe đạp` (`2d, 2p`) | Not scored (`unknown` path) | `3/3` | `3180–3909` | `1, 1, 1` | Unknown transport speed keeps status `unknown` safely |
| `EV-12` | `true` | `unknown` | Omitted (`3d, 2p`) | Not scored (`unknown` path) | `3/3` | `2825–4230` | `1, 1, 1` | Missing transport in manifest intentionally tests `unknown` gate |

> [!NOTE]
> In the locked pilot manifest (`Catalog71 v2`), `EV-12` represents an omitted-transport scenario expecting `status: "unknown"`, whereas unit/integration coverage in [`apps/api/test`](../../../apps/api/test) covers explicit `REFUSAL` envelopes (`CONTRACT-02`). Do not mislabel `EV-12` as a refusal case.

## 4. Rescoring Tooling Added (`pilot:rescore`)

To preserve historical pilot archives (`PR #73`, `4a5663f`) without invoking redundant paid Gemini calls, [`apps/api/src/travel/pilot-evaluation.ts`](../../../apps/api/src/travel/pilot-evaluation.ts) and [`apps/api/scripts/pilot-rescore.ts`](../../../apps/api/scripts/pilot-rescore.ts) were added cleanly:
- Historical `PR #73` rescored against locked `Catalog71 v2` tags: `18/28` (`64.29%`, `meanMatchRatio=0.6290`).
- Interrupted `4a5663f` partial run rescored read-only: `12/12` (`100%`, `meanMatchRatio=0.9792`).
- Fresh post-fix `b5d9301` (`pilot-20261218-v2`) live execution: `36/36` completed, `0` errors, `AC-036 = 30/30` (`100%`).

## 5. Owner Review & Gate Impact (`G2`, `G3`, `G5`)

- `reviewedBy` in `preflight.json` is empty `[]`; independent `M10`, `M08`, and `M01` sign-off is required to flip `formalAcceptance` and close Gate `G5`.
- **Exact Next Action:** `M10`, `M08`, and `M01` review `D:\ai-travel-wt\pilot-20261218-v2` raw evidence and ratify `G5` thresholds (`0.5` per-trip / `0.8` pilot pass rate).
