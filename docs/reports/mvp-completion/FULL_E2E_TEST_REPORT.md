---
artifact: full-e2e-test-report
title: "AI Travel — Full End-to-End Integration Test Report (b5d9301 & b819a70 Release APK)"
date: 2026-12-18
baseline_commit: b819a70734a78821e73a06c3669792c02636f47b
status: PASS_EMULATOR_WITH_PHYSICAL_DEVICE_LIMITATION
---

# Full End-to-End Integration Test Report (`b5d9301` & `b819a70` Release APK)

## 1. Build & Device Under Test

- **Source commit:** `b5d930119ec335a7a17a84a1937e275457509dd7` (`feat/mvp-final-completion` on `origin/main` `29c5338`)
- **Build artifact (isolated QA directory, gitignored):** `D:\qa\apps\mobile\android\app\build\outputs\apk\release\app-release.apk`
- **Package ID:** `com.aitravel.qa.standalone` (Release APK)
- **APK Size / SHA-256:** `106,329,414` bytes / `688AF14351780E201F6FE07EAEA7C079DA4D095037D45C8401E27A4C9A572FC6`
- **Live Backend Bridge:** `adb reverse tcp:3000 tcp:3009` -> live `@ai-travel/api` `b5d9301` serving `Catalog71 v2` (`AI_SAMPLE_FALLBACK_ENABLED=false`) + live `gemini-3.5-flash-lite`
- **Target Virtual Device:** `Pixel_8a_QA` (`emulator-5554`, `1080×2400`, AVD on `D:\ai-travel-qa-avd`)
- **Web Export Check:** `npx expo export --platform web` exited `0` (`1042` modules, `15` web bundles, `120` assets).
- **Physical Android / iOS hardware:** **NOT_TESTED** (unavailable in environment; emulator QA is not claimed as physical-device sign-off).

## 2. E2E Flow Verification Results (Live Release APK)

| Flow | Scenario / Assertion Verified | Observed Evidence (`b5d9301` APK) | Status |
| --- | --- | --- | --- |
| Flow 1 — Home & Explore + `FEAT-04` | Home live catalog (`71` POIs), tab switch to Explore without redundant refetch (`EXPLORE_CACHE_NO_LOADING: true`), empty preferences unpersonalized (`AC008_EMPTY_PREFS_NO_PERSONALIZED_CLAIM: true`), preference `"Văn hóa & di sản"` grounded card (`"Địa điểm phù hợp với sở thích"`, `"Khớp sở thích: Văn hóa & di sản"` -> `AC007`), clear preference (`AC008_CLEAR_PREF_OK: true`), scarce coverage notice on `Hội An` + `Di sản văn hóa` + `Biển & thiên nhiên` (`AC009_INSUFFICIENT_OR_EMPTY_SHOWN: true`), open `Detail` with provenance (`DETAIL_HAS_ATTRIBUTION: true`) | Verified via UIAutomator & PNG visual captures | **PASS** |
| Flow 2 — AI Planner (`VI-1`, Real Gemini) | Step 1 docked CTA visible above fold (`[53,2020][1028,2146]`, fixes `QA-APK-OBS-01`), dark status bar contrast (`QA-APK-OBS-02`), Step 2 no legacy per-person basis toggle (`NO_LEGACY_BASIS_SWITCH: true`), Step 3 live Gemini generation (`GEMINI_SETTLED_AT_2s` / `4s`), `"Đề xuất bởi Gemini"` chip shown (`VI1_GEMINI_ORIGIN_SHOWN: true`), ack checkbox required before Accept (`VI1_ACCEPT_DISABLED_BEFORE_ACK: true`), Timeline loaded (`TIMELINE_LOADED: true`) | Verified on live `3009` API + Gemini | **PASS** |
| Flow 3 — Draft Editing, Validation Block & Atomic Confirm (`VI-2`) | Shorten Activity 1 to `08:05` (`< 150m` required) -> Hard conflict `"! Có xung đột thời gian"` & `"Xác nhận đang bị chặn"` (`VI2_HARD_CONFLICT_BLOCKS_CONFIRM: true`); tap `"Sửa tiếp, giữ bản nháp"` preserving edits (`VI2_CONTINUE_EDIT_KEPT_DRAFT: true`); rename Act 1 to `Phố cổ Hội An_QA` & restore end time -> check review requires explicit soft-warning ack (`VI2_CONFIRM_BLOCKED_BEFORE_ACK: true` -> `VI2_CONFIRM_ENABLED_AFTER_ACK: true`) -> atomic confirm persists `_QA` on Timeline (`VI2_EDITED_NAME_PERSISTED: true`) -> manual Save (`VI2_SAVED_OK: true`) | Verified end-to-end on APK | **PASS** |
| Flow 4 — Saved Trips (`AC-089`, `AC-092`), Offline Cold-Start & Recovery | Active opened trip protected against delete (`AC092_ACTIVE_PROTECTED: true`), Rename to `DaNang_HoiAn_QA` (`AC089_RENAMED_OK: true`), `am force-stop` + `adb reverse --remove-all` + Wi-Fi/Data off -> cold launch shows `"Chưa tải được địa điểm"` + `"Thử lại"` on Home (`OFFLINE_HOME_ERR_VISIBLE: true`), Saved List & Timeline open offline intact (`OFFLINE_SAVED_TRIP_PRESERVED: true`, `OFFLINE_TIMELINE_READABLE: true`), reconnect + `"Thử lại"` recovers live catalog without overwriting local trip (`ONLINE_RECOVERY_LIVE: true`) | Verified on APK | **PASS** |
| Flow 5 — Embedded Map, Utilities & GPS Fallback | Map renders `71` POIs + clusters (`71 địa điểm · 71 điểm trên bản đồ`) with `© OpenStreetMap contributors`, Tiện ích tab renders hospital/police/pharmacy set (`MAP_UTILITIES_VISIBLE: true`), GPS permission prompt + bounded timeout fallback displays `"Lấy vị trí quá lâu. Hãy thử lại; danh sách địa điểm vẫn dùng được."` without crash or `(0, 0)` marker fabrication | GPS settled fix timed out under emulator provider (`MAP_GPS_SETTLED_COORDS: false`); fallback verified cleanly | **PARTIAL** |
| Runtime Stability | Logcat check for `AndroidRuntime:E` / `ReactNativeJS:E` fatal exceptions across E2E flows | `CRASH_LOG_EMPTY: true` | **PASS** |

## 3. Native Storage Faults & Historical Comparison

- On release APK (`com.aitravel.qa.standalone`), Android enforces `run-as: package not debuggable` so direct SQLite `0.1` / corrupt JSON injection cannot be scripted via `adb shell run-as` against the release binary.
- All `35/35` automated storage unit tests (`tripStorageCore.ts`, `0.1` schema rejection, mixed valid/invalid recovery, concurrent saves, write-fault rollback, `AC-089/092`) pass on `b5d9301` ([`FULL_REGRESSION_REPORT.md`](FULL_REGRESSION_REPORT.md)), and isolated debuggable `inspection` APK checks on `155a455` (`sha=C079A889...`) previously verified corrupted JSON / write fault preservation on-device. If M06 requires re-probing debuggable SQLite faults on `b5d9301`, build a debuggable `qaInspection` APK variant cleanly on `D:\qa`.

## 4. Limitations & Open Hardware Gaps

- **No physical Android device or iPhone** was available (`NOT_TESTED`); emulator verification covers `1080×2400` API 36 emulator behavior only.
- **Map external routing app handoff (`AC-MAP-019`)** & **emulator GPS live stream fix (`MAP_GPS_SETTLED_COORDS`)**: emulator without Play Services FusedLocation stream timed out into the approved retry/list-usable state (`AC-MAP-037`). External Google Maps / OS app launch requires real hardware validation.
- **External routing / physical hardware:** See [`OWNER_AND_HARDWARE_CHECKLIST.md`](OWNER_AND_HARDWARE_CHECKLIST.md) §4 before closing Gate `G6`.

## 5. Delta P2 Release APK E2E (`b819a70` — `FEAT-05` & `FEAT-16`)

Sau khi hợp nhất `PR #79` (`feat/p2-price-filter`, `4834b8f`) và `PR #80` (`feat/p2-poi-replace`, `b819a70`) vào `main`, đã build lại **standalone Release APK mới** trên `D:\qa` và chạy kiểm thử E2E trực tiếp trên `Pixel_8a_QA` (`emulator-5554`) kết nối backend API thật cổng `3009` (`AI_SAMPLE_FALLBACK_ENABLED=false`, Gemini thật):

- **APK `b819a70`:** `D:\qa\apps\mobile\android\app\build\outputs\apk\release\app-release.apk` (`106,345,398` bytes, SHA-256 `31DAAADD83F1316C37407AB142B25E602957380EABA9C13E1400189E5CCE118E`).
- **`FEAT-05` (Explore Price Filter + Map Sync — `AC-010..012`):**
  - Explore hiển thị đủ các chip lọc giá theo người (`Tất cả giá`, `0 đ / Miễn phí`, `≤ 150.000 đ/người`, `> 150.000 đ/người`, `Chưa rõ giá / đơn vị` — `FEAT05_CHIPS_VISIBLE: true`).
  - Chọn `0 đ / Miễn phí` và `≤ 150.000 đ/người` hiển thị cảnh báo phân biệt giá vé/người với tổng ngân sách và tách các POI chưa rõ giá thay vì coi là `0 đ` (`AC010_AC011_FREE_NOTICE: true`, `AC010_UNDER_150K_ACTIVE: true`).
  - Chọn `Chưa rõ giá / đơn vị` xác nhận thông báo `không coi là 0 đ` (`AC011_AC012_UNKNOWN_FILTER: true`).
  - Nhấn `Xem trên bản đồ` giữ đồng bộ filter giá giữa Explore và Map (`FEAT05_MAP_SYNCED_OK: true`).
- **`FEAT-16` (Draft 1:1 POI Replacement — `AC-074..076`):**
  - Planner `VI-1` gọi Gemini thật settle thành công (`VI1_GEMINI_SETTLED: true`) -> mở Draft Editor (`Phố cổ Hội An`) thấy nút `Đổi địa điểm` (`FEAT16_REPLACE_BTN_VISIBLE: true`).
  - Mở modal `Chọn địa điểm thay thế (1:1)` hiển thị catalog thật kèm giá, thời lượng, giờ mở cửa (`FEAT16_MODAL_OPENED: true`), chọn `Ngũ Hành Sơn (catalog150-004)` -> cập nhật 1:1 trong draft (`FEAT16_ACT1_UPDATED_IN_DRAFT: Ngũ Hành Sơn CHANGED: true`) và bật `Kiểm tra & xem lại` (`FEAT16_CHECK_ENABLED: true`).
  - Màn `Xem lại thay đổi` (`SC05`) hiển thị diff `Hoạt động 1 · Địa điểm (1:1)` (`Phố cổ Hội An (catalog150-001)` -> `Ngũ Hành Sơn (catalog150-004)`) và `Tác động dự toán sau thay đổi: 640.000 – 1.190.000 VND` (`FEAT16_SC05_1TO1_DIFF: true`, `FEAT16_SC05_COST_IMPACT: true`).
  - Chặn `Xác nhận` trước khi ack (`FEAT16_SC05_BLOCKED_BEFORE_ACK: true`), sau ack cho phép Confirm (`FEAT16_CONFIRM_ENABLED_AFTER_ACK: true`), Timeline cập nhật `Ngũ Hành Sơn` (`FEAT16_TIMELINE_SHOWS_REPLACED_POI: true`), lưu thành công (`SAVED_OK: true`).
- **Offline Cold-Start & Stability trên `b819a70`:** Đổi tên thành `DaNang_P2_QA` (`RENAMED_OK: true`), `ACTIVE_PROTECTED: true`, tắt Wi-Fi/Data + gỡ `adb reverse` + `force-stop` -> mở lạnh vẫn giữ nguyên `DaNang_P2_QA` và `Ngũ Hành Sơn` (`OFFLINE_HOME_ERR: true`, `OFFLINE_SAVED_PRESERVED: true`, `OFFLINE_REPLACED_POI_PRESERVED: true`), bật lại mạng phục hồi Home (`ONLINE_RECOVERY_LIVE: true`), `CRASH_LOG_EMPTY: true`.
