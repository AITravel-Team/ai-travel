# Android API 37 — M10 native QA

Phạm vi và expected: [kế hoạch đã được người dùng cho thực hiện](../../../docs/testing/week4/planning/android-api37-test-plan.md), [case gốc](../../../docs/testing/week4/test-cases/test-cases.md). Đây là automation cho frontend mock, không thay QA API/AI, DS3 hoặc nghiệm thu 111 AC.

## Công cụ và dữ liệu

Phiên bản trực tiếp được khóa ở [toolchain.json](toolchain.json). Appium/driver/Python client nằm trong `$env:TEMP/ai-travel-qa-api37`, không thêm dependency vào app. Bản `pip freeze` đầy đủ ở evidence của execution. pnpm dùng đúng bản manifest và `install --frozen-lockfile`; không cập nhật SDK/manifest/lockfile theo gợi ý CLI.

Kết nối một emulator API 37 đã boot, Appium localhost 4723, Metro localhost 8081 và Expo Go SDK 58. Dùng `adb -s <serial> reverse tcp:8081 tcp:8081`, mở URI project rồi chờ bundle hoàn tất. Trước mọi case, xác minh tên AI TRAVEL và tab AI Planner trên UI, không chỉ package `host.exp.exponent` vì Expo Go có thể mở project khác. Không nhập dữ liệu vào project khác nếu identity guard thất bại.

Thiết lập công cụ trên máy khác từ root repo, dùng npm cho tooling riêng và pnpm cho workspace:

```powershell
$qaTools = Join-Path $env:TEMP 'ai-travel-qa-api37'
npm.cmd install --prefix (Join-Path $qaTools 'pnpm') pnpm@11.25.0 --no-audit --no-fund --ignore-scripts
npm.cmd install --prefix (Join-Path $qaTools 'server') appium@4.0.2 --no-audit --no-fund
$env:APPIUM_HOME = Join-Path $qaTools 'appium-home'
$env:ANDROID_HOME = Join-Path $env:LOCALAPPDATA 'Android/Sdk'
$env:JAVA_HOME = Split-Path (Split-Path (Get-Command java).Source)
$qaAppium = Join-Path $qaTools 'server/node_modules/appium/build/lib/main.js'
node $qaAppium driver install uiautomator2@10.4.2
python -m venv (Join-Path $qaTools 'python')
$qaPython = Join-Path $qaTools 'python/Scripts/python.exe'
& $qaPython -m pip install Appium-Python-Client==6.7.0 selenium==4.54.0
node (Join-Path $qaTools 'pnpm/node_modules/pnpm/bin/pnpm.cjs') install --frozen-lockfile
node $qaAppium driver doctor uiautomator2
```

Đường dẫn SDK/JDK cần khớp máy thực; các biến trên chỉ có hiệu lực trong terminal hiện tại. Dừng nếu doctor thiếu prerequisite bắt buộc hoặc lockfile không khớp. Bằng chứng execution giữ `pip freeze` và lock tooling thực tế để đối chiếu transitive versions.

Sau đó chạy Appium ở terminal riêng với `node $qaAppium --address 127.0.0.1 --port 4723`; mở terminal khác tại `apps/mobile` và chạy `node node_modules/expo/bin/cli start --go --localhost --port 8081`. Khởi động đúng AVD từ Android Studio, mở URI Expo trên emulator và xác minh đúng AI Travel trước khi chạy suite. Không tự ghi đè process đang giữ cổng hoặc cài lại Expo Go làm mất dữ liệu.

Không clear data, uninstall, migrate storage hoặc wipe AVD. Suite chạy tuần tự, thay dữ liệu form QA bằng thao tác UI; dữ liệu đã lưu được giữ. Chỉ dùng fixture mock có sẵn; không tạo dataset M02 giả. Ngày nhập lấy ngày hiện tại tại UTC+7 cộng một, có giá trị cụ thể trong run manifest.

## Chạy lại

Sau khi các công cụ/runtime trên đã được chuẩn bị, từ repository root:

```powershell
$qaPython = Join-Path $env:TEMP 'ai-travel-qa-api37/python/Scripts/python.exe'
$env:PYTHONIOENCODING = 'utf-8'
$env:PYTHONDONTWRITEBYTECODE = '1'
# Thay bằng thư mục execution MỚI, không dùng lại evidence cũ.
$qaEvidence = 'D:/cd3/ai-travel/docs/testing/week4/evidence/<new-execution-id>'
& $qaPython tests/e2e/android-api37/inspect_session.py --evidence $qaEvidence --name identity-check
& $qaPython tests/e2e/android-api37/native_suite.py --evidence $qaEvidence --run-name native-input-001
```

Hoặc dùng `run.ps1 -EvidenceDirectory $qaEvidence` khi đã đủ precondition. Launcher chạy tuần tự input, flow, recovery, gate, accessibility. Sau khi test một nhóm, đọc actual và trạng thái trước khi chọn nhóm phụ thuộc. `summarize.mjs <evidence-directory> <new-catalog.md>` tổng hợp kết quả theo biến thể và giữ số lần FAIL/NOT RUN trong lịch sử, không ghi đè output đã có.

Suite input cần mở AI Travel ở Home, form mới chưa nhập; các lượt không có precondition này phải mở lại đúng project bằng thao tác điều hướng được review. Không reset storage chỉ để tạo form trống. Mỗi thư mục run chỉ được tạo một lần. Lưu stdout/stderr/exit code bằng `command-log.mjs` khi chạy chính thức; summary Python không thay actual từng case.

`inspect_session.py` lấy screenshot/XML và thông tin session, không thực hiện case nghiệp vụ. `native_suite.py` khóa danh sách case/dữ liệu trước lượt chạy; lưu before XML, after XML/PNG và actual/assertion riêng từng case. Tên biến thể dùng `TC-W4-NNN-A37-NN`; case gốc giữ nguyên expected.

PASS chỉ áp dụng assertion ghi trong result, không tự suy toàn AC PASS. Assertion mismatch là finding cần triage; lỗi locator/client/environment để NOT RUN và lưu traceback, không tự coi là app defect. Không retry tự động để làm mất failure. Nếu sửa harness, lưu lượt chạy và evidence mới.

## Giới hạn

- Cây native có nhãn/state không chứng minh TalkBack đọc đúng.
- Bounds/screenshot không tự chứng minh toàn vùng chạm hoặc contrast; cần đối chiếu runtime.
- Expo Go và Metro không thay APK offline cho cold-start.
- Không có raw snapshot hoặc observer được review thì không kết luận record ID, số request hoặc mutation nội bộ từ UI đơn thuần.
- Fault storage/0.1, explicit ack Week4, API/AI và DS3-P01 cần đầu vào riêng theo kế hoạch.
