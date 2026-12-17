---
artifact: qa-handoff
status: draft
owner: M10
issue: 44
---

# W4-10 — Nhận bàn giao và yêu cầu phối hợp

Nguồn: [issue và baseline đã rà](../planning/w4-10-readiness-review-2026-12-02.md), [case](../test-cases/test-cases.md), [matrix](../traceability/ac-traceability-matrix.md), [PO hiện hành](../../../../docs/product/decision-log.md#po-2026-12-02-01). Các yêu cầu dưới đây mới là bản nháp, chưa gửi hoặc được owner nhận lịch.

## Checklist nhận bàn giao

| Đầu vào | Cần có | Hiện tại |
| --- | --- | --- |
| Build/runtime | App commit/build ID, cách chạy, OS/runtime tương thích, package ID và màn hình đã tích hợp | Expo Go mock kiểm được trên emulator Android 17/API 37, app commit `e627987e8097c11d308a31900056ac43149cc629`; cần APK/build tích hợp cho offline/Week4/API/iOS |
| Test contracts | Input/output/state/ack/lifecycle được review; phân biệt logical request/check/revision/record | Có contract mock cũ để regression; phần Week4 mới còn pending |
| Fixture | ID/version, schemaVersion, input, expected, nguồn/quyền/freshness/coverage | Mock hiện có được dùng cho Node; release/native fixture mới chưa xác nhận |
| Trigger/reset | Cách kích hoạt error/unknown/late/stale/read/write/legacy, reset an toàn trên dữ liệu QA | Một số mock UI hiện có đã chạy; busy/cancel window không bắt được; native storage fault/legacy cần trigger và fixture được review |
| Evidence | Dataset/model/prompt/contract versions, logs đã bỏ secret, người review | Chưa đủ cho real AI/pilot |
| Scope conditional | Should/Could nào được chọn, phần nào chưa triển khai | Không suy mọi Should/Could là cam kết |
| Fix | Issue, commit fix, build, phạm vi ảnh hưởng, cách tái hiện gốc | Chưa có fix mới được bàn giao cho lượt này |

## Nhóm case và đầu vào

| Nhóm | Case | Đầu mối cần phối hợp | Điều kiện để chạy |
| --- | --- | --- | --- |
| Input/budget/generation mock/draft logic | TC-W4-013–022, 029/031–033, 056–060/063/064/066/069–073/110 (chỉ subset logic) | M10 với contract hiện có | Node chạy được; UI/native vẫn cần runtime; không chốt expected incomplete |
| Catalog/ledger/travel | 001–012, 034–048, 103–109 | M02/M03/M08/M09 | Manifest/fixture/expected/representation review; Should/Could đúng scope |
| Initial/draft soft ack | 049–054, 058/067/068 | M03/M09, M06/M07 consumer | Identity/lifecycle/ack/check/save boundary được review và build tích hợp |
| API/AI | 023–030, 034–036 | M08/M09; M02 dữ liệu | Backend/provider/version/quota/fault trigger, không fallback mock để tính success |
| Native storage | 077–086 | M06 implementation, M09 contract/runtime; M02 fixture | Runtime + schema 0.2/0.1 + trigger read/write; không clear/migrate |
| UI DS3/a11y | 017/111 và màn hình trong matrix | M04/M05 + owner màn hình | Build tích hợp, đo trên device; Android/iOS tách riêng |
| Rename/delete/map/support | 074–076, 087–102 | Owner theo issue, M01 cho selection/behavior pending | Chỉ phần được chọn; không tự triển khai Could |
| Pilot/DS3-P01 | Evaluation/Present tách AC runtime | M08/M10 và owner thiết kế | Manifest/expected/heldout khóa; quota; hoặc môi trường đối chứng mới cho Present |

REQ-FX-USxxx trong test-cases là nhu cầu QA đề xuất. Chưa ghi ID/version chính thức thay M02.

## Bản nháp gửi M02

M10 đã chuẩn bị mapping và case W4-10/#44. Nhờ M02 bàn giao manifest/dataset hoặc fixture có ID/version, schema, nguồn/quyền, freshness/coverage, input/expected và mapping case. Cần riêng dữ liệu thiếu giá/giờ/chặng, out-of-whitelist, known-zero/unknown/N-A và storage 0.2/0.1 cho nhánh tương ứng. Xin ghi cơ chế seed/reset đã review, không ảnh hưởng dữ liệu cá nhân. REQ-FX trong hồ sơ mới là đề xuất, chưa coi đã được chấp nhận.

## Bản nháp gửi M03/M09

Nhờ review/bàn giao contract lifecycle và identity cho generation/check/draft/revision/proposal/ack, apply/save boundary và fault trigger cho late/stale/wrong-target. Policy explicit ack đã duyệt; phần cần là representation/contract/build để test. Nhờ M09 hỗ trợ runtime Android khi tooling đã chuẩn bị, ghi app/package/build và cách đóng tiến trình an toàn. Không cần chờ mọi module để bàn giao phần độc lập.

## Bản nháp gửi M06/M07 và M04/M05

M10 cần commit/build từng phần đã tích hợp: M06 Planner/Trips/storage, M07 itinerary consumer; M04/M05 theme/components DS3. Ghi màn/state đã có, fixture/trigger, giới hạn và expected thay đổi. Native storage cần cơ chế thử lỗi đọc/ghi và seed legacy an toàn; M06 sở hữu implementation, M09 phối hợp contract/runtime.

## Bản nháp gửi M08

Nhờ bàn giao adapter/output/error contract và versions model/prompt/validator; thống nhất với M10 manifest/expected/heldout trước pilot 12×3. Cần quota/cách chạy không paid và log đã bỏ secret. Chưa có evidence thì chưa chạy hoặc kết luận quality PASS.

## Bản nháp cập nhật #44

Đã có bộ case truy vết 111 AC, 87 test Node PASS/typecheck PASS từ W4-004 và một phần UI mock trên Android API 37. 44 variant groups native còn 41 PASS/1 FAIL/2 NOT RUN; keyboard finding vẫn OPEN sau hai FAIL và một NOT RUN ở W4-005, chưa quy thành lỗi ứng dụng. Warm offline PASS chỉ trong process Expo Go đang chạy. Cần phối hợp API/AI, fixture, native storage/fault/legacy, busy/cancel trigger, TalkBack quan sát, DS3/iOS và offline cold-start. Chín AC thiếu expected, QR02/03, G1–G8 và DS3-P01 vẫn mở. Chi tiết xem [execution W4-004](../executions/W4-20261203-004.md) và [keyboard triage W4-005](../executions/W4-20261203-005.md); bản nháp này chưa gửi.
