# W4-20261216-001 — Evidence index

Kết luận, môi trường và giới hạn: [execution](../../executions/W4-20261216-001.md). App `main` `5e6e141`, mock mode, Android API 37, Expo Go 58.0.7.

| Nội dung | Tệp |
| --- | --- |
| Test/typecheck tự động | `*-test*.{command.json,stdout.log,stderr.log}`, `*-typecheck*.…` |
| Hash `expo-env.d.ts` trước khi chạy Expo | [expo-env-before.sha256](expo-env-before.sha256) |
| Identity guard (chỉ lần 4 là AI Travel đã tải) | [identity-check-4.png](identity-check-4.png) |
| Flow suite: kết quả cuối | [native-flow-005/results.json](native-flow-005/results.json) |
| Flow suite: các lượt trước (giữ lại FAIL/NOT RUN) | `native-flow-001`, `native-flow-003`, `native-flow-004`, `native-flow-suite-002.*` |
| Offline warm TC-W4-084 | [native-offline-001](native-offline-001/) |
| Smoke DS3 font 1.0/2.0 | [ds3-smoke](ds3-smoke/) |
| Hash harness từng lượt | `harness*.sha256` |
| Log Metro | `metro*.log` (lượt 1 kẹt ở bước tải Expo Go; lượt 2 phục vụ bundle) |

Không có secret hoặc dữ liệu cá nhân trong evidence. Log Appium server (`appium.*.log`) chỉ giữ local, không đưa vào PR.
