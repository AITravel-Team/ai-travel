---
artifact: qa-skill-guide
owner: M10
issue: 44
status: draft — chờ M01 đồng ý đưa skill vào repo (Issue #44 mục 10)
updated: 2026-12-16
---

# Skill QA `ai-travel-mobile-qa` — mô tả, cách dùng và áp dụng

Skill: [.agents/skills/ai-travel-mobile-qa](../../../../.agents/skills/ai-travel-mobile-qa/SKILL.md). Tài liệu này dành cho M10 và người review QA (M09, M06, M01): skill là gì, chạy thế nào, đã áp dụng ra sao và giới hạn ở đâu.

## 1. Skill là gì

Một quy trình kiểm thử app mobile AI Travel trên Android, viết dưới dạng skill để agent (hoặc người) làm theo từng bước. Mục tiêu: mỗi kết luận PASS/FAIL/BLOCKED/NOT RUN đều có lệnh, output và bằng chứng tái lập; không nhầm lỗi harness/môi trường thành lỗi app.

| Thành phần | Nguồn |
| --- | --- |
| Quy trình QA mobile (orient → explore → document → wrap up), taxonomy, mẫu báo cáo | `dogfood` của Callstack (`callstackincubator/agent-device`, vendor trong `callstackincubator/agent-skills` commit `59e9d17`), MIT |
| Cổng kiểm chứng "không khẳng định khi chưa chạy lệnh mới" | `verification-before-completion` (obra/superpowers), MIT |
| Luật dự án, harness, đường dẫn evidence | AGENTS.md, Issue #44, `tests/e2e/android-api37`, các lượt W4-2026120x/W4-2026121x |

Vì sao chọn `dogfood`: đã so các repo skill về test (qaskills, qa-claude-skill, Test Master, react-native-testing, e2e-testing-mobile, superpowers TDD). `dogfood` là skill duy nhất nhắm đúng QA app mobile trên thiết bị, từ nguồn uy tín trong cộng đồng React Native, có cách ghi lỗi tái lập rõ. Phần CLI `agent-device` được thay bằng Appium/adb đã có nên không cài thêm công cụ.

Bản gốc giữ nguyên trong `UPSTREAM/`; danh sách thay đổi ở [SOURCE.md](../../../../.agents/skills/ai-travel-mobile-qa/SOURCE.md).

## 2. Cấu trúc

| Tệp | Dùng để |
| --- | --- |
| `SKILL.md` | 8 luật bắt buộc + quy trình bước 0–7 |
| `references/issue-taxonomy.md` | Severity/category + trục nguyên nhân (app / harness / environment / dependency / dây chuyền) |
| `templates/execution-template.md` | Mẫu execution doc có bảng claim |
| `scripts/probe_labels.py` | Liệt kê nhãn accessibility của màn hình đang mở (bước Orient) |
| `UPSTREAM/dogfood/`, `SOURCE.md`, `LICENSE` | Đối chiếu, nguồn gốc, giấy phép |

## 3. Cách sử dụng

### Chuẩn bị một lần

1. Cài tooling QA theo [tests/e2e/android-api37/README.md](../../../../tests/e2e/android-api37/README.md) vào `%TEMP%/ai-travel-qa-api37` (pnpm 11.25.0, Appium 4.0.2, UiAutomator2 10.4.2, Python client). Không thêm dependency vào app.
2. Có AVD Android API 37 (`Medium_Phone`) và Expo Go SDK 58 trên emulator.

### Giao việc cho agent

Claude Code/Codex không tự nạp skill trong `.agents/skills/`. Gọi rõ trong yêu cầu, ví dụ:

> Làm theo `.agents/skills/ai-travel-mobile-qa/SKILL.md` để gate PR #64 trên HEAD hiện tại. Execution ID W4-20261217-001.

> Làm theo skill ai-travel-mobile-qa: chạy lại TC-W4-077/079/084 trên main mới, báo PASS/FAIL/BLOCKED/NOT RUN.

> Theo skill ai-travel-mobile-qa, khám phá màn Map ở font 2.0 và ghi finding nếu có.

Agent sẽ: liệt kê claim (bước 0) → tạo thư mục evidence → chạy test/typecheck → bật emulator/Metro/Appium → identity guard → dò nhãn → chạy case → ghi finding → khôi phục thiết bị → viết execution doc theo template → gate cuối.

### Tự chạy bằng tay

Các lệnh chính (PowerShell, từ root repo; biến `$q`, `$py`, `$ev`, `$log` như trong SKILL.md):

```powershell
node $log $ev mobile-test-week4 "$root/apps/mobile" cmd.exe /d /c (Join-Path $q 'bin/pnpm.cmd') test:week4
& $py tests/e2e/android-api37/inspect_session.py --evidence $ev --name identity-check
& $py -I .agents/skills/ai-travel-mobile-qa/scripts/probe_labels.py "AI Planner"
node $log $ev native-flow . $py tests/e2e/android-api37/flow_suite.py --evidence $ev --run-name native-flow-001 --date-offset 5
node $log $ev native-offline . $py tests/e2e/android-api37/remaining_suite.py --evidence $ev --run-name native-offline-001 --case TC-W4-084-A37-01 --open-label "Mở lịch trình <yyyy-mm-dd>"
```

`--date-offset` phải khác các lượt trước vì storage của Expo Go không bị xoá; `--open-label` dùng đúng ngày của record vừa lưu.

## 4. Áp dụng thực tế: W4-20261216-002

Gate PR #64 theo skill, chi tiết ở [execution W4-20261216-002](../executions/W4-20261216-002.md).

| Bước skill | Đã làm | Kết quả |
| --- | --- | --- |
| 0 Scope | Liệt kê 13 claim của PR #64 | Bảng claim trong execution |
| 2 Automated | 6 lệnh test/typecheck qua `command-log.mjs` | Tất cả exit 0 (16/16, 300/300, 105/105) |
| 3 Launch | Identity guard | Lần 1 chụp khi đang cuộn (không có header) → chụp lại, đạt |
| 5 Execute | Flow suite + offline TC-084 | 10 PASS / 1 FAIL (TC-W4-013-A37-02, tái lập lần 3) |
| Cổng kiểm chứng | Red-green cho assertion discard đã sửa | PASS: hết FAIL giả, vẫn bắt lỗi giả lập |
| Cổng kiểm chứng | Retry stale ScrollView | NOT RUN: không có cách gây lỗi có kiểm soát, ghi thẳng thay vì khẳng định |
| AGENTS.md | Validator `mobile-uiux-pro-max` | FAIL 0/100 (heuristic source; 38/39 error ở file theme) |
| 7 Wrap up | Khôi phục Wi-Fi/reverse/font, hash `expo-env.d.ts`, `git status` | Đạt |

Điều skill thay đổi so với các lượt trước: mỗi claim phải có lệnh chứng minh trước khi báo; sửa harness phải có red-green; finding được phân loại nguyên nhân trước khi gửi owner. Nhờ vậy W4-20261216-001 tách được 3 loại FAIL giả (locator cũ, stale element, assertion quá rộng) khỏi một finding app thật (`QA-W4-OBS-03`).

## 5. Khi nào dùng / không dùng

| Dùng | Không dùng |
| --- | --- |
| Gate PR/commit trước khi báo PASS | Viết PRD/US/AC (dùng BA toolset) |
| Chạy lại case native khi main đổi | Unit test logic thuần (chạy thẳng `pnpm test`) |
| Khám phá có mục tiêu một màn/luồng | Thiết kế lại UI (dùng `mobile-uiux-pro-max`) |
| Triage FAIL: app hay harness/môi trường | Pilot AI 12×3 (cần manifest/expected khóa trước, M08) |

## 6. Giới hạn

- Chỉ Android emulator + Expo Go. Cold-start offline cần APK; iOS/VoiceOver chưa có môi trường.
- Cây accessibility, ảnh và validator không chứng minh TalkBack, contrast hay vùng chạm thật.
- Skill không cấp quyền: phạm vi vẫn theo Issue #44 và PO-2026-12-02-01; không đóng AC incomplete, DS3-P01, QR02/03, G1–G8.
- Issue #44 mục 10 ghi "không… cài thêm skill". Skill này đi kèm PR #64 để review; **M01 quyết định giữ hay bỏ**. Nếu không được chấp nhận, xoá `.agents/skills/ai-travel-mobile-qa/` và tài liệu này, các execution vẫn giữ nguyên giá trị.
