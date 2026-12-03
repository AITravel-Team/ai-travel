---
artifact: qa-coverage-report
owner: M10
issue: 44
execution_id: W4-20261203-004
baseline: e627987e8097c11d308a31900056ac43149cc629
---

# Coverage W4-10 — Thiết kế và thực thi

Nguồn requirements: [RTM](../../../product/requirements-traceability.md), [AC](../../../product/acceptance-criteria.md), [32 FR](../../../product/prd-functional-requirements.md), [28 US](../../../product/user-stories.md), [VI](../../../product/story-map-and-value-flow.md). Nguồn kết quả mới nhất: [W4-20261203-004](../executions/W4-20261203-004.md); các lượt trước giữ lịch sử riêng. [QA Report](../reports/qa-report.md) là báo cáo kết quả chính; file này giữ bảng truy vết chi tiết để tránh nhầm coverage thiết kế với coverage thực thi.

## Snapshot execution W4-20261203-004

| Trục | Latest result | Giới hạn |
| --- | --- | --- |
| Full AC acceptance | 0 PASS, 0 FAIL, 111 NOT RUN; 9 expected còn incomplete | Subtest không đóng parent AC. |
| Android native mock | 44 variant groups: 41 PASS, 1 FAIL ở assertion keyboard harness, 2 NOT RUN | 49 attempts lịch sử: 41 PASS, 3 FAIL, 5 NOT RUN; gồm retest busy/cancel và TalkBack không tính thành PASS. |
| Node regression | 87 PASS, 0 FAIL, 0 skipped | Hai case mới TC-W4-064-L01/077-L01 là cross-module mock; không quy đổi thành AC PASS. |
| Typecheck | PASS, exit 0 | Xem command ở execution 004. |
| Offline | Một warm-open native variant PASS | Expo Go process vẫn chạy; không chứng minh process restart/cold-start/record ID/schema. |
| TalkBack | NOT RUN | Service thực bound/touch exploration bật, nhưng focus không tới control khác qua collector hiện tại. |

| Trục | Mẫu số / kết quả | Ý nghĩa |
| --- | --- | --- |
| Feature inventory | 29 feature trong RTM; 27 có FR/US/AC; FEAT-15/20 DEFERRED | Không mở testcase triển khai cho hai feature bị hoãn |
| Requirements mapping | 32 FR, 28 US, 111 AC, 4 VI | Đối chiếu liên kết nguồn, không tự nghiệm thu requirements |
| Parent case design | 111 ID duy nhất; 102 có expected logical, 9 BLOCKED_EXPECTED | Có GWT/profile/bước; 102 không đồng nghĩa đã có đủ build/fixture để chạy |
| Full AC acceptance | 0 PASS, 0 FAIL, 111 NOT RUN; trong đó 9 thiếu expected | Dependency BLOCKED là trục riêng, không cộng thêm vào 111 để tăng mẫu số |
| Android mock subset | 38 nhóm assertion: cuối cùng 37 PASS/0 FAIL/1 NOT RUN, gắn 19 AC | Có assertion chạy không có nghĩa toàn bộ 19 AC đạt; 1 NOT RUN thuộc AC-033 |
| Node regression mới | 85 PASS/0 FAIL/0 skipped | Gồm 4 test bổ sung; không quy đổi số test thành số AC |
| Android history | 42 attempts: 37 PASS/2 FAIL/3 NOT RUN | Giữ false FAIL của harness và các lần font chưa chạy; không thay bằng kết quả cuối |

Chín AC incomplete giữ nguyên: AC-018/022/036/065/083/089/092/100/109. M01/M03/M08/M09 review đúng chủ đề mới mở expected; không suy từ code hoặc test title.

## Cách đọc bảng

`DESIGNED` là thiết kế case có expected nguồn; `BLOCKED_EXPECTED` là thiếu oracle cho nhánh pending. Cột cuối chỉ dẫn native subset và 4 regression logic mới có actual; các test Node cũ được phân loại tại [audit source](../reports/audit-report.md#source-audit) và [matrix](ac-traceability-matrix.md). Dấu “—” ở cột evidence nghĩa chưa có kết quả được liên kết trong bảng này, không khẳng định module chưa có unit test.

## Feature → requirements

| Feature | FR / US | Parent case | Scope |
| --- | --- | --- | --- |
| [FEAT-01](../../../design/m03-ux-flow-screen-specification.md#feat-01) | FR-005, FR-006 / US-005, US-006 | [TC-W4-013](../test-cases/test-cases.md#tc-w4-013), [TC-W4-014](../test-cases/test-cases.md#tc-w4-014), [TC-W4-015](../test-cases/test-cases.md#tc-w4-015), [TC-W4-016](../test-cases/test-cases.md#tc-w4-016), [TC-W4-017](../test-cases/test-cases.md#tc-w4-017), [TC-W4-018](../test-cases/test-cases.md#tc-w4-018), [TC-W4-111](../test-cases/test-cases.md#tc-w4-111), [TC-W4-019](../test-cases/test-cases.md#tc-w4-019), [TC-W4-020](../test-cases/test-cases.md#tc-w4-020), [TC-W4-021](../test-cases/test-cases.md#tc-w4-021), [TC-W4-022](../test-cases/test-cases.md#tc-w4-022) | MAPPED; conditional scope |
| [FEAT-02](../../../design/m03-ux-flow-screen-specification.md#feat-02) | FR-001 / US-001 | [TC-W4-001](../test-cases/test-cases.md#tc-w4-001), [TC-W4-002](../test-cases/test-cases.md#tc-w4-002), [TC-W4-003](../test-cases/test-cases.md#tc-w4-003) | MAPPED; conditional scope |
| [FEAT-03](../../../design/m03-ux-flow-screen-specification.md#feat-03) | FR-002 / US-002 | [TC-W4-004](../test-cases/test-cases.md#tc-w4-004), [TC-W4-005](../test-cases/test-cases.md#tc-w4-005), [TC-W4-006](../test-cases/test-cases.md#tc-w4-006) | MAPPED; conditional scope |
| [FEAT-04](../../../design/m03-ux-flow-screen-specification.md#feat-04) | FR-003 / US-003 | [TC-W4-007](../test-cases/test-cases.md#tc-w4-007), [TC-W4-008](../test-cases/test-cases.md#tc-w4-008), [TC-W4-009](../test-cases/test-cases.md#tc-w4-009) | MAPPED; conditional scope |
| [FEAT-05](../../../design/m03-ux-flow-screen-specification.md#feat-05) | FR-004 / US-004 | [TC-W4-010](../test-cases/test-cases.md#tc-w4-010), [TC-W4-011](../test-cases/test-cases.md#tc-w4-011), [TC-W4-012](../test-cases/test-cases.md#tc-w4-012) | MAPPED; conditional scope |
| [FEAT-06](../../../design/m03-ux-flow-screen-specification.md#feat-06) | FR-007, FR-008, FR-012, FR-018, FR-019, FR-023, FR-032 / US-007, US-008, US-013 | [TC-W4-023](../test-cases/test-cases.md#tc-w4-023), [TC-W4-024](../test-cases/test-cases.md#tc-w4-024), [TC-W4-025](../test-cases/test-cases.md#tc-w4-025), [TC-W4-026](../test-cases/test-cases.md#tc-w4-026), [TC-W4-027](../test-cases/test-cases.md#tc-w4-027), [TC-W4-028](../test-cases/test-cases.md#tc-w4-028), [TC-W4-029](../test-cases/test-cases.md#tc-w4-029), [TC-W4-030](../test-cases/test-cases.md#tc-w4-030), [TC-W4-031](../test-cases/test-cases.md#tc-w4-031), [TC-W4-032](../test-cases/test-cases.md#tc-w4-032), [TC-W4-033](../test-cases/test-cases.md#tc-w4-033), [TC-W4-049](../test-cases/test-cases.md#tc-w4-049), [TC-W4-053](../test-cases/test-cases.md#tc-w4-053), [TC-W4-054](../test-cases/test-cases.md#tc-w4-054), [TC-W4-055](../test-cases/test-cases.md#tc-w4-055) | MAPPED; conditional scope |
| [FEAT-07](../../../design/m03-ux-flow-screen-specification.md#feat-07) | FR-009 / US-009 | [TC-W4-034](../test-cases/test-cases.md#tc-w4-034), [TC-W4-035](../test-cases/test-cases.md#tc-w4-035), [TC-W4-036](../test-cases/test-cases.md#tc-w4-036) | MAPPED; conditional scope |
| [FEAT-08](../../../design/m03-ux-flow-screen-specification.md#feat-08) | FR-010 / US-027 | [TC-W4-103](../test-cases/test-cases.md#tc-w4-103), [TC-W4-104](../test-cases/test-cases.md#tc-w4-104), [TC-W4-105](../test-cases/test-cases.md#tc-w4-105) | MAPPED; conditional scope |
| [FEAT-09](../../../design/m03-ux-flow-screen-specification.md#feat-09) | FR-007, FR-012, FR-013, FR-014 / US-010, US-013 | [TC-W4-037](../test-cases/test-cases.md#tc-w4-037), [TC-W4-038](../test-cases/test-cases.md#tc-w4-038), [TC-W4-049](../test-cases/test-cases.md#tc-w4-049), [TC-W4-054](../test-cases/test-cases.md#tc-w4-054) | MAPPED; conditional scope |
| [FEAT-10](../../../design/m03-ux-flow-screen-specification.md#feat-10) | FR-012, FR-013, FR-014 / US-010 | [TC-W4-037](../test-cases/test-cases.md#tc-w4-037), [TC-W4-038](../test-cases/test-cases.md#tc-w4-038), [TC-W4-039](../test-cases/test-cases.md#tc-w4-039), [TC-W4-040](../test-cases/test-cases.md#tc-w4-040), [TC-W4-041](../test-cases/test-cases.md#tc-w4-041), [TC-W4-042](../test-cases/test-cases.md#tc-w4-042) | MAPPED; conditional scope |
| [FEAT-11](../../../design/m03-ux-flow-screen-specification.md#feat-11) | FR-015 / US-011 | [TC-W4-043](../test-cases/test-cases.md#tc-w4-043), [TC-W4-044](../test-cases/test-cases.md#tc-w4-044), [TC-W4-045](../test-cases/test-cases.md#tc-w4-045) | MAPPED; conditional scope |
| [FEAT-12](../../../design/m03-ux-flow-screen-specification.md#feat-12) | FR-012, FR-013, FR-014 / US-010 | [TC-W4-037](../test-cases/test-cases.md#tc-w4-037), [TC-W4-038](../test-cases/test-cases.md#tc-w4-038), [TC-W4-042](../test-cases/test-cases.md#tc-w4-042) | MAPPED; conditional scope |
| [FEAT-13](../../../design/m03-ux-flow-screen-specification.md#feat-13) | FR-016 / US-012 | [TC-W4-046](../test-cases/test-cases.md#tc-w4-046), [TC-W4-047](../test-cases/test-cases.md#tc-w4-047), [TC-W4-048](../test-cases/test-cases.md#tc-w4-048) | MAPPED; conditional scope |
| [FEAT-14](../../../design/m03-ux-flow-screen-specification.md#feat-14) | FR-017, FR-019, FR-020, FR-021 / US-014, US-016, US-017 | [TC-W4-056](../test-cases/test-cases.md#tc-w4-056), [TC-W4-057](../test-cases/test-cases.md#tc-w4-057), [TC-W4-058](../test-cases/test-cases.md#tc-w4-058), [TC-W4-059](../test-cases/test-cases.md#tc-w4-059), [TC-W4-066](../test-cases/test-cases.md#tc-w4-066), [TC-W4-067](../test-cases/test-cases.md#tc-w4-067), [TC-W4-068](../test-cases/test-cases.md#tc-w4-068), [TC-W4-069](../test-cases/test-cases.md#tc-w4-069), [TC-W4-070](../test-cases/test-cases.md#tc-w4-070), [TC-W4-071](../test-cases/test-cases.md#tc-w4-071), [TC-W4-072](../test-cases/test-cases.md#tc-w4-072), [TC-W4-073](../test-cases/test-cases.md#tc-w4-073) | MAPPED; conditional scope |
| [FEAT-15](../../../design/m03-ux-flow-screen-specification.md#feat-15) |  /  | — | DEFERRED |
| [FEAT-16](../../../design/m03-ux-flow-screen-specification.md#feat-16) | FR-022 / US-018 | [TC-W4-074](../test-cases/test-cases.md#tc-w4-074), [TC-W4-075](../test-cases/test-cases.md#tc-w4-075), [TC-W4-076](../test-cases/test-cases.md#tc-w4-076) | MAPPED; conditional scope |
| [FEAT-17](../../../design/m03-ux-flow-screen-specification.md#feat-17) | FR-007, FR-018, FR-019, FR-020, FR-023, FR-032 / US-007, US-013, US-015, US-016 | [TC-W4-024](../test-cases/test-cases.md#tc-w4-024), [TC-W4-025](../test-cases/test-cases.md#tc-w4-025), [TC-W4-026](../test-cases/test-cases.md#tc-w4-026), [TC-W4-028](../test-cases/test-cases.md#tc-w4-028), [TC-W4-050](../test-cases/test-cases.md#tc-w4-050), [TC-W4-051](../test-cases/test-cases.md#tc-w4-051), [TC-W4-052](../test-cases/test-cases.md#tc-w4-052), [TC-W4-053](../test-cases/test-cases.md#tc-w4-053), [TC-W4-055](../test-cases/test-cases.md#tc-w4-055), [TC-W4-060](../test-cases/test-cases.md#tc-w4-060), [TC-W4-061](../test-cases/test-cases.md#tc-w4-061), [TC-W4-062](../test-cases/test-cases.md#tc-w4-062), [TC-W4-063](../test-cases/test-cases.md#tc-w4-063), [TC-W4-064](../test-cases/test-cases.md#tc-w4-064), [TC-W4-065](../test-cases/test-cases.md#tc-w4-065), [TC-W4-110](../test-cases/test-cases.md#tc-w4-110), [TC-W4-066](../test-cases/test-cases.md#tc-w4-066), [TC-W4-067](../test-cases/test-cases.md#tc-w4-067), [TC-W4-068](../test-cases/test-cases.md#tc-w4-068), [TC-W4-069](../test-cases/test-cases.md#tc-w4-069), [TC-W4-070](../test-cases/test-cases.md#tc-w4-070) | MAPPED; conditional scope |
| [FEAT-18](../../../design/m03-ux-flow-screen-specification.md#feat-18) | FR-007, FR-018, FR-032 / US-007, US-015 | [TC-W4-026](../test-cases/test-cases.md#tc-w4-026), [TC-W4-061](../test-cases/test-cases.md#tc-w4-061), [TC-W4-062](../test-cases/test-cases.md#tc-w4-062), [TC-W4-065](../test-cases/test-cases.md#tc-w4-065) | MAPPED; conditional scope |
| [FEAT-19](../../../design/m03-ux-flow-screen-specification.md#feat-19) | FR-011 / US-028 | [TC-W4-106](../test-cases/test-cases.md#tc-w4-106), [TC-W4-107](../test-cases/test-cases.md#tc-w4-107), [TC-W4-108](../test-cases/test-cases.md#tc-w4-108), [TC-W4-109](../test-cases/test-cases.md#tc-w4-109) | MAPPED; conditional scope |
| [FEAT-20](../../../design/m03-ux-flow-screen-specification.md#feat-20) |  /  | — | DEFERRED |
| [FEAT-21](../../../design/m03-ux-flow-screen-specification.md#feat-21) | FR-007, FR-019, FR-023, FR-024 / US-013, US-019 | [TC-W4-050](../test-cases/test-cases.md#tc-w4-050), [TC-W4-051](../test-cases/test-cases.md#tc-w4-051), [TC-W4-053](../test-cases/test-cases.md#tc-w4-053), [TC-W4-055](../test-cases/test-cases.md#tc-w4-055), [TC-W4-077](../test-cases/test-cases.md#tc-w4-077), [TC-W4-078](../test-cases/test-cases.md#tc-w4-078), [TC-W4-081](../test-cases/test-cases.md#tc-w4-081), [TC-W4-082](../test-cases/test-cases.md#tc-w4-082) | MAPPED; conditional scope |
| [FEAT-22](../../../design/m03-ux-flow-screen-specification.md#feat-22) | FR-023, FR-024, FR-025 / US-019, US-020 | [TC-W4-079](../test-cases/test-cases.md#tc-w4-079), [TC-W4-080](../test-cases/test-cases.md#tc-w4-080), [TC-W4-081](../test-cases/test-cases.md#tc-w4-081), [TC-W4-082](../test-cases/test-cases.md#tc-w4-082), [TC-W4-083](../test-cases/test-cases.md#tc-w4-083), [TC-W4-084](../test-cases/test-cases.md#tc-w4-084), [TC-W4-086](../test-cases/test-cases.md#tc-w4-086) | MAPPED; conditional scope |
| [FEAT-23](../../../design/m03-ux-flow-screen-specification.md#feat-23) | FR-026 / US-021 | [TC-W4-087](../test-cases/test-cases.md#tc-w4-087), [TC-W4-088](../test-cases/test-cases.md#tc-w4-088), [TC-W4-089](../test-cases/test-cases.md#tc-w4-089) | MAPPED; conditional scope |
| [FEAT-24](../../../design/m03-ux-flow-screen-specification.md#feat-24) | FR-027 / US-022 | [TC-W4-090](../test-cases/test-cases.md#tc-w4-090), [TC-W4-091](../test-cases/test-cases.md#tc-w4-091), [TC-W4-092](../test-cases/test-cases.md#tc-w4-092) | MAPPED; conditional scope |
| [FEAT-25](../../../design/m03-ux-flow-screen-specification.md#feat-25) | FR-024, FR-025 / US-020 | [TC-W4-084](../test-cases/test-cases.md#tc-w4-084), [TC-W4-085](../test-cases/test-cases.md#tc-w4-085), [TC-W4-086](../test-cases/test-cases.md#tc-w4-086) | MAPPED; conditional scope |
| [FEAT-26](../../../design/m03-ux-flow-screen-specification.md#feat-26) | FR-028 / US-023 | [TC-W4-093](../test-cases/test-cases.md#tc-w4-093), [TC-W4-094](../test-cases/test-cases.md#tc-w4-094) | MAPPED; conditional scope |
| [FEAT-27](../../../design/m03-ux-flow-screen-specification.md#feat-27) | FR-029 / US-024 | [TC-W4-095](../test-cases/test-cases.md#tc-w4-095), [TC-W4-096](../test-cases/test-cases.md#tc-w4-096), [TC-W4-097](../test-cases/test-cases.md#tc-w4-097) | MAPPED; conditional scope |
| [FEAT-28](../../../design/m03-ux-flow-screen-specification.md#feat-28) | FR-030 / US-025 | [TC-W4-098](../test-cases/test-cases.md#tc-w4-098), [TC-W4-099](../test-cases/test-cases.md#tc-w4-099), [TC-W4-100](../test-cases/test-cases.md#tc-w4-100) | MAPPED; conditional scope |
| [FEAT-29](../../../design/m03-ux-flow-screen-specification.md#feat-29) | FR-031 / US-026 | [TC-W4-101](../test-cases/test-cases.md#tc-w4-101), [TC-W4-102](../test-cases/test-cases.md#tc-w4-102) | MAPPED; conditional scope |


## AC → case → execution/evidence

| AC | FR / US / VI | Case / design | Full AC execution | Subset execution / evidence |
| --- | --- | --- | --- | --- |
| [AC-001](../../../product/acceptance-criteria.md#ac-001) | FR-001 / US-001 / VI-1 | [TC-W4-001](../test-cases/test-cases.md#tc-w4-001) / DESIGNED | NOT RUN | — |
| [AC-002](../../../product/acceptance-criteria.md#ac-002) | FR-001 / US-001 / VI-1 | [TC-W4-002](../test-cases/test-cases.md#tc-w4-002) / DESIGNED | NOT RUN | — |
| [AC-003](../../../product/acceptance-criteria.md#ac-003) | FR-001 / US-001 / VI-1 | [TC-W4-003](../test-cases/test-cases.md#tc-w4-003) / DESIGNED | NOT RUN | — |
| [AC-004](../../../product/acceptance-criteria.md#ac-004) | FR-002 / US-002 / VI-3 | [TC-W4-004](../test-cases/test-cases.md#tc-w4-004) / DESIGNED | NOT RUN | — |
| [AC-005](../../../product/acceptance-criteria.md#ac-005) | FR-002 / US-002 / VI-3 | [TC-W4-005](../test-cases/test-cases.md#tc-w4-005) / DESIGNED | NOT RUN | — |
| [AC-006](../../../product/acceptance-criteria.md#ac-006) | FR-002 / US-002 / VI-3 | [TC-W4-006](../test-cases/test-cases.md#tc-w4-006) / DESIGNED | NOT RUN | — |
| [AC-007](../../../product/acceptance-criteria.md#ac-007) | FR-003 / US-003 / VI-3 | [TC-W4-007](../test-cases/test-cases.md#tc-w4-007) / DESIGNED | NOT RUN | — |
| [AC-008](../../../product/acceptance-criteria.md#ac-008) | FR-003 / US-003 / VI-3 | [TC-W4-008](../test-cases/test-cases.md#tc-w4-008) / DESIGNED | NOT RUN | — |
| [AC-009](../../../product/acceptance-criteria.md#ac-009) | FR-003 / US-003 / VI-3 | [TC-W4-009](../test-cases/test-cases.md#tc-w4-009) / DESIGNED | NOT RUN | — |
| [AC-010](../../../product/acceptance-criteria.md#ac-010) | FR-004 / US-004 / VI-4 | [TC-W4-010](../test-cases/test-cases.md#tc-w4-010) / DESIGNED | NOT RUN | — |
| [AC-011](../../../product/acceptance-criteria.md#ac-011) | FR-004 / US-004 / VI-4 | [TC-W4-011](../test-cases/test-cases.md#tc-w4-011) / DESIGNED | NOT RUN | — |
| [AC-012](../../../product/acceptance-criteria.md#ac-012) | FR-004 / US-004 / VI-4 | [TC-W4-012](../test-cases/test-cases.md#tc-w4-012) / DESIGNED | NOT RUN | — |
| [AC-013](../../../product/acceptance-criteria.md#ac-013) | FR-005 / US-005 / VI-1 | [TC-W4-013](../test-cases/test-cases.md#tc-w4-013) / DESIGNED | NOT RUN | [TC-W4-013-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-013-a37-01); [TC-W4-013-A37-02 PASS](../test-cases/android-api37-test-cases.md#tc-w4-013-a37-02) |
| [AC-014](../../../product/acceptance-criteria.md#ac-014) | FR-005 / US-005 / VI-1 | [TC-W4-014](../test-cases/test-cases.md#tc-w4-014) / DESIGNED | NOT RUN | [TC-W4-014-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-014-a37-01); [TC-W4-014-A37-02 PASS](../test-cases/android-api37-test-cases.md#tc-w4-014-a37-02); [TC-W4-014-A37-03 PASS](../test-cases/android-api37-test-cases.md#tc-w4-014-a37-03); [TC-W4-014-A37-04 PASS](../test-cases/android-api37-test-cases.md#tc-w4-014-a37-04); [TC-W4-014-A37-05 PASS](../test-cases/android-api37-test-cases.md#tc-w4-014-a37-05); [TC-W4-014-A37-06 PASS](../test-cases/android-api37-test-cases.md#tc-w4-014-a37-06); [TC-W4-014-A37-07 PASS](../test-cases/android-api37-test-cases.md#tc-w4-014-a37-07); [TC-W4-014-A37-08 PASS](../test-cases/android-api37-test-cases.md#tc-w4-014-a37-08); [TC-W4-014-A37-09 PASS](../test-cases/android-api37-test-cases.md#tc-w4-014-a37-09); [TC-W4-014-L07 PASS](../test-cases/test-cases.md#tc-w4-014-l07); [TC-W4-014-L08 PASS](../test-cases/test-cases.md#tc-w4-014-l08) |
| [AC-015](../../../product/acceptance-criteria.md#ac-015) | FR-005 / US-005 / VI-1 | [TC-W4-015](../test-cases/test-cases.md#tc-w4-015) / DESIGNED | NOT RUN | [TC-W4-015-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-015-a37-01); [TC-W4-015-A37-02 PASS](../test-cases/android-api37-test-cases.md#tc-w4-015-a37-02); [TC-W4-015-A37-03 PASS](../test-cases/android-api37-test-cases.md#tc-w4-015-a37-03); [TC-W4-015-A37-04 PASS](../test-cases/android-api37-test-cases.md#tc-w4-015-a37-04); [TC-W4-015-A37-05 PASS](../test-cases/android-api37-test-cases.md#tc-w4-015-a37-05); [TC-W4-015-A37-06 PASS](../test-cases/android-api37-test-cases.md#tc-w4-015-a37-06); [TC-W4-015-A37-07 PASS](../test-cases/android-api37-test-cases.md#tc-w4-015-a37-07); [TC-W4-015-A37-08 PASS](../test-cases/android-api37-test-cases.md#tc-w4-015-a37-08) |
| [AC-016](../../../product/acceptance-criteria.md#ac-016) | FR-005 / US-005 / VI-1 | [TC-W4-016](../test-cases/test-cases.md#tc-w4-016) / DESIGNED | NOT RUN | [TC-W4-016-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-016-a37-01) |
| [AC-017](../../../product/acceptance-criteria.md#ac-017) | FR-005 / US-005 / VI-1 | [TC-W4-017](../test-cases/test-cases.md#tc-w4-017) / DESIGNED | NOT RUN | [TC-W4-017-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-017-a37-01); [TC-W4-017-A37-02 PASS](../test-cases/android-api37-test-cases.md#tc-w4-017-a37-02) |
| [AC-018](../../../product/acceptance-criteria.md#ac-018) | FR-005 / US-005 / VI-1 | [TC-W4-018](../test-cases/test-cases.md#tc-w4-018) / BLOCKED_EXPECTED | NOT RUN | — |
| [AC-111](../../../product/acceptance-criteria.md#ac-111) | FR-005 / US-005 / VI-1 | [TC-W4-111](../test-cases/test-cases.md#tc-w4-111) / DESIGNED | NOT RUN | [A37-01 FAIL harness](../test-cases/android-api37-test-cases.md#tc-w4-111-a37-01); [A37-02 PASS](../test-cases/android-api37-test-cases.md#tc-w4-111-a37-02); [A37-03 PASS subset](../test-cases/android-api37-test-cases.md#tc-w4-111-a37-03) |
| [AC-019](../../../product/acceptance-criteria.md#ac-019) | FR-006 / US-006 / VI-1 | [TC-W4-019](../test-cases/test-cases.md#tc-w4-019) / DESIGNED | NOT RUN | — |
| [AC-020](../../../product/acceptance-criteria.md#ac-020) | FR-006 / US-006 / VI-1 | [TC-W4-020](../test-cases/test-cases.md#tc-w4-020) / DESIGNED | NOT RUN | [TC-W4-020-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-020-a37-01) |
| [AC-021](../../../product/acceptance-criteria.md#ac-021) | FR-006 / US-006 / VI-1 | [TC-W4-021](../test-cases/test-cases.md#tc-w4-021) / DESIGNED | NOT RUN | [TC-W4-021-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-021-a37-01) |
| [AC-022](../../../product/acceptance-criteria.md#ac-022) | FR-006 / US-006 / VI-1 | [TC-W4-022](../test-cases/test-cases.md#tc-w4-022) / BLOCKED_EXPECTED | NOT RUN | — |
| [AC-023](../../../product/acceptance-criteria.md#ac-023) | FR-007 / US-007 / VI-1 | [TC-W4-023](../test-cases/test-cases.md#tc-w4-023) / DESIGNED | NOT RUN | — |
| [AC-024](../../../product/acceptance-criteria.md#ac-024) | FR-007, FR-018 / US-007 / VI-1 | [TC-W4-024](../test-cases/test-cases.md#tc-w4-024) / DESIGNED | NOT RUN | — |
| [AC-025](../../../product/acceptance-criteria.md#ac-025) | FR-007, FR-018 / US-007 / VI-1 | [TC-W4-025](../test-cases/test-cases.md#tc-w4-025) / DESIGNED | NOT RUN | — |
| [AC-026](../../../product/acceptance-criteria.md#ac-026) | FR-007, FR-018, FR-032 / US-007 / VI-1 | [TC-W4-026](../test-cases/test-cases.md#tc-w4-026) / DESIGNED | NOT RUN | — |
| [AC-027](../../../product/acceptance-criteria.md#ac-027) | FR-007 / US-007 / VI-1 | [TC-W4-027](../test-cases/test-cases.md#tc-w4-027) / DESIGNED | NOT RUN | — |
| [AC-028](../../../product/acceptance-criteria.md#ac-028) | FR-007, FR-018 / US-007 / VI-1 | [TC-W4-028](../test-cases/test-cases.md#tc-w4-028) / DESIGNED | NOT RUN | — |
| [AC-029](../../../product/acceptance-criteria.md#ac-029) | FR-008 / US-008 / VI-1 | [TC-W4-029](../test-cases/test-cases.md#tc-w4-029) / DESIGNED | NOT RUN | [TC-W4-029-A37-01 NOT RUN](../test-cases/android-api37-test-cases.md#tc-w4-029-a37-01) |
| [AC-030](../../../product/acceptance-criteria.md#ac-030) | FR-008 / US-008 / VI-1 | [TC-W4-030](../test-cases/test-cases.md#tc-w4-030) / DESIGNED | NOT RUN | — |
| [AC-031](../../../product/acceptance-criteria.md#ac-031) | FR-008 / US-008 / VI-1 | [TC-W4-031](../test-cases/test-cases.md#tc-w4-031) / DESIGNED | NOT RUN | [TC-W4-031-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-031-a37-01); [TC-W4-031-A37-02 PASS](../test-cases/android-api37-test-cases.md#tc-w4-031-a37-02) |
| [AC-032](../../../product/acceptance-criteria.md#ac-032) | FR-008 / US-008 / VI-1 | [TC-W4-032](../test-cases/test-cases.md#tc-w4-032) / DESIGNED | NOT RUN | [TC-W4-032-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-032-a37-01) |
| [AC-033](../../../product/acceptance-criteria.md#ac-033) | FR-008 / US-008 / VI-1 | [TC-W4-033](../test-cases/test-cases.md#tc-w4-033) / DESIGNED | NOT RUN | [TC-W4-033-A37-01 NOT RUN](../test-cases/android-api37-test-cases.md#tc-w4-033-a37-01) |
| [AC-034](../../../product/acceptance-criteria.md#ac-034) | FR-009 / US-009 / VI-3 | [TC-W4-034](../test-cases/test-cases.md#tc-w4-034) / DESIGNED | NOT RUN | — |
| [AC-035](../../../product/acceptance-criteria.md#ac-035) | FR-009 / US-009 / VI-3 | [TC-W4-035](../test-cases/test-cases.md#tc-w4-035) / DESIGNED | NOT RUN | — |
| [AC-036](../../../product/acceptance-criteria.md#ac-036) | FR-009 / US-009 / VI-3 | [TC-W4-036](../test-cases/test-cases.md#tc-w4-036) / BLOCKED_EXPECTED | NOT RUN | — |
| [AC-037](../../../product/acceptance-criteria.md#ac-037) | FR-012, FR-013, FR-014 / US-010 / VI-1 | [TC-W4-037](../test-cases/test-cases.md#tc-w4-037) / DESIGNED | NOT RUN | — |
| [AC-038](../../../product/acceptance-criteria.md#ac-038) | FR-012, FR-013, FR-014 / US-010 / VI-1 | [TC-W4-038](../test-cases/test-cases.md#tc-w4-038) / DESIGNED | NOT RUN | — |
| [AC-039](../../../product/acceptance-criteria.md#ac-039) | FR-014 / US-010 / VI-1 | [TC-W4-039](../test-cases/test-cases.md#tc-w4-039) / DESIGNED | NOT RUN | — |
| [AC-040](../../../product/acceptance-criteria.md#ac-040) | FR-014 / US-010 / VI-1 | [TC-W4-040](../test-cases/test-cases.md#tc-w4-040) / DESIGNED | NOT RUN | — |
| [AC-041](../../../product/acceptance-criteria.md#ac-041) | FR-014 / US-010 / VI-1 | [TC-W4-041](../test-cases/test-cases.md#tc-w4-041) / DESIGNED | NOT RUN | — |
| [AC-042](../../../product/acceptance-criteria.md#ac-042) | FR-013, FR-014 / US-010 / VI-1 | [TC-W4-042](../test-cases/test-cases.md#tc-w4-042) / DESIGNED | NOT RUN | — |
| [AC-043](../../../product/acceptance-criteria.md#ac-043) | FR-015 / US-011 / VI-3 | [TC-W4-043](../test-cases/test-cases.md#tc-w4-043) / DESIGNED | NOT RUN | — |
| [AC-044](../../../product/acceptance-criteria.md#ac-044) | FR-015 / US-011 / VI-3 | [TC-W4-044](../test-cases/test-cases.md#tc-w4-044) / DESIGNED | NOT RUN | — |
| [AC-045](../../../product/acceptance-criteria.md#ac-045) | FR-015 / US-011 / VI-3 | [TC-W4-045](../test-cases/test-cases.md#tc-w4-045) / DESIGNED | NOT RUN | — |
| [AC-046](../../../product/acceptance-criteria.md#ac-046) | FR-016 / US-012 / VI-3 | [TC-W4-046](../test-cases/test-cases.md#tc-w4-046) / DESIGNED | NOT RUN | — |
| [AC-047](../../../product/acceptance-criteria.md#ac-047) | FR-016 / US-012 / VI-3 | [TC-W4-047](../test-cases/test-cases.md#tc-w4-047) / DESIGNED | NOT RUN | — |
| [AC-048](../../../product/acceptance-criteria.md#ac-048) | FR-016 / US-012 / VI-3 | [TC-W4-048](../test-cases/test-cases.md#tc-w4-048) / DESIGNED | NOT RUN | — |
| [AC-049](../../../product/acceptance-criteria.md#ac-049) | FR-007, FR-012 / US-013 / VI-1 | [TC-W4-049](../test-cases/test-cases.md#tc-w4-049) / DESIGNED | NOT RUN | — |
| [AC-050](../../../product/acceptance-criteria.md#ac-050) | FR-019, FR-023 / US-013 / VI-1 | [TC-W4-050](../test-cases/test-cases.md#tc-w4-050) / DESIGNED | NOT RUN | — |
| [AC-051](../../../product/acceptance-criteria.md#ac-051) | FR-019, FR-023 / US-013 / VI-1 | [TC-W4-051](../test-cases/test-cases.md#tc-w4-051) / DESIGNED | NOT RUN | — |
| [AC-052](../../../product/acceptance-criteria.md#ac-052) | FR-019 / US-013 / VI-1 | [TC-W4-052](../test-cases/test-cases.md#tc-w4-052) / DESIGNED | NOT RUN | — |
| [AC-053](../../../product/acceptance-criteria.md#ac-053) | FR-007, FR-019, FR-023 / US-013 / VI-1 | [TC-W4-053](../test-cases/test-cases.md#tc-w4-053) / DESIGNED | NOT RUN | — |
| [AC-054](../../../product/acceptance-criteria.md#ac-054) | FR-007, FR-012 / US-013 / VI-1 | [TC-W4-054](../test-cases/test-cases.md#tc-w4-054) / DESIGNED | NOT RUN | — |
| [AC-055](../../../product/acceptance-criteria.md#ac-055) | FR-007, FR-019, FR-023 / US-013 / VI-1 | [TC-W4-055](../test-cases/test-cases.md#tc-w4-055) / DESIGNED | NOT RUN | — |
| [AC-056](../../../product/acceptance-criteria.md#ac-056) | FR-017 / US-014 / VI-2 | [TC-W4-056](../test-cases/test-cases.md#tc-w4-056) / DESIGNED | NOT RUN | [TC-W4-056-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-056-a37-01) |
| [AC-057](../../../product/acceptance-criteria.md#ac-057) | FR-017 / US-014 / VI-2 | [TC-W4-057](../test-cases/test-cases.md#tc-w4-057) / DESIGNED | NOT RUN | — |
| [AC-058](../../../product/acceptance-criteria.md#ac-058) | FR-017 / US-014 / VI-2 | [TC-W4-058](../test-cases/test-cases.md#tc-w4-058) / DESIGNED | NOT RUN | — |
| [AC-059](../../../product/acceptance-criteria.md#ac-059) | FR-017 / US-014 / VI-2 | [TC-W4-059](../test-cases/test-cases.md#tc-w4-059) / DESIGNED | NOT RUN | — |
| [AC-060](../../../product/acceptance-criteria.md#ac-060) | FR-018 / US-015 / VI-2 | [TC-W4-060](../test-cases/test-cases.md#tc-w4-060) / DESIGNED | NOT RUN | [TC-W4-060-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-060-a37-01) |
| [AC-061](../../../product/acceptance-criteria.md#ac-061) | FR-018, FR-032 / US-015 / VI-2 | [TC-W4-061](../test-cases/test-cases.md#tc-w4-061) / DESIGNED | NOT RUN | — |
| [AC-062](../../../product/acceptance-criteria.md#ac-062) | FR-018, FR-032 / US-015 / VI-2 | [TC-W4-062](../test-cases/test-cases.md#tc-w4-062) / DESIGNED | NOT RUN | — |
| [AC-063](../../../product/acceptance-criteria.md#ac-063) | FR-018 / US-015 / VI-2 | [TC-W4-063](../test-cases/test-cases.md#tc-w4-063) / DESIGNED | NOT RUN | [TC-W4-063-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-063-a37-01) |
| [AC-064](../../../product/acceptance-criteria.md#ac-064) | FR-018 / US-015 / VI-2 | [TC-W4-064](../test-cases/test-cases.md#tc-w4-064) / DESIGNED | NOT RUN | [TC-W4-064-A37-01 PASS subset](../test-cases/android-api37-test-cases.md#tc-w4-064-a37-01); [TC-W4-064-L01 PASS logic](../test-cases/test-cases.md#tc-w4-064-l01) |
| [AC-065](../../../product/acceptance-criteria.md#ac-065) | FR-018, FR-032 / US-015 / VI-2 | [TC-W4-065](../test-cases/test-cases.md#tc-w4-065) / BLOCKED_EXPECTED | NOT RUN | — |
| [AC-110](../../../product/acceptance-criteria.md#ac-110) | FR-018 / US-015 / VI-2 | [TC-W4-110](../test-cases/test-cases.md#tc-w4-110) / DESIGNED | NOT RUN | [TC-W4-064-L01 PASS logic subset](../test-cases/test-cases.md#tc-w4-064-l01) |
| [AC-066](../../../product/acceptance-criteria.md#ac-066) | FR-019, FR-020 / US-016 / VI-2 | [TC-W4-066](../test-cases/test-cases.md#tc-w4-066) / DESIGNED | NOT RUN | — |
| [AC-067](../../../product/acceptance-criteria.md#ac-067) | FR-019, FR-020 / US-016 / VI-2 | [TC-W4-067](../test-cases/test-cases.md#tc-w4-067) / DESIGNED | NOT RUN | — |
| [AC-068](../../../product/acceptance-criteria.md#ac-068) | FR-019, FR-020 / US-016 / VI-2 | [TC-W4-068](../test-cases/test-cases.md#tc-w4-068) / DESIGNED | NOT RUN | — |
| [AC-069](../../../product/acceptance-criteria.md#ac-069) | FR-019, FR-020 / US-016 / VI-2 | [TC-W4-069](../test-cases/test-cases.md#tc-w4-069) / DESIGNED | NOT RUN | [TC-W4-069-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-069-a37-01) |
| [AC-070](../../../product/acceptance-criteria.md#ac-070) | FR-020 / US-016 / VI-2 | [TC-W4-070](../test-cases/test-cases.md#tc-w4-070) / DESIGNED | NOT RUN | — |
| [AC-071](../../../product/acceptance-criteria.md#ac-071) | FR-021 / US-017 / VI-2 | [TC-W4-071](../test-cases/test-cases.md#tc-w4-071) / DESIGNED | NOT RUN | [TC-W4-071-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-071-a37-01) |
| [AC-072](../../../product/acceptance-criteria.md#ac-072) | FR-021 / US-017 / VI-2 | [TC-W4-072](../test-cases/test-cases.md#tc-w4-072) / DESIGNED | NOT RUN | [TC-W4-072-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-072-a37-01); [TC-W4-072-A37-02 PASS keyboard subset](../test-cases/android-api37-test-cases.md#tc-w4-072-a37-02) |
| [AC-073](../../../product/acceptance-criteria.md#ac-073) | FR-021 / US-017 / VI-2 | [TC-W4-073](../test-cases/test-cases.md#tc-w4-073) / DESIGNED | NOT RUN | [TC-W4-064-L01 PASS logic subset](../test-cases/test-cases.md#tc-w4-064-l01); stale target guard only, not native late-response/lifecycle |
| [AC-074](../../../product/acceptance-criteria.md#ac-074) | FR-022 / US-018 / VI-4 | [TC-W4-074](../test-cases/test-cases.md#tc-w4-074) / DESIGNED | NOT RUN | — |
| [AC-075](../../../product/acceptance-criteria.md#ac-075) | FR-022 / US-018 / VI-4 | [TC-W4-075](../test-cases/test-cases.md#tc-w4-075) / DESIGNED | NOT RUN | — |
| [AC-076](../../../product/acceptance-criteria.md#ac-076) | FR-022 / US-018 / VI-4 | [TC-W4-076](../test-cases/test-cases.md#tc-w4-076) / DESIGNED | NOT RUN | — |
| [AC-077](../../../product/acceptance-criteria.md#ac-077) | FR-023 / US-019 / VI-1 | [TC-W4-077](../test-cases/test-cases.md#tc-w4-077) / DESIGNED | NOT RUN | [TC-W4-077-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-077-a37-01); [TC-W4-077-A37-02 PASS](../test-cases/android-api37-test-cases.md#tc-w4-077-a37-02); [TC-W4-077-L01 PASS logic](../test-cases/test-cases.md#tc-w4-077-l01); [TC-W4-079-L01 PASS](../test-cases/test-cases.md#tc-w4-079-l01) |
| [AC-078](../../../product/acceptance-criteria.md#ac-078) | FR-023 / US-019 / VI-1 | [TC-W4-078](../test-cases/test-cases.md#tc-w4-078) / DESIGNED | NOT RUN | — |
| [AC-079](../../../product/acceptance-criteria.md#ac-079) | FR-024 / US-019 / VI-1 | [TC-W4-079](../test-cases/test-cases.md#tc-w4-079) / DESIGNED | NOT RUN | [TC-W4-079-A37-01 PASS](../test-cases/android-api37-test-cases.md#tc-w4-079-a37-01); [TC-W4-079-L01 PASS](../test-cases/test-cases.md#tc-w4-079-l01) |
| [AC-080](../../../product/acceptance-criteria.md#ac-080) | FR-024 / US-019 / VI-1 | [TC-W4-080](../test-cases/test-cases.md#tc-w4-080) / DESIGNED | NOT RUN | — |
| [AC-081](../../../product/acceptance-criteria.md#ac-081) | FR-023, FR-024 / US-019 / VI-1 | [TC-W4-081](../test-cases/test-cases.md#tc-w4-081) / DESIGNED | NOT RUN | [TC-W4-081-L01 PASS](../test-cases/test-cases.md#tc-w4-081-l01) |
| [AC-082](../../../product/acceptance-criteria.md#ac-082) | FR-023, FR-024 / US-019 / VI-1 | [TC-W4-082](../test-cases/test-cases.md#tc-w4-082) / DESIGNED | NOT RUN | — |
| [AC-083](../../../product/acceptance-criteria.md#ac-083) | FR-024 / US-019 / VI-1 | [TC-W4-083](../test-cases/test-cases.md#tc-w4-083) / BLOCKED_EXPECTED | NOT RUN | — |
| [AC-084](../../../product/acceptance-criteria.md#ac-084) | FR-024, FR-025 / US-020 / VI-1 | [TC-W4-084](../test-cases/test-cases.md#tc-w4-084) / DESIGNED | NOT RUN | [TC-W4-084-A37-01 PASS warm offline subset](../test-cases/android-api37-test-cases.md#tc-w4-084-a37-01) |
| [AC-085](../../../product/acceptance-criteria.md#ac-085) | FR-025 / US-020 / VI-1 | [TC-W4-085](../test-cases/test-cases.md#tc-w4-085) / DESIGNED | NOT RUN | — |
| [AC-086](../../../product/acceptance-criteria.md#ac-086) | FR-024, FR-025 / US-020 / VI-1 | [TC-W4-086](../test-cases/test-cases.md#tc-w4-086) / DESIGNED | NOT RUN | — |
| [AC-087](../../../product/acceptance-criteria.md#ac-087) | FR-026 / US-021 / VI-4 | [TC-W4-087](../test-cases/test-cases.md#tc-w4-087) / DESIGNED | NOT RUN | — |
| [AC-088](../../../product/acceptance-criteria.md#ac-088) | FR-026 / US-021 / VI-4 | [TC-W4-088](../test-cases/test-cases.md#tc-w4-088) / DESIGNED | NOT RUN | — |
| [AC-089](../../../product/acceptance-criteria.md#ac-089) | FR-026 / US-021 / VI-4 | [TC-W4-089](../test-cases/test-cases.md#tc-w4-089) / BLOCKED_EXPECTED | NOT RUN | — |
| [AC-090](../../../product/acceptance-criteria.md#ac-090) | FR-027 / US-022 / VI-4 | [TC-W4-090](../test-cases/test-cases.md#tc-w4-090) / DESIGNED | NOT RUN | — |
| [AC-091](../../../product/acceptance-criteria.md#ac-091) | FR-027 / US-022 / VI-4 | [TC-W4-091](../test-cases/test-cases.md#tc-w4-091) / DESIGNED | NOT RUN | — |
| [AC-092](../../../product/acceptance-criteria.md#ac-092) | FR-027 / US-022 / VI-4 | [TC-W4-092](../test-cases/test-cases.md#tc-w4-092) / BLOCKED_EXPECTED | NOT RUN | — |
| [AC-093](../../../product/acceptance-criteria.md#ac-093) | FR-028 / US-023 / VI-4 | [TC-W4-093](../test-cases/test-cases.md#tc-w4-093) / DESIGNED | NOT RUN | — |
| [AC-094](../../../product/acceptance-criteria.md#ac-094) | FR-028 / US-023 / VI-4 | [TC-W4-094](../test-cases/test-cases.md#tc-w4-094) / DESIGNED | NOT RUN | — |
| [AC-095](../../../product/acceptance-criteria.md#ac-095) | FR-029 / US-024 / VI-4 | [TC-W4-095](../test-cases/test-cases.md#tc-w4-095) / DESIGNED | NOT RUN | — |
| [AC-096](../../../product/acceptance-criteria.md#ac-096) | FR-029 / US-024 / VI-4 | [TC-W4-096](../test-cases/test-cases.md#tc-w4-096) / DESIGNED | NOT RUN | — |
| [AC-097](../../../product/acceptance-criteria.md#ac-097) | FR-029 / US-024 / VI-4 | [TC-W4-097](../test-cases/test-cases.md#tc-w4-097) / DESIGNED | NOT RUN | — |
| [AC-098](../../../product/acceptance-criteria.md#ac-098) | FR-030 / US-025 / VI-4 | [TC-W4-098](../test-cases/test-cases.md#tc-w4-098) / DESIGNED | NOT RUN | — |
| [AC-099](../../../product/acceptance-criteria.md#ac-099) | FR-030 / US-025 / VI-4 | [TC-W4-099](../test-cases/test-cases.md#tc-w4-099) / DESIGNED | NOT RUN | — |
| [AC-100](../../../product/acceptance-criteria.md#ac-100) | FR-030 / US-025 / VI-4 | [TC-W4-100](../test-cases/test-cases.md#tc-w4-100) / BLOCKED_EXPECTED | NOT RUN | — |
| [AC-101](../../../product/acceptance-criteria.md#ac-101) | FR-031 / US-026 / VI-4 | [TC-W4-101](../test-cases/test-cases.md#tc-w4-101) / DESIGNED | NOT RUN | — |
| [AC-102](../../../product/acceptance-criteria.md#ac-102) | FR-031 / US-026 / VI-4 | [TC-W4-102](../test-cases/test-cases.md#tc-w4-102) / DESIGNED | NOT RUN | — |
| [AC-103](../../../product/acceptance-criteria.md#ac-103) | FR-010 / US-027 / VI-3 | [TC-W4-103](../test-cases/test-cases.md#tc-w4-103) / DESIGNED | NOT RUN | — |
| [AC-104](../../../product/acceptance-criteria.md#ac-104) | FR-010 / US-027 / VI-3 | [TC-W4-104](../test-cases/test-cases.md#tc-w4-104) / DESIGNED | NOT RUN | — |
| [AC-105](../../../product/acceptance-criteria.md#ac-105) | FR-010 / US-027 / VI-3 | [TC-W4-105](../test-cases/test-cases.md#tc-w4-105) / DESIGNED | NOT RUN | — |
| [AC-106](../../../product/acceptance-criteria.md#ac-106) | FR-011 / US-028 / VI-3 | [TC-W4-106](../test-cases/test-cases.md#tc-w4-106) / DESIGNED | NOT RUN | — |
| [AC-107](../../../product/acceptance-criteria.md#ac-107) | FR-011 / US-028 / VI-3 | [TC-W4-107](../test-cases/test-cases.md#tc-w4-107) / DESIGNED | NOT RUN | — |
| [AC-108](../../../product/acceptance-criteria.md#ac-108) | FR-011 / US-028 / VI-3 | [TC-W4-108](../test-cases/test-cases.md#tc-w4-108) / DESIGNED | NOT RUN | — |
| [AC-109](../../../product/acceptance-criteria.md#ac-109) | FR-011 / US-028 / VI-3 | [TC-W4-109](../test-cases/test-cases.md#tc-w4-109) / BLOCKED_EXPECTED | NOT RUN | — |

