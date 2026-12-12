# POI Data Inventory — W4-02

Status: READY-PREP
Owner: M02
Updated: 2026-12-02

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

Research IDs and mobile fixture IDs are separate identifiers.

No ID mapping is approved yet.
Do not rename, merge, or replace identifiers until the relevant
M03/M09 contract review is completed.

## 5. Provenance and quality gaps

The following information remains unverified for the candidates:

- Field-level evidence supporting each POI attribute from the identified candidate sources.
- Usage, storage, and display rights.
- Source version and last-checked timestamp.
- Stable address and coordinates.
- Opening hours and date-specific exceptions.
- Visit duration and its unit.
- Price, currency, applicable unit, and checked date.
- Verification owner and update policy.

Unknown values must remain unknown.
A missing price must not be interpreted as zero or free.

## 6. Dependencies and restrictions

- POI contract and identifier mapping require M03/M09 review.
- Seed and database schema remain blocked pending approved schema.
- API integration remains under M09 ownership.
- AI whitelist and data suitability require coordination with M08.
- Do not mark any candidate as verified without evidence.
- Do not claim dataset readiness or close any acceptance criterion
  based on this inventory alone.

## 7. Current assessment

Status: READY-PREP

The repository has three mobile mock fixtures and four research
candidates in the MVP region. No independently verified operational
POI dataset or approved seed process has been established yet.

Next step: collect source and usage-rights evidence, then submit
the proposed data representation for review before implementation.


## AC-001 review hiện tại

Catalog71 v2, nguồn và trạng thái xác minh: [verification-20261211](verification-20261211/README.md). Review source/ảnh/giờ/giá theo [checklist](../../docs/testing/week4/ac-001-review/README.md); không tự coi là dữ liệu đã được team nghiệm thu.
