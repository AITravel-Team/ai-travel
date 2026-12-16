# POI Data Inventory — W4-02

Status: READY-PREP
Owner: M02
Updated: 2026-12-16

## 1. Purpose

This directory records the preparation and audit status of POI data
for the approved Da Nang–Hoi An MVP scope.

This document is an inventory only. It does not define an approved
database schema, API contract, seed format, or production dataset.

## 2. Existing research candidates

Source: docs/research/destination-preferences.md
Section: 7.4.2 and 7.4.3

| Research ID | Name | Location | Research status |
| --- | --- | --- | --- |
| POI-01 | Bà Nà Hills | Đà Nẵng | Sample only; not verified |
| POI-02 | Biển Mỹ Khê | Đà Nẵng | Sample only; not verified |
| POI-03 | Phố cổ Hội An | Quảng Nam | Sample only; not verified |
| POI-13 | Chợ Cồn | Đà Nẵng | Sample only; not verified |

The research source provides category, tags, budget level,
suitable season, and travel style.

It does not establish operational accuracy, external provenance,
usage rights, coordinates, opening hours, or current prices.
These four research IDs are separate from the 71-record catalog IDs
described below.

## 3. Existing mobile mock fixtures

Source: apps/mobile/src/mocks/fixtures.ts

| Fixture ID | Name | Region | Evidence status |
| --- | --- | --- | --- |
| my-khe | Bãi biển Mỹ Khê | Đà Nẵng | mock |
| hoi-an | Phố cổ Hội An | Hội An | mock |
| cau-rong | Cầu Rồng | Đà Nẵng | mock |

These records are synthetic prototype data.
They must not be treated as verified operational POI records.

## 4. ID mapping

The repository now contains the local file-backed release
`catalog150-planner71-20261211-v2` at
`verification-20261211/releases/catalog150-planner71-20261211-v2/release.json`.
It contains 71 unique catalog IDs. Its source-candidate keys use
`catalog150:NNN`; the corresponding release IDs use `catalog150-NNN`.
The 71 suffixes match one-to-one in these artifacts.

This does not establish a mapping to POI-01/02/03/13 or to the
`my-khe`, `hoi-an`, and `cau-rong` mock fixtures. No such mapping is
approved. Do not rename, merge, or replace IDs without M03/M09 review.
The recorded activation is local file/API integration, not evidence
of a MySQL import or production release.

## 5. Provenance and quality gaps

The verification snapshot reviewed two facts for the Precious Heritage
Museum: opening hours and free entrance. No whole POI is marked verified.
Across the 71-record release, all durations are estimated; 70 opening
hour records are estimated and one is verified. All 71 records have
weekly intervals for seven weekdays, but no date-specific exceptions
are recorded. Missing exceptions do not prove that no exceptions exist.

The release has 71 cost items, all with `person` basis. Seventeen
`0–0 VND` items are `estimated` and correspond to source candidates
marked `ASSUMED_FREE_NOT_CONFIRMED`; they must not be presented as
verified free admission. One separate `0–0 VND` item for the museum is
verified by its operator source. All 71 records have
`costCoverage.complete=true` and exclusions; this is not full-trip cost
coverage. See the [verification report](verification-20261211/verification-report.json)
and [source evidence](verification-20261211/source-evidence.json).

Field-level evidence, source terms, and freshness still need review.
In `source-candidates.json`, `sourceRefs` are absent for duration on
58 records, opening-window fields on 58, and budget estimates on 60.
This indicates missing field references in that file; it does not
erase other source identifiers recorded for those candidates.

The catalog's `rightsStatus=approved` records a user authorization for
initial Planner integration; it is not by itself proof of a provider
license or redistribution permission. The image manifest records
`license=UNKNOWN` for all 71 covers and `publicReleaseApproved=false`.

Unknown values must remain unknown.
A missing price must not be interpreted as zero or free.

## 6. Dependencies and restrictions

- POI contract and identifier mapping require M03/M09 review.
- M03/M09 must confirm legacy mobile mapping, unknown/zero/N-A
  semantics, cost coverage meaning, and the scope of `rightsStatus`.
- Seed and database schema remain blocked pending approved schema.
- API integration remains under M09 ownership.
- AI whitelist and data suitability require coordination with M08.
- AC-001 team/PO review is still pending; do not mark a whole POI
  verified based on the two verified museum fields.
- Do not claim dataset readiness or close any acceptance criterion
  based on this inventory alone.

## 7. Current assessment

Status: READY-PREP

The repository has three mobile mock fixtures and four research
samples, plus a 71-record local catalog release. The v2 verification
snapshot records a local API activation and one live Gemini smoke; it
does not establish MySQL import, public release rights, or full dataset
verification. No whole POI is marked verified, image licenses remain
unknown, and AC-001 review and seed/schema approval remain pending.

Next step: reconcile field evidence and rights, resolve zero versus
unknown costs, and obtain M03/M09 review of the data representation
and identifier mapping before validation or seed work.


## AC-001 review hiện tại

Catalog71 v2, nguồn và trạng thái xác minh: [verification-20261211](verification-20261211/README.md).
Review source/ảnh/giờ/giá theo [checklist](../../docs/testing/week4/ac-001-review/README.md);
checklist vẫn chờ team/PO xác nhận, không tự coi là dữ liệu đã được nghiệm thu.
