# W4-10 / M10 — Hồ sơ kiểm thử Week4

Bắt đầu từ [QA Report](reports/qa-report.md) để xem kết quả, [báo cáo audit](reports/audit-report.md) để xem khoảng trống/dependency và [coverage](traceability/coverage-report.md) để đối chiếu từng AC với case/evidence.

Baseline app `e627987e8097c11d308a31900056ac43149cc629`, nhánh `M10-w2-10-issue-22`. Lượt mới [W4-20261203-005](executions/W4-20261203-005.md) chỉ triage một case; Node **87 PASS / 0 FAIL** và typecheck **PASS** là evidence W4-004, không chạy lại. Android API 37 có 44 variant groups latest **41 PASS / 1 FAIL / 2 NOT RUN**. Kiểm hồ sơ W4-004: **729 PASS / 0 FAIL**; package W4-004 là 403 file. 111 parent case nghiệm thu vẫn NOT RUN, 9 expected incomplete, DS3-P01/QR02/03/G1–G8 giữ mở. Package hiện hành được dẫn trong [PR handoff](handoff/pr-handoff.md).

| Thư mục | Đọc tài liệu nào |
| --- | --- |
| planning/ | [Kế hoạch Android API 37](planning/android-api37-test-plan.md), [readiness 02/12 — lịch sử](planning/w4-10-readiness-review-2026-12-02.md), [chuẩn bị pilot AI](planning/ai-evaluation-prep.md) |
| traceability/ | [Matrix 111 AC](traceability/ac-traceability-matrix.md), [coverage design/execution](traceability/coverage-report.md) |
| test-cases/ | [111 parent case + logic subsets](test-cases/test-cases.md), [catalog Android API 37](test-cases/android-api37-test-cases.md), [biên/lỗi/recovery](test-cases/edge-cases.md), [native/a11y/DS3 checklist](test-cases/native-qa-checklist.md) |
| executions/ | [Mục lục các phiên](executions/README.md); có cả hồ sơ dựng lại từ raw và bản ghi chuẩn bị PLAN |
| evidence/ | [Mục lục evidence](evidence/README.md); ảnh/log/raw giữ theo execution ID, phân nhóm bằng index |
| issues/ | [Issue, dependency, fix/retest](issues/issues-and-retest-log.md); đọc trạng thái hiện hành trước phần lịch sử |
| reports/ | [QA Report chính](reports/qa-report.md), [audit/GAP/source/history](reports/audit-report.md) |
| handoff/ | [Nhận bàn giao](handoff/qa-handoff.md), [demo](handoff/demo-checklist.md), [PR để tự gửi](handoff/pr-handoff.md) |
| templates/ | [Hướng dẫn dùng mẫu](templates/README.md), [execution template](templates/execution.md) |

Source automation: [Android/Appium](../../../tests/e2e/android-api37/README.md), [validator hồ sơ](../../../tests/e2e/week4-audit/README.md), regression trong `apps/mobile/tests/`. Snapshot harness dưới evidence là bằng chứng phiên đã chạy, không phải source chính thức cho lượt mới.

Đọc theo việc cần làm: chọn case → kiểm expected/build/fixture → chạy nhóm đủ điều kiện → ghi execution/evidence mới → cập nhật issue/retest/report. Không cần chờ cả project; API/AI/pilot/offline native chỉ chặn đúng phần còn thiếu đầu vào. Gói file hiện hành để review là [review-files.json](evidence/W4-20261203-005/review-files.json), kèm [kiểm kê package](evidence/W4-20261203-005/package-audit.json); chưa stage, commit, push hoặc tạo PR.
