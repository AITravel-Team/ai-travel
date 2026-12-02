---
artifact: week4-development-readiness-and-proposed-backlog
version: "0.2"
created: 2026-11-30
updated: 2026-12-02
status: implementation_authorized_with_dependencies
approval: accepted_by_PO_with_pending_dependencies
acceptance_record: PO-2026-11-30-05
authority: PO-2026-12-02-01
execution_authorized: scoped_week4_implementation_with_dependencies
historical_authority: PO-2026-11-30-04
release_readiness: NOT_READY
---

# Week4 — Development Readiness & Backlog

## Execution authorization — 02/12/2026

[PO-2026-12-02-01](decision-log.md#po-2026-12-02-01) cấp GRANTED WITH DEPENDENCIES cho10Issue35–44; các bảng proposal/preparation bên dưới giữ snapshot lịch sử, không là lệnh chặn toàn bộ code. Issue GitHub hiện hành là nơi theo dõi assignment/readiness checklist; requirements vẫn ở PRD/US/AC/RTM. Không tự đóng pending expected/gates. PR34 đã merge47372ad, không còn dependency chờ Skill Stack.


**Historical — Task06 preparation snapshot:** Nguồn [PO-04](decision-log.md#po-2026-11-30-04), [Final Review](final-requirements-review.md), [Scope/BR/Gates](week-03-mvp-scope.md), [Stories/AC](user-stories.md), [VI/TE](story-map-and-value-flow.md). Các bảng proposal bên dưới lưu kế hoạch/readiness tại thời điểm Task06, không phải assignment hiện hành hoặc lệnh cấm code Week4. Quyền hiện tại theo PO-2026-12-02-01 và checklist/allowlist Issues #35–#44; vẫn không tự chốt API/schema/ORM/model còn pending. Feature/story definitions giữ ở nguồn, không tạo bản song song.

## 1. Development readiness theo capability

| Capability | Trạng thái | Đã có / thiếu / điều kiện trước implementation tương ứng |
| --- | --- | --- |
| Mobile Frontend | READY WITH CONDITIONS | Expo/RN/TS prototype mock + DS2.1 và components reuse được; Task07 delta/contract/state/data chưa đủ. Có thể chuẩn bị UI độc lập khi được giao; không real-AI story DONE |
| Backend/API | BLOCKED | apps/api chỉ README/AGENTS; cần PD-02/03/04/05/09, payload/error/identity/validator contract và task riêng; không tự NestJS init ở đây |
| Database | BLOCKED | MySQL8.x định hướng đã có, chưa schema/ORM/migration/API dataset ownership. Chỉ phục vụ data được scope cho phép; không cần cloud trips/auth mới, trips vẫn local |
| AI Integration | BLOCKED | Một luồng thật qua backend; provider/model/quota/retention/cost contract và spike/evaluation chưa có. Không silent fallback mock |
| POI Dataset | BLOCKED | Có mock fixtures/research, chưa verified release manifest/coverage/source/license/freshness; G1/PD-01 |
| Budget Estimation | BLOCKED | Canonical input budget có prototype; estimator ledger khác input, unit/range/coverage/expected nguồn còn PD-01/03/05/G4 |
| Independent Validation | BLOCKED | Time/overlap/revision prototype reuse được; schema/whitelist/opening/cost/travel applicability và proposal/validation lifecycle cần PD-01/04/05/09 |
| Local Storage | READY WITH CONDITIONS | Existing local storage/schema0.2/tests prototype; snapshot AI/cost/check metadata + backcompat/mixed read/native cold start chưa đủ; new snapshot/rename/delete nhánh affected BLOCKED PD-08 |
| Testing/QA | READY WITH CONDITIONS cho test preparation | Có hồ sơ 40case/99variants cũ và web/unit evidence; 111 AC mới NOT RUN,9expected incomplete; device matrix/held-out/targets pending. RealAI/native release acceptance BLOCKED |
| Deployment | BLOCKED | Existing Expo exports ở báo cáo cũ không backend deploy. Cần host/env/server secret/quota/privacy/dataset/version/runbook và task riêng; không chọn host/paid service |
| Booking/payment/cloud sync/mandatory auth/embedded map | NOT IN SCOPE | Không task/code/DB mới; không thêm chỉ vì có tab Cá nhân/Khám phá |

Trạng thái READY WITH CONDITIONS mô tả khả năng reuse/preparation, không tự cấp quyền code. Không có nhóm realAI E2E nào READY vô điều kiện. Native/runtime evidence cũ giữ đúng build/phạm vi.

## 2. Thứ tự theo giá trị và technical preparation

```text
PO review Task06 -> resolve relevant PD + confirm owner/capacity
      |-> Task07 preparation/design delta độc lập (sau quyền riêng)
      `-> TE-01 catalog + TE-02 AI access + TE-03/04 contracts (sau quyền riêng)
                    -> VI-1 one real-AI trip -> save/reopen/offline
                    -> VI-2 draft/check/ack/confirm/update an toàn
                    -> chọn VI-3 Should ưu tiên07/13/19 theo gates
                    -> VI-4 Should management / Could sau core + PO confirm
TE-05 native storage, TE-06 evaluation, TE-07 design/a11y hỗ trợ xuyên VI
```

Đây là dependency order, không cấm parallel phần độc lập; không đặt Must sau Should/Could. VI-2 có thể test nhánh bằng seed snapshot đủ căn cứ sau contract, nhưng release vẫn cần VI-1 end-to-end. Nếu gates không đạt, trình PO thu hẹp Conditional/coverage/claim; không tự bỏ realAI/validator, đổi unknown thành soft hoặc bỏ acknowledgment.

## 3. Proposed user-value backlog — giữ IDs nguồn

Stable backlog references dùng US/TE hiện có, không sinh Feature Map hay backlog business requirement song song. Cột roles chỉ đề xuất chủ trì/reviewer, mọi assignment/capacity/points/date TBD. Acceptance criteria là link canonical, không copy hoặc báo đã PASS.

| Epic / VI / Story | Priority / mục tiêu | FR / AC nghiệm thu nguồn | Enablers / pending | Vai trò đề xuất chủ trì → review | Readiness |
| --- | --- | --- | --- | --- | --- |
| EP-01 / VI-1 / [US-001](user-stories.md#us-001) | Must; Hiểu lựa chọn địa điểm trước khi lập chuyến | [FR-001](prd-functional-requirements.md#fr-001); [AC-001](acceptance-criteria.md#ac-001), [AC-002](acceptance-criteria.md#ac-002), [AC-003](acceptance-criteria.md#ac-003) | TE-01, TE-07; PD-01 | M06 UI + M02 catalog + M09 API → M03/M08/M10 | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-02 / VI-1 / [US-005](user-stories.md#us-005) | Must; Diễn đạt ràng buộc chuyến đi chính xác | [FR-005](prd-functional-requirements.md#fr-005); [AC-013](acceptance-criteria.md#ac-013), [AC-014](acceptance-criteria.md#ac-014), [AC-015](acceptance-criteria.md#ac-015), [AC-016](acceptance-criteria.md#ac-016), [AC-017](acceptance-criteria.md#ac-017), [AC-018](acceptance-criteria.md#ac-018), [AC-111](acceptance-criteria.md#ac-111) | TE-03, TE-07; PD-05 | M06 → M03/M09/M10 | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-02 / VI-1 / [US-006](user-stories.md#us-006) | Must; Diễn đạt ràng buộc chuyến đi chính xác | [FR-006](prd-functional-requirements.md#fr-006); [AC-019](acceptance-criteria.md#ac-019), [AC-020](acceptance-criteria.md#ac-020), [AC-021](acceptance-criteria.md#ac-021), [AC-022](acceptance-criteria.md#ac-022) | TE-04; PD-03, PD-05 | M06 → M03/M09/M10 | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-03 / VI-1 / [US-007](user-stories.md#us-007) | Must; Có lịch AI và biết vì sao có thể hoặc chưa thể dùng | [FR-007](prd-functional-requirements.md#fr-007), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032); [AC-023](acceptance-criteria.md#ac-023), [AC-024](acceptance-criteria.md#ac-024), [AC-025](acceptance-criteria.md#ac-025), [AC-026](acceptance-criteria.md#ac-026), [AC-027](acceptance-criteria.md#ac-027), [AC-028](acceptance-criteria.md#ac-028) | TE-01, TE-02, TE-03, TE-04; PD-01, PD-02, PD-03, PD-04, PD-05, PD-09 | M09 AI/API + M06 integration + M08 data → M03/M10/M01 policy | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-03 / VI-1 / [US-008](user-stories.md#us-008) | Must; Có lịch AI và biết vì sao có thể hoặc chưa thể dùng | [FR-008](prd-functional-requirements.md#fr-008); [AC-029](acceptance-criteria.md#ac-029), [AC-030](acceptance-criteria.md#ac-030), [AC-031](acceptance-criteria.md#ac-031), [AC-032](acceptance-criteria.md#ac-032), [AC-033](acceptance-criteria.md#ac-033) | TE-02, TE-03; PD-02, PD-09 | M09 AI/API + M06 integration + M08 data → M03/M10/M01 policy | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-04 / VI-1 / [US-010](user-stories.md#us-010) | Must; Quyết định dựa trên tiền dự kiến và mức chắc chắn | [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014); [AC-037](acceptance-criteria.md#ac-037), [AC-038](acceptance-criteria.md#ac-038), [AC-039](acceptance-criteria.md#ac-039), [AC-040](acceptance-criteria.md#ac-040), [AC-041](acceptance-criteria.md#ac-041), [AC-042](acceptance-criteria.md#ac-042) | TE-01, TE-03, TE-04; PD-01, PD-03, PD-05 | M09 ledger/state + M07 Timeline + M02/M08 data → M03/M10/M01 policy | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-04 / VI-1 / [US-013](user-stories.md#us-013) | Must; Quyết định dựa trên tiền dự kiến và mức chắc chắn | [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023); [AC-049](acceptance-criteria.md#ac-049), [AC-050](acceptance-criteria.md#ac-050), [AC-051](acceptance-criteria.md#ac-051), [AC-052](acceptance-criteria.md#ac-052), [AC-053](acceptance-criteria.md#ac-053), [AC-054](acceptance-criteria.md#ac-054), [AC-055](acceptance-criteria.md#ac-055) | TE-03, TE-04; PD-04, PD-08, PD-09 | M09 ledger/state + M07 Timeline + M02/M08 data → M03/M10/M01 policy | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-06 / VI-1 / [US-019](user-stories.md#us-019) | Must; Lưu, tìm lại và đọc chuyến khi đang đi | [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024); [AC-077](acceptance-criteria.md#ac-077), [AC-078](acceptance-criteria.md#ac-078), [AC-079](acceptance-criteria.md#ac-079), [AC-080](acceptance-criteria.md#ac-080), [AC-081](acceptance-criteria.md#ac-081), [AC-082](acceptance-criteria.md#ac-082), [AC-083](acceptance-criteria.md#ac-083) | TE-03, TE-04, TE-05; PD-04, PD-08, PD-09 | M06 + M09 storage → M03/M07/M10 | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-06 / VI-1 / [US-020](user-stories.md#us-020) | Must; Lưu, tìm lại và đọc chuyến khi đang đi | [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025); [AC-084](acceptance-criteria.md#ac-084), [AC-085](acceptance-criteria.md#ac-085), [AC-086](acceptance-criteria.md#ac-086) | TE-05, TE-07; PD-08 | M06 + M09 storage → M03/M07/M10 | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-05 / VI-2 / [US-014](user-stories.md#us-014) | Must; Sửa lịch có kiểm soát, không mất bản hiện hành | [FR-017](prd-functional-requirements.md#fr-017); [AC-056](acceptance-criteria.md#ac-056), [AC-057](acceptance-criteria.md#ac-057), [AC-058](acceptance-criteria.md#ac-058), [AC-059](acceptance-criteria.md#ac-059) | TE-03; PD-04, PD-05 | M07 + M09 validation/state → M03/M08/M10 | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-05 / VI-2 / [US-015](user-stories.md#us-015) | Must; Sửa lịch có kiểm soát, không mất bản hiện hành | [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032); [AC-060](acceptance-criteria.md#ac-060), [AC-061](acceptance-criteria.md#ac-061), [AC-062](acceptance-criteria.md#ac-062), [AC-063](acceptance-criteria.md#ac-063), [AC-064](acceptance-criteria.md#ac-064), [AC-065](acceptance-criteria.md#ac-065), [AC-110](acceptance-criteria.md#ac-110) | TE-01, TE-03, TE-04; PD-01, PD-03, PD-04, PD-05 | M07 + M09 validation/state → M03/M08/M10 | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-05 / VI-2 / [US-016](user-stories.md#us-016) | Must; Sửa lịch có kiểm soát, không mất bản hiện hành | [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020); [AC-066](acceptance-criteria.md#ac-066), [AC-067](acceptance-criteria.md#ac-067), [AC-068](acceptance-criteria.md#ac-068), [AC-069](acceptance-criteria.md#ac-069), [AC-070](acceptance-criteria.md#ac-070) | TE-03; PD-04, PD-05 | M07 + M09 validation/state → M03/M08/M10 | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-05 / VI-2 / [US-017](user-stories.md#us-017) | Must; Sửa lịch có kiểm soát, không mất bản hiện hành | [FR-021](prd-functional-requirements.md#fr-021); [AC-071](acceptance-criteria.md#ac-071), [AC-072](acceptance-criteria.md#ac-072), [AC-073](acceptance-criteria.md#ac-073) | TE-03; PD-05 | M07 + M09 validation/state → M03/M08/M10 | BLOCKED affected implementation; Must target, chưa E2E ready |
| EP-01 / VI-3 / [US-002](user-stories.md#us-002) | Should; Hiểu lựa chọn địa điểm trước khi lập chuyến | [FR-002](prd-functional-requirements.md#fr-002); [AC-004](acceptance-criteria.md#ac-004), [AC-005](acceptance-criteria.md#ac-005), [AC-006](acceptance-criteria.md#ac-006) | TE-01, TE-07; PD-01, PD-05 | M06 UI + M02 catalog + M09 API → M03/M08/M10 | BLOCKED affected implementation; Should theo data/capacity/QA |
| EP-01 / VI-3 / [US-003](user-stories.md#us-003) | Should; Hiểu lựa chọn địa điểm trước khi lập chuyến | [FR-003](prd-functional-requirements.md#fr-003); [AC-007](acceptance-criteria.md#ac-007), [AC-008](acceptance-criteria.md#ac-008), [AC-009](acceptance-criteria.md#ac-009) | TE-01, TE-06; PD-01, PD-06 | M06 UI + M02 catalog + M09 API → M03/M08/M10 | BLOCKED affected implementation; Should theo data/capacity/QA |
| EP-03 / VI-3 / [US-009](user-stories.md#us-009) | Should; Có lịch AI và biết vì sao có thể hoặc chưa thể dùng | [FR-009](prd-functional-requirements.md#fr-009); [AC-034](acceptance-criteria.md#ac-034), [AC-035](acceptance-criteria.md#ac-035), [AC-036](acceptance-criteria.md#ac-036) | TE-01, TE-02, TE-06; PD-01, PD-06 | M09 AI/API + M06 integration + M08 data → M03/M10/M01 policy | BLOCKED affected implementation; Should theo data/capacity/QA |
| EP-03 / VI-3 / [US-027](user-stories.md#us-027) | Should; Có lịch AI và biết vì sao có thể hoặc chưa thể dùng | [FR-010](prd-functional-requirements.md#fr-010); [AC-103](acceptance-criteria.md#ac-103), [AC-104](acceptance-criteria.md#ac-104), [AC-105](acceptance-criteria.md#ac-105) | TE-01, TE-02, TE-03, TE-04; PD-01, PD-05 | M09 AI/API + M06 integration + M08 data → M03/M10/M01 policy | BLOCKED affected implementation; Should theo data/capacity/QA |
| EP-03 / VI-3 / [US-028](user-stories.md#us-028) | Should; Có lịch AI và biết vì sao có thể hoặc chưa thể dùng | [FR-011](prd-functional-requirements.md#fr-011); [AC-106](acceptance-criteria.md#ac-106), [AC-107](acceptance-criteria.md#ac-107), [AC-108](acceptance-criteria.md#ac-108), [AC-109](acceptance-criteria.md#ac-109) | TE-01, TE-03; PD-01, PD-05 | M09 AI/API + M06 integration + M08 data → M03/M10/M01 policy | BLOCKED affected implementation; Should theo data/capacity/QA |
| EP-04 / VI-3 / [US-011](user-stories.md#us-011) | Should; Quyết định dựa trên tiền dự kiến và mức chắc chắn | [FR-015](prd-functional-requirements.md#fr-015); [AC-043](acceptance-criteria.md#ac-043), [AC-044](acceptance-criteria.md#ac-044), [AC-045](acceptance-criteria.md#ac-045) | TE-04; PD-03 | M09 ledger/state + M07 Timeline + M02/M08 data → M03/M10/M01 policy | BLOCKED affected implementation; Should theo data/capacity/QA |
| EP-04 / VI-3 / [US-012](user-stories.md#us-012) | Should; Quyết định dựa trên tiền dự kiến và mức chắc chắn | [FR-016](prd-functional-requirements.md#fr-016); [AC-046](acceptance-criteria.md#ac-046), [AC-047](acceptance-criteria.md#ac-047), [AC-048](acceptance-criteria.md#ac-048) | TE-03, TE-04; PD-03, PD-04, PD-09 | M09 ledger/state + M07 Timeline + M02/M08 data → M03/M10/M01 policy | BLOCKED affected implementation; Should theo data/capacity/QA |
| EP-01 / VI-4 / [US-004](user-stories.md#us-004) | Could; Hiểu lựa chọn địa điểm trước khi lập chuyến | [FR-004](prd-functional-requirements.md#fr-004); [AC-010](acceptance-criteria.md#ac-010), [AC-011](acceptance-criteria.md#ac-011), [AC-012](acceptance-criteria.md#ac-012) | TE-01, TE-04; PD-01, PD-03, PD-07 | M06 UI + M02 catalog + M09 API → M03/M08/M10 | BLOCKED affected implementation; Could chưa PO chọn sau core |
| EP-05 / VI-4 / [US-018](user-stories.md#us-018) | Could; Sửa lịch có kiểm soát, không mất bản hiện hành | [FR-022](prd-functional-requirements.md#fr-022); [AC-074](acceptance-criteria.md#ac-074), [AC-075](acceptance-criteria.md#ac-075), [AC-076](acceptance-criteria.md#ac-076) | TE-01, TE-03, TE-04; PD-01, PD-05, PD-07, PD-08 | M07 + M09 validation/state → M03/M08/M10 | BLOCKED affected implementation; Could chưa PO chọn sau core |
| EP-06 / VI-4 / [US-021](user-stories.md#us-021) | Should; Lưu, tìm lại và đọc chuyến khi đang đi | [FR-026](prd-functional-requirements.md#fr-026); [AC-087](acceptance-criteria.md#ac-087), [AC-088](acceptance-criteria.md#ac-088), [AC-089](acceptance-criteria.md#ac-089) | TE-04, TE-05; PD-08 | M06 + M09 storage → M03/M07/M10 | BLOCKED affected implementation; Should theo data/capacity/QA |
| EP-06 / VI-4 / [US-022](user-stories.md#us-022) | Should; Lưu, tìm lại và đọc chuyến khi đang đi | [FR-027](prd-functional-requirements.md#fr-027); [AC-090](acceptance-criteria.md#ac-090), [AC-091](acceptance-criteria.md#ac-091), [AC-092](acceptance-criteria.md#ac-092) | TE-04, TE-05; PD-08 | M06 + M09 storage → M03/M07/M10 | BLOCKED affected implementation; Should theo data/capacity/QA |
| EP-07 / VI-4 / [US-023](user-stories.md#us-023) | Could; Tìm đúng chức năng và hiểu giới hạn dữ liệu | [FR-028](prd-functional-requirements.md#fr-028); [AC-093](acceptance-criteria.md#ac-093), [AC-094](acceptance-criteria.md#ac-094) | TE-07; PD-07 | M06/M07 UI theo allowlist sau handoff + M03/M08 copy → M09/M10/M01 scope | BLOCKED affected implementation; Could chưa PO chọn sau core |
| EP-07 / VI-4 / [US-024](user-stories.md#us-024) | Could; Tìm đúng chức năng và hiểu giới hạn dữ liệu | [FR-029](prd-functional-requirements.md#fr-029); [AC-095](acceptance-criteria.md#ac-095), [AC-096](acceptance-criteria.md#ac-096), [AC-097](acceptance-criteria.md#ac-097) | TE-01, TE-07; PD-01, PD-07 | M06/M07 UI theo allowlist sau handoff + M03/M08 copy → M09/M10/M01 scope | BLOCKED affected implementation; Could chưa PO chọn sau core |
| EP-07 / VI-4 / [US-025](user-stories.md#us-025) | Could; Tìm đúng chức năng và hiểu giới hạn dữ liệu | [FR-030](prd-functional-requirements.md#fr-030); [AC-098](acceptance-criteria.md#ac-098), [AC-099](acceptance-criteria.md#ac-099), [AC-100](acceptance-criteria.md#ac-100) | TE-02, TE-07; PD-02, PD-07 | M06/M07 UI theo allowlist sau handoff + M03/M08 copy → M09/M10/M01 scope | BLOCKED affected implementation; Could chưa PO chọn sau core |
| EP-07 / VI-4 / [US-026](user-stories.md#us-026) | Should; Tìm đúng chức năng và hiểu giới hạn dữ liệu | [FR-031](prd-functional-requirements.md#fr-031); [AC-101](acceptance-criteria.md#ac-101), [AC-102](acceptance-criteria.md#ac-102) | TE-06, TE-07; PD-02, PD-06 | M06/M07 UI theo allowlist sau handoff + M03/M08 copy → M09/M10/M01 scope | BLOCKED affected implementation; Should theo data/capacity/QA |

## 4. Technical Enabler preparation backlog

TE definitions/acceptance evidence nguồn ở [Value Flow §3](story-map-and-value-flow.md). Không gọi TE là completed user increment hoặc tạo “As a developer” story thay người dùng.

| TE | Preparation cần trước phần implementation phụ thuộc | User story / VI và acceptance source | Role proposals / dependency |
| --- | --- | --- | --- |
| [TE-01](story-map-and-value-flow.md#te-01) | Manifest data/source/license/version/coverage và reviewed field contract; kiểm knownzero/unknown/N-A | [US-001](user-stories.md#us-001), [US-002](user-stories.md#us-002), [US-003](user-stories.md#us-003), [US-004](user-stories.md#us-004), [US-007](user-stories.md#us-007), [US-009](user-stories.md#us-009), [US-010](user-stories.md#us-010), [US-015](user-stories.md#us-015), [US-018](user-stories.md#us-018), [US-024](user-stories.md#us-024), [US-027](user-stories.md#us-027), [US-028](user-stories.md#us-028); VI-1, VI-2, VI-3, VI-4; expected/evidence chi tiết ở TE nguồn | M02/M08 + M09; M10 review; PD-01/05; PROPOSED / chưa assign / chưa evidence PASS |
| [TE-02](story-map-and-value-flow.md#te-02) | Review server-only secret/dataflow/provider candidate/quota/caps/retention; spike riêng sau permission, không trả phí | [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008), [US-009](user-stories.md#us-009), [US-025](user-stories.md#us-025), [US-027](user-stories.md#us-027); VI-1, VI-3, VI-4; expected/evidence chi tiết ở TE nguồn | M09 + M08; M01 policy/M10 tests; PD-02; PROPOSED / chưa assign / chưa evidence PASS |
| [TE-03](story-map-and-value-flow.md#te-03) | Lifecycle/identity/check/ack/apply-save contract + expected race/stale/wrong-target; không field guess | [US-005](user-stories.md#us-005), [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008), [US-010](user-stories.md#us-010), [US-012](user-stories.md#us-012), [US-013](user-stories.md#us-013), [US-014](user-stories.md#us-014), [US-015](user-stories.md#us-015), [US-016](user-stories.md#us-016), [US-017](user-stories.md#us-017), [US-018](user-stories.md#us-018), [US-019](user-stories.md#us-019), [US-027](user-stories.md#us-027), [US-028](user-stories.md#us-028); VI-1, VI-2, VI-3, VI-4; expected/evidence chi tiết ở TE nguồn | M09/M03 + M07; M10 review; PD-04/05/09; PROPOSED / chưa assign / chưa evidence PASS |
| [TE-04](story-map-and-value-flow.md#te-04) | Ledger units/range/expected độc lập + new snapshot/schema/backcompat proposal, không migrate0.1 | [US-004](user-stories.md#us-004), [US-006](user-stories.md#us-006), [US-007](user-stories.md#us-007), [US-010](user-stories.md#us-010), [US-011](user-stories.md#us-011), [US-012](user-stories.md#us-012), [US-013](user-stories.md#us-013), [US-015](user-stories.md#us-015), [US-018](user-stories.md#us-018), [US-019](user-stories.md#us-019), [US-021](user-stories.md#us-021), [US-022](user-stories.md#us-022), [US-027](user-stories.md#us-027); VI-1, VI-2, VI-3, VI-4; expected/evidence chi tiết ở TE nguồn | M09/M02/M08; M10 review; PD-03/08; PROPOSED / chưa assign / chưa evidence PASS |
| [TE-05](story-map-and-value-flow.md#te-05) | Pin device/build/record tests, native cold-start offline/read/write/update/failure matrix; không dùng memoryMap thay native | [US-019](user-stories.md#us-019), [US-020](user-stories.md#us-020), [US-021](user-stories.md#us-021), [US-022](user-stories.md#us-022); VI-1, VI-4; expected/evidence chi tiết ở TE nguồn | M10/M09/M06/M07; PD-08/G6; PROPOSED / chưa assign / chưa evidence PASS |
| [TE-06](story-map-and-value-flow.md#te-06) | Locked case/expected/held-out proposal/versioned measurements và thresholds review; chưa chạy pilot | [US-003](user-stories.md#us-003), [US-009](user-stories.md#us-009), [US-026](user-stories.md#us-026); VI-3, VI-4; expected/evidence chi tiết ở TE nguồn | M08/M10/M09; M01 acceptance; PD-06/G3/G5/G8; PROPOSED / chưa assign / chưa evidence PASS |
| [TE-07](story-map-and-value-flow.md#te-07) | Task07 delta/DS component mapping, keyboard/focus/safearea/textscale và runtime test plan; không palette mới | [US-001](user-stories.md#us-001), [US-002](user-stories.md#us-002), [US-005](user-stories.md#us-005), [US-020](user-stories.md#us-020), [US-023](user-stories.md#us-023), [US-024](user-stories.md#us-024), [US-025](user-stories.md#us-025), [US-026](user-stories.md#us-026); VI-1, VI-3, VI-4; expected/evidence chi tiết ở TE nguồn | M03/M04/M05/M06/M07; M09/M10 review; PD-05/G6; PROPOSED / chưa assign / chưa evidence PASS |

## 5. Phân công đề xuất đủ 10 vai trò — chưa assign

| Vai trò | Gói đóng góp đề xuất | Review / dependency / ranh giới |
| --- | --- | --- |
| M01 PO/Team Lead | Nghiệm thu Task06/07, chốt pending business/conditional scope, xác nhận owner/capacity và release theo evidence | Không tự coi cả29feature/111 AC complete; phối hợp cả nhóm |
| M02 UX Content/Scenarios | Release catalog/fixtures/source/license/cost-hours provenance và scenario content | TE-01/04; M08 dữ liệu, M09 contract, M10 expected; không sửa raw Research để khớp |
| M03 UX/BA | Task07 flow/US/AC alignment, boundary proposals, proposed BA author/handoff | M01 scope, M09 lifecycle, M10 testability; named BA assignment còn Q07 |
| M04 Theme | Giữ DS2.1, mapping tokens/variables/state visuals và kiểm visual với DS | TE-07; M05/M03 review; không tự đổi palette/type hoặc tạo theme thứ hai |
| M05 Components | Component reuse/variants/props và focus/min48/error/disabled/busy semantics | M04 tokens; M06/07 consumers; M09 contract impact/M10 tests |
| M06 Mobile A | Input/generation/Save-Reopen và UI discovery/support theo handoff/allowlist được giao | VI-1/TE-02/04/05, dependenciesM02/M05/M09; không tự claim realAI từ mock |
| M07 Mobile B | Timeline/cost display, Draft/Review/Confirm và gate UX | VI-1/2; M09 state/ledger/validator, M03 intent, M10 negative tests |
| M08 AI Experience/Data | POI/AI provenance, budget/hours copy, relevance rubric và held-out proposal | TE-01/02/06; M09 integration, M10 QA, M01 policy; không model self-evaluation |
| M09 Technical Lead | Review contracts/API/state/schema/storage, backend/AI/data integration preparation | TE-02/03/04, M02/M08 sources, M06/07 UI, M10 evidence; chưa chọn ORM/schema/provider cuối tại Task06 |
| M10 QA | Trace AC→test plan, expected cases/heldout, device matrix/faults/offline/evaluation evidence | TE-05/06/07; M08 AI cases/M09 reproducibility/M01 acceptance; mọi execution mới NOT RUN |

Availability, named assignee/reviewer, BA author/raw-survey reconciliation access và rehearsal date phải được M01/nhóm xác nhận. Không có số giờ, points hoặc deadline trong proposal.

## 6. Issue reuse / duplicate prevention

| Issue hiện có theo snapshot | Khi PO giao việc tiếp, ưu tiên đối chiếu | Không được suy từ đây |
| --- | --- | --- |
| #12 M01 | PO coordination/scope/gates/capacity/acceptance | Chưa live xác minh open/closed/AC |
| #13 M02 | Catalog/fixture/copy delta, TE-01/04 | Không reopen/create trùng tự động |
| #14 M03 | Flow/handoff/boundaries/trace Task07 | Không coi docs bàn giao = runtime DONE |
| #15 M04; #16 M05 | DS2.1/theme/components delta theo handoff | Không làm lại baseline đã hợp lệ |
| #17 M06 | Input/generation/storage UI realAI delta | Không merge lại đóng góp cũ hoặc thay originalowner |
| #18 M07; #19 Gate | Timeline/draft/review + check/ack guards scope mới | Không đổi scope/gate owner từ proposal |
| #20 M08 | Data/AI/copy/evaluation review | Không gọi copy mock là release verified |
| #21 M09 | Integration/state/routes/storage/API-contract preparation | Không mở backend/model task không có approval |
| #22 M10 | QA/device/faults/expected/evidence | Không đóng Issue hoặc ghi PASS từ review tài liệu |

GitHub Task06 read trả404, nên đây chỉ là ID cross-reference từ kế hoạch/evidence repository, không live audit hoặc xác nhận tất cả11issues vẫn mở. Trước ghi assignment/scope mới cần đọc body/comments/PR links/current status để chọn bổ sung Issue hay task theo quy trình PO; không có hành động GitHub ở đây.

## 7. Ready-to-start và Definition of Done đề xuất

**Entry từng slice:** product scope đúng approval; affected expected/PD có disposition; versioned contract/data+Task07 design đủ; owner/reviewer/capacity và allowlist được xác nhận; quyền implementation riêng được cấp. Không đòi đóng mọi Could PD để làm core độc lập, nhưng không code nhánh đang thiếu expected bằng suy đoán.

**Done từng slice/increment:** AC áp dụng có execution evidence đúng build/dataset/model/check/device; invariants current/ack/record/budget/legacy giữ; required unknown/hard không bypass; CI/tests liên quan và UX/native QA theo scope đạt; source attribution/limits rõ; PO/QA nghiệm thu. Một PR frontend/API/database merge không đủ đóng VI. Các status chưa test giữ NOT RUN, provider/data không đủ giữ BLOCKED.

**Gate hiện hành:** PO-05 đã nghiệm thu Task06 có điều kiện và giao Task07A/design preparation. [PO-2026-12-01-01](decision-log.md#po-2026-12-01-01) đã cho Figma; [handoff](task07-design-handoff.md#task07-current-handoff) ghi visual đủ điều kiện và actual click/contract/data pending. Quyền thiết kế không cấp quyền code hoặc assign backlog. Không tự tạo sprint, giao issue, code/deploy, chọn host/service hoặc chạy evaluation.

## QA carry-over — DS3-P01 (PO-2026-12-01-05)

| Finding | Status | Future scope / acceptance evidence |
| --- | --- | --- |
| DS3-P01 — acknowledgment Present black/partial | OPEN; proposed QA Week4; implementation not authorized | Reproduce using the recorded official nodes/captures, compare a second browser/Figma environment, distinguish renderer/environment from design. Fix only with new causal evidence; retest acknowledgment and retain captures before closing. No guard bypass; initial-soft Save/draft-soft Confirm contracts remain pending. |

This is local carry-over tracking, not a GitHub Issue, assignment or authorization to start Week4. [Evidence](task07-design-handoff.md#ds3-closure-qa). Week3 documentation accepted with conditions; source/frontend currently DS2.1 does not imply DS3 implemented.
