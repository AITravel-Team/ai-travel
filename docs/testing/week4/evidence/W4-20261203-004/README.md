# Evidence — W4-20261203-004

[Execution record](../../executions/W4-20261203-004.md), [QA Report](../../reports/qa-report.md), [test case catalog](../../test-cases/android-api37-test-cases.md).

| Kiểm hồ sơ | [document-validation-6.json](document-validation-6.json): 729 PASS / 0 FAIL; [review package](review-files.json): 403 file, missing 0. Validator đầu tiên có 2 finding đã được xử lý, được giữ nguyên tại `document-validation.json`. |

| Nhóm | Bằng chứng chính |
| --- | --- |
| Baseline / emulator | [Manifest đầu](manifest-before.json), [preflight ADB sandbox](android-preflight.json), [kết nối host](adb-after-reconnect.json), [thiết lập thiết bị](device-baseline.json), [trạng thái cuối sau khôi phục](emulator-state-final.stdout.log), [khôi phục accessibility flag gốc](restore-device-accessibility.stdout.log). |
| Node / typecheck | [87 test stdout](regression-node.stdout.log), [command/exit](regression-node.command.json), [stderr](regression-node.stderr.log), [typecheck command](typecheck-current.command.json), [typecheck stderr](typecheck-current.stderr.log). |
| Focus / keyboard / modal / bounds | Mỗi raw JSON/XML/ảnh nằm trong [`remaining-004/`](remaining-004/results.json); xem các result theo case ở [execution](../../executions/W4-20261203-004.md). |
| Offline warm open | [`TC-W4-084-A37-01`](remaining-004/TC-W4-084-A37-01/result.json) cùng ảnh [after.png](remaining-004/TC-W4-084-A37-01/after.png). |
| TalkBack | [Kết quả lần cuối](talkback-005/result.json), [ảnh sau prompt thông báo](talkback-005/after-notification-prompt.png); các lượt setup/probe 001–004 có result riêng. Service/touch exploration hoạt động nhưng collector không ghi được focus tới control khác. |
| Native storage raw access | [run-as check](native-private-store-read-access.json): Expo Go không debuggable, không đọc private database bằng cách này. |

TalkBack chỉ được bật tạm để chạy probe rồi tắt. Prompt thông báo không liên quan đã bị từ chối. Appium shutdown làm Android hạ `accessibility_enabled`; setting được trả lại giá trị ban đầu `1` sau đó. TalkBack service vẫn `null`/tắt. IME, font scale, Wi-Fi và Metro reverse được đối chiếu trong log trạng thái thiết bị.

Các file host-process/Appium/Metro logs và lần thử harness thất bại được giữ để truy nguyên, nhưng không cần đưa toàn bộ vào gói review. Không có native storage fixture injection, clear data, hoặc thay đổi source ứng dụng.
