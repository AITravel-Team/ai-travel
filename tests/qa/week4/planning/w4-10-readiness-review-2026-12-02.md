---
artifact: qa-readiness-review
status: draft
review_date: 2026-12-02
owner: M10
issue: 44
execution_id: W4-20261202-001
baseline: e627987e8097c11d308a31900056ac43149cc629
---

# W4-10 — Việc có thể làm và đầu vào còn thiếu

M10 có thể bắt đầu mapping yêu cầu, chạy regression logic hiện có và chuẩn bị hồ sơ QA. Chưa cần chờ toàn bộ project hoàn thiện. Phần kiểm thử ứng dụng trên thiết bị cần hoàn tất môi trường; các luồng Week 4 mới cần thêm build, contract và dữ liệu từ owner tương ứng.

Lượt này chỉ rà soát và ghi báo cáo. Chưa lập mapping chi tiết cho toàn bộ 111 AC, chưa bổ sung test source và chưa chạy ứng dụng.

## 1. Baseline và nguồn đối chiếu

| Nội dung | Ghi nhận |
| --- | --- |
| Ngày và múi giờ | 02/12/2026; Asia/Bangkok, UTC+07:00. Timestamp lệnh trong evidence dùng UTC. |
| Nhánh | `M10-w2-10-issue-22`; giữ nguyên nhánh khi rà soát |
| HEAD | `e627987e8097c11d308a31900056ac43149cc629` |
| `origin/main` cục bộ | Trùng HEAD tại thời điểm đọc; không fetch hoặc kiểm tra GitHub live trong lượt này |
| Workspace | Có thay đổi local từ trước; không phải working tree sạch. Danh sách và fingerprint trước khi ghi hồ sơ nằm trong [preservation-before.json](../evidence/W4-20261202-001/preservation-before.json). |
| Phạm vi yêu cầu | W4-10 / #44; FR-001–032, US-001–028, AC-001–111; 4 Value Increment (VI) |

Nguồn quyền hiện hành là [PO-2026-12-02-01](../../../../docs/product/decision-log.md#po-2026-12-02-01): **GRANTED WITH DEPENDENCIES**. Nội dung W4-10 được đọc từ bản người dùng cung cấp `docs/testing/[W4-10 · M10].md`, các mục 3, 8, 9, 11–16; đường dẫn và hash bản này lưu trong [source-review.json](../evidence/W4-20261202-001/source-review.json). Những dòng NOT GRANTED trong snapshot Week 3 là lịch sử, không chặn lại phần đã được PO cho phép ngày 02/12.

Expected lấy từ [Acceptance Criteria](../../../../docs/product/acceptance-criteria.md), đối chiếu [RTM](../../../../docs/product/requirements-traceability.md) và [Decision Queue](../../../../docs/product/decision-log.md#week3-decision-queue). [Technical Dependency Review](../../../../docs/product/task07-technical-dependency-review.md) dùng để tra pending và hướng review, không tự phê duyệt contract. Các nguồn được đọc tại workspace; không suy tình trạng bàn giao trên nhánh riêng của thành viên khác.

## 2. Kết quả kiểm tra hiện tại

| Kiểm tra | Actual và evidence | Kết quả / giới hạn |
| --- | --- | --- |
| Bộ test Node hiện có | **66 test PASS, 0 FAIL**, không skipped/cancelled/todo, exit code `0`. Có warning `MODULE_TYPELESS_PACKAGE_JSON`; giữ nguyên trong [node-tests.json](../evidence/W4-20261202-001/node-tests.json). | PASS cho suite vừa chạy trên baseline nêu trên; chưa kết luận AC hoặc runtime đạt. |
| Node và pnpm | Node `v24.21.0`, phù hợp `>=24 <25`; manifest yêu cầu `pnpm@11.25.0`. `pnpm --version` trong PowerShell thất bại, exit code `1`: chưa tìm thấy command trong PATH. [Environment](../evidence/W4-20261202-001/environment.json). | Node có sẵn; cần chuẩn bị pnpm cho các bước dùng workspace tooling. |
| Dependencies mobile | Chưa có `apps/mobile/node_modules`, Expo/React Native và executable TypeScript tại các đường dẫn đã kiểm tra. Root `node_modules` mới có Turbo cùng metadata. [Environment](../evidence/W4-20261202-001/environment.json). | Cần cài dependencies theo lockfile trước khi typecheck/export/chạy UI. Node suite ở trên vẫn chạy được trực tiếp. |
| Android SDK/AVD | Có SDK, `adb.exe`, `emulator.exe`; `emulator -list-avds` trả về `Medium_Phone_API_37.0`. [Environment](../evidence/W4-20261202-001/environment.json). | Có AVD được định nghĩa; lượt này không khởi động emulator. |
| ADB trong sandbox | `adb devices -l` lỗi `Cannot mkdir '\.android': Permission denied`, exit code `1`. Giữ nguyên output. [Environment](../evidence/W4-20261202-001/environment.json), `adbSandbox`. | Lỗi ở context công cụ; chưa phải lỗi ứng dụng. |
| ADB ngoài sandbox | Cùng lệnh trả về `List of devices attached` và không có dòng thiết bị, exit code `0`. [Environment](../evidence/W4-20261202-001/environment.json), `adbHost`. | Liệt kê thiết bị thành công; hiện chưa có emulator/thiết bị kết nối để chạy QA. |
| Frontend và storage | Có input validation, mock generation, draft/reducer/gate, storage core và adapter AsyncStorage. Xem [source-review.json](../evidence/W4-20261202-001/source-review.json) và các file nguồn bên dưới. | Có nền để regression; chưa chứng minh persistence trên thiết bị. |
| Backend | `apps/api` chỉ có `AGENTS.md`, `README.md`; chưa có manifest/source triển khai. [Source review](../evidence/W4-20261202-001/source-review.json). | Chưa chạy được API/AI integration tại baseline này. |
| Design System trong source | [Theme](../../../../apps/mobile/src/theme/index.ts) còn ghi DS2.1, font hệ thống, light theme. Visual target hiện hành là [DS3](../../../../docs/design/design-system.md#design-system-v30). | Ghi nhận source legacy; chưa có kết quả visual/a11y runtime DS3 mới. |
| Số lượng AC | Đếm được **111 ID duy nhất**, **9 INCOMPLETE_EXPECTED**. Chi tiết từng AC trong [source-review.json](../evidence/W4-20261202-001/source-review.json). | Đây là kiểm tra tài liệu, không phải 111 test đã chạy. |

Lệnh Node đã chạy từ `apps/mobile`, đúng danh sách trong script `test:week2` của [manifest](../../../../apps/mobile/package.json):

```powershell
node --experimental-strip-types --test tests/storage/*.test.mjs tests/itinerary/*.test.mjs tests/integration/*.test.mjs src/features/trip-input/__tests__/*.test.mjs src/features/generation/__tests__/*.test.mjs
```

Suite gồm validation input/ngân sách, mock generation, fixtures, reducer/gate, integration logic và storage core. [Test storage](../../../../apps/mobile/tests/storage/tripStorage.test.mjs) dùng adapter `Map` trong bộ nhớ. Việc tạo một reader mới trong test không tương đương đóng tiến trình Android rồi mở lại.

Chưa chạy trong lượt này: typecheck, Expo export, web E2E, Android/iOS runtime, TalkBack/VoiceOver, text scaling trên thiết bị, offline cold-start và real AI. Các case tương ứng giữ **NOT RUN**; dependency ghi riêng là **BLOCKED** nếu thiếu đầu vào. Không ghi app FAIL chỉ vì thiếu công cụ hoặc thiết bị.

## 3. M10 có thể làm ngay

Thứ tự dưới đây là đề xuất thực hiện, không phải xác nhận đã bắt đầu hoặc cam kết thời hạn.

| Thứ tự | Việc thực hiện | Đầu ra / điều kiện |
| --- | --- | --- |
| 1 | Mapping 111 AC với test hiện có, expected và 4 VI | Mỗi AC có nguồn, test/biến thể liên quan, coverage còn thiếu và dependency. 9 AC thiếu expected giữ riêng; 102 AC còn lại cũng phải xét contract/data/build trước khi chạy. |
| 2 | Tiếp tục regression các logic hiện có | Chạy lại input/ngân sách, error/unknown/late result, draft/revision/current, confirm/discard, record ID và schema guards theo phần thay đổi của từng build. Lưu kết quả theo commit; không chờ AI/backend để test các hàm độc lập. |
| 3 | Đề xuất test còn thiếu sau khi mapping | Ưu tiên rủi ro chưa được cover; đối chiếu contract và thống nhất với owner để tránh trùng unit test. Viết test trong allowlist khi đủ đầu vào, không tự đặt expected pending. Lượt báo cáo này chưa bổ sung test. |
| 4 | Chuẩn bị hồ sơ chạy và nhận bàn giao | Mẫu execution/evidence, issue–fix–retest log, checklist nhận build/fixture. Mỗi lượt có case/biến thể, commit/build, device/runtime, versions liên quan, bước, expected có nguồn, actual và evidence. |
| 5 | Rà soát khả năng tái sử dụng E2E cũ | Các script có ngày cố định `28/11/2026`, `2026-11-28` hoặc `2026-12-01`. Cần đối chiếu đồng hồ, input validation và selector trước khi chạy lại. Đây là rủi ro đọc từ source, chưa phải lỗi E2E/runtime vừa tái hiện. [Excerpts](../evidence/W4-20261202-001/source-review.json). |
| 6 | Hoàn tất môi trường cá nhân | Chuẩn bị pnpm `11.25.0`, cài đúng dependencies trong lockfile, mở AVD rồi kiểm tra ADB và runtime tương thích. Có thể tự chuẩn bị; nhờ M09 hỗ trợ khi vướng tooling/runtime. Lượt này chưa cài đặt hoặc thay cấu hình. |

Sau khi pnpm sẵn sàng, các lệnh workspace cần kiểm tra lần lượt là `pnpm install --frozen-lockfile`, `pnpm --filter @ai-travel/mobile typecheck`, rồi chạy frontend theo [Mobile README](../../../../apps/mobile/README.md). Không đổi sang npm để cập nhật lockfile trong task này. Web E2E cần thêm Playwright/Chrome và địa chỉ frontend theo hướng dẫn hiện có; chưa cài thêm package để vượt điều kiện của issue.

Allowlist W4-10 cho test là `apps/mobile/tests/**`, `apps/api/test/**`, `tests/e2e/**`; hồ sơ QA ở `docs/testing/week4/**`. Một số đường dẫn chưa tồn tại. Các test input/generation đã có trong `src/.../__tests__` được chạy để regression, nhưng vị trí đó không tự được mở thêm quyền sửa từ allowlist hiện hành. File ngoài allowlist phải được bổ sung phạm vi trước. Không sửa source app để làm test qua.

## 4. Phần cần bàn giao hoặc phối hợp

Những người dưới đây là đầu mối cần phối hợp theo ownership hiện hành, chưa xác nhận đã nhận yêu cầu hoặc có lịch bàn giao. Chỉ chặn nhánh thiếu đầu vào; các phần độc lập ở mục 3 vẫn tiếp tục.

| Phần QA | Người cần phối hợp | Đầu vào và điều kiện bắt đầu |
| --- | --- | --- |
| Catalog, provenance, dữ liệu thực | M02; phối hợp M08/M09 | Manifest/dataset/fixture có ID, version, nguồn, quyền sử dụng, freshness/coverage, input và expected đã review. Mock hiện có có thể dùng cho regression mock, chưa thay thế release dataset. Pending PD-01, [TR-01](../../../../docs/product/task07-technical-dependency-review.md#tr-01). |
| Lifecycle, acknowledgment và validation mới | M03/M09; M06/M07 consumer, M08 phần AI | Contract được review cho proposal/draft/check/revision/ack, stale/late result, apply/save boundary; build tích hợp và cách trigger/reset từng nhánh. [TR-02](../../../../docs/product/task07-technical-dependency-review.md#tr-02), [TR-05](../../../../docs/product/task07-technical-dependency-review.md#tr-05), [TR-06](../../../../docs/product/task07-technical-dependency-review.md#tr-06), PD-04/05/09. |
| DS3 trên ứng dụng | M04 foundations, M05 components; M01/M06/M07 theo màn hình | Theme/components và màn hình đã tích hợp DS3 trên build xác định. Khi có build, M10 kiểm rendering và tương tác/a11y tương ứng; không nghiệm thu từ Figma metadata. |
| Backend, API và AI thật | M09 API/orchestration; M08 adapter/prompt/output | Backend chạy được, API/output/error contract đã review; provider/model/project/quota được xác nhận, phiên bản prompt/model/data và fault triggers. Không tự chọn provider hoặc gọi dịch vụ có phí. PD-02; [TR-03](../../../../docs/product/task07-technical-dependency-review.md#tr-03). |
| Save/Reopen Android, offline và version dữ liệu | **M06 bàn giao implementation storage/build**; M09 phối hợp contract/runtime; M02 fixture | Build chạy được trên emulator, fixture `0.2`/`0.1` versioned và cách reset/kích hoạt lỗi an toàn. Kiểm lưu mới/cập nhật đúng ID, read/write failure, đóng tiến trình–mở lại offline và giữ raw dữ liệu cũ. PD-08; [TR-09](../../../../docs/product/task07-technical-dependency-review.md#tr-09). |
| Android accessibility và iOS | M10 chuẩn bị Android; M09 hỗ trợ runtime, owner UI; người có thiết bị/môi trường iOS | Build/device/runtime thực; TalkBack/VoiceOver, focus, busy, error ngoài màu, scaling và điều hướng. Windows/Android hiện tại chưa cung cấp bằng chứng iOS; cần bàn giao môi trường phù hợp. |
| Pilot 12×3 | M08/M10; M02 data, M09 measurement; M01 cho quyết định còn thiếu | Khóa manifest/expected và heldout allocation trước evaluation, đủ quota và phiên bản dataset/model/prompt/contract. Ghi mọi attempt kể cả lỗi; không tự đặt ngưỡng relevance/latency/cost. PD-06, [Decision Queue Q08](../../../../docs/product/decision-log.md#week3-decision-queue). |
| DS3-P01 | M10 phối hợp owner thiết kế/QA và người có môi trường đối chứng | Bằng chứng hoặc môi trường Figma/browser mới để kiểm nhánh acknowledgment. Giữ **OPEN**; chưa xác định root cause, không lặp sửa prototype/redesign hoặc bypass guard. [Handoff](../../../../docs/product/task07-design-handoff.md#ds3-closure-qa). |

Ownership storage ở bảng này theo PO ngày 02/12 và W4-10 §9: M06 triển khai storage; M09 phối hợp shared contract/runtime. Những note lịch sử ghi M09 lead review storage không đổi owner implementation hiện hành.

DS3-P01 là finding **Figma Present** hiển thị đen/partial không ổn định ở nhánh acknowledgment; chưa phải lỗi Android đã tái hiện trong lượt này. [Evidence gốc](../../../../docs/design/evidence/ds3-2026-12-01/prototype-qa.json) được giữ nguyên. Muốn đề nghị đóng cần đủ căn cứ root cause/fix/retest.

## 5. Chín AC chưa đủ expected

Các AC này giữ **Spec Readiness: INCOMPLETE_EXPECTED / BLOCKED**, **Execution: NOT RUN**. M10 có thể chuẩn bị ví dụ và câu hỏi review; không tự chọn rule để viết test PASS. Nguồn chi tiết là từng AC, [PRD pending register](../../../../docs/product/prd.md#pending-decisions) và Decision Queue.

| AC và truy vết | Expected còn thiếu | Pending / phối hợp review |
| --- | --- | --- |
| [AC-018](../../../../docs/product/acceptance-criteria.md#ac-018); FR-005 / US-005 | Quy tắc nhận/chặn ngày ở biên, representation/timezone | PD-05; M03/M09/M10; M01 nếu cần quyết định biên nghiệp vụ mới |
| [AC-022](../../../../docs/product/acceptance-criteria.md#ac-022); FR-006 / US-006 | Behavior khi đổi số người, numerical bounds/format | PD-03/05; M03/M09/M10, M01 phần hành vi còn thiếu |
| [AC-036](../../../../docs/product/acceptance-criteria.md#ac-036); FR-009 / US-009 | Rubric và target relevance/fit | PD-06; M08/M10 rubric/heldout, M09 đo, M01 review threshold |
| [AC-065](../../../../docs/product/acceptance-criteria.md#ac-065); FR-018, FR-032 / US-015 | Endpoint, ngoại lệ ngày/timezone của opening window | PD-05; M03/M08/M09/M10; M01 cho biên nghiệp vụ mới |
| [AC-083](../../../../docs/product/acceptance-criteria.md#ac-083); FR-024 / US-019 | Mixed-record list/recovery: lỗi toàn bộ hay cho đọc một phần, cách khôi phục | PD-08; M03/M09/M10/M01; M06 implementation khi chốt |
| [AC-089](../../../../docs/product/acceptance-criteria.md#ac-089); FR-026 / US-021 | Title validation: rỗng, độ dài, normalization/format và biên nhận/chặn | PD-08; M03/M09/M10/M01; M06 consumer |
| [AC-092](../../../../docs/product/acceptance-criteria.md#ac-092); FR-027 / US-022 | State sau xóa active record và hành vi save-later | PD-08; M03/M09/M10/M01; M06 implementation |
| [AC-100](../../../../docs/product/acceptance-criteria.md#ac-100); FR-030 / US-025 | Retention/logging/dataflow/disclosure theo provider/project thực | PD-02; M09/M08/M01, M10 đối soát evidence |
| [AC-109](../../../../docs/product/acceptance-criteria.md#ac-109); FR-011 / US-028 | Travel applicability, buffer/boundary/taxonomy và expected tương ứng | PD-05; M08/M09/M10; M01 cho hành vi mới |

Policy đã được duyệt vẫn là căn cứ kiểm tra: đổi **budget basis** giữ tổng nhóm; ngoài giờ mở cửa đã xác minh là hard và thiếu required data là unknown; initial budget-soft proposal cần review/explicit ack đúng proposal/check hiện hành. Phần representation/lifecycle/identity còn thiếu không có nghĩa phải xin PO chốt lại toàn bộ các policy này.

Ví dụ, Node suite đang kiểm mixed valid/legacy records bị chặn và giữ raw data. Kết quả regression đó không tự chốt expected AC-083 cho toàn bộ mixed-record recovery của sản phẩm cuối.

## 6. Hồ sơ tiếp theo và điều kiện kết luận

Việc tiếp theo của M10 là lập mapping AC → test/expected/dependency, rồi chọn phần độc lập để bổ sung hoặc chạy test. Song song, chuẩn bị Android và gửi yêu cầu bàn giao theo từng dòng ở mục 4 khi cần; báo cáo này chưa gửi tin nhắn cho thành viên nào.

Mỗi lần nhận build/fix cần tạo execution và evidence mới, liên kết issue gốc, commit fix, fixture/device và regression liên quan. Chỉ ghi PASS hoặc đề nghị đóng lỗi sau khi thực sự kiểm tra thành công; case chưa chạy giữ NOT RUN. Demo từng VI cần build tích hợp cùng bằng chứng xuyên suốt, không ghép kết quả nhiều build thành một lượt demo đã đạt.

Kết quả **60 tests/22 web E2E** trong [báo cáo frontend cũ](../../w2-10/frontend-v21/README.md#tests) được giữ là lịch sử theo build của báo cáo đó. Lượt này runner báo 66 test; chưa đối soát cùng cách đếm/phạm vi để khẳng định có thêm 6 test. Web, Node và Figma không thay bằng chứng native hoặc real AI.

Các file mới của lượt này gồm báo cáo này và evidence `W4-20261202-001`: snapshot bảo toàn, kết quả Node, môi trường/ADB, đối chiếu source/AC và kết quả kiểm tra hồ sơ. [Document validation](../evidence/W4-20261202-001/document-validation.json) ghi kiểm tra liên kết, số liệu, fingerprint và phạm vi thay đổi sau khi ghi.

Lượt kiểm tra hồ sơ đầu tiên phát hiện link tới file kết quả chưa tồn tại vì file được ghi sau bước kiểm link. Giữ nguyên [kết quả lần đầu](../evidence/W4-20261202-001/document-validation-1.json), tạo file đích và kiểm tra lại toàn bộ. Đây là kiểm tra hồ sơ, không phải finding của ứng dụng.

Chưa kết luận W4-10 DONE, chưa đóng 9 AC incomplete, QR02/03, G1–G8 hoặc DS3-P01. Release Readiness vẫn **NOT READY** theo PO. M09 review repro/environment, M08 review phần AI và M01 quyết định nghiệm thu đúng phạm vi.
