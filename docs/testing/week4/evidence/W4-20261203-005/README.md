# Evidence W4-20261203-005 — Keyboard assertion triage

Chỉ retest `TC-W4-111-A37-01` trên app commit `e627987e8097c11d308a31900056ac43149cc629`, emulator Android 17/API 37. Kết luận và điều kiện đọc kết quả nằm trong [execution](../../executions/W4-20261203-005.md). Đây là các lần triage harness/runtime; không phải kiểm thử thêm AC.

| Attempt | Kết quả | Evidence chính |
| --- | --- | --- |
| `keyboard-retest-001` | FAIL; checkpoint không được ghi rõ | [metadata](keyboard-retest-001.command.json), [stdout](keyboard-retest-001.stdout.log), [stderr](keyboard-retest-001.stderr.log), [raw result](keyboard-retest-001/TC-W4-111-A37-01/result.json), [ảnh sau](keyboard-retest-001/TC-W4-111-A37-01/after.png), [XML sau](keyboard-retest-001/TC-W4-111-A37-01/after.xml), [run manifest/source hashes](keyboard-retest-001/run-manifest.json). |
| `keyboard-retest-002` | FAIL trước bước đóng IME; validation text chưa xuất hiện tại lần đọc | [metadata](keyboard-retest-002.command.json), [stdout](keyboard-retest-002.stdout.log), [stderr](keyboard-retest-002.stderr.log), [raw result](keyboard-retest-002/TC-W4-111-A37-01/result.json), [ảnh sau](keyboard-retest-002/TC-W4-111-A37-01/after.png), [XML sau](keyboard-retest-002/TC-W4-111-A37-01/after.xml), [run manifest/source hashes](keyboard-retest-002/run-manifest.json). |
| `keyboard-retest-003` | NOT RUN; Appium không ẩn được software keyboard trong precondition | [metadata](keyboard-retest-003.command.json), [stdout](keyboard-retest-003.stdout.log), [stderr/trace](keyboard-retest-003.stderr.log), [raw result](keyboard-retest-003/TC-W4-111-A37-01/result.json), [run manifest/source hashes](keyboard-retest-003/run-manifest.json). |

Không giữ source harness thử nghiệm trong working tree: `remaining_suite.py` đã được trả lại byte-for-byte SHA-256 `807d1177307798d82ef294f0a13f3de635df7834ae7b03daa3e35b677057b282` của lượt W4-004. Các bản ghi nguồn chạy thử có hash riêng trong run manifest; không dùng chúng để tuyên bố đã sửa harness.

Trạng thái emulator sau retest: [snapshot](emulator-state-final.json). Không có dữ liệu ứng dụng bị clear hoặc migration.

Kiểm tra tài liệu: [document-validation-12.json](document-validation-12.json) — 728 PASS/0 FAIL, 1,787 local links. Có một lần gọi validator trước đó kết thúc NOT RUN do manifest chưa tồn tại; raw kết quả được giữ tại workspace nhưng không đưa vào danh sách review.

Phân loại file, checksum, duplicate groups, allowlist và kết quả quét nội dung gói: [package audit](package-audit.json). File này là kiểm kê PR, không thay QA result.
