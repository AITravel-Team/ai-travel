---
artifact: qa-report
status: draft
owner: M10
issue: 44
execution_id: W4-20261203-005
baseline: e627987e8097c11d308a31900056ac43149cc629
---

# W4-10 — QA Report

## Phạm vi và kết luận hiện tại

Đợt [W4-20261203-004](../executions/W4-20261203-004.md) bổ sung 2 regression cross-module, chạy Node **87 PASS, 0 FAIL, 0 skipped** và typecheck **PASS**. Lượt cuối [W4-20261203-005](../executions/W4-20261203-005.md) chỉ triage một keyboard case; không chạy lại các suite rộng. Trên Android API 37, 44 variant groups vẫn **41 PASS, 1 FAIL, 2 NOT RUN**. Commit app vẫn `e627987e8097c11d308a31900056ac43149cc629`; không có build hoặc app source mới.

TalkBack service được cài/bind thử trong W4-004, nhưng collector không thấy focus đi từ `AI TRAVEL` tới các target; TalkBack vẫn **NOT RUN**. Một warm-open nội dung `QA API37` khi Wi-Fi tắt và Metro reverse bỏ có **PASS giới hạn**. W4-005 có 3 lần thử keyboard: một FAIL tại predicate Appium khi thanh IME còn nổi, một FAIL trước assertion vì validation text chưa render, và một NOT RUN do Appium không ẩn được Gboard; lỗi gốc vẫn mở, chưa xác nhận app defect. Tổng lịch sử native: 52 attempts (41 PASS/5 FAIL/6 NOT RUN); số 44 variant groups giữ 41/1/2.

**Đây là kiểm thử một phần trên prototype mock, chưa nghiệm thu trọn 111 AC/DS3/API/AI hoặc cold-start offline.** Đã cài dependencies theo lockfile và công cụ QA riêng theo kế hoạch người dùng duyệt; không thêm dependency sản phẩm hoặc sửa source nghiệp vụ. Expo CLI tự thêm comment vào file type generated; cuối lượt đã khôi phục byte gốc và đối chiếu hash.

[Catalog native](../test-cases/android-api37-test-cases.md) có case/FR/US/AC, dữ liệu, bước, expected, actual, ảnh và giới hạn. W4-002 ghi 42 attempts; W4-004 đưa lịch sử lên 49 (41 PASS/3 FAIL/5 NOT RUN); W4-005 thêm 3 (41 PASS/5 FAIL/6 NOT RUN). Theo 44 variant groups, trạng thái cuối vẫn 41 PASS/1 FAIL/2 NOT RUN. Nhánh keyboard chưa được retest thành công; nhánh hủy/loading vẫn NOT RUN. [Lịch sử W4-002](../evidence/W4-20261203-002/native-summary.json), [W4-004](../executions/W4-20261203-004.md), [W4-005](../executions/W4-20261203-005.md).

Nguồn expected là [AC](../../../../docs/product/acceptance-criteria.md), [RTM](../../../../docs/product/requirements-traceability.md), [PO](../../../../docs/product/decision-log.md#po-2026-12-02-01). Phạm vi và thứ tự triển khai theo W4-10/#44. Ghi nhận app HEAD e627987e8097c11d308a31900056ac43149cc629 trên nhánh M10-w2-10-issue-22; QA test additions chưa commit có hash trong raw log. Không fetch, chuyển nhánh hoặc đổi GitHub.

## Final review W4-10 / Issue #44

| Trục | Kết quả hiện tại |
| --- | --- |
| Automated Test Results | 87 Node PASS, 0 FAIL, exit 0 và typecheck PASS theo evidence W4-004; không chạy lại trong đợt cuối. Test Node dùng mock/file QA, không chứng minh Android storage/API. |
| Android Mock/Native Results | 44 variant groups: 41 PASS/1 FAIL/2 NOT RUN. Keyboard case vẫn FAIL/NOT VERIFIED; retest W4-005 không đạt kết quả xác nhận. Warm offline chỉ là đọc record trong process Expo Go đã chạy. |
| Documentation Validation Results | W4-005: **728 PASS/0 FAIL**, 1,787 local links; totals 29 features/32 FR/28 US/111 AC/111 parent cases/9 incomplete. [Raw validation](../evidence/W4-20261203-005/document-validation-12.json). W4-004's 729 checks are historical. |
| Requirement Acceptance Results | 111 parent case: 0 PASS/0 FAIL/111 NOT RUN; 9 AC còn expected incomplete. Mapping 111 AC tới test case không phải nghiệm thu. DS3-P01, QR02/03, G1–G8 giữ mở. |
| Blocked Tasks | Native storage TC-W4-077–086: M06 implementation, M09 contract/runtime, M02 fixture; cần build, schema 0.2/0.1, raw observer và trigger/reset an toàn. Offline cold-start TC-W4-084–086: cần APK/bundle offline cùng record fixture và process restart; Expo Go warm-open không đủ. Week4 integration/lifecycle: M03/M09 contract và build tương ứng. DS3: M04/M05 cùng owner màn hình cần build theme/components tích hợp. API/AI TC-W4-023–030/034–036: M09 backend/contract, M08 provider/model/error, M02 data/expected. Pilot 12×3: M08/M02/M09 khóa versions, manifest/expected/held-out và quota; M01 chốt ngưỡng còn pending. iOS/VoiceOver: cần iOS build/device phù hợp, phối hợp M09. AC acceptance: M01 chốt expected còn thiếu, M10 cung cấp evidence. |
| Known Issues | `QA-W4-OBS-02` keyboard là harness/IME interaction chưa phân định dứt điểm; không xác nhận app defect. TalkBack collector không chuyển focus; busy/cancel chưa bắt được; UI source heuristic còn FAIL, không phải runtime finding. |
| Retest Status | Không có fix commit/build bàn giao. W4-005 có 1 FAIL tại predicate IME, 1 FAIL trước assertion vì render timing, và 1 NOT RUN tại precondition Appium; finding gốc giữ mở. |
| Limitations | Không chạy lại full Node/typecheck/native suite; không có APK offline, iOS, backend/AI thật, fixture M02 hoặc raw AsyncStorage observer. Không nâng NOT RUN/BLOCKED thành PASS. |

Chi tiết thực thi và retest ở [W4-20261203-005](../executions/W4-20261203-005.md); dependency theo nhóm ở [QA handoff](../handoff/qa-handoff.md) và [audit/GAP](audit-report.md). Đây là trạng thái review để bàn giao phần QA hiện có, không đánh dấu Issue #44 DONE hay release-ready.

## Kết quả theo loại kiểm tra

[Coverage report](../traceability/coverage-report.md) nối 29 feature → 32 FR → 28 US → 111 AC → parent case → execution/evidence. Requirements mapping và test design không phải execution coverage: **111 parent case nghiệm thu vẫn NOT RUN, 0 PASS/0 FAIL; 9 trong số đó BLOCKED_EXPECTED**. Dependency là trục riêng, không cộng thêm 9 vào mẫu số 111. VI-1/2/3/4 lần lượt 48/19/22/22 AC. FEAT-15/20 vẫn DEFERRED, không tạo test triển khai mới.

| Loại / mẫu số | Actual | Evidence và giới hạn |
| --- | --- | --- |
| Node W4-20261203-004 / 87 test | **87 PASS, 0 FAIL, 0 skipped/cancelled/todo; exit 0** | [Raw](../evidence/W4-20261203-004/regression-node.stdout.log), [stderr](../evidence/W4-20261203-004/regression-node.stderr.log), [metadata](../evidence/W4-20261203-004/regression-node.command.json). |
| Regression cross-module mới / 2 case | TC-W4-064-L01 wrong-draft late check PASS; TC-W4-077-L01 confirm không ghi storage trước Save, giữ sibling PASS | [Source](../../../../apps/mobile/tests/integration/week4RemainingContracts.test.mjs); actual `QA_CASE` trong raw Node log. Memory/mock adapter, không phải API hay native storage. |
| Typecheck W4-20261203-004 | PASS, exit 0 | [Command](../evidence/W4-20261203-004/typecheck-current.command.json); test source không đổi TypeScript app. |
| Android mock latest / 44 variant groups | **41 PASS, 1 FAIL, 2 NOT RUN**; full 111 AC vẫn 0 PASS, 0 FAIL, 111 NOT RUN | [Native catalog](../test-cases/android-api37-test-cases.md), [execution W4-004](../executions/W4-20261203-004.md), [triage W4-005](../executions/W4-20261203-005.md). Lịch sử 52 attempts: 41 PASS, 5 FAIL, 6 NOT RUN; ba lần thử keyboard không sinh variant/AC mới. |
| Offline warm subset / 1 case | Mở record QA đã có khi Wi-Fi tắt và Metro reverse gỡ: PASS trong process đã chạy | [Actual](../evidence/W4-20261203-004/remaining-004/TC-W4-084-A37-01/result.json). Không chứng minh cold-start, schema hoặc record ID. |
| TalkBack | NOT RUN: package có trên API 37 và service được bind thử; collector không chuyển focus khỏi `AI TRAVEL` | [Device baseline](../evidence/W4-20261203-004/device-baseline.json), [probe](../evidence/W4-20261203-004/talkback-005/result.json); chưa xác minh speech/focus thực tế. |
| Node W4-20261203-003 / 85 test | 85 PASS, 0 FAIL, 0 skipped/cancelled/todo; exit 0 | [Raw mới nhất](../evidence/W4-20261203-003/node-regression.stdout.log), [warning](../evidence/W4-20261203-003/node-regression.stderr.log), [metadata](../evidence/W4-20261203-003/node-regression.command.json) |
| Process/file + timezone mới / 4 case | 4 PASS: UTC+07 midnight, host TZ, fresh-process exact 0.2 snapshot/update, legacy 0.1 bytes preserved | [Actual](../evidence/W4-20261203-003/logic-case-results.json); file QA riêng, không AsyncStorage/native offline |
| Typecheck W4-20261203-003 | PASS, exit 0 | [Metadata/output](../evidence/W4-20261203-003/typecheck.command.json); không cài thêm dependency |
| Mapping / 111 AC | 111 ID duy nhất, 32 FR, 28 US, 4 VI; thêm 111 liên kết trực tiếp tới case, giữ expected nguồn. 9 incomplete, 102 specified logical | [Matrix](../traceability/ac-traceability-matrix.md), [case source](../evidence/W4-20261202-003/case-source.json). Không nghĩa 102 AC đều đủ runtime dependency. |
| Test design / 111 case | TC-W4-001–111 có truy vết, data profile, bước, expected nguồn và dependency; tất cả case nghiệm thu vẫn NOT RUN | [Test cases](../test-cases/test-cases.md); fixture REQ-FX là đề xuất, không phải M02 đã bàn giao |
| Node W4-003 trước / 72 test | 72 PASS, 0 FAIL; có 6 test trong harness Week4 có sẵn khi bắt đầu | [Before lịch sử](../evidence/W4-20261202-003/node-tests-before.json) |
| Node W4-003 sau / 75 test | 75 PASS, 0 FAIL; thêm 3 test queue/guard; giữ warning MODULE_TYPELESS_PACKAGE_JSON | [After lịch sử](../evidence/W4-20261202-003/node-tests-after.json), exit 0 |
| Node W4-20261203-001 trước / 75 test | 75 PASS, 0 FAIL, xác nhận lại trước bổ sung | [Before lịch sử](../evidence/W4-20261203-001/node-before.json), exit 0 |
| Node W4-20261203-001 sau / 81 test | 81 PASS, 0 FAIL, 0 skipped/cancelled/todo; warning retained | [After lịch sử](../evidence/W4-20261203-001/node-after.json), exit 0; test source chưa commit có hash |
| Node W4-20261203-002 / 81 test | 81 PASS, 0 FAIL, exit 0 bằng script test:week2 | [Raw mới](../evidence/W4-20261203-002/node-regression.stdout.log), [warning/stderr](../evidence/W4-20261203-002/node-regression.stderr.log) |
| 6 case logic / 12 biến thể | PASS cho bỏ riêng từng required field; có input, expected, actual và test status | [Logic results](../evidence/W4-20261203-001/logic-case-results.json). TC-W4-014 full UI vẫn NOT RUN. |
| Source heuristic | FAIL; 0/100, 50 error/101 warning/37 suggestion; exit 1, chưa thấy exception trong raw output | [Validator](../evidence/W4-20261202-003/mobile-uiux-validators.json). Legacy source, chưa đo rendering/contrast/hit area thật. |
| Typecheck | PASS, exit 0 | [Lệnh/output](../evidence/W4-20261203-002/typecheck.json); dependencies đã cài theo frozen lockfile |
| Export / web E2E | NOT RUN trong lượt này | [Probe mới](../evidence/W4-20261203-003/environment.json): dependencies mobile có, Playwright chưa resolve từ root/mobile và PLAYWRIGHT_MODULE chưa đặt; script ngày cố định chưa nối/rerun. Không cài thêm package |
| Android mock W4-20261203-002 / 38 nhóm | Lịch sử: 37 PASS, 0 FAIL, 1 NOT RUN theo kết quả cuối mỗi biến thể | [Summary](../evidence/W4-20261203-002/native-summary.json); không phải 37 AC PASS |
| Accessibility native | TAB focus, modal keyboard navigation và 8 bounds mẫu PASS subset; keyboard FAIL/NOT VERIFIED; TalkBack NOT RUN | [Execution W4-004](../executions/W4-20261203-004.md), [triage W4-005](../executions/W4-20261203-005.md), [native catalog](../test-cases/android-api37-test-cases.md#tc-w4-111-a37-02), [font 1.0](../evidence/W4-20261203-002/native-accessibility-003/font-1.0/keyboard-and-error.png), [font 2.0](../evidence/W4-20261203-002/native-accessibility-005/font-2.0/keyboard-and-error.png). Gboard overlay còn che một phần; contrast và full AC chưa PASS |
| iOS / VoiceOver / offline cold-start | NOT RUN | Cần iOS build/device và bundle offline; Expo Go warm open không thay cold-start |
| API/real AI/pilot 12×3 | NOT RUN; dependency BLOCKED | API chưa có implementation trong baseline; manifest/expected/heldout/model/quota chưa đủ để chạy. [Prep](../planning/ai-evaluation-prep.md). |
| DS3-P01 Present | NOT RUN trong lượt này, finding OPEN | Chưa có đối chứng mới. [Checklist](../test-cases/native-qa-checklist.md); không quy thành bug Android. |
| Kiểm hồ sơ | W4-005: 728 PASS, 0 FAIL; 111 AC/case, 9 incomplete, 1,787 local links | [Validation](../evidence/W4-20261203-005/document-validation-12.json), [package audit](../evidence/W4-20261203-005/package-audit.json), [review files](../evidence/W4-20261203-005/review-files.json). Structural audit only; không là nghiệm thu app. |

Các test Node cũ dùng fixture mock và memory adapter; không chứng minh disk persistence, app lifecycle hoặc independent checks của AI thật. Test title có dải AC chỉ là ngữ cảnh; đặc biệt không suy coverage AC-065 hoặc explicit ack mới từ tên test rộng. So coverage theo assertion và điều kiện từng case.

Ngoại lệ mới của W4-20261203-003 là 2 test dùng **file QA thật và Node process mới**. Chúng chứng minh snapshot/identity/preservation trên adapter QA đó; vẫn không chứng minh persistence native hoặc cold-start offline. [Audit source](audit-report.md#source-audit) phân biệt unit, regression cross-module, browser E2E, Appium và API chưa triển khai. Test Node có title “end-to-end” chạy qua Map không phải real API integration.

| Nhóm QA còn thiếu | Trạng thái | Dependency / điều kiện tiếp tục |
| --- | --- | --- |
| API / real integration / AI | BLOCKED; NOT RUN | M09/M08: backend và contract được review, provider/model/quota; M02: data/expected |
| iOS / VoiceOver | BLOCKED môi trường; NOT RUN | Build và device/simulator phù hợp |
| Android TalkBack / full focus / keyboard / hit areas / contrast | PARTIAL; TalkBack NOT RUN, keyboard assertion FAIL tại harness, 8 bounds subset PASS | Cần quan sát focus/speech trực tiếp; đối chiếu predicate IME và Gboard; đo hit area/contrast đầy đủ trên build/runtime |
| Native offline/recovery/read-write faults/legacy 0.1 | BLOCKED theo nhánh; NOT RUN | APK offline, fixture và safe trigger; warm reopen/file Node không thay native evidence |
| Pilot 12×3 | BLOCKED; 0 attempt | Khóa manifest/expected/heldout, version data/model/prompt/contract và quota trước chạy |
| DS3 / DS3-P01 | PARTIAL legacy UI / finding OPEN | Build DS3 và đối chứng Present mới; không redesign hoặc bypass guard |

Native đã quan sát lưu/mở lại nội dung sau chỉnh sửa, nhưng thiếu raw record ID/schema/write observer nên chưa kết luận toàn AC-077/079. Gate sai revision qua hook dev đã chặn Confirm; không suy late network response thực. Source validator chạy lại vẫn FAIL 0/100, 50 error/101 warning/37 suggestion, [raw mới](../evidence/W4-20261203-002/mobile-uiux-validators.stdout.log). Những nhận định source heuristic tiếp tục cần owner review, không tự coi là lỗi runtime đã xác nhận.

Báo cáo readiness W4-001 ghi 66 test ở thời điểm trước. W4-002 và hai harness đã có khi lượt này bắt đầu được giữ lịch sử; lượt mới xác nhận 72 trước và 75 sau. Không đổi báo cáo cũ thành kết quả của build mới.

## Ba regression mới và giới hạn

[week4QueuedFaults.test.mjs](../../../../apps/mobile/tests/integration/week4QueuedFaults.test.mjs) bổ sung:
- Read xếp sau save đang chờ write phải nhận record sau commit; save tiếp giữ cả hai ID.
- Update đang ghi thất bại vẫn giữ record cũ, new-trip intent đã queue tiếp tục và không mất record khác.
- Conflict status không có hard entry hoặc status runtime không được hỗ trợ vẫn bị chặn ở apply boundary; current/draft không bị áp nhầm.

Đây là subset invariant AC-077/078/079/082/110 trên baseline mock hiện có. Không viết test cho representation/ack/schema/provider pending và không sửa app để PASS.

Lượt W4-20261203-001 thêm [week4RequiredFields.test.mjs](../../../../apps/mobile/tests/integration/week4RequiredFields.test.mjs): mỗi test chỉ làm sai một field khi các field khác hợp lệ. Hai dữ liệu rỗng/khoảng trắng được kiểm cho region/date/days/people/budget amount/basis; chỉ đúng field đó có lỗi và input object không đổi. [Execution chi tiết](../executions/W4-20261203-001.md#logic-results) ghi 12 actual. Chưa kiểm UI focus, request network hoặc native, nên không nâng TC-W4-014 full case thành PASS.

## Finding, fix và retest

Lượt triage không xác nhận lỗi ứng dụng mới. Keyboard FAIL còn mở; một lần đo không phân biệt được thanh IME nổi với bàn phím mở, một lần dừng trước assertion do render timing, và một lần không qua precondition Appium. Không có source app fix hay build mới để retest. Sổ issue tách environment, harness observation và dependency; [GAP Analysis](audit-report.md) ghi COMPLETE/PARTIAL/MISSING/BLOCKED/NOT RUN theo từng đầu việc.

[Sổ issues/retest](../issues/issues-and-retest-log.md) tách environment dependency, specification question, test maintenance và heuristic observation. Chưa xác nhận app defect ở keyboard; hai FAIL và một NOT RUN trong W4-005 chưa phải retest thành công. Chưa có fix commit ứng dụng bàn giao. Không tự đóng GitHub hoặc finding DS3/AI/storage còn thiếu đầu vào.

M06 sở hữu implementation storage; M09 phối hợp contract/runtime. M03/M09 review identity/lifecycle, M08 AI/output/eval, M02 data, M04/M05 DS3 và owner consumer tích hợp. [Handoff](../handoff/qa-handoff.md) có yêu cầu cụ thể; chưa gửi và chưa giả định owner đã nhận lịch.

## Đối chiếu đầu ra issue #44

- Có bộ case/mapping và evidence truy xuất build/source/test/runtime context; chưa có 111 kết quả nghiệm thu ứng dụng.
- DS3-P01 giữ OPEN; QR02/03 và G1–G8 giữ nguyên. Cập nhật 16/12/2026: 9 AC từng incomplete đã có expected QA theo PO-2026-12-08-01 và PO-2026-12-13-01/02 (xem [test cases](../test-cases/test-cases.md)); 5 AC chờ M01 đồng bộ tài liệu AC; kết quả vẫn NOT RUN.
- [Demo checklist](../handoff/demo-checklist.md) ghi các mốc chưa chạy thực tế. Không ghép bằng chứng nhiều build thành demo tích hợp thành công.
- Chuẩn bị [PR handoff](../handoff/pr-handoff.md), chưa commit/push/tạo PR hoặc tự nghiệm thu. M09 review repro/environment, M08 review AI, M01 quyết định acceptance.

## Việc tiếp theo

Hồ sơ đã nhóm lại theo [mục lục](../README.md); xem [validation W4-005](../evidence/W4-20261203-005/document-validation-12.json), [package audit](../evidence/W4-20261203-005/package-audit.json) và [gói review cuối](../evidence/W4-20261203-005/review-files.json). Raw evidence lịch sử được giữ nguyên; lần gọi audit ban đầu ghi NOT RUN vì manifest chưa tồn tại và không đưa vào gói PR.

Nhận APK offline và fixture/raw snapshot storage từ M06/M09/M02; nhận observer/contract mới cho busy, late response và acknowledgment; chạy TalkBack/keyboard/focus đầy đủ và DS3 khi có build phù hợp. Các nhóm API/AI/pilot tiếp tục theo handoff. Khi có fix thì tạo execution/evidence mới và regression theo ảnh hưởng. W4-10 chưa DONE; release vẫn NOT READY.
