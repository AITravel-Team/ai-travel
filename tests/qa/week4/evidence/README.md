# Bằng chứng QA Week4

Để đọc kết luận và giới hạn, mở [QA Report](../reports/qa-report.md). Thư mục này lưu bằng chứng gốc; mỗi lượt có thư mục riêng theo execution ID.

## Lượt 16/12/2026 trên main mới

- [W4-20261216-001](W4-20261216-001/README.md): main `5e6e141`, Expo Go 58.0.7; storage subset PASS, TC-013-A37-02 FAIL. [Execution](../executions/W4-20261216-001.md).
- W4-20261216-002: gate PR #64 theo [skill QA](../qa-skill/README.md); kết quả tái lập, red-green, validator UI. [Execution](../executions/W4-20261216-002.md).

## Android API 37 — W4-20261203-002

**Lượt mới nhất:** [W4-20261203-005 — keyboard triage](W4-20261203-005/README.md), [execution](../executions/W4-20261203-005.md), ba lần retest target và [emulator state cuối](W4-20261203-005/emulator-state-final.json). W4-004 vẫn là nguồn 87 test Node/typecheck, 2 regression cross-module và native suite. 44 groups: 41 PASS/1 FAIL/2 NOT RUN; TalkBack NOT RUN; offline chỉ warm-open trong process đang chạy.

**Audit mới:** [W4-20261203-003 — index](W4-20261203-003/README.md), [execution](../executions/W4-20261203-003.md), [kiểm checksum/link/mapping](W4-20261203-003/verification-final.json). Đã có index và execution tương ứng cho cả sáu thư mục cũ. Phân nhóm bằng liên kết, không chuyển raw; [inventory](W4-20261203-003/evidence-index.json) và [gói file review](W4-20261203-003/review-files.json) phục vụ hai mục đích riêng. [Index Android theo 12 nhóm](W4-20261203-002/README.md).

| Nội dung | Tệp để xem |
| --- | --- |
| Bước thực hiện, môi trường và kết quả | [Execution](../executions/W4-20261203-002.md) |
| Từng nhóm kiểm tra, actual và bằng chứng | [Catalog test Android](../test-cases/android-api37-test-cases.md) |
| Tổng hợp kết quả máy đọc được | [native-summary.json](W4-20261203-002/native-summary.json) |
| Commit, runtime và thông tin baseline | [baseline-manifest.json](W4-20261203-002/baseline-manifest.json) |
| Ảnh xác nhận đúng ứng dụng AI Travel | [current-project-confirmation.png](W4-20261203-002/current-project-confirmation.png) |
| Ảnh cuối lượt QA | [final-ai-travel.png](W4-20261203-002/final-ai-travel.png) |
| Log regression Node | [stdout](W4-20261203-002/node-regression.stdout.log), [stderr và warning](W4-20261203-002/node-regression.stderr.log) |
| Giới hạn công cụ, lần chạy lỗi và retest harness | [collector-notes.md](W4-20261203-002/collector-notes.md) |
| Kết quả kiểm tra hồ sơ tại cuối lượt chạy | [verification.json](W4-20261203-002/verification.json) |

Kết quả cuối theo 38 nhóm assertion native: 37 PASS, 1 NOT RUN. Đây là kiểm tra frontend mock, chưa phải nghiệm thu 111 AC. File tổng hợp giữ cả 42 lần thử, gồm các lần FAIL/NOT RUN trước khi retest. Một số ảnh lúc khởi động ghi lại project khác đang mở sẵn trong Expo Go; chúng được giữ để đối soát khởi động, không dùng làm bằng chứng AI Travel PASS.

## Các lượt trước

| Thư mục | Phạm vi |
| --- | --- |
| [W4-20261202-001](W4-20261202-001/README.md) | Rà soát readiness, công cụ và tài liệu ban đầu. |
| [W4-20261202-002](W4-20261202-002/README.md) | Kiểm tra harness và điều kiện môi trường. |
| [W4-20261202-003](W4-20261202-003/README.md) | Thiết kế case, regression và điều kiện chạy; xem [execution](../executions/W4-20261202-003.md). |
| [W4-20261203-001](W4-20261203-001/README.md) | Required-field logic và liên kết matrix/case; xem [execution](../executions/W4-20261203-001.md). |
| [PLAN-API37-20261203-001](PLAN-API37-20261203-001/README.md) | Bằng chứng chuẩn bị kế hoạch Android API 37. |

Các log stdout/stderr có thể rỗng khi lệnh không xuất nội dung vào luồng đó. Đọc kèm metadata lệnh, exit code và bản ghi execution; không suy PASS chỉ từ log rỗng. `document-validation-1.json` trong lượt đầu là một lần kiểm tra tài liệu có lỗi được giữ theo lịch sử, không phải báo cáo test ứng dụng hiện tại.
