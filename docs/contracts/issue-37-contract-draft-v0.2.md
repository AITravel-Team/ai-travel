---
status: draft
owner: M03
issue: "#37"
version: "0.2"
updated: 2026-12-03
---

# Issue #37 — Contract Draft v0.2

**Status: DRAFT — PENDING REVIEW**
**Owner:** M03
**Issue:** #37 — W4-03: Domain Logic, Shared Types, State Contracts & Validation
**Version:** 0.2

This draft records confirmed review boundaries and compatibility findings. It is not an approved technical contract, a replacement for the existing Activity contract, or authorization to implement pending fields and lifecycle behavior.

Source snapshot reviewed: branch `feat/week4-m03-domain-logic`, commit `47372adf4ade85849b8b60d5f462f8cb47de7dc2`.

## Traceability and source basis

Product behavior is constrained by D09/D13, PO-2026-11-21-01 and PO-2026-11-30-01/02. Relevant requirements include FR-017 through FR-021, US-014 through US-017, and AC-056 through AC-073. Business requirements are approved within their stated scope; detailed technical representation remains pending.

The M08/M09 confirmations below are the review context supplied for this task. The local M08 review is an older UI/fixture review, and the local M09 proposal remains marked proposed; neither is treated as approval of this v0.2 contract.

## 1. Executive summary

- **CONFIRMED:** M08 candidate output groups activities under `days[]`; each day has `dayNumber` and `activities[]`.
- **CONFIRMED:** `dayNumber` is an integer beginning at 1 and must not exceed the number of days entered by the user; MVP input supports 1–3 days.
- **CONFIRMED:** The adapter preserves `poiId` and only checks that it is a non-empty string. It does not lookup, generate, or replace a POI ID.
- **CONFIRMED:** M09 owns orchestration/catalog validation and `FOREIGN_POI_ID`; M03 owns domain types/rules and a pure validator; M06 owns storage implementation.
- **PENDING:** The candidate Activity fields, date mapping, Activity identity ownership, adapter result envelope, catalog source/stability and acknowledgment/lifecycle representation are not fully specified.
- **BLOCKED:** A candidate `days[]` cannot be cast directly to the existing `Day[]`/`Draft.proposedDays` until mapping and missing domain data are agreed.
- **READY:** Existing pure checks for strict `HH:mm`, `start < end`, overlap, and draft/check identity can be retained and tested independently. Their existence does not mean the wider Issue #37 contract or acceptance criteria are DONE.

## 2. M08 confirmed decisions

### Day grouping

**CONFIRMED**

```text
days[]
  └── dayNumber: integer
      activities[]
```

`dayNumber` starts at 1 and is bounded by the user-entered trip length (MVP: 1–3 days). `dayNumber` is on the day group, not repeated on each Activity.

### POI identity at adapter

**CONFIRMED**

- Preserve the model-provided `poiId`.
- Validate only that it is a non-empty string.
- Do not lookup the catalog, create an ID, or substitute another ID in the adapter.
- `FOREIGN_POI_ID` is not an adapter error; it is handled at the M09 catalog/orchestration boundary.

### Adapter outcomes

**CONFIRMED:** the four outcomes named by M08 are `PARSE_ERROR`, `SCHEMA_MISMATCH`, `PROVIDER_FAILURE`, and `REFUSAL`.

`REFUSAL` is an abstain/refusal because the model lacks sufficient data and must carry a reason. It is not equivalent to a technical failure.

### Description and reason

**CONFIRMED:** `description` and `reason` are display text only. They are not evidence for price, opening hours, or travel feasibility.

## 3. M09 confirmed responsibilities

**CONFIRMED**

| Owner | Responsibility |
|---|---|
| M08 | Model call, prompt, parsing and structured-output checks |
| M03 | Domain types, business rules and a pure validator |
| M09 | Orchestration, state transitions, catalog validation and apply boundary |
| M06 | Storage implementation and save |

AI output is an untrusted candidate. It must pass catalog validation and domain validation before entering proposal/draft/check flows. The M03 validator must not call a model, API, storage or navigation. M03 must not generate POI IDs.

**CONFIRMED:** Do not create `packages/domain/**` for this task; continue evaluating the existing compatibility bridge.

**PENDING:** M02 must confirm the catalog source and ID stability. Existing fixtures are synthetic/mock and do not establish production catalog compatibility.

## 4. M08 `days[]` versus `Draft.proposedDays`

The current domain type is `Draft.proposedDays: Day[]`. A `Day` has `dayIndex`, `date` and `activities`; `Itinerary.days` uses the same `Day[]` shape ([types.ts](../../apps/mobile/src/contracts/types.ts#L58), [types.ts](../../apps/mobile/src/contracts/types.ts#L76)). Thus the grouping concept is compatible, but the structures are not directly interchangeable.

| Candidate | Existing domain | Status |
|---|---|---|
| `days[]` | `Day[]` | Same grouping concept |
| `dayNumber` | `Day.dayIndex` | **PROPOSED** mapping only; names differ |
| `activities[]` | `Day.activities: Activity[]` | Group shape matches; candidate Activity shape is still **PENDING** |
| No `date` confirmed in the M08 description | `Day.date: string` | **PENDING** source and mapping rule |

Do not cast candidate output to `Day[]`. The mapper must not invent a date or timezone rule. The current trip input stores `startDate` as a string whose format/timezone is still under review ([types.ts](../../apps/mobile/src/contracts/types.ts#L13-L27)).

**PENDING:** duplicate, missing, out-of-order or empty day groups; whether all trip days must be present; mapping `dayNumber` to `dayIndex`; and how a `date` is obtained. No schema change is approved here.

Changing the domain shape would affect the reducer, validator, draft editor, itinerary consumer and local-record schema. The reducer currently clones `currentItinerary.days` into the draft and applies `proposedDays` back to `Itinerary.days` ([itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L62), [itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L212)). Draft editing and storage consume `Day.dayIndex` and `Day.date` ([SC04_DraftEditingView.tsx](../../apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx#L27), [tripStorageCore.ts](../../apps/mobile/src/services/storage/tripStorageCore.ts#L113)).

## 5. Activity candidate contract and compatibility

The existing `Activity` contract has required properties `id`, `name`, `poiId`, `start`, `end`, `duration`, `travelEstimate` and `priceEstimate` ([types.ts](../../apps/mobile/src/contracts/types.ts#L47)). `start`, `end` and the estimates are nullable. Existing field names remain unchanged.

| Field/concept | Current contract or M08 information | Status |
|---|---|---|
| `Activity.id` | Required Activity identity in current type; distinct from POI reference | **CONFIRMED** distinction; candidate supply/ownership is **PENDING** |
| `Activity.poiId` | Required POI reference; M08 preserves exact string and checks non-empty only | **CONFIRMED** adapter rule; catalog membership is M09 |
| `name` | Required editable label in current type | Existing compatibility field; candidate mapping is **PENDING** |
| `start`, `end` | Existing names, nullable strings | Preserve names; candidate requiredness/format contract is **PENDING** |
| `duration`, `travelEstimate`, `priceEstimate` | Existing nullable numeric estimates | Preserve current type; units, method, currency and coverage are not settled |
| `description`, `reason` | M08 says display text only; not fields in current `Activity` | Candidate field names, types, requiredness and domain placement are **PENDING** |

Do not substitute `poiId` for `Activity.id`; do not rename `start`/`end`; do not add or remove required fields without owner review. Do not map description/reason into estimates or treat them as evidence.

## 6. Adapter result, errors and refusal

### Candidate structured output

**CONFIRMED:** `days[]` with `dayNumber` and `activities[]`, subject to the day-number bounds above.

**PENDING:** exact Activity fields, wrapper/result envelope, and conversion from candidate to the existing domain contract.

### Adapter errors

**CONFIRMED:** `PARSE_ERROR`, `SCHEMA_MISMATCH`, `PROVIDER_FAILURE`. No new error codes are introduced by this draft. `FOREIGN_POI_ID` is outside the adapter boundary.

### Refusal / abstain

**CONFIRMED:** `REFUSAL` represents insufficient data and requires a reason; it is distinct from a technical error.

**PENDING:** The reason field shape, whether a refusal can include candidate data, and the orchestration/state representation. Do not infer a discriminated-union shape or add codes here.

## 7. POI catalog boundary

| Owner | Boundary |
|---|---|
| M08 | Preserve `poiId`; adapter checks non-empty string only |
| M09 | Lookup/compare against the approved catalog and handle `FOREIGN_POI_ID` in orchestration |
| M03 | Validate domain rules against input/catalog results already established by the owning boundary |
| M02 | Confirm catalog source, stable IDs, rights/source metadata, freshness and coverage |

The product policy calls for a verified catalog with stable IDs and source/version evidence, but concrete sources, freshness and actual coverage remain pending ([decision-log.md](../product/decision-log.md#L530)). Synthetic fixture IDs are not proof of stable release IDs ([fixtures.ts](../../apps/mobile/src/mocks/fixtures.ts#L3)). Catalog compatibility is therefore **BLOCKED** pending M02 evidence and M09 confirmation of the integration boundary.

## 8. Domain validation and lifecycle

### Existing implementation

[`validation.ts`](../../apps/mobile/src/features/itinerary/validation.ts#L7-L33) currently:

- Parses strict `HH:mm`; null/malformed values become invalid-time hard conflicts.
- Treats `start >= end` as a hard conflict ([validation.ts](../../apps/mobile/src/features/itinerary/validation.ts#L60)).
- Detects overlap within each day; adjacent intervals do not overlap under the current interval comparison ([validation.ts](../../apps/mobile/src/features/itinerary/validation.ts#L81)).
- Returns a check tagged with the supplied draft ID and revision ([validation.ts](../../apps/mobile/src/features/itinerary/validation.ts#L111-L120)).
- Does not call AI, API, storage or navigation.

This is a narrow Week 2 validator. It does not validate candidate schema, day-number structure, catalog membership, opening hours, budget ledger or travel-time checks. Missing start/end are not treated as valid by this validator; their wider required/unknown semantics still depend on the approved required-check contract.

### Existing confirmation and reducer behavior

- `confirmationGate.ts` checks draft ID/revision and blocks not-checked, checking, error, unknown and hard-conflict results ([confirmationGate.ts](../../apps/mobile/src/features/itinerary/confirmationGate.ts#L68-L160)).
- `itineraryReducer.ts` increments revision on actual editable-field changes, clears prior check results, rejects apply when the gate fails, and applies the complete proposed-day list as one reducer transition ([itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L82-L163), [itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L192-L212)).
- Tests cover revision/no-op, stale checks, check states, hard/soft paths, batch confirmation, discard and keep-editing ([itineraryReducer.test.mjs](../../apps/mobile/tests/itinerary/itineraryReducer.test.mjs#L55), [confirmationGate.test.mjs](../../apps/mobile/tests/itinerary/confirmationGate.test.mjs#L50)). The reducer-boundary regression for a ready check tied to another draft is added in `itineraryReducer.test.mjs`. These tests do not establish acknowledgment enforcement or the full Issue #37 contract.

### Acknowledgment and lifecycle

Product policy requires explicit acknowledgment for soft warnings bound to the current check/draft/revision, with invalidation when data or check changes. The current gate can allow a `ready` soft-only result without an acknowledgment field. **BLOCKED:** do not add an acknowledgment field/state or claim this requirement is implemented until M03/M09/M01 confirm representation and lifecycle. Initial proposal acknowledgment is separate from draft acknowledgment; Save is not acknowledgment.

**PENDING:** exact ownership/identity of initial proposal, draft lifecycle beyond confirmed user actions, acknowledgment representation, required-check taxonomy, late-response identity beyond existing draft/revision checks, and behavior for unconfirmed discard/cancel UI flow. This draft does not choose those behaviors.

## 9. Open decisions

| Decision | Owner | Status |
|---|---|---|
| Activity candidate fields and requiredness | M08 / M03 / M09 | **PENDING** |
| Whether/how candidate receives `Activity.id` | M03 / M08 / M09 | **PENDING** |
| `dayNumber` → `dayIndex`, day-list completeness and ordering | M03 / M08 / M09 | **PENDING** |
| Source and rule for `Day.date` | M02 / M03 / M09 | **PENDING** |
| Catalog source, ID stability, freshness and coverage | M02 | **PENDING** |
| Catalog lookup and `FOREIGN_POI_ID` result boundary | M09 | **PENDING** |
| Adapter result envelope and `REFUSAL` reason representation | M08 | **PENDING** |
| Proposal/draft acknowledgment and lifecycle representation | M03 / M09 / M01 | **PENDING** |
| Required-check taxonomy/representation and coverage | M03 / M08 / M09 / M10 | **PENDING** |

## 10. Implementation readiness

| Scope | Readiness | Notes |
|---|---|---|
| Pure strict-time, start-before-end and same-day-overlap rules | **READY** | Existing behavior can be regression-tested; no new taxonomy is needed |
| Draft/check ID and revision guards; no-op/revision/apply invariants | **READY** | Existing implementation is reusable; reducer-boundary wrong-draft regression is covered by the added test |
| Candidate `dayNumber` validation | **READY WITH CONDITIONS** | Requires an agreed candidate/input type; do not cast to `Day[]` |
| Activity candidate → domain mapping | **BLOCKED** | Candidate fields and Activity ID ownership are pending |
| Catalog compatibility and foreign-POI handling | **BLOCKED** | M02 catalog evidence and M09 boundary are dependencies |
| Soft acknowledgment enforcement and proposal lifecycle | **BLOCKED** | Representation/lifecycle awaits M03/M09/M01; do not invent state |
| Full required checks, data/AI integration and acceptance | **BLOCKED** | Taxonomy, data coverage and integration dependencies remain |

This table is a readiness assessment only. It does not mark Issue #37 checklist items or acceptance criteria DONE, and does not approve this draft.
