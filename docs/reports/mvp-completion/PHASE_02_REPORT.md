---
artifact: phase-02-report
phase: 2
title: "Phase 2 — Data & Backend Validation"
date: 2026-12-17
baseline_commit: 60ac38153021da5c4e6a271f11d1b3dfca28bca5
phase2_commits:
  - cc13a5bebcbd81169d44c288e83ae92207c4e6e4
  - fdeb424887e9cb290a1bb64604a0a3e03a594a35
status: completed_with_blockers
---

# Phase 2 Report — Data & Backend Validation

## 1. Executive Summary

Phase 2 đã triển khai và kiểm thử toàn bộ thay đổi kỹ thuật đã được PO phê duyệt định hướng tại Phase 1.1 (`CONTRACT-01/02/03`), khôi phục `AC-089/092` (rename/delete saved trip trên MASTER V5), xử lý các khiếm khuyết MVP đã xác nhận (`QA-W4-OBS-04`, `useDiscoveryCatalog` cache tránh refetch dư khi chuyển tab, `AC-100` disclosure), hoàn tất rà soát `Catalog71 v2` (`AC-001` / G1) và kiểm tra thực tế MySQL 8 (`port 3307`).

Toàn bộ công việc được tách thành 2 PR độc lập trên isolated worktrees, không làm xáo trộn working tree `D:\ai-travel-main`:
- **PR #71** (`fix/week4-contract-domain` → `main`, commit `cc13a5b`): Contract v0.4 §11 + Domain/API guards (`9` files, `+672/-27`).
- **PR #72** (`fix/week4-data-backend` → `fix/week4-contract-domain`, commit `fdeb424`): Mobile MVP defects + `AC-089/092` + storage/component tests (`14` files, `+622/-66`).

**Trạng thái Phase 2:** `COMPLETED_WITH_BLOCKERS` — Toàn bộ automated tests PASS, nhưng vẫn còn các điểm chờ phê duyệt/cấp quyền ngoài phạm vi tự quyết (M03/M08/M09 sign-off cho Contract v0.4, M02/M01 đóng G1/AC-001 public release, và credential ghi MySQL 8 cho `dataset:publish`/`db:smoke`).

---

## 2. Triển khai Contract v0.4 (`CONTRACT-01/02/03` — PR #71, `cc13a5b`)

| Task | Yêu cầu | Thực thi chi tiết | Kiểm chứng / Test mới | Trạng thái |
| --- | --- | --- | --- | --- |
| **P2.01 — `CONTRACT-02`** | Đảm bảo `REFUSAL.reason` là non-empty string trên cả `parseModelOutput` và `parseProviderResponse`, giữ wire envelope `{ days, refusalReason }` → `AiAdapterResult` | Sửa `apps/api/src/ai/structured-output/parse.ts` từ `typeof parsed.reason !== 'string'` sang `!isNonEmptyString(parsed.reason)`; giữ nguyên public HTTP API contract | Bổ sung đủ 8 nhóm edge cases (empty string, whitespace-only, wrong type, missing reason, valid reason, valid candidate, valid refusal, invalid envelope) trong `apps/api/test/ai/parse.test.ts` và `apps/api/test/ai/response-schema.test.ts` | **PASS** |
| **P2.02 — `CONTRACT-01`** | Duy trì cơ chế 2 tầng `FOREIGN_POI_ID`: Adapter schema enum + whitelist (`SCHEMA_MISMATCH` + bounded retry) và Domain/API (`FOREIGN_POI_ID`, `CANDIDATE_NOT_ELIGIBLE`) | Xác minh `response-schema.ts` và `travel.service.ts` giữ kiểm tra độc lập ở cả 2 lớp; không candidate vi phạm whitelist hoặc hard conflict nào được confirm | Bổ sung regression suite `apps/api/test/travel/foreign-poi-and-mapping.test.ts` (foreign POI, ngoài shortlist, ngoài catalog, bypass adapter, retry recovered, retry exhausted, candidate hợp lệ) | **PASS** |
| **P2.03 — `CONTRACT-03`** | Chuẩn hóa mapping `days[]` dùng chung trong `@ai-travel/domain` và tích hợp `TravelService`; giữ ranh giới correlation API (`requestId + payloadHash`) vs Mobile (`TravelApi + draftRevision/draftEpoch + AbortController`) | Tạo `packages/domain/src/candidate-mapping.ts` (`mapCandidateDaysToDomain()`), export qua `packages/domain/src/index.ts`, gọi trực tiếp từ `apps/api/src/travel/travel.service.ts`; không đưa UI/network/DB vào `@ai-travel/domain` | `packages/domain/test/candidate-mapping.test.ts` + `foreign-poi-and-mapping.test.ts` (tripDays 1–3, ngày thiếu/trùng/dư, thứ tự lộn xộn, boundary tháng/năm/năm nhuận) | **PASS** |
| **Contract Spec Revision** | Cập nhật Contract v0.4 chờ review chính thức | Bổ sung `§11` vào `docs/contracts/issue-37-contract-draft-v0.4.md` với trạng thái `PENDING M03/M08/M09 SIGN-OFF` | Khớp `CONTRACT-01/02/03`, `parse.ts`, `travel.service.ts` | **PENDING_REVIEW** (chờ M03/M08/M09) |

---

## 3. Dữ liệu, Backend & Khiếm khuyết MVP (PR #72, `fdeb424`)

### 3.1. `P2.05` — Kiểm tra `Catalog71 v2` & `AC-001` (Gate G1, G4)

- **Nguồn kiểm tra:** `data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json` và `data/poi/handoff/trip-cost-policy.danang-hoian.v1.json` (`id: danang-hoian-v1`).
- **Kết quả `dataset:validate`:** **PASS**.
  - Tổng số POI: **71** (`40` Đà Nẵng, `31` Hội An), unique IDs hợp lệ.
  - Coordinates: `71/71` hợp lệ.
  - Opening hours: `71/71` có cấu trúc (`1` verified, `70` estimated — không tự chuyển thành verified).
  - Duration: `71/71` (`0` verified, `71` estimated).
  - Cost coverage & items: `71/71` `complete` (`1` verified, `70` estimated, `18` zero-cost ranges giữ provenance/assumption rõ ràng, không bịa giá).
  - Quyền dữ liệu & checksum: `rightsStatus=approved`, `publicReleaseApproved=false`, `manifestHash=6e0474ad71e4ca4f0f2d252da4d9e0c60ad81ce0ab59237ed147695e7cada6a6`.
- **Trạng thái G1 / `AC-001`:** Validator schema **PASS**, nhưng chưa có xác nhận nghiệm thu công bố toàn bộ 71 POI & license ảnh từ **M02/M01** (`publicReleaseApproved=false`).

### 3.2. `P2.06` — Kiểm tra MySQL 8 (`port 3307`) & Kiến trúc Runtime

- **Kiến trúc hiện hành được giữ ổn định cho MVP:** `CATALOG_RELEASE_FILE` (`Catalog71 v2` JSON) là runtime source chính ổn định, tránh làm tắc tiến độ MVP khi thiếu credential ghi DB.
- **Kết quả kiểm tra MySQL 8.0.46 thực tế (`D:\AITravel\mysql8\bin\mysqld.exe`, port `3307`, schema `ai_travel_dev`):**
  - `readiness`: **PASS**.
  - `schema_migrations`: đã áp dụng `001_catalog` (`2026-12-04T15:28:53.915Z`); đủ `4` bảng.
  - `dataset_releases`: **`0` rows**.
  - **Blocker thực tế:** Tài khoản `ai_travel_runtime@localhost` chỉ có `GRANT SELECT ON ai_travel_dev.*` nên `db:smoke --rollback-only` và `dataset:publish` **BLOCKED** khi chạy dưới user runtime (thiếu credential tài khoản importer có quyền ghi `INSERT/UPDATE/DDL` riêng). Đã ghi nhận để PO/M09 quyết định giữ `release.json` v2 cho MVP hay cấp credential importer cho Phase sau.

### 3.3. `P2.07` & `P2.08` — Khôi phục `AC-089/092` & Sửa lỗi MVP (trên MASTER V5)

| Hạng mục | File thay đổi chính | Hành vi triển khai | Trạng thái |
| --- | --- | --- | --- |
| **AC-089 / AC-092** (`rename`/`delete` saved trip) | `packages/domain/src/core.ts` (`LocalRecord.title?: string`), `apps/mobile/src/services/storage/tripStorageCore.ts` (`manage()`), `PrototypeProvider.tsx` (`manageSaved()`), `app/saved-trips.tsx`, `SavedItineraryScreen.tsx` | Khôi phục chọn lọc từ `backup/pre-mysql-20261216` tương thích UI MASTER V5; bảo vệ không cho xóa chuyến đang mở (`isActive`); tương thích snapshot 0.2 và unit test storage/component | **PASS** |
| **Discovery Tab Refetch Cache** | `apps/mobile/src/prototype/discoveryCatalogCache.ts`, `useDiscoveryCatalog.ts` | Cache catalog dùng chung giữa các tab Home / Explore, tránh gọi lại `/v1/catalog` dư thừa khi chuyển tab, vẫn giữ rõ loading/error/manual retry | **PASS** |
| **`QA-W4-OBS-04`** (Mock Data Badge) | `discoveryState.ts`, `DiscoveryCatalog.tsx`, `HeritageDetailScreen.tsx` | Hiển thị nhãn `"Dữ liệu mẫu"` khi dữ liệu ở chế độ mock/fallback (`isMock`), không đánh tráo thành dữ liệu thật | **PASS** |
| **`AC-100`** (Privacy disclosure) | `apps/mobile/src/app/privacy.tsx` | Bổ sung disclosure phạm vi lưu cục bộ vs payload AI theo `PO-2026-12-13-02`; phần lưu giữ/retention vận hành (`PD-02`) tiếp tục mở chờ PO chốt | **PARTIAL / PENDING PD-02** |

---

## 4. Kết quả Kiểm thử Regression Phase 2 (`fdeb424`)

| Bộ kiểm thử | Lệnh chạy | Kết quả | Chi tiết |
| --- | --- | --- | --- |
| `@ai-travel/domain` tests | `corepack pnpm --filter @ai-travel/domain test` | **PASS** | `19/19` pass (`16` cũ + `3` suite mới `candidate-mapping.test.ts`), `0` fail |
| `@ai-travel/api` typecheck | `corepack pnpm --filter @ai-travel/api typecheck` | **PASS** | Exit `0` |
| `@ai-travel/api` tests | `corepack pnpm --filter @ai-travel/api test` | **PASS** | `110/110` pass (bao gồm 8 nhóm test `REFUSAL.reason`, 2-layer `FOREIGN_POI_ID`, mapping), `0` fail *(mocked/fixture adapter)* |
| `@ai-travel/mobile` typecheck | `corepack pnpm --filter @ai-travel/mobile typecheck` | **PASS** | Exit `0` |
| `@ai-travel/mobile` Week 4 tests | `corepack pnpm --filter @ai-travel/mobile test:week4` | **PASS** | `326/326` pass (`320` cũ + `6` tests mới cho `tripStorage` rename/delete & `discoveryCatalogCache`), `0` fail |
| `@ai-travel/mobile` component tests | `node --experimental-strip-types --test apps/mobile/tests/components/*.test.mjs` | **PASS** | `113/113` pass (`111` cũ + `2` tests mới `savedAndMockStatus.test.mjs`), `0` fail |
| Expo Web Export smoke check | `npx expo export --platform web` | **PASS** | Xuất sạch 15 bundle web |
| `dataset:validate` (`Catalog71 v2`) | `corepack pnpm --filter @ai-travel/api dataset:validate -- --file .../release.json` | **PASS** | `71` POIs hợp lệ theo schema & `danang-hoian-v1` |
| MySQL 8 `db:smoke` & `dataset:publish` | `corepack pnpm --filter @ai-travel/api db:smoke -- --rollback-only` | **BLOCKED** | Thiếu credential write cho tài khoản importer (`ai_travel_runtime` chỉ có `SELECT`) |

---

## 5. Blockers & Review cần thiết trước Merge

1. **M03 / M08 / M09 review:** Ký xác nhận `docs/contracts/issue-37-contract-draft-v0.4.md` §11 trước khi đóng Issue #37.
2. **M02 / M01 review (`G1` / `AC-001`):** Xác nhận mức phạm vi nghiệm thu dữ liệu `Catalog71 v2` (khi `70/71` POI hours/cost là `estimated`, `publicReleaseApproved=false`, image license còn `UNKNOWN`) và quyết định `PD-02` operational retention (`AC-100`).
3. **PO / M09 review (`P2.06`):** Phê duyệt giữ runtime `CATALOG_RELEASE_FILE` (`release.json` v2) cho nghiệm thu MVP thay vì chặn bởi MySQL `dataset:publish`, hoặc cung cấp tài khoản importer có quyền ghi MySQL 8.
4. **Thứ tự Merge:** `PR #71` (`cc13a5b` → `main`) → `PR #72` (`fdeb424` → `fix/week4-contract-domain`, rebased về `main` sau #71).
