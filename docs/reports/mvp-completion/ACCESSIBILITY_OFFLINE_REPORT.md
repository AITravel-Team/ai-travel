---
artifact: accessibility-offline-report
title: "AI Travel — Phase 5 Accessibility & Offline Verification Report (b5d9301)"
date: 2026-12-18
baseline_commit: b5d930119ec335a7a17a84a1937e275457509dd7
status: PARTIAL_EMULATOR_PASS_PENDING_HUMAN_TALKBACK
---

# Accessibility & Offline Verification Report (`b5d9301`)

## 1. Accessibility Fixes Delivered & Verified (`b5d9301`)

- **`QA-APK-OBS-02` (Status Bar contrast):** Updated [`apps/mobile/src/app/_layout.tsx`](../../../apps/mobile/src/app/_layout.tsx) to configure `<StatusBar style="dark" />` across all MASTER V5 light (`#FAF7F0`) screens. Visual inspection of `03-explore-pref-heritage.png`, `12-planner-step1-docked.png`, `29-gen-poll-0.png`, `37-timeline-confirmed.png`, and `44-offline-cold-saved.png` confirms dark system icons/time clearly legible against `#FAF7F0`.
- **`QA-APK-OBS-01` (Above-the-fold CTA / IME Ergonomics):** Updated [`apps/mobile/src/features/trip-input/HeritagePlannerScreen.tsx`](../../../apps/mobile/src/features/trip-input/HeritagePlannerScreen.tsx) to place the `"Tiếp tục"` CTA and helper/error summary inside `HeritagePage`'s docked `actions` slot (`bounds=[53,2020][1028,2146]` on `1080×2400` without scrolling).
- **Automated accessibility & IME unit suites:** Covered inside `114/114` component tests & `328/328` `test:week4` (`AC-017` non-color field errors attached to accessible names, `AC-111` 5-tab reflow/targets, keyboard focus scrolling obscured controls above IME).
- **Dynamic font scaling on `Pixel_8a_QA` Release APK (`b5d9301`):**
  - `font_scale=1.5`: rendered without truncation crash (`FONT_SCALE_1.5_RENDERED: true`).
  - `font_scale=2.0`: rendered without crash (`FONT_SCALE_2.0_RENDERED: true`), `font_scale` restored cleanly to `1.0` after check.
- **TalkBack limitation (`BLOCKED` on automated/human gate):** `TalkBackService` bound on emulator during automated inspection, but deterministic human audible focus-order listening across all screens (`M10` manual QA requirement) and physical-device verification are **not** replaced by UIAutomator tree dumps. Gate `G6` retains this as an explicit open human sign-off item.

## 2. Offline Cold-Start & Network Recovery (`b5d9301` Release APK)

| Check | Procedure Executed on `Pixel_8a_QA` Release APK | Observed Result | Status |
| --- | --- | --- | --- |
| Offline Cold-Start (`TC-W4-084`) | Save & rename Gemini trip `DaNang_HoiAn_QA` (`Phố cổ Hội An_QA`), run `am force-stop`, `adb reverse --remove-all`, `svc wifi disable`, `svc data disable`, cold-launch `MainActivity` | Home shows `"Chưa tải được địa điểm"` + `"Thử lại"`; Trips tab loads `"DaNang_HoiAn_QA"` + `"Đề xuất bởi Gemini"`; Timeline renders `"Phố cổ Hội An_QA"` offline (`OFFLINE_SAVED_TRIP_PRESERVED: true`, `OFFLINE_TIMELINE_READABLE: true`) | **PASS** |
| Honest AI Offline Boundary (`AC-085`) | Network disabled; no silent mock fallback | Home catalog requests do not degrade silently into `"Dữ liệu mẫu"`; AI Planner does not claim offline AI generation | **PASS** |
| Reconnect Recovery (`AC-086`) | Re-enable Wi-Fi + Data + `adb reverse tcp:3000 tcp:3009`; navigate to Home; tap `"Thử lại"` | Live `71`-POI catalog reloads cleanly (`ONLINE_RECOVERY_LIVE: true`) without overwriting locally saved trip | **PASS** |
| Storage Corruption / 0.1 / Write-Fail Boundary | `pnpm --filter @ai-travel/mobile test:storage` (`b5d9301`) | `35/35 PASS` (`0` fail); note `run-as` DB fault injection requires debuggable APK profile (`155a455` `inspection` APK verified previously) | **PARTIAL** |

## 3. Exact Next Action

- M10 performs human audible TalkBack walkthrough (`Home` → `Explore` → `Detail` → `Planner` → `Proposal` → `Draft Editor` → `Review` → `Timeline` → `Saved` → `Map` → `Personal`) on physical Android/iOS hardware to close the remaining `G6` accessibility gate.
