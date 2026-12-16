---
artifact: native-test-plan
status: execution-authorized-by-user
created: 2026-12-03
owner: M10
issue: 44
platform: Android emulator API 37
---

# W4-10 — Kế hoạch test tự động trên Android API 37

Kế hoạch này để người dùng duyệt trước khi cài công cụ, khởi động emulator và chạy test. Lượt lập kế hoạch chỉ đọc project, rà skill và ghi tài liệu mới. Chưa có kết quả kiểm thử Android từ lượt này.

**Cập nhật ngày 03/12/2026:** người dùng đã cho thực hiện kế hoạch bằng lệnh “Tiến hành thực hiện test”. Kết quả nằm ở [execution W4-20261203-002](../executions/W4-20261203-002.md) và [catalog native](../test-cases/android-api37-test-cases.md). Các thông tin baseline bên dưới giữ snapshot khi lập kế hoạch; quyền thực hiện lượt QA không phải phê duyệt nghiệm thu sản phẩm.

## 1. Mục tiêu và căn cứ

Kiểm tra các luồng frontend mock đang có trên AVD `Medium_Phone_API_37.0`, trước hết tìm lỗi form, ngân sách, generation, draft và lưu/mở lại. Chạy từng phần đủ điều kiện; không đợi backend hoặc toàn bộ Week4 hoàn thiện.

Nguồn expected vẫn là [111 case hiện có](../test-cases/test-cases.md), [matrix](../traceability/ac-traceability-matrix.md), [AC chính thức](../../../../docs/product/acceptance-criteria.md), D/PO theo từng case và [PO-2026-12-02-01](../../../../docs/product/decision-log.md#po-2026-12-02-01). Kế hoạch không bổ sung yêu cầu sản phẩm hoặc đổi expected cho khớp code legacy. Phạm vi và allowlist theo [Issue W4-10, mục 9](https://github.com/AITravel-Team/ai-travel/issues/44).

Mỗi biến thể native sẽ dùng ID `TC-W4-NNN-A37-NN`, dẫn về case gốc có FR/US/AC/VI. Các mã `P01–P20` bên dưới chỉ là thứ tự công việc trong kế hoạch, không phải AC mới. Case gốc chỉ kết luận khi đủ toàn bộ expected; một assertion UI thành công không làm cả AC thành PASS.

## 2. Baseline đã đọc

| Mục | Ghi nhận ngày 03/12/2026, Asia/Bangkok |
| --- | --- |
| Nhánh / HEAD | `M10-w2-10-issue-22` / `e627987e8097c11d308a31900056ac43149cc629` |
| Main | HEAD bằng `origin/main` cục bộ; không fetch trong lượt lập kế hoạch |
| Node / npm | `v24.21.0` / `11.19.0` |
| Tooling | Python, Java, ADB và emulator có trong PATH; pnpm, Appium, Maestro chưa có trong PATH |
| Dependencies mobile | Chưa có `apps/mobile/node_modules`; chưa có tsc tại package |
| AVD | Index `Medium_Phone_API_37.0`; config nằm ở `Medium_Phone.avd`; image `android-37.0/google_apis_playstore/x86_64`, 1080×2400, density cấu hình 420 |
| App | Expo `58.0.26`, React Native `0.88.1`; scheme `ai-travel`; `app.json` chưa khai báo `android.package` |
| Sản phẩm thực chạy | Frontend mock legacy DS2.1; chưa có backend/AI thật. DS3 là chuẩn visual hiện hành |
| Kết quả lịch sử | [Execution W4-20261203-001](../executions/W4-20261203-001.md) ghi 81 test Node; không chạy lại suite hoặc suy native PASS trong lượt này |

Ảnh Device Manager và AVD config chứng minh có cấu hình thiết bị, chưa chứng minh boot, ADB online, Appium session hoặc ứng dụng chạy được. Density/viewport phải đo lại trên runtime.

Bằng chứng chuẩn bị: [preflight](../evidence/PLAN-API37-20261203-001/preflight.json), [môi trường](../evidence/W4-20261203-003/plan-environment-review.json). Preflight lưu hash các file đã có để kiểm tra việc bảo toàn sau khi viết kế hoạch.

## 3. Skill và công cụ đề xuất

Đã kiểm tra các skill cục bộ; đủ skill để thiết kế case nên **không cần tìm/tải thêm skill** trong đợt này.

| Skill | Cách dùng trong kế hoạch và khi triển khai |
| --- | --- |
| [deliver-acceptance-criteria](../../../../.agents/skills/deliver-acceptance-criteria/SKILL.md) | Dùng Given/When/Then từ AC đã duyệt để viết biến thể có dữ liệu, bước và assertion quan sát được; đã đọc TEMPLATE |
| [deliver-edge-cases](../../../../.agents/skills/deliver-edge-cases/SKILL.md) | Chọn biên, lỗi, thao tác lặp, response cũ và recovery; đã đọc TEMPLATE; không tự chốt policy pending |
| `verification-before-completion` (tham chiếu skill local tại thời điểm lập kế hoạch; không được phân phối trong repository) | Lưu lệnh, exit code và output trước mọi kết luận; không lấy kết quả cũ thay lần chạy mới |
| [mobile-uiux-pro-max](../../../../.agents/skills/mobile-uiux-pro-max/SKILL.md) | Checklist React Native/accessibility và audit-screen cho phần UI; tách validator source, cây accessibility và trải nghiệm TalkBack |

**Runner đề xuất: Appium + UiAutomator2, client Python trong môi trường riêng.** Đây là công cụ chạy test, khác với skill hướng dẫn thiết kế case. UiAutomator2 hỗ trợ host Windows và kiểm tra prerequisite bằng `appium driver doctor uiautomator2`. Tài liệu liệt kê Android tối thiểu API 26 cho driver mới; điều đó chưa chứng minh API 37 tương thích trên máy này. Bước smoke session bên dưới phải xác nhận trước khi chạy suite. [Nguồn driver](https://appium.github.io/appium-uiautomator2-driver/latest/getting-started/).

Tại thời điểm tra cứu, tài liệu ghép UiAutomator2 9.x với Appium 4. Khi triển khai, kiểm tra version/engines thực phát hành và khóa **exact version** của server, driver, Python client vào manifest công cụ trước lượt chạy; không tự lấy hai bản `latest` độc lập. Node/npm hiện tại nằm trong dải yêu cầu server được tài liệu liệt kê. [Yêu cầu Appium](https://appium.io/docs/en/latest/quickstart/requirements/).

## 4. Thứ tự thực hiện sau khi duyệt

### Bước A — Chuẩn bị môi trường, chưa kết luận case nghiệp vụ

1. Đọc lại HEAD/status, allowlist và thay đổi mới. Giữ nguyên các file đang sửa, source, skills, manifest và lockfile. Nếu baseline đổi, ghi snapshot mới và chọn lại phần bị ảnh hưởng.
2. Chuẩn bị pnpm **11.25.0** theo root manifest; cài dependencies đã khai báo bằng `pnpm install --frozen-lockfile`. Lưu log. Nếu phiên bản không tồn tại, registry lỗi, lockfile không khớp hoặc script yêu cầu thay source: ghi blocker, không đổi version hoặc chạy lệnh cập nhật lockfile để vượt qua.
3. Cài Appium/driver/client thành **tooling QA tách khỏi dependency của app**: thư mục công cụ riêng dưới thư mục tạm, Python venv riêng, `APPIUM_HOME` riêng. Không thêm package vào workspace, không cài skill mới, không đổi PATH/JAVA_HOME/ANDROID_HOME toàn máy. Lưu manifest exact versions và lệnh tái tạo để thư mục tạm mất vẫn chạy lại được. Appium cho phép tách nơi cài driver bằng [APPIUM_HOME](https://appium.io/docs/en/latest/guides/managing-exts/).
4. Chỉ sau phê duyệt kế hoạch mới thực hiện các cài đặt trên. Đây là phần thiết lập môi trường được đưa ra duyệt cùng kế hoạch; không suy quyền thêm dependency sản phẩm từ allowlist test.
5. Khởi động đúng AVD đã có, không wipe-data/tạo lại image. Chọn serial xác định bằng `adb devices -l`; kiểm `sys.boot_completed`, API thực, ABI, OS, viewport/density, locale/timezone, font scale và trạng thái mạng. Không tự đổi xuống API khác nếu 37 lỗi.
6. Chạy driver doctor rồi tạo một session native, lấy screenshot và page source. Appium chỉ bind localhost; không mở server ra mạng hoặc bật rộng insecure features. Ghi cả lỗi cài instrumentation/server nếu có; không gọi đó là lỗi ứng dụng.

**Điều kiện qua Bước A:** cài đúng deps không đổi lockfile; thiết bị online đúng API; session đọc được cây giao diện. Nếu Appium/API 37 không hoạt động, dừng phần native, báo blocker cụ thể; không thay bằng web test rồi ghi native PASS. Phần Node độc lập có thể tiếp tục.

### Bước B — Mở được đúng ứng dụng và khóa đầu vào

1. Với prototype hiện tại, thử **Expo Go tương thích đúng SDK** + Metro. Xác minh binary/runtime thực có sẵn từ nguồn Expo, package/version, URI mở project và JS bundle đúng HEAD. Không giả định Expo Go bất kỳ đọc được SDK 58. [Expo hướng dẫn chọn runtime tương thích](https://docs.expo.dev/troubleshooting/expo-go-version-mismatch/).
2. Nếu runtime tương thích chưa có hoặc app cần native build, đề nghị M09 bàn giao APK QA cùng appPackage/appActivity, commit, build ID và checksum. Chưa tự prebuild, đổi SDK hay sửa `app.json` để tạo APK vì ngoài allowlist M10.
3. Khóa `run-manifest.json` cho lượt chạy: commit + hash source local liên quan, build/runtime/package, serial/API, tool versions, fixture/scenario, ngày tại `Asia/Ho_Chi_Minh`, seed/test data, các case/biến thể chọn chạy. Hash source local cần thiết vì workspace có thay đổi chưa commit.
4. Dữ liệu nhập mẫu: khu vực Đà Nẵng–Hội An; ngày **ngày hiện tại tại điểm đến + 1**, ghi giá trị ISO và DD/MM/YYYY cụ thể trong manifest; 2 ngày, 3 người, 300000 VND/người, tổng nhóm 900000. Optional để trống. Không dùng ngày cố định của script cũ. Nếu chạy qua nửa đêm, tách manifest/lượt cho các case phụ thuộc ngày.
5. Các sample trên là **dữ liệu QA đề xuất cho prototype**, không phải dataset/fixture chính thức M02. Ghi ID mock đang dùng và hash nguồn [fixtures](../../../../apps/mobile/src/mocks/fixtures.ts). Không suy provenance/real feasibility từ mock.
6. Locator ưu tiên accessibility ID/label có sẵn: `Ngày khởi hành, bắt buộc`, `Số ngày, bắt buộc`, `Số người, bắt buộc`, `Số tiền ngân sách bằng VND, bắt buộc`, `Ngân sách Mỗi người`, `Ngân sách Cả nhóm`, `Tạo lịch trình mẫu`, `Xác nhận áp dụng tất cả`. Xác minh uniqueness/visibility trên cây native; dùng text trong container nếu cần, tránh tọa độ và XPath theo chỉ số. Thiếu locator báo owner, không tự thêm testID vào source.
7. Chạy tuần tự trên một emulator, timeout cấu hình chỉ là giới hạn chờ của runner, không phải SLA sản phẩm. Dùng điều kiện trạng thái thay sleep cố định. Không tự retry để che flaky; lưu lần đầu và lần chẩn đoán riêng.

### Bước C — Viết biến thể native và chạy theo nhóm

Trước khi chạy, chuyển mỗi dòng sau thành case con với FR/US/AC từ case gốc, Given/When/Then, dữ liệu cụ thể, precondition, bước đánh số và evidence cần có. Tái sử dụng [bộ case](../test-cases/test-cases.md) thay vì viết thêm một bộ 111 AC độc lập.

**Happy path và input/boundary**

| Thứ tự | Case nguồn | Dữ liệu và thao tác | Expected cần đối chiếu | Điều kiện / mức chứng minh |
| --- | --- | --- | --- | --- |
| P01 | [013](../test-cases/test-cases.md#tc-w4-013) | Mở app → Planner; nhập mẫu ở Bước B, optional trống → tạo lịch | Không yêu cầu đăng nhập/thêm required; thấy generation rồi Timeline mẫu | Sau smoke app; chỉ chứng minh prototype mock |
| P02 | [014](../test-cases/test-cases.md#tc-w4-014) | Từ form mới, mỗi lượt bỏ một input required, các input khác hợp lệ; 4 text field thử rỗng/space, region/basis để chưa chọn | Không vào generation; có lỗi chữ đúng trường khi blur/submit theo flow; giá trị khác còn nguyên | Dự kiến 10 biến thể UI; picker không giả nhập space. Ghi chuỗi thực sau formatter. Disabled UI không chứng minh số request bằng 0 nếu không có log/hook |
| P03 | [015](../test-cases/test-cases.md#tc-w4-015) | Một trường mỗi lượt: days 0/1/3/4; people 0/1/10/11, còn lại hợp lệ | Nhận biên 1/3 và 1/10; chặn ngoài phạm vi | 8 biến thể; không thử biên ngày pending AC-018 |
| P04 | [016](../test-cases/test-cases.md#tc-w4-016) | Giữ sở thích/phương tiện trống → tạo; quay form | Optional không tự thành lựa chọn người dùng | Đối chiếu UI; payload không quan sát được ghi chưa xác minh, không nhận mock ETA là mode người dùng chọn |
| P05 | [019](../test-cases/test-cases.md#tc-w4-019), [020](../test-cases/test-cases.md#tc-w4-020), [021](../test-cases/test-cases.md#tc-w4-021) | 3 người × 300000 → 900000; đổi basis 5 vòng; riêng mẫu tổng 1000000 chia 3 rồi quay nhóm | Tổng giữ nguyên; nhãn xấp xỉ khi chia lẻ; không tính ngược từ giá đã làm tròn | 3 biến thể; không tự đặt quy tắc rounding/trần tiền pending AC-022 |

**Lỗi, thao tác lặp và recovery**

| Thứ tự | Case nguồn | Dữ liệu và thao tác | Expected cần đối chiếu | Điều kiện / mức chứng minh |
| --- | --- | --- | --- | --- |
| P06 | [029](../test-cases/test-cases.md#tc-w4-029) | Form hợp lệ; gửi rồi bấm lặp khi loading | Busy/disabled thể hiện; không có thêm lần điều hướng/apply ngoài ý định | Cần bắt được loading. Đếm request/apply chỉ kết luận khi có observer hợp lệ; UI ổn không chứng minh toàn bộ guard |
| P07 | [031](../test-cases/test-cases.md#tc-w4-031) | Mở route dev `qaScenario=error`; tạo → lỗi → về form; chạy thêm nhánh Thử lại | Lỗi được nhận biết, input/current giữ nguyên; retry theo contract hiện có | Dùng hook có sẵn trong [trip-input](../../../../apps/mobile/src/app/trip-input.tsx), phải xác nhận `__DEV__` và route còn hiệu lực; không tự giả retry sẽ thành success |
| P08 | [032](../test-cases/test-cases.md#tc-w4-032) | `qaScenario=unknown`; tạo và quan sát, sau đó về form | Hiện chưa xác định, không success/tự lưu/tự điều hướng; giữ input/current | Không suy recovery unknown từ error; chỉ chạy expected đã rõ |
| P09 | [033](../test-cases/test-cases.md#tc-w4-033) | Tạo rồi chọn quay form khi còn loading; chờ mốc timer kết thúc | Form/current không bị response cũ thay thế hoặc tự điều hướng | Nếu đường quay form đã hủy timer thì chỉ là cancellation UI variant; chưa chứng minh response cũ thực sự về. Late-response variant cần harness owner bàn giao |
| P10 | [056](../test-cases/test-cases.md#tc-w4-056), [060](../test-cases/test-cases.md#tc-w4-060) | Timeline mẫu → sửa tên và giờ ở ít nhất 2 hoạt động → Check/Review | Diff đúng, current chưa áp dụng trước Confirm; rename không đổi POI | UI before/after đủ cho tên/giờ; poiId/current nội bộ cần snapshot được bàn giao mới kết luận đầy đủ |
| P11 | [063](../test-cases/test-cases.md#tc-w4-063), [110](../test-cases/test-cases.md#tc-w4-110) | Một draft chưa check; draft khác sửa giờ end trước start hoặc overlap rõ rồi Check | Chưa check/checking/hard chặn Confirm; current giữ nguyên | Tách từng trạng thái; checking không bắt được giữ NOT RUN. Không dùng biên opening-hours pending |
| P12 | [064](../test-cases/test-cases.md#tc-w4-064) | Trên cùng itinerary, mở route dev `qaCheck=stale`, sửa rồi Check | Kết quả sai revision không mở Confirm | Hook [timeline](../../../../apps/mobile/src/app/timeline.tsx) hiện tạo revision cũ; chỉ chứng minh wrong-revision, chưa chứng minh race hai response thật. `unknown/error` là biến thể guard bổ sung |
| P13 | [066](../test-cases/test-cases.md#tc-w4-066), [069](../test-cases/test-cases.md#tc-w4-069), [070](../test-cases/test-cases.md#tc-w4-070) | Draft không soft, sửa 2 mục, check ready → Confirm; chạy riêng double press | Áp đúng batch, không ép ack giả, không tự Save/lặp áp dụng | Chỉ chọn fixture no-soft thực kiểm được. Không lấy soft gate cũ để chứng minh explicit ack Week4 |
| P14 | [071](../test-cases/test-cases.md#tc-w4-071), [072](../test-cases/test-cases.md#tc-w4-072) | Tạo draft; mở hộp bỏ thay đổi → Tiếp tục sửa; lượt khác → Bỏ thay đổi | Tiếp tục giữ draft; bỏ giữ current/record cũ và không áp draft | Hai biến thể; đối chiếu saved record khi có đọc snapshot an toàn |

**Save/Reopen và phi chức năng**

| Thứ tự | Case nguồn | Dữ liệu và thao tác | Expected cần đối chiếu | Điều kiện / mức chứng minh |
| --- | --- | --- | --- | --- |
| P15 | [077](../test-cases/test-cases.md#tc-w4-077), [079](../test-cases/test-cases.md#tc-w4-079) | Tạo/lưu chuyến A; tạo/lưu B khác nội dung; mở A, sửa/confirm rồi lưu; mở lại A/B | New tạo record riêng; update đúng record; đọc đúng nội dung | UI list/content kiểm trước; full record ID/schema và thời điểm write cần raw export/snapshot do M06/M09 bàn giao. Toast không đủ |
| P16 | [084](../test-cases/test-cases.md#tc-w4-084), [085](../test-cases/test-cases.md#tc-w4-085) | Lưu 0.2; xác nhận đọc được; tắt mạng; force-stop đúng package QA; mở lại, chọn record | Đọc đúng snapshot offline, không cần provider/login; không hứa AI offline | **Chỉ chạy đầy đủ trên APK có bundle offline.** Expo Go/Metro mất kết nối hoặc JS reload không thay bằng chứng cold-start. Ghi phương pháp/tình trạng mạng, khôi phục setting sau lượt |
| P17 | [017](../test-cases/test-cases.md#tc-w4-017), [111](../test-cases/test-cases.md#tc-w4-111) | Form lỗi, keyboard mở; kiểm ở font scale thực 1.0 và 2.0 nếu thiết bị hỗ trợ | Nhãn/lỗi/CTA thiết yếu đọc được, không chỉ màu, không clipping/keyboard che; focus phù hợp | Appium lấy semantics/bounds/screenshot; ảnh cần review thực. Bounds chỉ gợi ý hit area; đo 48dp theo density thực, không đồng nhất glyph với vùng bấm. Ghi source AC-111 còn nhắc DS2.1 và đối chiếu authority DS3, không tự sửa AC |
| P18 | [017](../test-cases/test-cases.md#tc-w4-017), [native checklist](../test-cases/native-qa-checklist.md) | Bật TalkBack nếu có; đi qua form/lỗi/busy bằng thao tác đọc màn hình | Đọc đúng nhãn/role/state, thứ tự focus hợp lý, tiếp cận được lỗi/hành động | Phiên riêng có người nghe/quan sát; chưa có cách thu/xác minh lời đọc thì giữ phần đó NOT RUN. Cây accessibility không chứng minh TalkBack PASS |
| P19 | [078](../test-cases/test-cases.md#tc-w4-078), [081](../test-cases/test-cases.md#tc-w4-081), [082](../test-cases/test-cases.md#tc-w4-082), [086](../test-cases/test-cases.md#tc-w4-086) | Write/read fault, race, dữ liệu 0.1; retry/read/save theo case gốc | Giữ dữ liệu/ID; legacy không migrate/xóa/overwrite; không mở nhầm record | **Chờ fixture native + cơ chế trigger và raw snapshot được review.** Web localStorage/memory adapter không thay native fault. Không tự inject dữ liệu bằng sửa source |
| P20 | [native checklist DS3-P01](../test-cases/native-qa-checklist.md), [AI evaluation prep](ai-evaluation-prep.md) | Đối chứng Present và pilot/API thật theo điều kiện riêng | Expected theo case và input đã khóa | Ngoài suite Android mock đầu tiên; DS3-P01 cần môi trường/evidence Figma mới, pilot/API cần bàn giao; tiếp tục OPEN/NOT RUN |

### Bước D — Thứ tự chạy, finding và retest

1. Chạy Node regression hiện có với lệnh thật trong manifest; ghi kết quả mới riêng. Không dùng số 81 lịch sử làm kết quả lượt mới.
2. Android smoke → P01–P05 → P06–P09 → P10–P14 → P15. Chỉ thực hiện dòng đủ đầu vào; thiếu hook/observer/fixture chặn đúng assertion hoặc biến thể đó.
3. P16 chạy khi có APK offline; P17 sau smoke ổn để kiểm layout; P18 là phiên accessibility riêng. P19/P20 mở khi nhận đúng bàn giao. Không tự coi sự thiếu tính năng Week4 là ngoài yêu cầu: ghi implementation gap đúng owner, khác với thiếu môi trường test.
4. Khi một bước lỗi, lưu screenshot, UI XML, app/server/logcat liên quan, bước tái hiện, expected có nguồn và actual trước khi dừng nhánh phụ thuộc. Phân biệt app defect, automation error, môi trường và câu hỏi đặc tả. Các nhóm độc lập tiếp tục chạy.
5. Không tự sửa source ứng dụng. Chuẩn bị nội dung báo owner trong log cục bộ; chưa tự gửi tin nhắn/GitHub. Khi có fix, tạo execution mới liên kết execution cũ và commit fix; retest case lỗi rồi regression phần bị ảnh hưởng.

## 5. File sẽ tạo và bằng chứng phải có

Sau duyệt mới tạo automation dưới `tests/e2e/android-api37/`: hướng dẫn chạy, Python test/client helpers, locator và data table, launcher PowerShell, manifest toolchain exact versions. Không thêm package/lockfile của ứng dụng. Nếu cần thay ownership hoặc dependency sản phẩm thì đề xuất riêng cho owner, không thực hiện để ép test chạy.

Hồ sơ nằm trong `tests/qa/week4/`: cập nhật biến thể vào `test-cases.md`, matrix, issues/retest log, QA Report và demo checklist theo kết quả mới; chỉ bổ sung lịch sử. Dùng execution ID `W4-YYYYMMDD-NNN` tiếp theo chưa dùng và thư mục evidence tương ứng. Không ghi đè bằng chứng cũ.

Mỗi execution ghi: thời gian/múi giờ, người/công cụ chạy, case/biến thể và FR/US/AC, commit/source hash/build, package/runtime, serial/API/device settings, fixture/version, trạng thái trước, bước đánh số, expected có nguồn, actual, evidence, kết quả và giới hạn. Lưu raw stdout/stderr/exit code, Appium log, logcat có phạm vi, screenshot và UI XML ở mốc quan trọng; video khi quay được. Không ghi dữ liệu cá nhân hoặc secret.

Manifest kết quả phải đếm riêng: số case gốc được chọn, số biến thể dự kiến, chạy thực, PASS, FAIL, NOT RUN và dependency BLOCKED. Chỉ PASS khi assertion đã thực hiện thành công và có evidence; case đủ điều kiện nhưng chưa chạy vẫn NOT RUN. N/A cần lý do gắn scope, không dùng để bỏ lỗi hoặc thiếu môi trường. Giữ riêng Node, native mock, API/AI và kiểm tra thủ công.

## 6. Phần cần phối hợp, điều kiện mở chặn

| Đầu vào | Cần phối hợp | Mở chặn khi |
| --- | --- | --- |
| Runtime SDK / APK offline / build identity | M09, M06 | Có binary tương thích, checksum/package/activity, commit và hướng dẫn launch/cold-start |
| Record ID/raw storage, write/read fault, 0.1 | M06/M09, M02 cho fixture | Có dữ liệu QA versioned, raw trước/sau và trigger/reset an toàn; không clear data |
| Late response thật, identity/check observer, ack lifecycle mới | M03/M09; M06/M07 consumer | Contract review + build/harness quan sát đúng request/draft/revision; không bypass guard |
| DS3 tích hợp | M04/M05 và owner màn hình | Theme/components/screen đúng DS3 trên build bàn giao |
| TalkBack/quan sát usability | Người dùng, M02 nếu tổ chức người thử | Có runtime/setting và phiên quan sát thực; consent trước khi ghi người thử |
| Catalog/API/AI/pilot | M02/M08/M09 | Contract, dữ liệu có provenance, manifest/expected/heldout/quota theo hồ sơ nhận bàn giao |

Các tên ở bảng là người cần phối hợp, chưa xác nhận họ đã nhận việc. 9 AC `018/022/036/065/083/089/092/100/109`, QR02/03, G1–G8 và DS3-P01 giữ nguyên trạng thái pending/open; Android mock không mở chặn các mục này.

## 7. Điều kiện bàn giao đợt test

- Có automation chạy lại được trên đúng API 37 với toolchain và run manifest đã ghi; môi trường lỗi được báo cụ thể.
- Mỗi biến thể thực chạy có actual/evidence và nguồn expected; nêu rõ assertion thiếu observer, không nâng partial thành full AC PASS.
- Lưu mọi failure và lần retest riêng; báo lỗi mở, phần chờ owner, giới hạn Expo Go/DS2.1/mock và phần cần thao tác trực tiếp.
- Khôi phục font/network/accessibility setting đã thay, đóng đúng server/test process do lượt QA khởi tạo; giữ app data, không force-stop ứng dụng khác. Dùng `noReset=true`, `fullReset=false`; không uninstall/clear-data/wipe AVD.
- Người dùng review QA Report/demo readiness; M01 quyết định nghiệm thu. Không tự commit, push, tạo PR, đóng Issue hoặc đánh dấu W4-10 DONE/release-ready.

**Phạm vi xin duyệt:** thiết lập dependencies/tooling đã nêu, viết test trong allowlist và chạy cuốn chiếu trên AVD API 37; không sửa source ứng dụng. Sau khi người dùng duyệt kế hoạch này mới bắt đầu các bước thực thi.
