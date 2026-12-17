---
artifact: qa-issues-retest-log
status: draft
owner: M10
issue: 44
---

# W4-10 — Vấn đề, dependency và retest

Nguồn: [case](../test-cases/test-cases.md), [matrix](../traceability/ac-traceability-matrix.md), [execution mới W4-20261203-002](../executions/W4-20261203-002.md). Đây là sổ local; chưa tạo/đóng issue GitHub, chưa xác nhận owner nhận việc hoặc priority/deadline. Các dòng OPEN trong snapshot trước cần đọc cùng cập nhật theo execution ở cuối file.

## Trạng thái hiện hành sau execution W4-20261203-005

| ID | Trạng thái local | Phần còn lại |
| --- | --- | --- |
| QA-W4-ENV-01/02 | RESOLVED cho Node/typecheck/Android API 37 Expo mock | ADB/Appium/emulator hiện chạy được; APK offline/iOS/API vẫn là dependency riêng |
| QA-W4-HARNESS-01 | VERIFIED qua đúng hai case retest native | Không phải fix ứng dụng; giữ 2 FAIL lịch sử |
| QA-W4-HARNESS-02 | Đã xử lý precondition/collector ghi trong lượt cũ | Native rerun W4-004 chạy được; giữ riêng các startup/setup attempts trong raw |
| QA-W4-TEST-01 | OPEN / browser rerun NOT VERIFIED | Ngày literal trong E2E cũ vẫn còn; helper ngày chưa nối; không claim web E2E hiện tại PASS |
| QA-W4-TEST-02 | OPEN / busy và cancel native NOT RUN | Cửa sổ busy 700ms và nút cancel không được collector bắt; cần observer/trigger đã review, không đổi timer |
| QA-W4-COV-01 | VERIFIED ở lớp required-field logic | 12 biến thể đã có evidence; full AC-014 vẫn NOT RUN |
| QA-W4-UX-01 | OPEN, source heuristic FAIL | Cần owner triage; không biến thành runtime bug từ điểm validator |
| QA-W4-OBS-01 | NOT VERIFIED như app defect | Đối chứng font recreation/IME overlay trên build và phiên keyboard/focus đầy đủ |
| QA-W4-OBS-02 | OPEN; lỗi đo ở ranh giới Appium/Gboard trên API 37; chưa xác nhận app defect | W4-004 FAIL vì `is_keyboard_shown` còn true sau lệnh hide. Ảnh retest cho thấy bàn phím đầy đủ đã ẩn nhưng thanh IME nổi vẫn phủ một phần field, nên predicate chưa phân biệt được hai trạng thái. W4-005: lần 1 không ghi actual ổn định; lần 2 dừng trước assertion bàn phím vì validation text chưa render tại thời điểm đọc; lần 3 NOT RUN vì Appium ném lỗi khi ẩn Gboard ở precondition. Chưa có predicate thay thế được kiểm chứng nên không sửa harness/expected; M09/M10 cần đối chứng IME và xác nhận cách đo trên cùng build. App defect chưa được chứng minh. |
| QA-W4-OBS-03 | TalkBack NOT RUN; collector chưa quan sát focus tới target | Service bound/touch exploration true, nhưng thao tác ADB giữ focus ở `AI TRAVEL`; cần quan sát trực tiếp bằng TalkBack hoặc phương pháp thao tác đã kiểm chứng |
| QA-W4-SPEC-01 / DS3-P01 | SPEC-01: expected đã có theo PO (16/12), chờ M01 đồng bộ tài liệu AC; DS3-P01 OPEN | 9 AC từng incomplete: AC-018/022/065/083 theo PO-2026-12-08-01 (đã đồng bộ tài liệu AC); AC-036/089/092/100/109 theo PO-2026-12-13-01/02 (tài liệu AC chưa đồng bộ). Kết quả vẫn NOT RUN / root cause-fix-retest DS3-P01 chưa đủ |

Đợt audit W4-003 bổ sung 4 test lớp clock/process/file. W4-004 bổ sung 2 regression cross-module, chạy 87 test Node/typecheck và Android API 37; W4-005 chỉ triage một keyboard case. Không có app fix hoặc owner xác nhận nhận việc. Chi tiết actual/evidence ở [execution W4-004](../executions/W4-20261203-004.md) và [keyboard triage W4-005](../executions/W4-20261203-005.md); dependency native/ack/API/pilot vẫn mở.

## Findings — snapshot W4-20261202-003 giữ theo lịch sử

| ID | Loại / trạng thái | Actual, tác động và evidence | Phối hợp / điều kiện xử lý |
| --- | --- | --- | --- |
| QA-W4-ENV-01 | Environment dependency / OPEN | pnpm không có trong shell PATH; mobile dependencies chưa có. Chặn typecheck/export/web/native, không phải app defect. [Environment](../evidence/W4-20261202-003/environment.json). | M10 chuẩn bị tooling theo manifest; M09 hỗ trợ khi cần. Mở lại khi command/dependencies/runtime đã kiểm tra được. |
| QA-W4-ENV-02 | Environment dependency / OPEN | ADB sandbox lỗi quyền; ADB host thành công nhưng không có thiết bị kết nối. [Sandbox](../evidence/W4-20261202-003/environment.json), [host](../evidence/W4-20261202-003/adb-host.json). | M10/M09: runtime và emulator hoạt động; không coi AVD tồn tại là thiết bị đang sẵn sàng. |
| QA-W4-TEST-01 | Test maintenance / OPEN, NOT VERIFIED end-to-end | Script E2E cũ có ngày cố định. Harness ngày được kiểm ở Node, nhưng chưa được nối/chạy qua các script browser cũ. Chưa kết luận E2E đã được sửa. [Test log](../evidence/W4-20261202-003/node-tests-after.json). | M10: sau khi có browser/frontend, dùng dữ liệu test phù hợp ngày điểm đến và rerun E2E. Không thay policy ngày hoặc app source. |
| QA-W4-UX-01 | Source heuristic observation / OPEN | Validator exit 1, score 0/100; 50 error, 101 warning, 37 suggestion trên source DS2.1 legacy. Không có exception được thấy trong output lượt này. [Raw output](../evidence/W4-20261202-003/mobile-uiux-validators.json). | M04/M05 và owner UI review từng finding; kiểm rendering/target/contrast/focus thật trước phân loại runtime defect. Chưa gán severity runtime từ điểm heuristic. |
| QA-W4-SPEC-01 | Specification question / OPEN | AC-018/022/036/065/083/089/092/100/109 chưa đủ expected. Các policy đã duyệt vẫn dùng để test phần độc lập. [Readiness §5](../planning/w4-10-readiness-review-2026-12-02.md). | M03/M08/M09 và M01 theo chủ đề; không tự chọn biên/threshold/lifecycle hoặc đóng AC. |
| DS3-P01 | Existing Figma Present finding / OPEN | Ack branch từng hiển thị đen/partial không ổn định; chưa có môi trường/bằng chứng đối chứng mới trong lượt này. [Gốc](../../../../docs/design/evidence/ds3-2026-12-01/prototype-qa.json). | Giữ nguyên; chỉ retest khi có điều kiện đối chứng. Không quy kết là bug Android hoặc tự sửa prototype. |

Câu ghi nhận ở snapshot W4-20261202-003: chưa ghi runtime defect mới vì chưa chạy app trong lượt đó. Native đã có lượt riêng phía dưới; không dùng bất kỳ câu “chưa có defect mới” nào để kết luận ứng dụng không có lỗi.

<a id="blocked-dependencies"></a>
## Blocked dependencies

| Mã | Nhánh ảnh hưởng / đầu vào thiếu | Người cần phối hợp | Điều kiện mở chặn |
| --- | --- | --- | --- |
| DEP-W4-ENV | Toolchain/dependencies/device; core UI/native | M10, M09 hỗ trợ | pnpm/dependencies và runtime/build tương thích chạy được |
| DEP-W4-DATA | Release dataset/fixture, provenance, ledger/opening/travel | M02, M08/M09 | Manifest/version/source/quyền/coverage và expected được review |
| DEP-W4-CONTRACT | Lifecycle/identity/ack/representation/API/state mới | M03/M09, M08 phần AI, M06/M07 consumer | Reviewed contract, build tích hợp và trigger/reset được bàn giao |
| DEP-W4-DS3-UI | Theme/components/màn hình DS3 | M04/M05; M01/M06/M07 | Build tích hợp phần liên quan; không chặn regression logic hoặc functional smoke legacy độc lập |
| DEP-W4-API-AI | Backend/model thật, output/error/fault contract | M09/M08 | Backend chạy, provider/model/project/quota được review và evidence versions |
| DEP-W4-NATIVE-STORAGE / DEP-W4-STORAGE | Native persistence/cold-start/legacy fault | M06 implementation, M09 runtime/contract, M02 fixture | Build/device/fixture 0.2/0.1 và cơ chế seed/reset an toàn |
| DEP-W4-EVAL | Pilot/rubric/heldout/quota | M08/M10; M02/M09; M01 thresholds | Khóa manifest/expected/heldout trước chạy, đủ điều kiện quota; không đóng gates từ kế hoạch |
| DEP-W4-SCOPE-COULD / DEP-W4-SCOPE | Should/Could chưa được chọn hoặc chưa đủ capacity/data | M01 + owner | Selection/phạm vi/dependency đúng phần được xác nhận; không dùng N/A để bỏ phần còn chờ |
| EXPECTED-PENDING | Đã gỡ khỏi case (16/12): 9 AC có expected theo PO-2026-12-08-01 và PO-2026-12-13-01/02 | M01 | Đồng bộ `acceptance-criteria.md` cho AC-036/089/092/100/109 |

PD/G ghi trong matrix là ngữ cảnh; không mặc định mọi assertion fixture đều bị chặn bởi toàn bộ register.

## Retest log

| Finding | Execution gốc | Fix commit/build | Retest/regression mới | Kết quả |
| --- | --- | --- | --- | --- |
| Các finding OPEN ở trên | W4-20261202-003; DS3-P01 có evidence gốc riêng | Chưa được bàn giao | Chưa chạy retest fix | NOT RUN / NOT VERIFIED |

Nhận fix thì thêm dòng mới, không sửa kết quả gốc. Chạy lại đúng case/biến thể và regression phần ảnh hưởng; còn tái hiện ghi REOPENED. Chỉ đề nghị CLOSED khi có kết quả thành công và evidence mới, không tự đóng GitHub.

## Cập nhật W4-20261203-001

- **QA-W4-COV-01 — Test coverage, VERIFIED ở lớp logic:** đã bổ sung 6 test bỏ riêng từng required field, chạy 12 biến thể. [Actual/evidence](../executions/W4-20261203-001.md#logic-results) xác nhận ready=false, lỗi đúng field và input object không đổi. Không ghi đây là app defect đã được fix hoặc full AC-014 PASS.
- Môi trường được [kiểm lại](../evidence/W4-20261203-001/environment.json): pnpm/dependencies chưa sẵn sàng, [ADB host](../evidence/W4-20261203-001/adb-host.json) chưa có thiết bị. QA-W4-ENV-01/02 vẫn OPEN; chỉ chặn phần UI/native bị ảnh hưởng.
- Matrix đã có 111 link tới case; số case nghiệm thu ứng dụng vẫn 111 NOT RUN. Node suite mới nhất 81/81 PASS, không đổi trạng thái 9 incomplete AC/gates.
- Chưa có lỗi ứng dụng hoặc fix mới được xác minh để chuyển/retest. Các yêu cầu cho M02/M03/M06–M09 và quan sát heuristic vẫn theo [handoff](../handoff/qa-handoff.md), chưa gửi hoặc xác nhận owner nhận việc.

## Cập nhật W4-20261203-002 — Android API 37

| Finding | Trạng thái local hiện tại | Actual / evidence / phần còn lại |
| --- | --- | --- |
| QA-W4-ENV-01/02 | RESOLVED cho Node/typecheck/Android mock trên máy hiện tại | Đã cài pnpm/deps theo frozen lockfile, boot API 37, Appium session và đúng AI Travel UI. [Execution](../executions/W4-20261203-002.md). Không có nghĩa APK offline/iOS/API/AI đã có. Các log thiếu môi trường trước đây giữ nguyên |
| QA-W4-HARNESS-01 | VERIFIED sau sửa harness | Hai false FAIL do `300000`/`300.000 VND`; native-recovery-002 chạy lại đúng hai case thành công. Không có source app fix. [Lịch sử](../evidence/W4-20261203-002/collector-notes.md), [summary](../evidence/W4-20261203-002/native-summary.json) |
| QA-W4-HARNESS-02 | Startup/collector issues đã xử lý trong lượt; giữ raw | Guard ngoài viewport/màn focused, route/scenario precondition, truyền argv và scroll chữ lớn; lỗi được giữ riêng. Không tính startup error thành app FAIL/PASS |
| QA-W4-OBS-01 | Environment/usability observation; NOT VERIFIED như app defect | Đổi font 2.0 làm Expo Go về Home; thiết lập font trước rồi mở form mới chạy được assertion. IME floating toolbar che một phần text bên trái ảnh. Cần M09/owner runtime đối chứng trên APK và phiên keyboard/focus đầy đủ; không tự giao owner/priority hoặc sửa app |
| QA-W4-TEST-02 | OPEN — native cancellation/late coverage | TC-W4-033-A37-01 NOT RUN vì cửa sổ loading không bắt được; không kéo dài timer/sửa state để test qua. Cần harness/observer được review cho response muộn và busy/checking thoáng qua |
| QA-W4-UX-01 / DS3-P01 / dependency data/contract/API | Giữ trạng thái đang chờ tương ứng | Source validator vẫn 0/100, 50 error/101 warning/37 suggestion; chưa có đối chứng Present mới. Storage raw/fault/0.1, offline APK, explicit ack và API/AI chưa đủ đầu vào |

Tổng hợp assertion native cuối lượt: 37 PASS, 0 FAIL, 1 NOT RUN trên 38 biến thể, không phải 37 AC nghiệm thu. Giữ 2 FAIL của harness và 3 NOT RUN trong lịch sử 42 lượt; không sửa kết quả cũ thành PASS.

## Cập nhật W4-20261203-004 — regression và retest Android API 37

| Finding | Trạng thái hiện hành | Actual / evidence / bước tiếp theo |
| --- | --- | --- |
| QA-W4-ENV-01/02 | RESOLVED cho Node/typecheck/Expo Go Android mock | Node 87/87, typecheck PASS; ADB/Appium API 37 chạy được. Trạng thái emulator sau lượt có [log cuối](../evidence/W4-20261203-004/emulator-state-final.stdout.log); không suy ra APK/offline/iOS sẵn sàng. |
| QA-W4-TEST-02 | OPEN; `TC-W4-029-A37-01` và retest `TC-W4-033-A37-01` NOT RUN | Busy window 700ms trôi qua trước collector; nút cancel không được quan sát. [Raw results](../evidence/W4-20261203-004/remaining-004/). Cần trigger/observer được review, không sửa delay/reducer để tạo PASS. |
| QA-W4-OBS-02 | Native assertion FAIL, nguyên nhân chưa xác minh | Sau lệnh hide, assertion Appium báo keyboard còn hiện; ảnh cho thấy Gboard floating toolbar vẫn nổi. [Result](../evidence/W4-20261203-004/remaining-004/TC-W4-111-A37-01/result.json). Chưa đủ căn cứ gán app defect; đối chiếu IME/predicate trên runtime. |
| QA-W4-OBS-03 | TalkBack NOT RUN | Dịch vụ bound và touch exploration bật; focus vẫn ở `AI TRAVEL` qua các thao tác collector. [Probe](../evidence/W4-20261203-004/talkback-005/result.json). Cần phiên quan sát focus/speech trực tiếp; không suy lỗi app từ probe ADB. |
| QA-W4-NATIVE-ACCESS | PARTIAL subset | TAB focus, modal keyboard navigation và 8 bounds mẫu PASS; min bound 72.38dp × 56dp. Đây không phải toàn bộ focus order/hitSlop/contrast hoặc full AC. [Execution](../executions/W4-20261203-004.md). |
| QA-W4-OFFLINE-WARM | PASS giới hạn; cold-start vẫn BLOCKED/NOT RUN | Record QA mở được khi Wi-Fi tắt và Metro reverse gỡ trong process Expo Go đang chạy. Không kiểm ID/schema/raw storage hoặc relaunch; cần offline build + fixture/reset an toàn từ M02/M06/M09. |
| QA-W4-064/077-REGRESSION | VERIFIED tại lớp Node/mock | Hai test mới về stale check sai draft và explicit Save boundary PASS trong full suite 87/87. Không thay API/native storage. [Test source](../../../../apps/mobile/tests/integration/week4RemainingContracts.test.mjs). |

Kết quả native hiện hành: 44 variant groups có latest status **41 PASS, 1 FAIL, 2 NOT RUN**; lịch sử 49 attempts gồm **41 PASS, 3 FAIL, 5 NOT RUN**. Không có app fix/build mới nhận bàn giao; không đề nghị đóng issue. Emulator được kiểm tra/khôi phục; [execution](../executions/W4-20261203-004.md) nêu giới hạn từng case.

## Cập nhật W4-20261216-001/002 — native storage rerun trên main mới

| Finding | Trạng thái hiện hành | Actual / evidence / bước tiếp theo |
| --- | --- | --- |
| QA-W4-OBS-04 | OPEN; chưa xác nhận app defect; chờ M06/M07 triage và M01 xác nhận yêu cầu nhãn mock trong luồng DS3 | `TC-W4-013-A37-02` FAIL ở 3 lượt (W4-20261216-001 run 005, W4-20261216-002): chạy mock, Planner DS3 không có nhãn `Dữ liệu mẫu`. `HeritagePlannerScreen.tsx:92` luôn ghi gửi đến dịch vụ AI; Timeline của lịch chưa lưu hiện `Lịch trình đã lưu · Chưa có thông tin nguồn tạo` (`itineraryOrigin.ts:13`). [Execution](../executions/W4-20261216-001.md#finding-mới). Lượt 16/12 ban đầu ghi nhầm ID `QA-W4-OBS-03` (đã dùng cho TalkBack), đã đổi sang `QA-W4-OBS-04`. |
| QA-W4-NATIVE-STORAGE | PASS giới hạn trên `5e6e141` | `TC-W4-077-A37-01/02`, `TC-W4-079-A37-01` PASS; `TC-W4-084-A37-01` PASS chỉ warm. Lỗi đọc/ghi native, dữ liệu 0.1 NOT RUN; cold-start offline BLOCKED (cần APK). [Execution](../executions/W4-20261216-001.md) |
