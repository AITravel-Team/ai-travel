# POI Provenance Register — W4-02

Status: READY-PREP
Owner: M02
Updated: 2026-12-16

## 1. Purpose

Track the origin, evidence, usage rights, freshness, and verification
status of POI candidates in the Da Nang–Hoi An MVP scope.

This is an audit register, not an approved database schema or seed file.

## 2. Research candidates

The four records below remain research samples; they do not enumerate
the separate 71-record Catalog71 v2 release (Section 12).

| Record ID | Name | Internal source | External source URL | Usage rights | Last checked | Status |
| --- | --- | --- | --- | --- | --- | --- |
| POI-01 | Bà Nà Hills | destination-preferences.md §7.4.2 | See Section 10 | NOT ASSESSED | 2026-12-02 (page inspection) | RESEARCH_SAMPLE |
| POI-02 | Biển Mỹ Khê | destination-preferences.md §7.4.2 | See Section 10 | NOT ASSESSED | 2026-12-02 (page inspection) | RESEARCH_SAMPLE |
| POI-03 | Phố cổ Hội An | destination-preferences.md §7.4.2 | See Section 10 | NOT ASSESSED | 2026-12-02 (page inspection) | RESEARCH_SAMPLE |
| POI-13 | Chợ Cồn | destination-preferences.md §7.4.2 | See Section 10 | NOT ASSESSED | 2026-12-02 (page inspection) | RESEARCH_SAMPLE |

## 3. Existing mobile mock fixtures

| Fixture ID | Name | Internal source | External provenance | Usage rights | Status |
| --- | --- | --- | --- | --- | --- |
| my-khe | Bãi biển Mỹ Khê | apps/mobile/src/mocks/fixtures.ts | NOT APPLICABLE - synthetic mock | NOT ASSESSED | MOCK_ONLY |
| hoi-an | Phố cổ Hội An | apps/mobile/src/mocks/fixtures.ts | NOT APPLICABLE - synthetic mock | NOT ASSESSED | MOCK_ONLY |
| cau-rong | Cầu Rồng | apps/mobile/src/mocks/fixtures.ts | NOT APPLICABLE - synthetic mock | NOT ASSESSED | MOCK_ONLY |

## 4. Required evidence before verification

For each candidate intended for operational use, collect:

- Source name and exact URL.
- Evidence supporting the POI identity and location.
- Terms governing collection, storage, caching, display, and redistribution.
- Source version or retrieval date.
- Field-level evidence for coordinates, opening hours, visit duration, and price.
- Price currency, applicable unit, and checked date when price is available.
- Verification owner and review date.

A source mentioning a place does not automatically establish permission
to copy, store, or redistribute its data.

## 5. Status definitions

- RESEARCH_SAMPLE: research example only; not operationally verified.
- MOCK_ONLY: synthetic prototype fixture; not real-world evidence.
- NOT ASSESSED: evidence or rights have not yet been evaluated.
- VERIFIED: use only after evidence and usage rights are reviewed
  under the approved project process.

Do not promote a record to VERIFIED based on its presence in research
or a mock fixture.

## 6. Open dependencies

- M03/M09: review POI representation and identifier mapping.
- M09: review API and approved database schema before seed work.
- M08: review suitability for AI grounding and whitelist use.
- M10: review validation coverage and test evidence.
- M01: resolve product-level decisions when evidence requires a policy.

## 7. Current assessment

Candidate pages for the four research samples were inspected for
relevance on 2026-12-02. Catalog71 v2 has a separate, limited
verification snapshot: two fields for one POI are source-verified;
no whole POI or cost-coverage entry is marked verified. Usage rights
for source data and images are not fully assessed.

Status: READY-PREP.
The existence and local use of a catalog release do not establish
dataset, public-release, or seed readiness.

## 8. Preliminary source landscape

The following sources are research candidates only.
No source has been approved as an authoritative source for all
production fields. Catalog71 uses OSM references for candidate
identity/location and records ODbL attribution, but the applicable
reuse and redistribution obligations still require review.

| Source | Potential use | License / usage consideration | Assessment |
| --- | --- | --- | --- |
| OpenStreetMap | Geographic and place-reference data | ODbL; attribution and share-alike obligations may apply | REVIEW REQUIRED |
| Wikidata | Structured identifiers and basic reference information | Structured data under CC0 | REVIEW REQUIRED |
| Wikimedia Commons | Illustrative POI images | License and attribution must be checked per file | REVIEW REQUIRED |

### Source limitations

- OpenStreetMap licensing obligations must be reviewed before
  distributing derived datasets.
- Wikidata is collaborative reference data; CC0 does not guarantee
  operational accuracy or freshness.
- Wikimedia Commons media licenses vary by individual file.
- None of these sources has yet been verified against the four
  research candidates in this inventory.
- No source is approved as the authoritative source for opening hours,
  visit duration, or current prices.

Assessment date: 2026-12-02
Assessment status: PRELIMINARY; NOT APPROVED


## 9. Official licensing references

The following official documentation was reviewed for this
preliminary source landscape on 2026-12-02.

| Source | Official reference | Review note |
| --- | --- | --- |
| OpenStreetMap | https://www.openstreetmap.org/copyright | Review ODbL, attribution, and share-alike obligations for the intended use. |
| OpenStreetMap Foundation | https://osmfoundation.org/wiki/Attribution_Guidelines | Review attribution requirements for public use and distribution. |
| Wikidata | https://www.wikidata.org/wiki/Wikidata:Licensing | Structured data is released under CC0; accuracy and freshness still require independent checks. |
| Wikimedia Commons | https://commons.wikimedia.org/wiki/Commons:Reuse | Verify author, file-specific license, attribution, and reuse conditions for each image. |

These references describe general licensing policies.
They do not establish the provenance, accuracy, or reuse rights
of any specific POI record or media file.

Assessment status: PRELIMINARY; NOT APPROVED.

## 10. POI-specific source candidates

The following pages are candidate references for further field-level
verification. Their presence does not establish permission to
reproduce their content in the application.

| Research ID | POI | Candidate source | Source type | Assessment |
| --- | --- | --- | --- | --- |
| POI-01 | Bà Nà Hills | https://sunworldsbanahills.com/ | Destination operator | CANDIDATE; TERMS REVIEW REQUIRED |
| POI-02 | Biển Mỹ Khê | https://danangfantasticity.com/en/bien-my-khe | City tourism portal | CANDIDATE; FIELD VERIFICATION REQUIRED |
| POI-03 | Phố cổ Hội An | https://hoianheritage.danang.gov.vn/en/news/news-events/announcement-of-the-visiting-in-hoi-an-ancient-town-125.html | Heritage management information | CANDIDATE; FIELD VERIFICATION REQUIRED |
| POI-13 | Chợ Cồn | https://visitdanang.travel/vi/cho-con-da-nang | City tourism portal | CANDIDATE; FIELD VERIFICATION REQUIRED |

### Verification limitations

- Verify each field separately; a page identifying a POI does not verify every attribute.
- Operational hours and prices may change and require a checked date.
- Distinguish admission fees, optional activities, and personal spending.
- Confirm reuse permissions before copying text, images, or structured data.
- Conflicting sources must remain documented; do not silently select one value.

Assessment status: CANDIDATE SOURCES IDENTIFIED; NOT VERIFIED.

## 11. Source page inspection log

Inspection date: 2026-12-02
Inspection scope: Page availability and relevance only.

| Research ID | Source page inspected | Page relevance | Field verification | Usage rights |
| --- | --- | --- | --- | --- |
| POI-01 | Sun World Ba Na Hills official website | RELEVANT | PARTIAL; operational information may change | NOT ASSESSED |
| POI-02 | Da Nang Fantasticity - My Khe Beach | RELEVANT | PARTIAL; location and destination description only | NOT ASSESSED |
| POI-03 | Hoi An Heritage - Visiting announcement | RELEVANT | PARTIAL; ticket and seasonal walking-town information | NOT ASSESSED |
| POI-13 | Visit Da Nang - Con Market | RELEVANT | PARTIAL; destination and published operating information | NOT ASSESSED |

### Inspection limitations

- Page inspection does not establish permission to reproduce content.
- Published opening hours must be checked against the relevant visit date.
- Ticket prices must retain their applicable scope and conditions.
- Coordinates, visit duration, and current prices remain unverified
  unless supported by field-specific evidence.
- No record is promoted to VERIFIED by this inspection.

Overall status: SOURCE PAGES INSPECTED; FIELD AND RIGHTS REVIEW INCOMPLETE.

## 12. Catalog71 v2 evidence snapshot — 2026-12-11

This section records the repository artifacts as found; it is not a
team/PO acceptance or a legal opinion.

| Artifact | Recorded state | Limitation |
| --- | --- | --- |
| [Release](verification-20261211/releases/catalog150-planner71-20261211-v2/release.json) | 71 unique IDs; 40 Đà Nẵng, 31 Hội An | No approved mapping to the four research IDs or three mock IDs |
| [Source candidates](verification-20261211/releases/catalog150-planner71-20261211-v2/source-candidates.json) | 71 unique candidate keys; `catalog150:NNN` matches release `catalog150-NNN` by suffix | Candidate metadata is not a provider license record; sourceRefs are absent for duration on 58 records, opening windows on 58, and budget estimates on 60 |
| [Source relations](verification-20261211/releases/catalog150-planner71-20261211-v2/source-relations.json) | Records component/admission relationships | Explicitly does not inherit hours/prices or assume child attractions are free |
| [Source evidence](verification-20261211/source-evidence.json) | Two museum fields are source-verified; conflicting market-hour claims remain estimated | Does not verify every field or POI |
| [Verification report](verification-20261211/verification-report.json) | 71 records/unique IDs; six recorded regression cases pass | 0 whole POIs verified; 0 verified coverage entries |
| [Activation record](verification-20261211/activation.json) | Local API restart and one live Gemini request are recorded for 69 candidates | Not evidence of MySQL import, production deployment, or complete pilot |
| [Cover manifest](../../apps/mobile/src/assets/poi-covers/manifest.json) | 71 covers, all `license=UNKNOWN`; `publicReleaseApproved=false` | User authorization to use images in-app is not an independent license |

### Field coverage and price cautions

- All 71 durations are `estimated`. Opening hours are present for all
  71 records, with seven weekday keys; 70 are `estimated`, one is
  `verified`, and no date-specific exceptions are recorded. An empty
  exception map is not proof that no real-world exceptions exist.
- All 71 cost items use `person` basis. Seventeen candidate budgets
  use `ASSUMED_FREE_NOT_CONFIRMED` and map exactly to 17 `0–0 VND`
  `estimated` release items. Only the museum's separate zero-price
  item is verified by its operator source.
- All 71 records have `costCoverage.complete=true` and non-empty
  exclusions. M03 domain emits a soft partial-budget warning for
  excluded scope; do not describe this as complete trip-cost coverage.
- `validUntil` is an internal recheck deadline, not a provider
  guarantee. Estimated values may support planning under the current
  domain behavior but are not verified facts.

### Rights and review status

The release has `rightsStatus=approved` on all 71 records. Its
`reviewedBy` text refers to user authorization for initial Planner
integration; this does not independently establish each provider's
terms for collection, storage, display, or redistribution. OSM
attribution is recorded in provenance, but ODbL obligations still
require review for the intended distribution. Image licenses remain
unknown for all 71 covers.

The AC-001 checklist remains awaiting team/PO review. Do not promote
the release, its fields, or its images to fully verified or
public-release-approved based on activation, regression tests, or
user authorization alone.
