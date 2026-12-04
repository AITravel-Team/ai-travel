# POI Provenance Register — W4-02

Status: READY-PREP
Owner: M02
Updated: 2026-12-02

## 1. Purpose

Track the origin, evidence, usage rights, freshness, and verification
status of POI candidates in the Da Nang–Hoi An MVP scope.

This is an audit register, not an approved database schema or seed file.

## 2. Research candidates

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

Candidate source pages have been identified and inspected for relevance.
No field-level verification or usage-rights assessment has been completed.

Status: READY-PREP.
No operational POI dataset readiness is claimed.

## 8. Preliminary source landscape

The following sources are research candidates only.
No provider has been selected or approved for production use.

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
