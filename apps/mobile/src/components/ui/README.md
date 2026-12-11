# Runtime visual update — R2, 07/12/2026

Yêu cầu hiện tại dùng Heritage Editorial R2. Xem [handoff](../../../../../../docs/design/heritage-editorial-r2.md). `HeritagePage` dành cho màn editorial, `HeritageLayout` thay shell `PrototypeLayout` cho màn thao tác; semantic API của component giữ tương thích. Feedback inline còn nhãn và severity; DayHeader/DiffRow/TimelineCard dùng cấu trúc mở. Theme runtime và Cormorant Garamond thay màu/font DS3 trong app local, không ghi đè Figma DS chính thức.

Các ghi chú DS3 bên dưới là lịch sử handoff, không phải thông số màu/font hiện hành.

# M05 — Shared components DS3 (local handoff)

Refs Issue #39; DS3 visual source: `docs/design/design-system.md#design-system-v30`.
Figma library: https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=307-339
Baseline: main `9b98d2b` (includes theme PR #52). No source outside the M05 allowlist is changed.

## Ready for consumer review

- Existing imports and ActionButton `label/busy/disabled/variant/onPress/accessibilityLabel` remain compatible. No accent runtime variant added.
- Button: DS3 primary/secondary/outline/danger, spinner plus label, disabled/busy callback guards, reentrant activation guard, white focus gap and navy ring. A consumer must set busy while asynchronous work is pending; the component does not infer API completion.
- TextField/DateControl/NumberControl: controlled input; DS3 default/error/disabled/focus, errors in text, focus border inside the field (no width change), reflow and refs preserved. No automatic trim/normalization.
- ChoiceControl/DayTabs: controlled radio/tab selection, disabled handling, focus and selected semantics.
- FeedbackBanner/LoadingIndicator: consistent DS3 surfaces, explicit messages; unknown is purple/dashed, never success. Recovery only invokes the callback supplied by the consumer.
- TimelineCard/DayHeader/DiffRow/TravelMedia/DestinationCard/DestinationHero: DS3 typography/colors/shapes. Day marker uses Lime; time can wrap independently of the main content.
- BottomNavigationView: controlled presentation for the same five tabs. BottomNavigation retains existing router/provider integration and visibility guards; route ownership remains M09. Insets remain with the existing safe-area layout, not fixed Figma status/nav heights.
- AcknowledgmentRow: controlled checkbox presentation only. It does not store acknowledgment, approve a proposal, confirm a draft, or bypass guards.
- IconButton, shared FocusRing and existing Screen/PrototypeLayout use the same DS3 foundations.

## Tokens and fonts — M04/M09 handoff

All new component styles read `semanticTheme` directly. Its md=12/lg=16 is intentional; do not swap to legacy `theme.spacing` with the same key names. Existing feature screens can keep legacy theme imports until their migration.

Component typography defaults to system fonts with DS3 metrics. It never requests an unloaded custom font and does not spread `fontFamilyFallback` into a native style.

M09 can wrap consumers with `ComponentFontProvider` AFTER its loader succeeds:

```tsx
<ComponentFontProvider fonts={fontsLoaded ? {
  displaySemiBold: registeredOutfit600,
  bodyRegular: registeredJakarta400,
  bodySemiBold: registeredJakarta600,
  bodyBold: registeredJakarta700,
} : undefined}>
  {children}
</ComponentFontProvider>
```

Names above are variables supplied by the loader, not new prescribed registration names. Static face names encode weight; the provider prevents synthetic weight variants. Font files/license/loading and Vietnamese device rendering remain M04/M09/M10 integration work.

Secondary uses DS3 white surface, navy text and control border from Figma gallery. Pressed uses the existing selected surface. Media uses radius.media; reading surfaces use radius.readingSurface. No palette/radius/token changes were made in M04's theme file.

## Verification (03/12/2026)

- Node 24: 13 component-contract tests PASS. Tests execute the real TSX components using React SSR plus a lightweight RN host adapter. They exercise event callbacks and controlled props; they are NOT native rendering/accessibility tests.
- Existing mobile suite: run with the command below; final counts reported at handoff.
- React Native Web SSR gallery rendered and inspected at 390px and 320px: no horizontal page overflow, all 10 default/selected navigation icon assets load. System font fallback only. The preview tests real component output but has no hydrated browser interaction.
- Expo full-app web smoke: BLOCKED by an entry.bundle resolution error in the isolated dependency-junction environment. No source/Metro configuration was changed to hide this problem.
- Native iOS/Android, VoiceOver/TalkBack, Dynamic Type 200%, actual safe-area/keyboard, native focus clipping: NOT RUN. SSR screenshots are not native PASS.
- Static UI validator: no errors; heuristic state-coverage warnings remain (a single display component does not own every screen state). Existing DestinationHero fixed image geometry is not a touch target or text height.

```powershell
# From apps/mobile (Node >=24 <25; install the existing lockfile normally on the consumer machine)
node --test tests/components/components.test.mjs
node --experimental-strip-types --test tests/storage/*.test.mjs tests/itinerary/*.test.mjs tests/integration/*.test.mjs src/features/trip-input/__tests__/*.test.mjs src/features/generation/__tests__/*.test.mjs tests/components/*.test.mjs
pnpm typecheck
```

`test:week2` does not discover tests/components yet. This handoff gives the explicit command; editing package scripts is outside M05's current file allowlist.

## Still pending before Issue #39 acceptance

- M04/M09 font assets/license/registration and loaded-font integration.
- M01/M06/M07 screen migration and real consumer/demo evidence; components update existing imports but do not redesign the screens.
- M03/M09 official acknowledgment lifecycle/identity/contract. Existing confirmation gate behavior is preserved; do not treat the presentation checkbox as the completed soft-ack guard.
- M10 native focus/reflow/screen-reader/safe-area verification, including error/busy/unknown states.

No Issue, AC or release gate is marked complete. Publication requires separate PO authorization; this handoff does not authorize merge.
