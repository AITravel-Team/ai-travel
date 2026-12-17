# W4-20261216-002 — Evidence index

Kết luận, danh sách 13 claim và giới hạn: [execution](../../executions/W4-20261216-002.md). Gate PR #64 trên HEAD `955f1ba`, chạy theo skill [`ai-travel-mobile-qa`](../../qa-skill/README.md). Mock mode, Android API 37, Expo Go 58.0.7.

| Nội dung | Tệp |
| --- | --- |
| HEAD và hash `expo-env.d.ts` trước khi chạy Expo | [head.txt](head.txt), [expo-env-before.sha256](expo-env-before.sha256) |
| Test/typecheck tự động (domain, mobile `test:week4`, api) | `*-test*.{command.json,stdout.log,stderr.log}`, `*-typecheck.*` |
| Identity guard (lần 2 hợp lệ; lần 1 chụp khi trang đang cuộn) | [identity-check-2.png](identity-check-2.png) |
| Hash harness tại HEAD | [harness.sha256](harness.sha256) |
| Flow suite: 9 PASS / 1 FAIL (TC-013-A37-02) | [native-flow-001/results.json](native-flow-001/results.json) |
| Offline warm TC-W4-084 | [native-offline-001/results.json](native-offline-001/results.json) |
| Red-green assertion discard | [redgreen_discard.py](redgreen_discard.py), `redgreen-discard.*` |
| Validator `mobile-uiux-pro-max` (FAIL, heuristic) | `mobile-uiux-validators.*` |

Không có secret hoặc dữ liệu cá nhân trong evidence. Log Appium server chỉ giữ local, không đưa vào PR. File này được bổ sung sau lượt chạy (cùng ngày) vì audit yêu cầu index cho mọi thư mục evidence; nội dung evidence không đổi.
