# W4-02 — POI Data Handoff

Status: READY-PREP
Owner: M02
Updated: 2026-12-16
Related issue: #36

## 1. Handoff purpose

Share the current POI inventory and provenance preparation
with the relevant project owners for review.

This handoff does not request approval of an unreviewed
database schema, API contract, production dataset, or seed format.

## 2. Current inventory

- Four research candidates: POI-01, POI-02, POI-03, POI-13.
- Three existing mobile mock fixtures: my-khe, hoi-an, cau-rong.
- A separate local file-backed Catalog71 v2 release has 71 unique
  catalog IDs. Candidate keys `catalog150:NNN` match release IDs
  `catalog150-NNN` by suffix; no mapping to research or mock IDs is
  approved.
- The activation record documents local API use, not MySQL import or
  production release. The v2 snapshot has two verified fields for one
  museum; no whole POI is marked verified.
- Candidate source pages and the v2 evidence snapshot are linked from
  provenance-register.md.
- All 71 image licenses are UNKNOWN and publicReleaseApproved is false.

## 3. Review requests

### M03 — Domain and data representation ([Issue #37](https://github.com/AITravel-Team/ai-travel/issues/37))

- Review the proposed POI fields and representation.
- Review identifier strategy and research-to-fixture mapping.
- Confirm the mapping from legacy mobile `visitDuration` and
  `estimatedPrice` to `durationMinutes`, VND ranges, basis, and
  `catalogSnapshot`.
- Clarify unknown/null/zero/not-applicable semantics, especially the
  17 estimated zero-price records and incomplete/excluded coverage.
- Confirm region taxonomy and the meaning of `costCoverage.complete`.
- Do not assume the current inventory or release is an approved
  contract.
- Issue #37 assigns M03 ownership of shared domain/types and requires
  M02/M03/M08/M09 to review data and contract boundaries together.
  Its lifecycle/representation checklist remains dependency-gated.

### M08 — AI grounding and whitelist

- Review whether the current candidate inventory is suitable
  for AI grounding preparation.
- Identify required provenance and evidence fields.
- Keep mock-only and unverified records distinguishable.
- Do not treat candidate source pages as verified facts.

### M09 — API, schema, and seed ownership

- Review the POI representation and identifier dependencies.
- Confirm the approved API and database contract before
  any seed implementation.
- Advise on seed ownership and safe idempotent behavior.
- Confirm what evidence is sufficient for `rightsStatus=approved`,
  publish readiness, freshness, and field-level provenance.
- No schema, migration, or seed implementation is included here.

### M10 — Data validation and test coverage

- Review the proposed data-quality gaps and validation needs.
- Consider missing required fields, invalid values,
  unknown-versus-zero handling, and provenance completeness.
- Confirm validation expectations against the reviewed contract.
- No validation tests are claimed as completed.

## 4. Evidence and source limitations

- The four original candidate URLs are in provenance-register.md;
  Catalog71 v2 has separate source-candidate/source-evidence artifacts.
- Only museum hours and free entrance are source-verified. Durations
  remain estimated; market-hour conflicts remain estimated.
- Seventeen `0–0 VND` estimates explicitly originate from
  `ASSUMED_FREE_NOT_CONFIRMED`; do not present them as free.
- Source-data reuse/redistribution rights need review. The in-app image
  authorization is not an independent image license; all image
  licenses remain UNKNOWN and public release is not approved.
- Published operating information requires date-specific checking;
  `validUntil` is an internal review deadline.
- The local activation and regression evidence do not establish
  MySQL import, production readiness, or AC-001 acceptance.

## 5. M02 completion boundary

Prepared:
- POI inventory README.
- Provenance register.
- Four-candidate research source reference list and inspection log.
- Catalog71 v2 release/evidence snapshot documented here; its 71 IDs
  are stable within the release.
- Cross-role review requests.

Not completed:
- Approved mapping from research/mock IDs to catalog IDs.
- Field-level verification beyond the two museum facts; no POI-wide
  verified status or verified cost-coverage entries.
- Source-data reuse/redistribution review and independent image
  licenses/public-release approval.
- Resolution of estimated zero prices, unknown/N-A semantics, and
  cost-coverage completeness.
- M03/M09 review of the legacy-to-domain mapping and release/seed
  contract.
- Data validation implementation and tests.
- Database schema, migration, or seed.
- M02-owned API/AI integration; M09/M08 own those integrations, and
  the recorded local activation is not whole-flow acceptance.

Overall status: READY-PREP; Catalog71 v2 has local integration evidence,
but rights, field coverage, AC-001 review, and M03/M09 dependencies
remain open. Issue #40 is M06 and depends on this M02 handoff; it does
not change M02 ownership or authorize M02 to implement M06 files.
