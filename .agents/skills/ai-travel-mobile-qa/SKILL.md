---
name: ai-travel-mobile-qa
description: 'AI Travel (W4-10 / M10) mobile QA on Android API 37 with the project Appium harness: verify a PR/commit, rerun native cases, explore DS3 screens, and record PASS/FAIL/BLOCKED/NOT RUN with reproducible evidence. Use when asked to "QA", "test", "verify a PR", "rerun native", "dogfood" or "check before PR/commit" in this repository. Adapted from Callstack dogfood (MIT) plus the verification-before-completion gate.'
---

# AI Travel mobile QA

Kiểm thử app AI Travel trên Android, ghi mọi kết luận kèm bằng chứng tái lập được. Bản chỉnh từ skill `dogfood` của Callstack: thay CLI `agent-device` bằng harness Appium/adb mà M10 đã có, thêm luật dự án và cổng kiểm chứng của `verification-before-completion`. Bản gốc: [UPSTREAM/dogfood](UPSTREAM/dogfood/SKILL.md). Thay đổi: [SOURCE.md](SOURCE.md).

## Luật bắt buộc (đọc trước mọi bước)

1. **Quyền và phạm vi:** đọc `docs/product/ai-context.md`, Issue được giao (M10 là #44) và allowlist. M10 chỉ sửa `apps/mobile/tests/**`, `apps/api/test/**`, `tests/e2e/**`, `tests/qa/week4/**` (Issue #44 ghi `docs/testing/week4/**`; thư mục đã chuyển sang `tests/qa/`, chờ M01 xác nhận allowlist mới). **Không sửa source app để test PASS**; báo owner sửa rồi retest.
2. **Expected lấy từ nguồn đã duyệt:** `docs/product/acceptance-criteria.md`, RTM, D/PO trong Decision Log, case trong `tests/qa/week4/test-cases/`. Không đổi expected để PASS. AC incomplete giữ nguyên.
3. **Cổng kiểm chứng (từ verification-before-completion):** trước mọi câu "PASS / xong / đã sửa", xác định lệnh chứng minh → chạy mới, đầy đủ → đọc output và exit code → chỉ khẳng định đúng phần output xác nhận. Kết quả cũ, commit khác, "chắc là chạy" đều không đủ.
4. **Bốn trục tách biệt** trong mọi báo cáo: Product Approval, Artifact Location (branch/commit/PR), Implementation Status, Verification Status.
5. **Từ vựng trạng thái:** `PASS`, `FAIL`, `BLOCKED` (thiếu đầu vào/dependency, ghi owner), `NOT RUN` (chưa chạy hoặc lỗi môi trường/harness trước assertion). Không nâng NOT RUN/BLOCKED thành PASS; không retry để làm mất lần FAIL.
6. **Dữ liệu thiết bị:** không clear data, uninstall, wipe AVD hay migrate storage. Trả lại Wi-Fi, `adb reverse tcp:8081`, font scale sau khi đổi.
7. **Finding ≠ bug:** ghi finding với bằng chứng runtime; chỉ gọi là defect khi owner xác nhận. Đọc source **sau** khi quan sát, chỉ để triage, ghi rõ là giả thuyết.
8. **Không** cài thêm tool/skill/dependency sản phẩm, không dùng dịch vụ trả phí, không log secret hay dữ liệu cá nhân, không tự merge PR.

## Thiết lập

| Tham số | Mặc định | Ghi chú |
| --- | --- | --- |
| Commit/build | `git rev-parse HEAD` | Ghi vào execution; PASS chỉ đúng commit này |
| Thiết bị | AVD `Medium_Phone`, `emulator-5554`, API 37 | Ghi density/resolution |
| App mode | Mock (không đặt `EXPO_PUBLIC_API_URL`) | Real API/AI cần M08/M09 và được ghi riêng |
| Runtime | Expo Go SDK 58 + Metro `127.0.0.1:8081` | Expo Go = warm; cold-start offline cần APK |
| Execution ID | `W4-YYYYMMDD-NNN` (UTC+07) | Mỗi ID một thư mục, không dùng lại |
| Evidence | `tests/qa/week4/evidence/<ID>/` | Execution: `tests/qa/week4/executions/<ID>.md` |
| Tooling | `%TEMP%/ai-travel-qa-api37` | Cài theo [tests/e2e/android-api37/README.md](../../../tests/e2e/android-api37/README.md) |

Biến dùng chung (PowerShell):

```powershell
$root = (git rev-parse --show-toplevel); $q = Join-Path $env:TEMP 'ai-travel-qa-api37'
$py = Join-Path $q 'python/Scripts/python.exe'; $adb = Join-Path $env:LOCALAPPDATA 'Android/Sdk/platform-tools/adb.exe'
$env:PATH = "$q\bin;$env:PATH"; $env:PYTHONIOENCODING = 'utf-8'; $env:PYTHONDONTWRITEBYTECODE = '1'
$ev = "$root/tests/qa/week4/evidence/<ID>"; $log = "$root/tests/e2e/android-api37/command-log.mjs"
```

## Quy trình

```
0. Scope      Issue/AC/expected, commit, claim cần chứng minh
1. Initialize Execution ID, thư mục evidence, tooling, hash trước
2. Automated  Test/typecheck có log + exit code
3. Launch     Emulator, Metro, Expo Go, identity guard
4. Orient     Dò nhãn màn hình; đối chiếu locator harness
5. Execute    Chạy case/suite; khám phá có mục tiêu
6. Document   Finding + bằng chứng tái lập, triage
7. Wrap up    Khôi phục thiết bị/file, execution doc, gate cuối
```

### 0. Scope

Liệt kê từng claim cần chứng minh, mỗi claim một dòng: claim → lệnh/case chứng minh → expected nguồn. Ví dụ "TC-W4-077-A37-01 PASS trên HEAD" → `flow_suite.py` → AC-077. Claim không có lệnh chứng minh thì đánh dấu NOT RUN ngay.

### 1. Initialize

- Tạo `$ev`. Ghi SHA-256 của file Expo CLI có thể sửa (`apps/mobile/expo-env.d.ts`) và của harness sẽ dùng (`harness-<run>.sha256`).
- pnpm: `install --frozen-lockfile` (nếu `node_modules` do công cụ khác tạo, đặt `CI=true` để pnpm tự dựng lại). Ghi version Node; dự án yêu cầu `>=24 <25`.

### 2. Automated

Chạy qua `command-log.mjs` để giữ stdout/stderr/exit code:

```powershell
node $log $ev mobile-test-week4 "$root/apps/mobile" cmd.exe /d /c (Join-Path $q 'bin/pnpm.cmd') test:week4
```

Tương tự cho `typecheck` của mobile/api/domain và `test` của api/domain. Đếm `ℹ tests/pass/fail` trong log. Mobile typecheck lỗi route `"/map"` → kiểm `.expo/types/router.d.ts`; chạy lại sau khi Expo sinh lại, giữ cả hai log.

### 3. Launch

- `emulator -avd Medium_Phone -no-snapshot-save`; chờ `sys.boot_completed=1`.
- Appium: `node $q/server/node_modules/appium/build/lib/main.js --address 127.0.0.1 --port 4723`.
- Metro: `node node_modules/expo/bin/cli start --go --localhost --port 8081` tại `apps/mobile`. Nếu Expo kẹt "Fetching Expo Go", tải APK từ `androidClientUrl` trong `~/.expo/versions-cache`, ghi version và SHA-256, `adb install`.
- `adb reverse tcp:8081 tcp:8081`; `am start -a android.intent.action.VIEW -d exp://127.0.0.1:8081 host.exp.exponent` **sau khi** Metro sẵn sàng; đóng menu dev bằng Back.
- Identity guard: `inspect_session.py --name identity-check`; phải thấy `AI TRAVEL` và `AI Planner`. Không nhập dữ liệu nếu guard fail.

### 4. Orient

Dò nhãn accessibility của màn hình (read-only) trước khi tin locator cũ:

```powershell
& $py -I .agents/skills/ai-travel-mobile-qa/scripts/probe_labels.py "AI Planner"   # tap theo thứ tự rồi liệt kê nhãn
```

Nếu nhãn đổi: đó là việc bảo trì harness (allowlist M10), không phải lỗi app. Sửa locator, giữ expected, lưu hash harness mới, chạy lượt mới.

### 5. Execute

- Case có sẵn: `flow_suite.py`, `remaining_suite.py --case …`, `recovery_suite.py`, `accessibility_suite.py`. Mỗi lượt `--run-name` mới.
- Storage không bị xoá giữa các lượt → chọn record theo nhãn (`--date-offset`, `--open-label`).
- Khám phá có mục tiêu theo [checklist](references/issue-taxonomy.md#exploration-checklist): input biên, loading/empty/error/offline, background-resume, font 2.0, back navigation.

### 6. Document

Khi gặp sai khác, dừng và ghi đủ trước khi đi tiếp:

1. Ảnh/XML trước–sau (`inspect_session.py` hoặc `after.png/xml` của suite), lệnh, exit code.
2. Phân loại nguyên nhân: **app finding**, **harness**, **environment**, **dependency**. Case phụ thuộc precondition lỗi ghi là dây chuyền, không tính là lỗi app.
3. Severity/category theo [taxonomy](references/issue-taxonomy.md). ID: `QA-W4-OBS-NN`.
4. Thêm vào execution doc theo [template](templates/execution-template.md).

### 7. Wrap up

- Khôi phục: Wi-Fi, adb reverse, font scale, `git checkout -- apps/mobile/expo-env.d.ts` và đối chiếu hash.
- `ast.parse`/`git diff --check` cho file harness đã sửa; `git status` xác nhận không chạm source app.
- **Gate cuối:** đọc lại danh sách claim ở bước 0, mỗi claim có lệnh + output + trạng thái. Claim thiếu bằng chứng → hạ xuống NOT RUN.
- Bắt buộc có `evidence/<ID>/README.md` (index evidence, trỏ về execution) và `execution_id: <ID>` trong execution doc; `tests/e2e/week4-audit/audit.mjs` kiểm tra cả hai cho mọi thư mục evidence.
- PR: evidence chọn lọc (JSON kết quả, ảnh của case, log lệnh; log `*.log` cần `git add -f` như các lượt trước). Không đưa log Appium server, ảnh hàng loạt của lượt lỗi thời, `__pycache__`, `.env`.

## Tham chiếu

| Tệp | Khi nào đọc |
| --- | --- |
| [references/issue-taxonomy.md](references/issue-taxonomy.md) | Đầu phiên; phân loại severity/nguyên nhân |
| [templates/execution-template.md](templates/execution-template.md) | Khi viết execution doc |
| [scripts/probe_labels.py](scripts/probe_labels.py) | Bước Orient |
| `.agents/skills/verification-before-completion/SKILL.md` | Gốc của cổng kiểm chứng |
| `tests/qa/week4/README.md`, `reports/qa-report.md` | Trạng thái QA hiện hành |
