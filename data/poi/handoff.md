# W4-02 — POI Data Handoff

Status: READY-PREP
Owner: M02
Updated: 2026-12-02
Related issue: #36

## 1. Handoff purpose

Share the current POI inventory and provenance preparation
with the relevant project owners for review.

This handoff does not request approval of an unreviewed
database schema, API contract, production dataset, or seed format.

## 2. Current inventory

- Four research candidates: POI-01, POI-02, POI-03, POI-13.
- Three existing mobile mock fixtures: my-khe, hoi-an, cau-rong.
- Research IDs and fixture IDs remain separate.
- No identifier mapping has been approved.
- Candidate source pages are recorded in provenance-register.md.
- No operational POI record is marked VERIFIED.

## 3. Review requests

### M03 — Domain and data representation

- Review the proposed POI fields and representation.
- Review identifier strategy and research-to-fixture mapping.
- Clarify unknown, null, zero, and not-applicable semantics.
- Confirm units for visit duration and estimated price.
- Do not assume the current inventory is an approved contract.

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
- No schema, migration, or seed implementation is included here.

### M10 — Data validation and test coverage

- Review the proposed data-quality gaps and validation needs.
- Consider missing required fields, invalid values,
  unknown-versus-zero handling, and provenance completeness.
- Confirm validation expectations against the reviewed contract.
- No validation tests are claimed as completed.

## 4. Evidence and source limitations

- Candidate URLs are listed in provenance-register.md.
- Page inspection confirms relevance only.
- Usage rights remain NOT ASSESSED.
- Coordinates, visit duration, and current prices remain unverified.
- Published operating information requires date-specific checking.
- No external content or image is approved for reproduction.

## 5. M02 completion boundary

Prepared:
- POI inventory README.
- Provenance register.
- Candidate source reference list.
- Source page inspection log.
- Cross-role review requests.

Not completed:
- Approved POI contract or identifier mapping.
- Field-level operational verification.
- Usage-rights approval.
- Data validation implementation and tests.
- Database schema, migration, or seed.
- API or AI integration.

Overall status: READY-PREP; REVIEW AND IMPLEMENTATION DEPENDENCIES REMAIN.
