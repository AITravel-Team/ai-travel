---
artifact: release-readiness-report
title: "AI Travel — Release Readiness & G1-G8 Gate Matrix (b5d9301)"
date: 2026-12-18
baseline_commit: b5d930119ec335a7a17a84a1937e275457509dd7
verdict: DEMO_READY_COMPLETED_WITH_BLOCKERS
---

# Release Readiness & Gate Matrix Report (`b5d9301`)

**Overall Verdict:** **`DEMO_READY` / `COMPLETED_WITH_BLOCKERS`** (NOT `RELEASE_READY`).
Core MVP engineering implementation, `MySQL 8` fresh-install portability, `12×3` live Gemini Pilot (`AC-036 = 30/30`), full automated regression (`729/729` audit), `FEAT-04` Explore recommendations, and standalone `b5d9301` Android Release APK E2E + offline cold-start all pass technically. Formal production release remains blocked on explicit human owner sign-offs and physical device hardware gates listed below.

## 1. Official Release Gates Matrix (`G1–G8`)

Gate criteria strictly match [`docs/product/week-03-mvp-scope.md`](../../product/week-03-mvp-scope.md#6-feasibility-và-release-gates) and [`docs/product/final-requirements-review.md`](../../product/final-requirements-review.md#53-carry-forward-findings-capacity-và-release-gates).

| Gate | Official Criteria | Related Issue / AC | Owner(s) | Technical Evidence Verified (`b5d9301`) | Status | Remaining Blocker / Action |
| --- | --- | --- | --- | --- | --- | --- |
| **G1** Dataset readiness | Manifest version/source/license, reviewed fields, 1–3d coverage & missing-data discipline | `#36`, `#35` / `AC-001`, `AC-002` | `M02`, `M08`, `M09`, `M10`; `M01` final | `Catalog71 v2` (`71` POIs, `69` eligible), `dataset:validate` PASS, MySQL 8 fresh import PASS, `verification-report.json` (`0/71` whole verified, `17` `ASSUMED_FREE_NOT_CONFIRMED`) | **BLOCKED** | `imageLicenseVerified=false`, `publicReleaseApproved=false`; `M02`/`M01` must review rights for external release |
| **G2** Real AI / backend | NestJS calls Gemini server-side; model/request ID; schema/whitelist/validator; retry/cancel/stale; no key leak | `#37`, `#42`, `#43` / `AC-023..033` | `M09`, `M06/07`, `M08/10` | `@ai-travel/api` `116/116`, `domain` `19/19`, `ContentController` error fix (`b68e8ed`), `pilot-20261218-v2` `36/36` Gemini, `0` key leaks, APK live `VI-1`/`VI-2` PASS | **PENDING_REVIEW** | Issue `#37` Contract v0.4 §11 sign-off by `M03`/`M08`/`M09` |
| **G3** Quota / cost / privacy | Verified RPM/TPM/RPD, measured tokens/cost, paid cap block, `PD-02` payload/retention review | `#42`, `#40` / `AC-098..100` | `M09`, `M01`; `M08` | `pilot-20261218-v2` measured `746,731` tokens across `39` calls (`AI_SAMPLE_FALLBACK_ENABLED=false`), `privacy.tsx` updated (`AC-100`) | **BLOCKED** | `PD-02` operational retention policy approval by `M01` (`AC-100`) |
| **G4** Budget accuracy | Ledger expected verified (`groupTotalVnd`, known zero vs unknown, daily sums) | `#37`, `#41`, `#43` / `AC-019..022`, `037..048` | `M02`, `M08`, `M10`, `M09` | `domain` `19/19`, `api` `116/116` (`trip-cost-policy` v1), zero Basis-switch (`NO_LEGACY_BASIS_SWITCH: true`), `daySumsMatch=true` across all `36` live runs | **PENDING_REVIEW** | Independent `M02`/`M08`/`M10` cost-ledger spot audit |
| **G5** Feasibility / AI quality | Locked `12×3` pilot cases, independent hard/unknown checks, refusal/unknown discipline, preference fit | `#42`, `#44` / `AC-034..036`, `103..109` | `M08`, `M09`, `M10`; `M01` accept | `pilot-20261218-v2` `36/36` (`0` errors, `0` safety failures, `36/36` expected match), `AC-036 = 30/30 (100%)`, mean `92.98%` | **PENDING_REVIEW** | `formalAcceptance=NOT_EVALUATED_NO_APPROVED_THRESHOLDS` (`reviewedBy=[]`); `M08`/`M10`/`M01` ratify thresholds |
| **G6** Native / offline QA | Physical iPhone & Android matrix, cold-start offline, persistence/faults, TalkBack, scaling, Map/GPS | `#35`, `#39`, `#40`, `#44` / `AC-081..092`, `111`, `AC-MAP-*` | `M06`, `M07`, `M09`, `M10` | `b5d9301` Release APK E2E + `font_scale=2.0` + Offline Cold-Start + Reconnect PASS on `Pixel_8a_QA`, `test:storage` `35/35`, `audit.mjs` `729/729` | **BLOCKED** | Physical Android & iPhone devices (`NOT_TESTED`), human audible TalkBack traversal, real GPS/external maps check |
| **G7** Team capacity | Availability, owner/reviewer sign-offs, limit Should/Could (`P2`), Week 5 rehearsal plan | All Week 4 PRs & Issues | `M01` | Integrated tracker & reports complete; `P2 Could` (`FEAT-05`, `FEAT-16`) cleanly deferred per scope policy | **PENDING_REVIEW** | `M01` schedules Week 5 review, merges `feat/mvp-final-completion`, confirms `P2 Could` deferral |
| **G8** Demo readiness | End-to-end `VI-1`/`VI-2` on pinned build/dataset, real Gemini, error/offline runbook | `#35–#44` | `M01`, `M10` + owners | Pinned `b5d9301` Release APK (`688AF143...`) + live `@ai-travel/api` + `Catalog71 v2` + `gemini-3.5-flash-lite` + Offline Cold-Start all demonstrated cleanly | **DEMO_READY** (pending `G1–G7` for final release) | Keep `AI_SAMPLE_FALLBACK_ENABLED=false` during demo; review rehearsal checklist |

## 2. Week 5 Readiness & Scope Separation

- **MVP Core (`P0`/`P1`) ready for Week 5 demo & owner sign-off** on branch `feat/mvp-final-completion` (`b5d9301`).
- **Deferred `P2 Could` (`FEAT-05` price filter, `FEAT-16` 1:1 POI replace):** Not implemented by deliberate governance rule; only start if `M01` approves after `G1–G6` sign-off.
- **Excluded `POST_MVP` (`FR-034..037`, `US-030..036`, `AC-112..122`, `feat/social-sign-in`):** Untouched and preserved in `stash@{0}` of `D:\ai-travel-main`.
