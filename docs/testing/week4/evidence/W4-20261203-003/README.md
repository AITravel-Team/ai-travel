# Evidence audit — W4-20261203-003

[Execution](../../executions/W4-20261203-003.md), [audit/GAP](../../reports/audit-report.md), [QA Report](../../reports/qa-report.md).

| Nhóm | Bằng chứng |
| --- | --- |
| Preflight / nguồn | [manifest-before.json](manifest-before.json), [source-register.json](source-register.json), [historical-audit.json](historical-audit.json) |
| Automation | [Node command](node-regression.command.json), [stdout](node-regression.stdout.log), [stderr](node-regression.stderr.log), [4 case actual](logic-case-results.json), [typecheck](typecheck.command.json) |
| Syntax sau sửa path | [Python](python-syntax.command.json), [summarizer](summarizer-syntax.command.json), [audit script](audit-syntax.command.json) |
| Tổ chức hồ sơ | [relocation-manifest.json](relocation-manifest.json), [evidence-index.json](evidence-index.json), [review-files.json](review-files.json) |
| Verification / preservation | [lần kiểm đầu](document-validation-1.json), [kết quả cuối](verification-final.json), [manifest-after.json](manifest-after.json), [live-log-observation.json](live-log-observation.json), [secret-review.json](secret-review.json) |

Lần kiểm đầu ghi file đang chuẩn bị còn thiếu và emulator stdout thay đổi do process cũ đang ghi. Lần cuối kiểm file/anchor/mapping/hash; chỉ cho phép append đúng file với prefix gốc giữ nguyên. Không có native execution hoặc fix/retest ứng dụng mới trong phiên audit.
