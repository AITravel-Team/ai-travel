---
artifact: pr-handoff
status: draft
owner: M10
issue: 44
execution_id: W4-20261203-005
---

# Bàn giao PR QA Week4

## Phạm vi để review

[QA Report](../reports/qa-report.md), [audit/GAP](../reports/audit-report.md), [coverage](../traceability/coverage-report.md), [execution W4-004](../executions/W4-20261203-004.md), [keyboard triage W4-005](../executions/W4-20261203-005.md) và [manifest di chuyển](../evidence/W4-20261203-003/relocation-manifest.json) mô tả nội dung để review. Hồ sơ có mapping 111 AC, case, lịch sử/evidence, issue/retest, reports và demo handoff. Không có production app source hoặc product dependency changes; không gửi issue hoặc đóng #44.

Chỉ stage file trong [review-files.json](../evidence/W4-20261203-005/review-files.json) sau khi xem danh sách và [package audit](../evidence/W4-20261203-005/package-audit.json). Gói giữ raw kết quả/lịch sử cần dẫn chiếu và ảnh testcase chọn lọc; không xóa file bị loại khỏi PR. Nếu đã stage từ trước thì kiểm index riêng trước khi commit, không tự gỡ việc của người khác.

Test source gồm `apps/mobile/tests/e2e/week4DateHarness.mjs`, regression `week4RegressionHarness`, `week4QueuedFaults`, `week4RequiredFields`, `week4ProcessPersistence`, `week4Timezone`, `week4RemainingContracts`, worker QA và harness `tests/e2e/android-api37/`, `tests/e2e/week4-audit/`. Không stage `.agents/skills/verification-before-completion`, `docs/testing/issue10`, file issue local, `package-lock.json` hoặc hai thay đổi Week2 cũ.

## Title

test(m10): expand Week4 regression and Android API 37 QA

## Description

Refs #44

Tổ chức hồ sơ QA Week4 theo planning, traceability, test cases, executions, evidence, issues, reports và handoff. Bảng nối 29 feature/32 FR/28 US/111 AC/4 VI tới case; findings và dependencies giữ nguồn/evidence.

Bổ sung regression cho date/timezone, file/process persistence, required fields, queue/fault và stale check/save boundary. W4-004: 87 Node PASS, typecheck PASS. W4-005 chỉ triage keyboard: một FAIL ở predicate Appium khi thanh IME nổi còn hiển thị, một FAIL trước assertion vì validation text chưa render, một NOT RUN vì Appium không ẩn được Gboard; chưa xác nhận app defect. Android API 37 có 44 variant groups latest 41 PASS/1 FAIL/2 NOT RUN; tổng 52 attempts. TalkBack NOT RUN, offline chỉ warm-open trong process đang chạy. Document audit và file inventory được dẫn trong QA Report/evidence W4-005.

111 parent case chưa nghiệm thu; 9 AC incomplete, DS3-P01, QR02/03 và G1–G8 giữ mở. Native storage/cold-start, Week4 integration, DS3, API/AI, pilot 12×3 và iOS còn dependency. Không kết luận #44 DONE hoặc production-ready; PR này bàn giao trạng thái QA hiện có để review.

## Lệnh để người dùng tự gửi sau review

Nhánh hiện tại `M10-w2-10-issue-22`, HEAD `e627987e8097c11d308a31900056ac43149cc629`; chưa fetch trong audit. Nếu main đổi, cập nhật baseline và kiểm lại phần ảnh hưởng trước gửi. Giữ branch hiện tại; không reset/force.

```powershell
git status --short
$qaReview = Get-Content -LiteralPath 'docs/testing/week4/evidence/W4-20261203-005/review-files.json' -Raw | ConvertFrom-Json
$qaReview.files
foreach ($qaPath in $qaReview.files) {
  if ($qaPath -like 'docs/testing/week4/evidence/*.log') { git add -f -- $qaPath }
  else { git add -- $qaPath }
  if ($LASTEXITCODE -ne 0) { throw "Stage failed: $qaPath" }
}
git diff --cached --stat
git diff --cached --check
git commit -m "test(m10): expand Week4 regression and Android API 37 QA"
git push -u origin M10-w2-10-issue-22
```

Danh sách review kiểm allowlist và link closure trước bàn giao. Không dùng `git add .` hoặc stage cả evidence directory. Người dùng review cả staged diff nếu index đã có file từ trước; các lệnh trên chưa được chạy trong phiên chuẩn bị.

Root `.gitignore` bỏ `*.log`; vòng lặp chỉ dùng `-f` cho đúng file log QA đã chọn trong manifest, không force-add cả thư mục. Raw environment PLAN khoảng 15 MB chứa object graph PowerShell được giữ local; gói review dùng bản trích trường cần thiết có SHA-256 nguồn, không chép object graph đó.

Mở PR về main, dùng nội dung ở trên và request reviewer @B1t-Phun cho repro/environment; @lethihuonggiang-2907 khi cần phần AI; M01 quyết định nghiệm thu. Không dùng Closes #44 hoặc tự merge. Đây chỉ là hướng dẫn; chưa commit/push/tạo PR/comment hay gửi yêu cầu cho thành viên khác.
