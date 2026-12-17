---
artifact: phase-04-report
phase: 4
title: "Phase 4 — Native APK, Offline & Accessibility QA"
date: 2026-12-17
source_commit: fdeb424887e9cb290a1bb64604a0a3e03a594a35
qa_worktree: D:\qa
status: completed_with_blockers
---

# Phase 4 Report — Native APK, Offline & Accessibility QA

## 1. Executive Summary

Phase 4 đã build **standalone Android Release APK** (`com.aitravel.qa.standalone`) từ build tích hợp Phase 2 (`fdeb424`, gồm MASTER V5 UI + các bản vá MVP), cài đặt và chạy kiểm thử trực tiếp trên Android Emulator (`emulator-5554`, `adb`) kết nối với backend API thật (`AI_SAMPLE_FALLBACK_ENABLED=false`) và Gemini thật (`gemini-3.5-flash-lite`). Không dùng Expo Go hay browser test thay thế cho kiểm thử APK.

- **Khởi động & MASTER V5:** Cold launch `4,940 ms`, `0` lỗi crash trong `logcat` (`AndroidRuntime` / `ReactNative` / `ReactNativeJS`), tải đủ **71 POI thật** và không refetch dư khi chuyển tab (`EXPLORE_LOADING_SHOWN_ON_TAB_SWITCH: false`).
- **Luồng lõi E2E (`VI-1`, `VI-2`, `AC-089/092`):** Chạy trọn vẹn từ nhập liệu 3 bước → gọi Gemini thật (`GEMINI_SETTLED_AT_2.5s`, `"Đề xuất bởi Gemini"`, `350.000 – 920.000 VND`) → bắt buộc ack cảnh báo → Timeline → Draft Editor sửa giờ `08:45`→`09:00` → `/v1/itineraries/checks` → xác nhận atomic → lưu thiết bị (`"✓ Đã lưu trên thiết bị"`) → rename/bảo vệ xóa chuyến đang mở/xóa chuyến không active.
- **Offline Cold-Start (`TC-W4-084–086`):** Force-stop + gỡ `adb reverse` + tắt Wi-Fi/Mobile Data → mở lạnh APK vẫn giữ nguyên chuyến đã lưu (`"Da"`, `"Đề xuất bởi Gemini"`, `09:00` Timeline) và phục hồi Home catalog khi bật lại mạng + `"Thử lại"`.
- **Các điểm còn `BLOCKED` / `PARTIAL`:** Bơm fixture storage `0.1`/corruption trực tiếp vào sandbox Android bị chặn trên Release APK non-debuggable (`run-as: package not debuggable: com.aitravel.qa.standalone`, đã kiểm chứng logic ở Node `tripStorage.test.mjs`); kiểm thử TalkBack toàn màn hình (`uiautomator` dump treo khi TalkBack bật) và thiết bị vật lý (iPhone / Android vật lý) chưa thực hiện được do giới hạn môi trường/thiết bị.

---

## 2. Môi trường & Thông số Bản build APK (`P4.01` – `P4.02`)

| Thông số | Giá trị quan sát thực tế |
| --- | --- |
| **Source Commit / Branch** | `fdeb424887e9cb290a1bb64604a0a3e03a594a35` (`fix/week4-native-qa` tại `D:\qa`, tách từ `fix/week4-data-backend`) |
| **Application ID / Variant** | `com.aitravel.qa.standalone` (`release`, ABI `arm64-v8a`, `x86_64`) |
| **Đường dẫn APK (local QA build)** | `D:\qa\apps\mobile\android\app\build\outputs\apk\release\app-release.apk` *(gitignored)* |
| **Dung lượng APK** | `67,275,686` bytes (~`64.16 MB`) |
| **SHA-256** | `4FCCEDD166CCB48ACDF7F7A3D01553132DD0CC4E7D3047C569AC325153107CEF` |
| **Cấu hình mạng QA** | `EXPO_PUBLIC_API_URL=http://localhost:3000` qua `adb reverse tcp:3000 tcp:3009` + `qa_network_security_config.xml` |
| **Backend cấu hình chạy kèm** | `D:\ai-travel-wt\data-backend\apps\api` (port `3009`), `Catalog71 v2`, `AI_SAMPLE_FALLBACK_ENABLED=false`, Gemini thật *(đã dừng sạch daemon API/MySQL tạm sau khi test xong)* |
| **Thiết bị kiểm thử** | `emulator-5554` (`1080×2400`, Android Emulator); không có iPhone hoặc thiết bị Android vật lý gắn qua ADB |
| **Quét secret trong APK config** | Không nhúng `GEMINI_API_KEY` hay credentials MySQL vào APK (`EXPO_PUBLIC_API_URL` only) |

---

## 3. Ma trận Kết quả Kiểm thử Trên APK Thực tế (`P4.03` – `P4.10`)

| Hạng mục | Kịch bản / Điều kiện kiểm | Kết quả | Bằng chứng quan sát |
| --- | --- | :---: | --- |
| **`P4.03` Install & Launch** | `adb install`, cold launch, `logcat` monitor, font & MASTER V5 | **PASS** | Cold start `4,940 ms`; `0` `AndroidRuntime`/`ReactNativeJS` error; `71` POI thật hiển thị đúng font/layout |
| **Catalog Tab Cache** | Home → Explore | **PASS** | `EXPLORE_LOADING_SHOWN_ON_TAB_SWITCH: false` (không gọi lại `/v1/catalog` dư) |
| **`P4.04` VI-1 Real Gemini E2E** | Step 1 → Step 2 → Step 3 (`Xe máy`) → Gemini → Ack → Timeline → Save | **PASS** | `HAS_LEGACY_BASIS_TOGGLE: false`; `GEMINI_SETTLED_AT_2.5s`; `"Đề xuất bởi Gemini"`; `350.000 – 920.000 VND`; bắt buộc Ack trước khi vào Timeline; `"✓ Đã lưu trên thiết bị"` |
| **`P4.04` VI-2 Draft & Check** | Mở Draft Editor → sửa Act 1 `08:45`→`09:00` → `/v1/itineraries/checks` → Review → Confirm | **PASS** | Nút confirm bị chặn trước khi tích `"Tôi đã đọc và chấp nhận cảnh báo"`; sau ack cập nhật đúng `09:00` lên Timeline |
| **`P4.04` AC-089 / AC-092** | Rename chuyến đã lưu, bảo vệ xóa chuyến active, xóa chuyến inactive | **PASS** *(có note ADB)* | Rename lưu bền qua restart (lưu ý `adb shell input text` cắt ở dấu cách đầu tiên nên test ghi `"Da"`, đã xác nhận logic tên đầy đủ trong `tripStorage.test.mjs`); chuyến đang mở báo `"Chuyến đang mở được bảo vệ"`; xóa chuyến inactive → `DELETE_EMPTY_STATE: true` |
| **`P4.05` Offline Cold-Start (`TC-W4-084–086`)** | `am force-stop` + `adb reverse --remove-all` + tắt Wi-Fi/Data → mở lạnh APK → mở chuyến & phục hồi online | **PASS** *(có note platform)* | Home báo lỗi tải & nút `"Thử lại"`; tab `Chuyến đi` vẫn giữ `"Da"` (`Đề xuất bởi Gemini`), Timeline mở offline hiển thị `09:00` (`OFFLINE_TIMELINE_OPENED: true`); bật lại mạng + `"Thử lại"` → `HOME_RECOVERED_LIVE: true`. *(Ghi chú: `useOfflineStatus.ts` chỉ áp dụng web banner, trên native trả `false` theo thiết kế hiện tại)* |
| **`P4.06` Native Storage 0.1 Migration & Faults** | Kiểm tra sandbox SQLite `RKStorage` qua `adb shell run-as` | **BLOCKED (APK) / PASS (Node)** | `adb shell run-as com.aitravel.qa.standalone ls` trả `run-as: package not debuggable: com.aitravel.qa.standalone`; `0.1`→`0.2` migration và read/write fault đã pass trong `apps/mobile/tests/storage/tripStorage.test.mjs`, chưa bơm trực tiếp trên Release APK |
| **`P4.07` Accessibility** | Scan node labels & bounds trên 6 màn hình, `font_scale=2.0`, Keyboard/IME `QA-W4-OBS-02`, TalkBack | **PARTIAL** | `76/76` interactive nodes có accessibility label; `0` control `<44dp` trong vùng nhìn (trừ `2` nút bị cắt ở mép cuộn); `font_scale=2.0` không vỡ/chồng chữ; phát hiện nhẹ ở `1080×2400`: CTA bước 1 bị khuất dưới bottom nav trước khi cuộn và icon status bar trắng trên nền `#FAF7F0`; `TalkBackService` bật được hộp thoại xác nhận nhưng `uiautomator` focus dump treo khi TalkBack chạy (chưa kiểm nghe thực tế) |
| **`P4.08` Map & GPS** | Render map 71 POI, cấp quyền GPS, từ chối quyền GPS, bản đồ khi offline | **PASS** | `71/71` POI; GPS granted → `"Vị trí lúc 14:47:42 · sai số khoảng 100 m"`; GPS denied → hiển thị fallback + `"Mở cài đặt vị trí"`; `OFFLINE_MAP_ALIVE: true` |
| **`P4.09` Device Matrix** | Android emulator, Android physical, iPhone | **PARTIAL / BLOCKED** | Chỉ có `emulator-5554` (`1080×2400`); Android vật lý & iPhone chưa có thiết bị kiểm thử (`NOT_RUN`) |
| **`P4.10` Historical W4-002 Gaps** | Đối soát `42` lịch sử vs `17` raw JSON trên `main` | **DONE (Rerun Scope Verified)** | Chấp nhận thiếu `25` file raw lịch sử (`HISTORICAL_EVIDENCE_INCOMPLETE`); các luồng lõi/offline/saved/map mới đã được chạy trực tiếp trên Release APK (`fdeb424`) thay thế bằng bằng chứng mới |

---

## 4. Ghi nhận Defects & Quan sát Mới (`P4.11`)

| Mã | Mức độ | Mô tả quan sát trên APK | Phân loại / Hướng xử lý |
| --- | :---: | --- | --- |
| **QA-APK-OBS-01** (`QA-W4-OBS-02` related) | Thấp (UX) | Trên `1080×2400`, tại Planner Step 1, nút CTA `"Tiếp theo"` nằm dưới mép hiển thị trước khi cuộn (và cần ẩn bàn phím/cuộn mới thấy hết) | Ghi nhận rõ điều kiện scroll trên màn hình nhỏ; không sửa giao diện MASTER V5 khi chưa có yêu cầu đổi layout |
| **QA-APK-OBS-02** | Rất thấp (Cosmetic) | Icon thanh trạng thái hệ thống Android màu trắng trên nền `#FAF7F0` làm giảm tương phản | Không chặn luồng MVP; đưa vào backlog polish Week 5 / UI V5.x |
| **QA-APK-OBS-03** | Trung bình (QA Infra) | Release APK không cho `run-as` để kiểm trực tiếp file SQLite `RKStorage` (fixture `0.1` & fault injection) | Cần build riêng profile `debuggable` / `qa-harness` hoặc dev client trong Phase QA tiếp theo để hoàn tất on-device SQLite corruption test nếu M06/M10 yêu cầu |
| **QA-APK-OBS-04** | Trung bình (A11y) | Tự động hóa `uiautomator` bị treo khi `TalkBackService` bật (`accessibility_enabled=1`) | Cần người kiểm thử TalkBack thủ công trực tiếp trên emulator/thiết bị thật (audio/swipe focus order) để đóng trọn vẹn G6 |
