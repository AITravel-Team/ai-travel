---
artifact: api-contract-review-report
title: "AI Travel — API Contract Review & Issue #37 Alignment Report"
date: 2026-12-18
baseline_commit: b5d930119ec335a7a17a84a1937e275457509dd7
status: IMPLEMENTED_PENDING_OWNER_SIGNOFF
---

# API Contract Review & Issue #37 Alignment Report

## 1. Contract Scope & Governance Rules

- Reference specification: [`docs/contracts/issue-37-contract-draft-v0.4.md`](../../contracts/issue-37-contract-draft-v0.4.md) (`status: draft`, `owner: M03`, Issue `#37` OPEN).
- PO-approved directions implemented in code cleanly without breaking public HTTP contracts or self-approving owner sign-offs (`M03 / M08 / M09`).

## 2. Discrepancies & Resolutions Verified

| Contract Item | Discrepancy Found | Implementation Verified (`b5d9301`) | Regression Test Proof | Remaining Governance Need |
| --- | --- | --- | --- | --- |
| `CONTRACT-01` (`FOREIGN_POI_ID`) | Adapter & API/Domain both validate whitelist / `poiId` | Preserved 2-layer verification: adapter `response-schema.ts` structured whitelist + bounded retry, plus independent Domain/API `FOREIGN_POI_ID` & `CANDIDATE_NOT_ELIGIBLE` checks | `@ai-travel/api` `foreign-poi-and-mapping.test.ts` + `@ai-travel/domain` `19/19 PASS` | M03/M08/M09 sign off §11 of v0.4 |
| `CONTRACT-02` (`REFUSAL.reason` & envelope) | `parse.ts` accepted empty string `""` vs `parseProviderResponse` trim check | Provider wire `{ days, refusalReason }` normalizes to `CANDIDATE` / `REFUSAL` / `ADAPTER_FAILURE`; non-empty string trimmed/validated uniformly | `@ai-travel/api` `parse.test.ts` (`empty`, `whitespace`, `invalid type`, `missing`, `valid`, `invalid envelope`) | M08/M03 formal contract ratification |
| `CONTRACT-03` (Domain mapping & correlation) | `TravelService` duplicated day-range mapping inline instead of calling `@ai-travel/domain` | Shared `mapCandidateDaysToDomain` in `@ai-travel/domain`; `TravelService` delegates day/date rules while keeping orchestration/UUID/catalog enrichment & API `requestId + payloadHash` / Mobile `draftRevision + draftEpoch + AbortController` boundaries | `@ai-travel/domain` (`19/19`, leap/month/year boundaries) + `@ai-travel/api` (`116/116`) | M03/M09 confirmation on §11 |
| **New Defect Fixed in `b68e8ed`:** `ContentController` HTTP error envelope | [`apps/api/src/travel/content.controller.ts`](../../../apps/api/src/travel/content.controller.ts) threw raw NestJS `NotFoundException` / `ServiceUnavailableException('CONTENT_UNAVAILABLE')`, which `ApiExceptionFilter` mapped to `'INTERNAL_ERROR'` because `.error` was a string instead of `{ code }` | Refactored `ContentController` to throw structured `apiError(404 / 503, ...)` matching `ApiExceptionFilter` and API error contract | Added [`apps/api/test/travel/content.controller.test.ts`](../../../apps/api/test/travel/content.controller.test.ts) inside `116/116` API suite (`0` fail) | M09 review PR `feat/mvp-final-completion` |

## 3. Contract Verification Summary (Before & After `b5d9301`)

- `@ai-travel/domain` (`tsc` + tests): `19 / 19 PASS` (`0` fail).
- `@ai-travel/api` (`tsc --noEmit` + tests): `116 / 116 PASS` (`0` fail), covering catalog, content (`404`/`503` codes), proposal generation, check validation, retry/refusal, request idempotency/correlation, cost basis (`groupTotalVnd`, unknown vs `ASSUMED_FREE_NOT_CONFIRMED`), and opening hours + `10`-minute travel buffer (`AC-109`).
- Secret/log hygiene: Gemini API keys and MySQL credentials reside only server-side; unit tests verify provider error/raw bodies are redacted from failure outputs.

## 4. Issue #37 & Owner Approvals Required

- **Issue `#37` stays OPEN:** Technical implementation and tests are complete on `b5d9301`, but code passing tests does not replace formal owner sign-off.
- **Required reviewers:** `M03` (domain schema/nullable fields), `M08` (adapter envelope & refusal schema), `M09` (orchestration error codes & `ContentController` fix).
- **Exact Next Action:** Record `M03`, `M08`, and `M09` review outcomes on Issue `#37` / [`issue-37-contract-draft-v0.4.md`](../../contracts/issue-37-contract-draft-v0.4.md) and keep Post-MVP schemas (`auth`/`profile`/`sync`/`chat`) outside this contract.
