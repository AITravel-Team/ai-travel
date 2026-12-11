# M01 Discovery — Issue #35

FR-001 / US-001 / AC-001..003. HomeScreen, ExploreScreen and
DestinationDetailScreen use the merged DS3 semantic theme and existing shared UI.
Figma: https://www.figma.com/design/IffevFvfisugbKOirCFs3U
Nodes: Home 306:284; Explore 306:329; Detail 307:217.

## Integration handoff

M09 route wrappers should pass `DiscoveryCatalogState` (loading/error/ready),
`onRetry`, destination selection and navigation callbacks. This is a feature-local
presentation model, not an approved API contract. Keep one supplied catalog for
list and detail. Invalid, missing or duplicate IDs show recovery, never another POI.
The Planner callback opens the existing planner without adding/replacing a POI.
Screens default to the existing BottomNavigation; the optional navigation slot is
for composition/tests. Product routes are intentionally unchanged in this Issue slice.

Search is hidden unless a reviewed external search capability is supplied. Region/category browsing is feature-local over the supplied list; no new backend behavior is introduced. Unknown prices/hours
stay unknown; pending price units are not formatted as VND or free admission.
Images have named fallback and expandable attribution (see assets/README.md).

## Verification

From apps/mobile:

```powershell
node --experimental-strip-types --test src/features/discovery/__tests__/*.test.mjs
pnpm typecheck
```

Component tests use a Node host adapter, not a native renderer. A separate local
React Native Web SSR render was inspected at widths 390 and 320: images loaded,
no horizontal document overflow. This does not establish native accessibility,
Dynamic Type, focus clipping, full navigation or API integration PASS.

## Remaining dependencies

- M05 #39 / PR #54 merged: screens consume shared DS3 components and typography
  provider. Home uses existing primary
  button because no lime CTA runtime variant is approved. Detail back uses the
  existing secondary button. No new shared variant is invented here.
- Local backup branch 04/12/2026: routes are wired and BrandFontProvider loads bundled licensed DS3 faces; these changes are not pushed. Catalog remains an explicit mock source. Reviewed Catalog API is still pending.
- M02/M03: release catalog, provenance, price units and reviewed contracts.
- M10: device QA, navigation/retry/offline checks after integration.

Issue #35 is partial, not closed. No runtime or release readiness is claimed.
The preview entry under __tests__ is a local review harness, not a product route.


## Local integration evidence — 04/12/2026

Branch feat/week4-backup-completion-20261204, base main 9054cd5. Web export and hydrated Chrome click-through passed: Home → Explore → Detail → Planner → mock generation → Timeline → edit/check/confirm → manual save → reload/reopen. Hard-conflict confirm is disabled; cancel/continue/discard and unknown destination recovery tested. Eight routes checked at 320px without document horizontal overflow. All four DS3 font faces loaded in web; no pageerrors in tested flows. These are web results, not native/API/AI acceptance. Native, production dataset, required real-data checks and release gates remain pending.


## Research content preview — 05/12/2026

Explore and Destination Detail can display the 42 research candidates (21 Da Nang, 21 Hoi An), with 84 original Vietnamese introduction paragraphs and 8 sourced Commons photos. The feature-local adapter preserves unknown scheduling fields and does not attach a published catalog snapshot. Source facts are informational, not live opening status or validated AI inputs. Official dataset publication still requires M02 review.

When no Catalog API URL is configured, these two routes use this explicit research preview. With a configured URL they retain the API response/error behavior; research content does not mask API failure. Home retains its existing fixture baseline; its three destination IDs resolve through feature-local aliases.

Local region/category controls operate on the supplied list. Detail includes introduction, known address/source facts, unknown-field messages, source and photo license links. No location permission, rating, weather, booking or POI insertion was added.

Verification: mobile typecheck PASS, 192/192 mobile tests PASS, Expo web/Android/iOS export PASS. Export is not native device QA. Actual Chrome screenshots at 390px were reviewed independently for visual and technical issues; photo attribution was corrected to match displayed remote photos. Native accessibility and device interaction QA remain NOT RUN. Screenshots are local QA artifacts, not publication evidence.

Chrome 320px click-through: 42 total entries, Hoi An filter 21, Hoi An + food 3; no document horizontal overflow on Explore or no-photo Detail; invalid ID shows recovery; no pageerrors in this run.


## Premium Explore refinement — 05/12/2026

Scope: Explore only (FR-001 / US-001; latest PO task supplied in chat). Reuses DiscoveryFrame, DiscoveryMedia, DiscoveryTile, TextField, ActionButton, TextAction and existing status components. Added exploreModel/exploreStyles, local category line icons and focused model/component tests. DS3 identity and Detail/Planner business rules retained.

Discovery mode: featured destination pager, actual-category grid, three-photo heritage composition when enough matching photos exist, nature horizontal section only with sufficient photos, local themed collections, existing Planner link and eight-at-a-time destination list. Search/filter mode hides editorial sections and prioritizes results; search is local, case/diacritic-insensitive over the supplied catalog. Pagination is local, not an API pagination claim. Counts come from the supplied list. No GPS/events/live opening state was invented. Category icons are authored project-local line assets, not an installed Lucide library.

Data audit: user export contains 643 OSM Point features, 516 named in default/vi/en, 33 identity matches with current research42. Raw copy/checksum/coverage are under data/poi/sources/2026-12-04-user-export. These raw candidates are NOT silently added to the published catalog or AI whitelist. No MySQL/schema changes.

QA: 198 mobile tests PASS and typecheck PASS. Chrome390 screenshot review found oversized header, metric-like category cards and repetitive heritage imagery; refinements reduced header, moved detailed disclosure to footer, introduced category icons and diversified photo subjects. Actual320 browser run: search, combined filters (HoiAn21, HoiAn+food3), empty/reset, all42 local pagination, exact destination route and Planner route PASS; no document horizontal overflow or pageerrors. Photo loading checked via natural image dimensions. Native Android/iOS interaction, screen reader and Dynamic Type NOT RUN. Screenshot artifacts remain outside repository in local TEMP/ai-travel-discovery-qa.


## UI refinement review — 2026-12-05

Home: separated CTA from photograph and clarified planning intent. Explore: retained restored editorial/list composition, added real local accent-insensitive search, semantic filter borders and compact source disclosure. Detail: refined image proportion; original sourced text and unknown facts retained. Existing shared components reused. No Planner policy, API, DB, fixture facts or Figma modified.

Reviewed approved Figma Home306:284 screenshot; screenshot freshness actual MCP render. Source references: Airbnb discovery/search (https://www.airbnb.com/help/article/252), Wanderlog (https://wanderlog.com/) for discovery-to-planning separation, not feature import. Before/after screenshots local TEMP/ai-travel-ui-refinement. Typecheck PASS;199tests PASS before final border-only refinement. Actual320Chrome: accentless search cho con yields one exact POI, Detail and Planner navigation PASS, no horizontal overflow or pageerrors. Native/accessibility/device QA NOT RUN. This is scoped UI refinement, not full35screen redesign or full app acceptance. Figma sync awaits PO approval.
