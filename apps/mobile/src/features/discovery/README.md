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

Search is hidden unless a reviewed external search capability is supplied. No local
search/filter policy or new backend behavior is introduced. Unknown prices/hours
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
- M09: route integration, font loading (system fallback remains), Catalog API.
- M02/M03: release catalog, provenance, price units and reviewed contracts.
- M10: device QA, navigation/retry/offline checks after integration.

Issue #35 is partial, not closed. No runtime or release readiness is claimed.
The preview entry under __tests__ is a local review harness, not a product route.
