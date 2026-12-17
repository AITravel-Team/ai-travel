---
artifact: qa-audit-report
owner: M10
issue: 44
execution_id: W4-20261203-004
baseline: e627987e8097c11d308a31900056ac43149cc629
reviewed_on: 2026-12-03
---

# Audit và tổ chức hồ sơ W4-10 / M10

Hồ sơ đã có bộ case, coverage và kết quả Android mock. W4-004 bổ sung 2 regression cross-module, chạy **87 test Node PASS / 0 FAIL**, typecheck **PASS** và thêm các lát Android API 37. Native hiện có 44 variant groups với latest status **41 PASS / 1 FAIL ở assertion harness / 2 NOT RUN**; TalkBack không đạt điều kiện kết luận và warm offline chỉ được kiểm trong process đang chạy. Không có build ứng dụng hoặc fix sản phẩm mới. [QA Report](qa-report.md) là báo cáo kiểm thử chính.

Baseline: nhánh `M10-w2-10-issue-22`, HEAD `e627987e8097c11d308a31900056ac43149cc629`, chưa fetch. Nguồn: [Issue W4-10 / #44](https://github.com/AITravel-Team/ai-travel/issues/44), [PO-2026-12-02-01](../../../../docs/product/decision-log.md#po-2026-12-02-01), [AC](../../../../docs/product/acceptance-criteria.md), [RTM](../../../../docs/product/requirements-traceability.md). Nội dung issue được đọc từ snapshot local, không xác nhận GitHub live; hash/path nằm trong source register. Các file QA/test mới vẫn chưa commit. [Manifest đầu lượt](../evidence/W4-20261203-003/manifest-before.json) ghi local changes; hai file Week2 có thay đổi từ trước được giữ nguyên.

## Phần thiếu trước audit và cách xử lý

| Phần thiếu / chưa rõ | Đã thực hiện | Phần còn lại |
| --- | --- | --- |
| Thư mục Week4 có nhiều chức năng ở cùng cấp | Chuyển 13 tài liệu vào planning/traceability/test-cases/issues/reports/handoff; cập nhật link và path trong harness | Review theo [manifest di chuyển](../evidence/W4-20261203-003/relocation-manifest.json); raw evidence không di chuyển |
| Chưa có bảng xuyên suốt feature → FR/US/AC → case → execution | Thêm [coverage report](../traceability/coverage-report.md), kiểm 111 expected với source và RTM | Đây là design/mapping coverage; không nghiệm thu 111 AC |
| Evidence W4-001/002 và PLAN chưa có bản ghi ở executions | Bổ sung ba hồ sơ từ raw, ghi rõ reconstructed và giới hạn | Không tạo lại thao tác UI hoặc giờ/fixture không có trong raw |
| Source regression storage chủ yếu memory adapter | Thêm 2 case process/file thật và 2 case timezone | Android AsyncStorage, native lifecycle/offline/fault/0.1 vẫn cần build/fixture |
| Sổ issue đầu file còn trạng thái môi trường cũ | Thêm bảng trạng thái hiện hành, giữ các cập nhật theo ngày | Không tự đóng issue GitHub hoặc nhận thay owner |
| Evidence lớn, lẫn startup/debug với ảnh nghiệp vụ | Thêm index theo nhóm, danh sách file review và kiểm pattern secret | Giữ nguyên raw; không stage hàng loạt ảnh debug; người dùng review gói trước push |
| Log emulator vẫn đang được tiến trình cũ ghi | Đối chiếu prefix SHA-256 và ghi append riêng | Không gọi toàn bộ evidence bất biến; không dừng emulator người dùng đang giữ để review |

## GAP Analysis theo Issue #44

`COMPLETE` chỉ dùng cho đầu việc có bằng chứng đủ trong phạm vi ghi ở dòng đó; không là trạng thái hoàn tất Issue. `PARTIAL` có kết quả subset; `MISSING` chưa có artifact/implementation cần dùng; `BLOCKED` thiếu đầu vào cụ thể; `NOT RUN` chưa thực hiện. Một nhóm có thể PARTIAL tổng thể và BLOCKED ở nhánh còn lại.

| Requirement / AC | Test case | Hồ sơ / evidence hiện có | Coverage / trạng thái | Thiếu / dependency | Phối hợp / bước tiếp theo |
| --- | --- | --- | --- | --- | --- |
| Regression cross-module W4-004 | TC-W4-064-L01, TC-W4-077-L01 | [87 test Node](../evidence/W4-20261203-004/regression-node.stdout.log), [execution](../executions/W4-20261203-004.md) | COMPLETE cho hai assertion mock cụ thể | Không chứng minh API, storage native hoặc full AC | Giữ regression khi nhận build mới; không nâng 111 AC |
| Map 111 AC/4 VI, FR/US/feature | TC-W4-001–111 | [Coverage](../traceability/coverage-report.md), [validation](../evidence/W4-20261203-003/verification-final.json) | COMPLETE cho mapping cấu trúc; PARTIAL về testability | 9 expected incomplete; phần còn lại có thể vẫn thiếu runtime/fixture | M10 review cùng M03/M09/M08 đúng chủ đề; không tự chốt expected |
| Regression core / automation | Input/generation/draft/storage subsets | [85 test Node](../evidence/W4-20261203-003/node-regression.stdout.log) | PARTIAL; assertions đã chạy PASS | Không thay mới schema/ack/opening/travel chưa có implementation | Owner unit giữ trách nhiệm; M10 bổ sung cross-module/fault theo contract |
| Input / days / people / budget basis | TC-W4-013–021, L01–L08 | [Native catalog](../test-cases/android-api37-test-cases.md), [logic mới](../evidence/W4-20261203-003/logic-case-results.json) | PARTIAL, Node/native mock | Request observer, full a11y, AC-018/022 pending | M06/M03/M09 bàn giao contract/observer; M01 quyết định nhánh pending |
| Timezone | TC-W4-014-L07/L08 | [Execution mới](../executions/W4-20261203-003.md) | PARTIAL; deterministic UTC+07 và 3 host contexts PASS | Chưa kiểm setting/timezone trên thiết bị | M10/M09 bố trí lượt native; không chọn thêm date horizon |
| Generation success/error/unknown/retry | TC-W4-029/031/032 | Node state + native FX-01/02/03 | PARTIAL, mock | Provider retry policy/429/quota/timeout và build API | M08/M09: fault contract, counters, safe trigger; M02: input/expected |
| Late response/cancel | TC-W4-033/064/073 | Node identity/late guards; native stale hook; cancel A37-01 NOT RUN | PARTIAL logic, NOT RUN nhánh native cancel | Loading window chưa bắt được; observer/harness chưa bàn giao | M09/M06/M07 bàn giao trigger; không sửa timer/reducer để PASS |
| Busy / bấm lặp | TC-W4-029/070/077/082 | Node queue/double-confirm; native guard subset | PARTIAL; full native NOT RUN | Thiếu điều khiển pending request/write/check trên native | M09 + consumer: observer/fixture cho từng busy branch |
| Batch edit, current trước Confirm | TC-W4-056–060/066/069 | Node multi-day + native multi-edit/no-soft | PARTIAL; subset PASS | DS3, metadata/ledger mới và full revision/ack | M07/M03/M09 tích hợp phần mới rồi M10 regression |
| Explicit acknowledge proposal/draft | TC-W4-049–054/067/068 | Case có expected; legacy soft unit không kiểm explicit ack | BLOCKED; execution NOT RUN | Identity/check/ack/lifecycle contract và build mới | M03/M09 review boundary, M06/M07 consumer, M08 copy; không Save-as-ack |
| Hard/unknown/opening/travel checks | TC-W4-024/026/047/061–065/106–110 | Time/overlap/identity mock tests, gate native hard/stale | PARTIAL legacy; nhánh mới BLOCKED | Opening/travel/catalog/required-cost data + contract; AC-065/109 pending | M02/M03/M08/M09 bàn giao expected và build |
| Discard / tiếp tục sửa | TC-W4-071–073 | Native UI + Node late check | PARTIAL | Device lifecycle/check đang chạy thực và ack mới | M07/M09 cấp trigger; M10 chạy regression theo build |
| Save new/update/reopen | TC-W4-077/079, 079-L01 | Node IDs/queue/process-file; native nội dung UI; explicit Save boundary logic | PARTIAL | Native raw IDs/schema/write observer, full multi-record | M06 implementation, M09 runtime, M02 fixture |
| Read/write failures / recovery | TC-W4-078/082/086 | Node injected adapter failures/queue recovery | PARTIAL logic; native NOT RUN | Safe native trigger, retry intent/record observation | M06/M09 bàn giao; M10 retest trên build đó |
| Offline 0.2 / close app | TC-W4-084–086 | Warm-open Android mock trong process hiện hành PASS giới hạn; Node file chỉ bổ trợ | PARTIAL warm UI; cold-start/storage contract BLOCKED/NOT RUN | APK/bundle offline, fixture QA, lifecycle/network procedure | M06/M09 + M02; không dùng Expo Go warm reopen làm cold-start PASS |
| Legacy 0.1 không mutate | TC-W4-081, 081-L01 | Node memory + file/process bytes retained | PARTIAL; native NOT RUN | Fixture 0.1 được bàn giao, trigger/reset không clear data | M02/M06/M09; AC-083 disposition vẫn pending |
| Android native | 44 variant groups trên các lượt | [W4-20261203-004](../executions/W4-20261203-004.md), [catalog](../test-cases/android-api37-test-cases.md) | PARTIAL; latest 41 PASS/1 FAIL harness assertion/2 NOT RUN | Toàn AC/build Week4/DS3/cold-start offline chưa đủ | M10 tiếp tục theo nhóm có đầu vào, không chờ toàn project |
| iOS native | Parent cases tương ứng | [Native checklist](../test-cases/native-qa-checklist.md) | BLOCKED môi trường; NOT RUN | iOS device/simulator và build phù hợp | M09/người có môi trường; M10 ghi record riêng |
| Text scale / error labels | TC-W4-017/111 | Ảnh/semantic subset font 1.0/2.0 | PARTIAL; subset PASS | Full keyboard/safe area/focus, hit areas/contrast | M10 + owner UI/M09 đối chứng; IME overlay chưa app defect |
| Screen reader / focus | TC-W4-017/111 | TalkBack bound/touch exploration bật; collector không chuyển focus tới target; VoiceOver chưa chạy | NOT RUN | Phiên thao tác và quan sát focus/announcement trực tiếp | M10/M09; Android hiện có không phải lý do chờ backend |
| API testing / real integration | TC-W4-023–030 và new contracts | [API AGENTS/README](../../../../apps/api/README.md), case đã thiết kế | MISSING backend implementation; BLOCKED test | Backend/API reviewed contract và safe fault harness | M09 API/orchestration, M08 adapter/output; không tự khởi tạo backend |
| Web E2E / regression | Script week2/v21/recovery | [Lịch sử](../../w2-10/frontend-v21/README.md#tests), date helper hiện có | PARTIAL lịch sử; rerun NOT RUN | Ngày literal trong script, chưa nối helper; browser/runtime | M10 sửa test khi chuẩn bị browser đã duyệt; không cài dependency mới lượt này |
| AI pilot 12×3 | TC-W4-023–036, evaluation | [Prep](../planning/ai-evaluation-prep.md) | BLOCKED; 0 attempt, NOT RUN | Locked manifest/expected/heldout, dataset/model/prompt/contract/quota | M08/M10/M02/M09; M01 chốt thresholds còn thiếu, không tự đóng G1–G8 |
| DS3-P01 | Finding hiện có | [Checklist](../test-cases/native-qa-checklist.md), evidence design gốc | OPEN; retest NOT RUN | Root cause/fix và môi trường đối chứng mới | Design owner/M09 phối hợp; không redesign/bypass guard |
| 9 incomplete AC | TC-W4-018/022/036/065/083/089/092/100/109 | [Coverage](../traceability/coverage-report.md), expected gốc | BLOCKED_EXPECTED; NOT RUN | Xem từng nhánh source PD, không chặn toàn bộ regression | M03/M08/M09/M01 theo chủ đề |
| Issue/fix/retest | IDs trong [sổ issue](../issues/issues-and-retest-log.md) | Lịch sử harness retest, chưa fix app mới | PARTIAL; app retest NOT RUN | Owner chưa bàn giao fix build/commit | M10 chuẩn bị repro; chỉ đề nghị close sau retest thành công |
| Demo/readiness/report | 4 VI | [QA Report](qa-report.md), [demo](../handoff/demo-checklist.md) | PARTIAL | VI-1/2 real integration; các gate còn mở | M09 repro/M08 AI/M01 acceptance; không DONE/production-ready |

<a id="source-audit"></a>
## Audit source automation

Source hiện hành là file trong allowlist; các harness mới vẫn là local chưa commit, chưa gọi là đã merge/được reviewer duyệt. [Validation JSON](../evidence/W4-20261203-003/verification-final.json) ghi inventory/hash/test titles và AC mentions. AC xuất hiện trong comment hoặc title chỉ là gợi ý truy vết; bảng dưới phân loại theo assertion đã đọc.

| Source / nhóm | Assertions và mapping thật | Đánh giá / hành động |
| --- | --- | --- |
| src/features/trip-input/__tests__, generation/__tests__ | Required/calendar/bounds/canonical total; loading/error/unknown/retry/identity; AC-013–016/019–021/029/031–033 subsets | Test owner có sẵn, chỉ chạy; không gánh thêm toàn bộ unit thay owner |
| tests/itinerary/confirmationGate.test.mjs | Null/no-change/no-check/wrong ID/revision/status/hard/no-soft; legacy soft-ready fixture | Guard subsets AC-063/064/069/110; soft-ready không chứng minh AC-067 explicit ack |
| tests/itinerary/itineraryReducer.test.mjs | Draft/current separation, edits/revision/apply/discard, POI invariant | AC-056–060/063/064/066/069–073 subset; không đủ ledger/check/ack mới |
| tests/storage/tripStorage.test.mjs | Memory schema/JSON/money/legacy/no-overwrite/write-fail/concurrency/new-update | AC-077–082 subset; mixed-record test hiện giữ raw, không chốt disposition AC-083 |
| integration/scenarioFixtures.test.mjs | Fixture IDs/tính tái hiện và trạng thái mock | Kiểm fixture QA, không coverage catalog provenance/real AI |
| integration/week2.test.mjs | Fixture/negative time/reducer boundary/edit-check-save-reopen qua Map | Title “end-to-end” là cross-module Node; không UI E2E/backend/native integration |
| integration/week4RegressionHarness.test.mjs | 6 test broad: ngày/budget/state/multi-day/apply/storage fault | Tận dụng, không đếm dải AC trong title thành full coverage; cùng invariant unit ở lớp cross-module có mục đích khác |
| integration/week4QueuedFaults.test.mjs | 3 test queued read/write/failed in-flight/guard apply | Có kiểm ordering/current/record invariants, không chỉ kiểm hàm trả dữ liệu |
| integration/week4RequiredFields.test.mjs | 6 test/12 biến thể, một required field lỗi mỗi lượt; control valid và không mutate input | TC-W4-014-L01–L06; dữ liệu và actual có diagnostics |
| integration/week4Timezone.test.mjs | 2 test mới: local-midnight/year rollover và host TZ independence | TC-W4-014-L07/L08; kiểm clock context/helper, không setting native |
| integration/week4ProcessPersistence.test.mjs + helpers/worker | 2 test mới qua file + fresh process; exact snapshot/ID/sibling/legacy bytes | TC-W4-079-L01/081-L01; không cùng lớp memory unit, không Android persistence |
| tests/e2e/week2.cjs, v21.cjs, recovery-and-layout.cjs | Browser flows/labels/navigation/storage/errors/layout | Có ngày literal cũ; không rerun trong audit; helper ngày chưa nối; không kết luận runtime hỏng từ source |
| tests/e2e/week4DateHarness.mjs | Calendar/destination date và dữ liệu form QA | Reusable helper, không requirement/policy mới; năm 0001–0099 không phải oracle date horizon đã chốt |
| tests/e2e/android-api37/ | Appium/native groups, guard đúng project, evidence, command logs, summarizer | Sửa 2 đường dẫn tài liệu trong native_suite/summarize và README sau move; kiểm syntax, không giả native rerun |
| tests/e2e/week4-audit/ | Validator ID/expected/mapping/file/anchor/hash | QA tooling của #44, không test sản phẩm và không cộng vào 85 test |
| apps/api/test/ | Chưa tồn tại; apps/api mới hướng dẫn | Không tạo no-op hoặc mock API để báo real integration PASS |

Không xóa các test có invariant giao nhau: unit kiểm boundary riêng, regression kiểm chuỗi và lỗi xen kẽ. Không có parent ID hoặc GWT trùng hoàn toàn trong kiểm cấu trúc; không tuyên bố đã chứng minh mọi test ngữ nghĩa không trùng nhau. Source heuristic UI vẫn FAIL theo lượt trước; đợt này không chạy lại validator không bị ảnh hưởng bởi move.

## Đối soát Week2 và provenance

| Mốc | Commit / môi trường | Evidence và kết luận được phép |
| --- | --- | --- |
| PR24 | Merge `d382fb4f76032dbf34310d8dab63a9170e84ba8d`, 23/11/2026 | [Issue22 report](../../w2-10/issue-22/qa-report.md) là hồ sơ chuẩn bị/check đã nêu; không gán 60 tests/22 web E2E cho PR24 |
| PR30 | Merge `3c89134349eccdd9fada480517b1e215e6416113`, 27/11/2026 | [Frontend report](../../w2-10/frontend-v21/README.md) ghi local HEAD b83d2d8 + uncommitted trước publication. [unit-publication](../../w2-10/frontend-v21/evidence/unit-publication.txt): 60 PASS; [13 web](../../w2-10/frontend-v21/evidence/refined-browser-results.json) + [9 web](../../w2-10/frontend-v21/evidence/v21-browser-results.json), không errors. Không tự gán raw publication chính xác vào merge SHA nếu raw không ghi source hash đó |
| PR32 | Merge `d7bc5c8a70fd24d16bd21c1ec4a7728ebc0b29ba`, 30/11/2026 | Storage guards trong lịch sử local Git; baseline hiện tại chạy 85 test mới. Không báo PR32 là native PASS hoặc gọi 60 test lịch sử là bộ test hiện tại |

[Historical-audit JSON](../evidence/W4-20261203-003/historical-audit.json) ghi lệnh git read-only, hash log, mẫu số và giới hạn raw không đủ exact per-run commit. Web dùng Expo web/Chrome, viewport 390×900 trong raw 13 case; không suy Android/iOS/offline native/real AI từ các kết quả này. Toàn bộ Week2 giữ nguyên, kể cả hai file local modified.

## Evidence, bảo toàn và bàn giao

Mỗi evidence folder có index theo nhóm và execution record tương ứng. Các nhóm environment/preflight/setup/automation/native-input/flow/gate/accessibility/recovery/verification/snapshots/cleanup là phân loại bằng liên kết, không di chuyển raw. Snapshot source trong evidence là lịch sử, source chạy mới phải lấy từ allowlist.

Manifest trước/sau ghi SHA-256/size và đường dẫn. File `emulator.stdout.log` được process emulator PID 7644 đang chạy nối thêm; [observation](../evidence/W4-20261203-003/live-log-observation.json) và validation kiểm phần prefix nguyên vẹn. Mọi thay đổi ngoài ngoại lệ append được ghi nhận này phải FAIL, không sửa manifest để che mất dữ liệu.

Gói review được liệt kê trong [review-files.json](../evidence/W4-20261203-003/review-files.json). Không đưa toàn bộ ảnh startup/debug hoặc environment cache vào PR. [Secret review](../evidence/W4-20261203-003/secret-review.json) chỉ kiểm pattern tự động trong text; ảnh được chọn cần người dùng review trước gửi, không tuyên bố đã có privacy/security sign-off. Không xóa evidence gốc, không stage/commit/push hoặc gửi thông điệp cho owner.

Ưu tiên tiếp theo: M10 review case/coverage; cùng M09 lên phiên TalkBack/focus trên Android đang có; M06/M09/M02 bàn giao storage fixtures/offline build; M03/M09 bàn giao lifecycle/ack; M08/M02/M09 khóa pilot inputs/expected/heldout/version/quota. Chỉ chặn từng nhánh thiếu đầu vào. DS3-P01, 9 incomplete, QR02/03 và G1–G8 tiếp tục mở.

## Kiểm kê gói review W4-005

Danh sách stage chính xác nằm trong [review-files.json](../evidence/W4-20261203-005/review-files.json); phân loại từng file, kích thước, SHA-256, nhóm trùng, allowlist và kết quả rà soát nội dung nằm trong [package-audit.json](../evidence/W4-20261203-005/package-audit.json). Báo cáo tách tài liệu QA, source/tooling kiểm thử, evidence, log kỹ thuật và snapshot harness. File trùng được giữ nguyên vì có thể được nhiều kết quả dẫn chiếu; file local bị loại khỏi PR không bị xóa.

Danh sách chỉ chọn đường dẫn trong QA Week4 và allowlist test. Cache/temp không được chọn. Pattern scan văn bản không phát hiện credential hoặc email; các chuỗi số giống số điện thoại được rà lại là version/runtime output. Ảnh được xem bằng contact sheet; không chạy OCR nên đây không phải privacy/security sign-off. Người review vẫn cần kiểm tra ảnh và staged diff trước khi gửi PR.

## Danh sách thay đổi và kiểm chứng

[changes.json](../evidence/W4-20261203-003/changes.json) liệt kê file tạo/sửa/di chuyển và ngoại lệ log append. Cấu trúc cuối: `README.md`, `planning/`, `traceability/`, `test-cases/`, `executions/`, `evidence/`, `issues/`, `reports/`, `handoff/`, `templates/`.

Kiểm liên kết bao gồm tài liệu Week4 hiện hành và đọc riêng lịch sử Week2/snapshot. Hai link tương đối trong README của **snapshot harness** không còn giải nghĩa được ở vị trí capture; giữ nguyên byte snapshot và dẫn source README hiện hành từ index. Các link Week2 kiểm trong lượt này không có finding. Không gọi hai link snapshot đó là link hiện hành đã được sửa.

Phát hiện thêm khi chuẩn bị gói: `PLAN-API37-20261203-001/environment.json` khoảng 15 MB do serialize cả PowerShell object graph của PSDrive/PSProvider. Giữ raw local; [bản review trích trường](../evidence/W4-20261203-003/plan-environment-review.json) giữ command/exit/version/AVD values và checksum nguồn, bỏ object graph khỏi gói. Root ignore `*.log`, nên handoff dùng force-add riêng file log đã chọn; không đổi `.gitignore` hoặc stage tự động.
