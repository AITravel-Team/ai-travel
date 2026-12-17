---
artifact: qa-test-cases
status: draft
owner: M10
issue: 44
baseline: e627987e8097c11d308a31900056ac43149cc629
execution_id: W4-20261202-003
---

# W4-10 — Bộ test case để chạy

Bộ này có **111 case TC-W4-001–111**, mỗi case trỏ về một AC chính thức; [ma trận đang có](../traceability/ac-traceability-matrix.md) giữ mapping 32 FR / 28 US / 4 VI. Đây là test design, chưa phải 111 kết quả chạy. Các case nghiệm thu tích hợp đều **NOT RUN**; kết quả logic Node ghi riêng trong execution.

Expected dưới đây lấy từ AC, không tạo yêu cầu sản phẩm mới. Chín AC incomplete giữ nguyên câu hỏi ở nguồn và chưa có pass/fail oracle cho nhánh chưa chốt. Đọc thêm [nguồn AC](../../../../docs/product/acceptance-criteria.md), [PO hiện hành](../../../../docs/product/decision-log.md#po-2026-12-02-01) và [handoff](../handoff/qa-handoff.md). Các biến thể [logic chạy trực tiếp bằng Node](#logic-variants) có actual/evidence riêng ở cuối file.

**Cập nhật 16/12/2026:** chín AC trên đã có expected. AC-018/022/065/083 theo [PO-2026-12-08-01](../../../../docs/product/decision-log.md#po-2026-12-08-01), đã đồng bộ trong tài liệu AC. AC-036/089/092/100/109 theo [PO-2026-12-13-01](../../../../docs/product/decision-log.md#po-2026-12-13-01--quản-lý-chuyến-đi-đã-lưu) và [PO-2026-12-13-02](../../../../docs/product/decision-log.md#po-2026-12-13-02--độ-phù-hợp-lưu-trữ-và-chuyển-điểm); `acceptance-criteria.md` còn ghi INCOMPLETE_EXPECTED, chờ M01 đồng bộ. Kết quả vẫn NOT RUN.

## Regression bổ sung trong audit W4-20261203-003

Bốn case dưới đây là subset logic, có actual tại [execution](../executions/W4-20261203-003.md) và [raw diagnostics](../evidence/W4-20261203-003/logic-case-results.json). Chúng không đổi số 111 parent case hoặc trạng thái nghiệm thu của AC.

<a id="tc-w4-014-l07"></a>
#### TC-W4-014-L07 — Ngày điểm đến qua nửa đêm

- **Nguồn:** FR-005 / US-005 / AC-014, policy ngày không trước hôm nay tại điểm đến; không kiểm biên tương lai AC-018.
- **Given / dữ liệu:** form hợp lệ ngày 2026-12-31; hai instant 2026-12-31T16:59:59.999Z và 17:00:00.000Z, timezone điểm đến Asia/Ho_Chi_Minh.
- **When / bước:** 1. Lấy ngày điểm đến từng instant bằng helper hiện có. 2. Validate cùng form với từng context. 3. So error fields và input trước/sau.
- **Expected:** trước nửa đêm nhận form; sau nửa đêm trả `date-in-past` chỉ tại startDate, input không đổi.
- **Điều kiện / lệnh:** Node hiện có; từ apps/mobile chạy `node --experimental-strip-types --test tests/integration/week4Timezone.test.mjs`.
- **Actual:** PASS; hai ngày lần lượt 2026-12-31/2027-01-01; chưa kiểm clock/timezone UI trên Android.

<a id="tc-w4-014-l08"></a>
#### TC-W4-014-L08 — Host timezone không đổi ngày điểm đến

- **Nguồn:** FR-005 / US-005 / AC-014 subset; không đặt date horizon mới.
- **Given / dữ liệu:** hai instant như L07; child process context `TZ=UTC`, `Pacific/Honolulu`, `Asia/Tokyo`.
- **When / bước:** 1. Chạy helper ngày trong từng process mới. 2. Thu cặp ngày. 3. So cùng expected UTC+07.
- **Expected:** cả ba trả 2026-12-31/2027-01-01; không cần đổi timezone hệ thống.
- **Điều kiện / lệnh:** Node có Intl timezone data và quyền tạo child process; cùng lệnh L07.
- **Actual:** PASS ở cả ba context; kiểm helper QA, không thay nghiệm thu timezone native.

<a id="tc-w4-079-l01"></a>
#### TC-W4-079-L01 — Đọc lại file qua tiến trình mới và update đúng record

- **Nguồn:** FR-023/024 / US-019 / AC-077/079 subset; contract storage 0.2 hiện có.
- **Given / dữ liệu:** file QA riêng trong thư mục tạm, hai mock itinerary `process-a`, `process-b`, 2 ngày/3 người/tổng nhóm 1.000.000 VND; không dùng dữ liệu app.
- **When / bước:** 1. Worker ghi A/B rồi thoát. 2. Reader process mới đọc và so cả snapshot/schema/ID. 3. Worker khác sửa tên A và lưu cùng ID. 4. Reader mới so A, B và số record; dọn đúng file QA đã tạo.
- **Expected:** đúng hai ID theo contract, snapshot đọc khớp; A đổi nhãn nhưng không đổi POI, B không đổi; read không ghi lại file.
- **Điều kiện / lệnh:** Node và filesystem tạm; từ apps/mobile chạy `node --experimental-strip-types --test tests/integration/week4ProcessPersistence.test.mjs`.
- **Actual:** PASS; đây là disk/process harness Node, chưa phải AsyncStorage, app close/reopen Android hoặc offline AC-084.

<a id="tc-w4-081-l01"></a>
#### TC-W4-081-L01 — Giữ bytes legacy sau chuỗi đọc/lưu và process mới

- **Nguồn:** FR-023/024 / US-019 / AC-081 subset; không quyết định mixed-record recovery AC-083.
- **Given / dữ liệu:** synthetic QA record schema `0.1` có whitespace và newline, lưu tại file tạm riêng.
- **When / bước:** 1. Worker mới gọi list/get/save. 2. Ghi exception và số lần write/remove. 3. Lặp bằng worker mới khác. 4. So bytes file với dữ liệu seed sau mỗi lượt.
- **Expected:** sáu thao tác đều reject schemaVersion=0.1, không write/remove, bytes giữ nguyên; không migrate hoặc xóa dữ liệu để qua test.
- **Điều kiện / lệnh:** cùng lệnh process persistence; fixture này chỉ cho logic QA, không thay fixture release M02/M09.
- **Actual:** PASS; chưa xác minh native error message hoặc thao tác UI lưu vào store có 0.1.

## Cách chạy và dữ liệu

- Nhận build/commit, device/runtime, phiên bản fixture/contract và cơ chế trigger/reset trước khi chạy. Ghi các trường này theo [mẫu execution](../templates/execution.md).
- Mã REQ-FX bên dưới là **nhu cầu fixture đề xuất**, không phải fixture chính thức M02 đã bàn giao. Những số tiền QA là giá trị kiểm tra phép tính, không phải giá/giờ/ETA địa điểm thực.
- QA_TRIP_DATE_ISO lấy theo ngày tại điểm đến phù hợp policy hiện hành; ghi giá trị thực vào execution. Không đặt trần ngày hoặc rule people-change còn pending.
- Chụp current/record trước–sau với các case mutate, dùng dữ liệu QA. Không clear data, migrate hoặc ghi đè bằng chứng cũ. Case lỗi phải có đường trigger đã bàn giao.
- AC có Should/Could chỉ chạy phần được chọn/đủ dependency. Không đánh N/A để bỏ dependency chưa giải quyết. DS3 là visual target hiện hành; wording DS2.1 trong AC-111 được giữ truy vết và đối chiếu PO DS3 trước kết luận.

<a id="fixture-us-001"></a>
**US-001:** REQ-FX-US001: POI catalog/detail cùng ID; biến thể thiếu một trường optional, ảnh lỗi và lỗi đọc catalog; manifest nguồn/quyền/version do M02 bàn giao.

<a id="fixture-us-002"></a>
**US-002:** REQ-FX-US002: catalog đã review, query khớp một tập biết trước, query không có kết quả; fixture lỗi tìm kiếm; Should cần được chọn.

<a id="fixture-us-003"></a>
**US-003:** REQ-FX-US003: tập tag/POI có expected; sở thích rỗng; tag không có coverage, thuộc Should đã nhận.

<a id="fixture-us-004"></a>
**US-004:** REQ-FX-US004: POI giá known-zero, unknown và giá có unit khác; expected lọc đã được M02/M09 review.

<a id="fixture-us-005"></a>
**US-005:** QA input mẫu: Đà Nẵng–Hội An; ngày QA_TRIP_DATE_ISO hợp lệ theo ngày điểm đến; 2 ngày, 3 người, 1.000.000 VND/cả nhóm; optional trống. Biến thể days 0/1/3/4, people 0/1/10/11; required trống; chữ lớn/TalkBack. Ngày ở biên chưa chốt của AC-018 cần expected riêng.

<a id="fixture-us-006"></a>
**US-006:** Nhập 1.000.000 VND cho 3 người, kiểm tra bình quân xấp xỉ. Đổi số người, tổng nhóm phải giữ nguyên. Kiểm tra biên số nguyên VND theo AC-022, không có lựa chọn cơ sở ngân sách.

<a id="fixture-us-007"></a>
**US-007:** REQ-FX-US007: dataset/version được review; output hợp lệ, POI ngoài whitelist, cấu trúc sai, required unknown/hard, không đủ POI và source text có chỉ dẫn lạ. Fault triggers do M08/M09 bàn giao.

<a id="fixture-us-008"></a>
**US-008:** QA generation mock dùng fixture/scenario hiện có success/error/unknown. REQ-FX-US008 cho integration mới: request cũ/mới, response bị trì hoãn, lỗi retryable và bộ đếm auto-retry đã review.

<a id="fixture-us-009"></a>
**US-009:** REQ-FX-US009: tag/constraints tường minh, dataset đủ/thiếu POI phù hợp và kết quả đã khóa expected; rubric relevance AC-036 còn thiếu.

<a id="fixture-us-010"></a>
**US-010:** REQ-FX-US010: ledger có unit/quantity/coverage; budget nhóm 1.000.000 VND. Ví dụ đề xuất: high=1.000.000; low=1.000.001; low=1.000.000/high=1.200.000; known-zero/required unknown/N-A có lý do. Đây là số QA, không là giá địa điểm.

<a id="fixture-us-011"></a>
**US-011:** REQ-FX-US011: ledger hai ngày có khoản gắn ngày, một khoản chặng dùng chung và một ngày thiếu required cost; quy tắc gán ngày được review.

<a id="fixture-us-012"></a>
**US-012:** REQ-FX-US012: budget-soft đủ required data; biến thể kèm hard/error/unknown/stale; core có và không có phần trình bày Should.

<a id="fixture-us-013"></a>
**US-013:** REQ-FX-US013: proposal A/B, validation trước/sau, soft/no-soft, current/record cũ; thao tác ack, đổi data, recheck, Save và back/regenerate. Tên A/B chỉ là ký hiệu QA, không định nghĩa field/schema mới.

<a id="fixture-us-014"></a>
**US-014:** QA draft mock: itinerary hai ngày từ createMockItinerary, sửa name/time ở hai activity; no-op, tên mới, attempted poiId/dayIndex ngoài phạm vi. Ack/check mới cần contract bàn giao.

<a id="fixture-us-015"></a>
**US-015:** QA time: start=end 10:00, overlap 09:00–11:00 với 10:00–12:00, time sai; check đúng/sai draft/revision, notChecked/checking. REQ-FX-US015 bổ sung opening verified ngoài giờ, missing required và biên AC-065 do M02/M03/M09 review.

<a id="fixture-us-016"></a>
**US-016:** QA batch mock: hai thay đổi trên hai ngày, check no-soft ready; double confirm. REQ-FX-US016 cho soft ack đúng/sai/stale cần lifecycle được review.

<a id="fixture-us-017"></a>
**US-017:** QA discard mock: draft đã sửa/check đang chạy; modal bỏ thay đổi từ Draft và Review; late response đã giữ trong harness.

<a id="fixture-us-018"></a>
**US-018:** REQ-FX-US018: chỉ sau khi Could replace được PO chọn; POI whitelist cũ/mới và dữ liệu required đủ/thiếu, check/ack cũ.

<a id="fixture-us-019"></a>
**US-019:** QA storage: hai record QA-A/QA-B từ mock schema 0.2; snapshot raw trước/sau; malformed/0.1 và read/write failure do M02/M06/M09 bàn giao cho native. AC-083 chưa có expected mixed recovery.

<a id="fixture-us-020"></a>
**US-020:** REQ-FX-US020: record 0.2 đã lưu và snapshot đối chiếu; package/runtime, cách tắt mạng/đóng tiến trình an toàn được M09 bàn giao.

<a id="fixture-us-021"></a>
**US-021:** REQ-FX-US021: Should rename đã chọn, hai record QA-A/QA-B; title tiếng Việt được policy chấp nhận, cancel/write-fail; title rỗng/dài ở AC-089 chờ expected.

<a id="fixture-us-022"></a>
**US-022:** REQ-FX-US022: Should delete đã chọn; record QA-A/QA-B, QA-B đang mở khi xóa QA-A; cancel/delete-fail và active-target AC-092 chờ expected.

<a id="fixture-us-023"></a>
**US-023:** QA Home: current/record snapshot trước thao tác; các CTA Planner/Explore/Trips có sẵn; môi trường mock phải ghi đúng nhãn. Could nâng cấp chỉ khi PO chọn.

<a id="fixture-us-024"></a>
**US-024:** REQ-FX-US024: Could external map đã chọn; POI/tọa độ có nguồn, POI unknown tọa độ và không có handler; không dùng paid service.

<a id="fixture-us-025"></a>
**US-025:** QA guest: chưa đăng nhập, Personal/privacy/credits; REQ-FX-US025 gồm dataflow/log/provider evidence và copy thực của release AI.

<a id="fixture-us-026"></a>
**US-026:** REQ-FX-US026: Help Should đã chọn nếu nâng cấp; danh sách core error/unknown/offline và copy/recovery được review.

<a id="fixture-us-027"></a>
**US-027:** REQ-FX-US027: Should scheduling đã chọn, constraints tường minh và dataset đủ/không đủ nghiệm, mode có/không có; expected độc lập đã review.

<a id="fixture-us-028"></a>
**US-028:** REQ-FX-US028: Should travel checks đã chọn; nguồn chặng đúng mode, missing mode/data, khoảng không đủ và boundary/source-mismatch; biên AC-109 chờ review.

## Danh sách case

**Lượt nền W4-002:** [catalog API 37](android-api37-test-cases.md) ghi 38 nhóm assertion dẫn về case gốc, có actual/evidence và lịch sử retest tại thời điểm đó. W4-004 bổ sung variant; trạng thái hiện tại nằm trong [execution W4-004](../executions/W4-20261203-004.md). Các dòng parent case dưới đây chưa được nâng thành PASS vì chưa kiểm đủ mọi expected/observer/data của từng AC.

<a id="tc-w4-001"></a>
### TC-W4-001 — Catalog và detail cùng nguồn

- **Truy vết:** [AC-001](../../../../docs/product/acceptance-criteria.md#ac-001); FR-001 / US-001 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-001](#fixture-us-001); áp đúng biến thể trong Given/When bên dưới.
- **Given:** catalog release và editorial data liên kết bằng ID gốc.
- **When:** tôi mở chi tiết một POI.
- **Expected:** tôi thấy đúng POI, giá/giờ, giới thiệu đầy đủ và đề mục động; không có nhãn draft, khối địa chỉ riêng, mục lục, danh sách nguồn cuối bài, nút Về đầu trang hoặc Thông tin bổ sung và bản quyền ảnh. Nguồn/địa chỉ/draft vẫn tồn tại trong dữ liệu; không tự sửa current.
- **Bước chạy:**
  1. Mở Khám phá và ghi ID của POI được chọn.
  2. Mở detail; đối chiếu giá/giờ, giới thiệu đầy đủ, đề mục động và kiểm không hiển thị các khối đã bỏ theo PO-2026-12-07-01.
  3. Đối chiếu ID/nguồn trong dữ liệu gốc; kiểm trạng thái lỗi và đường thử lại khi đọc lỗi.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-ENV; DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL (đồng bộ [PO-2026-12-07-01](../../../../docs/product/decision-log.md#po-2026-12-07-01)).

<a id="tc-w4-002"></a>
### TC-W4-002 — Trường thiếu và ảnh lỗi không giả verified

- **Truy vết:** [AC-002](../../../../docs/product/acceptance-criteria.md#ac-002); FR-001 / US-001 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-001](#fixture-us-001); áp đúng biến thể trong Given/When bên dưới.
- **Given:** POI đọc được nhưng có trường không-required chưa biết hoặc ảnh không tải được.
- **When:** tôi xem detail.
- **Expected:** trường đó hiện unknown và ảnh có fallback, không thay bằng giá0/giờ24h hoặc nhãn verified giả.
- **Bước chạy:**
  1. Mở Khám phá và ghi ID của POI được chọn.
  2. Mở detail; lặp lại với biến thể trường optional thiếu, ảnh lỗi hoặc lỗi đọc theo Given của case.
  3. Đối chiếu ID/nguồn/giới hạn; kiểm trạng thái lỗi và đường thử lại.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-ENV; DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-003"></a>
### TC-W4-003 — Lỗi đọc catalog có phục hồi

- **Truy vết:** [AC-003](../../../../docs/product/acceptance-criteria.md#ac-003); FR-001 / US-001 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-001](#fixture-us-001); áp đúng biến thể trong Given/When bên dưới.
- **Given:** catalog chưa đọc được.
- **When:** tôi mở Khám phá.
- **Expected:** tôi thấy lỗi và có thể thử lại, không thấy danh sách bịa để giả tải thành công.
- **Bước chạy:**
  1. Mở Khám phá và ghi ID của POI được chọn.
  2. Mở detail; lặp lại với biến thể trường optional thiếu, ảnh lỗi hoặc lỗi đọc theo Given của case.
  3. Đối chiếu ID/nguồn/giới hạn; kiểm trạng thái lỗi và đường thử lại.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-ENV; DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-004"></a>
### TC-W4-004 — Query và filter thu hẹp catalog

- **Truy vết:** [AC-004](../../../../docs/product/acceptance-criteria.md#ac-004); FR-002 / US-002 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-002](#fixture-us-002); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Should được triển khai và seed catalog có expected kết quả cho tên/khu vực/loại.
- **When:** tôi nhập từ khóa rồi áp dụng bộ lọc.
- **Expected:** kết quả thuộc catalog khớp điều kiện, tôi thấy điều kiện đang áp dụng và mở đúng detail.
- **Bước chạy:**
  1. Nhập query và bộ lọc theo fixture; ghi tập ID trả về.
  2. Thử biến thể no-results/lỗi theo Given; bỏ từng bộ lọc hoặc thử lại.
  3. Đối chiếu tập ID với expected của fixture và điều kiện còn được giữ.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-005"></a>
### TC-W4-005 — No-results và reset

- **Truy vết:** [AC-005](../../../../docs/product/acceptance-criteria.md#ac-005); FR-002 / US-002 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-002](#fixture-us-002); áp đúng biến thể trong Given/When bên dưới.
- **Given:** query/filter không có kết quả trong catalog.
- **When:** tôi xem danh sách rồi bỏ bộ lọc.
- **Expected:** tôi thấy no-results khác lỗi tải; reset trả về danh sách theo điều kiện còn lại.
- **Bước chạy:**
  1. Nhập query và bộ lọc theo fixture; ghi tập ID trả về.
  2. Thử biến thể no-results/lỗi theo Given; bỏ từng bộ lọc hoặc thử lại.
  3. Đối chiếu tập ID với expected của fixture và điều kiện còn được giữ.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-006"></a>
### TC-W4-006 — Lỗi tìm giữ điều kiện

- **Truy vết:** [AC-006](../../../../docs/product/acceptance-criteria.md#ac-006); FR-002 / US-002 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-002](#fixture-us-002); áp đúng biến thể trong Given/When bên dưới.
- **Given:** query và filter đang có nhưng dữ liệu lỗi.
- **When:** tôi thử tìm.
- **Expected:** query/filter được giữ để sửa/thử lại, không tự gọi search ngoài hoặc bịa kết quả.
- **Bước chạy:**
  1. Nhập query và bộ lọc theo fixture; ghi tập ID trả về.
  2. Thử biến thể no-results/lỗi theo Given; bỏ từng bộ lọc hoặc thử lại.
  3. Đối chiếu tập ID với expected của fixture và điều kiện còn được giữ.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-007"></a>
### TC-W4-007 — Gợi ý có căn cứ tag

- **Truy vết:** [AC-007](../../../../docs/product/acceptance-criteria.md#ac-007); FR-003 / US-003 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-003](#fixture-us-003); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Should đủ điều kiện và tôi đã chọn một tag có nguồn trong catalog.
- **When:** tôi xem gợi ý.
- **Expected:** POI và lý do gợi ý đối chiếu được với tag đã chọn, không thêm hồ sơ sở thích ngầm.
- **Bước chạy:**
  1. Chọn tag theo fixture hoặc để trống theo Given.
  2. Mở danh sách gợi ý; với tag thiếu coverage thử đổi/bỏ tag.
  3. Đối chiếu POI/lý do với tag nguồn và kiểm không tự gán sở thích.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-008"></a>
### TC-W4-008 — Sở thích rỗng không mặc định

- **Truy vết:** [AC-008](../../../../docs/product/acceptance-criteria.md#ac-008); FR-003 / US-003 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-003](#fixture-us-003); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi chưa chọn sở thích.
- **When:** tôi xem catalog.
- **Expected:** không có preference được tự gán và danh sách không được quảng bá là cá nhân hóa theo một lựa chọn tôi chưa thực hiện.
- **Bước chạy:**
  1. Chọn tag theo fixture hoặc để trống theo Given.
  2. Mở danh sách gợi ý; với tag thiếu coverage thử đổi/bỏ tag.
  3. Đối chiếu POI/lý do với tag nguồn và kiểm không tự gán sở thích.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-009"></a>
### TC-W4-009 — Tag thiếu coverage

- **Truy vết:** [AC-009](../../../../docs/product/acceptance-criteria.md#ac-009); FR-003 / US-003 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-003](#fixture-us-003); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tag được chọn không có đủ POI phù hợp.
- **When:** tôi xem gợi ý.
- **Expected:** tôi được báo giới hạn lựa chọn và có thể đổi/bỏ tag, không có POI ngoài nguồn để lấp danh sách.
- **Bước chạy:**
  1. Chọn tag theo fixture hoặc để trống theo Given.
  2. Mở danh sách gợi ý; với tag thiếu coverage thử đổi/bỏ tag.
  3. Đối chiếu POI/lý do với tag nguồn và kiểm không tự gán sở thích.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-010"></a>
### TC-W4-010 — Lọc giá cùng đơn vị

- **Truy vết:** [AC-010](../../../../docs/product/acceptance-criteria.md#ac-010); FR-004 / US-004 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-004](#fixture-us-004); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Could được PO nhận và POI có range/unit/coverage đủ để so điều kiện lọc.
- **When:** tôi lọc giá.
- **Expected:** kết quả so trên đơn vị nhất quán và không trình bày vé một POI như tổng tiền chuyến.
- **Bước chạy:**
  1. Áp bộ lọc giá trên catalog fixture.
  2. Mở POI ở các nhánh unit/unknown trong Given.
  3. Đối chiếu tập kết quả và coverage/giới hạn, không coi unknown là 0.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-011"></a>
### TC-W4-011 — Giá unknown không thành rẻ

- **Truy vết:** [AC-011](../../../../docs/product/acceptance-criteria.md#ac-011); FR-004 / US-004 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-004](#fixture-us-004); áp đúng biến thể trong Given/When bên dưới.
- **Given:** POI có giá unknown.
- **When:** tôi lọc theo giá.
- **Expected:** unknown được phân biệt khỏi known-zero, không tự được xếp như giá0 hoặc kết luận phù hợp budget.
- **Bước chạy:**
  1. Áp bộ lọc giá trên catalog fixture.
  2. Mở POI ở các nhánh unit/unknown trong Given.
  3. Đối chiếu tập kết quả và coverage/giới hạn, không coi unknown là 0.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-012"></a>
### TC-W4-012 — Thiếu unit không so sai

- **Truy vết:** [AC-012](../../../../docs/product/acceptance-criteria.md#ac-012); FR-004 / US-004 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-004](#fixture-us-004); áp đúng biến thể trong Given/When bên dưới.
- **Given:** giá chưa có đơn vị/coverage để so sánh.
- **When:** tôi áp điều kiện lọc.
- **Expected:** tôi thấy giới hạn dữ liệu thay vì kết quả so sánh sai và có thể sửa/bỏ điều kiện.
- **Bước chạy:**
  1. Áp bộ lọc giá trên catalog fixture.
  2. Mở POI ở các nhánh unit/unknown trong Given.
  3. Đối chiếu tập kết quả và coverage/giới hạn, không coi unknown là 0.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-013"></a>
### TC-W4-013 — Gửi nhu cầu đúng phạm vi

- **Truy vết:** [AC-013](../../../../docs/product/acceptance-criteria.md#ac-013); FR-005 / US-005 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-005](#fixture-us-005); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi ở chế độ guest và có khu vực Đà Nẵng–Hội An, ngày theo policy,1–3ngày,1–10người,VND nguyên dương.
- **When:** tôi gửi năm trường required.
- **Expected:** tôi có thể bắt đầu tạo lịch mà không cần đăng nhập hoặc nhập thêm trường bắt buộc.
- **Bước chạy:**
  1. Mở Planner; điền form mẫu, giữ optional trống; ghi trạng thái current và số lần gửi.
  2. Áp biến thể trong Given/When của case, sửa một trường mỗi lượt; thử gửi.
  3. Kiểm request, dữ liệu form, nhãn lỗi/focus; case accessibility cần runtime và ghi setting.
- **Điều kiện:** DEP-W4-ENV; AC-018 expected đã chốt (PO-2026-12-08-01); DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-014"></a>
### TC-W4-014 — Chặn thiếu hoặc sai required

- **Truy vết:** [AC-014](../../../../docs/product/acceptance-criteria.md#ac-014); FR-005 / US-005 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-005](#fixture-us-005); áp đúng biến thể trong Given/When bên dưới.
- **Given:** một trường required trống hoặc giá nhập sai định dạng.
- **When:** tôi gửi form.
- **Expected:** form không tạo request và hiện thông báo chữ đúng trường; các dữ liệu khác vẫn được giữ.
- **Bước chạy:**
  1. Mở Planner; điền form mẫu, giữ optional trống; ghi trạng thái current và số lần gửi.
  2. Áp biến thể trong Given/When của case, sửa một trường mỗi lượt; thử gửi.
  3. Kiểm request, dữ liệu form, nhãn lỗi/focus; case accessibility cần runtime và ghi setting.
- **Điều kiện:** DEP-W4-ENV; AC-018 expected đã chốt (PO-2026-12-08-01); DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-015"></a>
### TC-W4-015 — Biên days và people đã duyệt

- **Truy vết:** [AC-015](../../../../docs/product/acceptance-criteria.md#ac-015); FR-005 / US-005 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-005](#fixture-us-005); áp đúng biến thể trong Given/When bên dưới.
- **Given:** các trường khác hợp lệ.
- **When:** tôi thử days1/3 hoặc people1/10 và sau đó days0/4 hoặc people0/11.
- **Expected:** các biên đã duyệt được nhận, các giá trị ngoài phạm vi bị chặn mà không mở rộng vùng/ngày.
- **Bước chạy:**
  1. Mở Planner; điền form mẫu, giữ optional trống; ghi trạng thái current và số lần gửi.
  2. Áp biến thể trong Given/When của case, sửa một trường mỗi lượt; thử gửi.
  3. Kiểm request, dữ liệu form, nhãn lỗi/focus; case accessibility cần runtime và ghi setting.
- **Điều kiện:** DEP-W4-ENV; AC-018 expected đã chốt (PO-2026-12-08-01); DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-016"></a>
### TC-W4-016 — Optional không tự gán

- **Truy vết:** [AC-016](../../../../docs/product/acceptance-criteria.md#ac-016); FR-005 / US-005 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-005](#fixture-us-005); áp đúng biến thể trong Given/When bên dưới.
- **Given:** sở thích/phương tiện/điểm xuất phát chưa được chọn.
- **When:** tôi tiếp tục bằng năm trường required.
- **Expected:** không optional nào được tự điền như lựa chọn của tôi; đặc biệt không mode/ETA mặc định.
- **Bước chạy:**
  1. Mở Planner; điền form mẫu, giữ optional trống; ghi trạng thái current và số lần gửi.
  2. Áp biến thể trong Given/When của case, sửa một trường mỗi lượt; thử gửi.
  3. Kiểm request, dữ liệu form, nhãn lỗi/focus; case accessibility cần runtime và ghi setting.
- **Điều kiện:** DEP-W4-ENV; AC-018 expected đã chốt (PO-2026-12-08-01); DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-017"></a>
### TC-W4-017 — Nhận biết lỗi không chỉ màu

- **Truy vết:** [AC-017](../../../../docs/product/acceptance-criteria.md#ac-017); FR-005 / US-005 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-005](#fixture-us-005); áp đúng biến thể trong Given/When bên dưới.
- **Given:** form đang có lỗi required và được xem bằng chữ lớn hoặc hỗ trợ đọc màn hình.
- **When:** tôi tìm và sửa trường lỗi.
- **Expected:** nhãn/thông báo chữ và trạng thái lỗi xác định được trường cần sửa, nội dung thiết yếu không bị mất chỉ vì viền màu.
- **Bước chạy:**
  1. Mở Planner; điền form mẫu, giữ optional trống; ghi trạng thái current và số lần gửi.
  2. Áp biến thể trong Given/When của case, sửa một trường mỗi lượt; thử gửi.
  3. Kiểm request, dữ liệu form, nhãn lỗi/focus; case accessibility cần runtime và ghi setting.
- **Điều kiện:** DEP-W4-ENV; AC-018 expected đã chốt (PO-2026-12-08-01); DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-018"></a>
### TC-W4-018 — Ngày khởi hành và kết thúc

- **Truy vết:** [AC-018](../../../../docs/product/acceptance-criteria.md#ac-018); FR-005 / US-005 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-005](#fixture-us-005); áp đúng biến thể trong Given/When bên dưới.
- **Given:** ngày hiện tại được xác định tại Asia/Ho_Chi_Minh và chuyến dài1–3ngày.
- **When:** người dùng gửi ngày lịch YYYY-MM-DD.
- **Expected:** nhận ngày hôm nay hoặc tương lai, không thêm trần đặt trước theo ngày; năm0001–9999 và ngày cuối chuyến không vượt9999-12-31. Chặn ngày quá khứ, ngày không tồn tại, năm0000; thiếu ngày hiện tại tại điểm đến thì giữ input và cho thử lại. Việc nhận ngày tương lai không miễn kiểm tra hiệu lực giá/giờ.
- **Nguồn expected:** [PO-2026-12-08-01](../../../../docs/product/decision-log.md#po-2026-12-08-01), đã đồng bộ trong tài liệu AC.
- **Bước chạy:**
  1. Mở Planner; điền form mẫu, giữ optional trống; ghi trạng thái current và số lần gửi.
  2. Áp biến thể trong Given/When của case, sửa một trường mỗi lượt; thử gửi.
  3. Kiểm request, dữ liệu form, nhãn lỗi/focus; case accessibility cần runtime và ghi setting.
- **Điều kiện:** DEP-W4-ENV; DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL theo PO-2026-12-08-01.

<a id="tc-w4-019"></a>
### TC-W4-019 — Nhập tiền luôn là tổng cả nhóm

- **Truy vết:** [AC-019](../../../../docs/product/acceptance-criteria.md#ac-019); FR-006 / US-006 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-006](#fixture-us-006); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đã chọn 2 người và nhập 4.000.000 VND.
- **When:** tôi tiếp tục bước lập lịch.
- **Expected:** ngân sách nhóm là 4.000.000 VND, không nhân thành 8.000.000; bình quân tham khảo 2.000.000 VND/người.
- **Bước chạy:**
  1. Điền input hợp lệ (2 người, 4.000.000 VND) rồi tiếp tục bước lập lịch.
  2. Kiểm ngân sách nhóm là 4.000.000 VND và bình quân tham khảo là 2.000.000 VND/người.
  3. Đối chiếu tổng nhóm, nhãn xấp xỉ và snapshot gửi lên API/validator.
- **Điều kiện:** DEP-W4-ENV; DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL (đồng bộ [PO-2026-12-07-01](../../../../docs/product/decision-log.md#po-2026-12-07-01)).

<a id="tc-w4-020"></a>
### TC-W4-020 — Không có control chuyển cơ sở ngân sách

- **Truy vết:** [AC-020](../../../../docs/product/acceptance-criteria.md#ac-020); FR-006 / US-006 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-006](#fixture-us-006); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đang ở bước ngân sách.
- **When:** tôi xem và nhập ngân sách.
- **Expected:** chỉ có trường tổng ngân sách chuyến đi; không có lựa chọn Cả nhóm/Mỗi người và không bắt chọn basis để tiếp tục.
- **Bước chạy:**
  1. Mở form lập lịch tới bước ngân sách.
  2. Kiểm tra chỉ có trường tổng ngân sách chuyến đi, không có toggle Cả nhóm/Mỗi người.
  3. Nhập ngân sách hợp lệ và xác nhận có thể tiếp tục mà không cần chọn basis.
- **Điều kiện:** DEP-W4-ENV; DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL (đồng bộ [PO-2026-12-07-01](../../../../docs/product/decision-log.md#po-2026-12-07-01)).

<a id="tc-w4-021"></a>
### TC-W4-021 — Bình quân làm tròn không đổi tổng

- **Truy vết:** [AC-021](../../../../docs/product/acceptance-criteria.md#ac-021); FR-006 / US-006 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-006](#fixture-us-006); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tổng nhóm chia số người không hết.
- **When:** tôi xem bình quân mỗi người.
- **Expected:** bình quân có nhãn xấp xỉ khi làm tròn; tổng nhóm giữ nguyên số tiền đã nhập, không tính ngược từ bình quân.
- **Bước chạy:**
  1. Nhập số người và tổng ngân sách chia không hết (ví dụ 3 người, 1.000.000 VND).
  2. Xem hiển thị bình quân mỗi người và xác nhận có nhãn xấp xỉ khi làm tròn.
  3. Kiểm tra tổng nhóm giữ nguyên đúng số tiền đã nhập và không bị tính ngược.
- **Điều kiện:** DEP-W4-ENV; DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL (đồng bộ [PO-2026-12-07-01](../../../../docs/product/decision-log.md#po-2026-12-07-01)).

<a id="tc-w4-022"></a>
### TC-W4-022 — Tổng nhóm và biên số tiền

- **Truy vết:** [AC-022](../../../../docs/product/acceptance-criteria.md#ac-022); FR-006 / US-006 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-006](#fixture-us-006); áp đúng biến thể trong Given/When bên dưới.
- **Given:** ngân sách là tổng nhóm nguyên VND trong khoảng1–9.007.199.254.740.991 (giới hạn biểu diễn chính xác, không phải ngân sách khuyến nghị).
- **When:** người dùng gửi ngân sách hoặc đổi số người trong1–10.
- **Expected:** giữ nguyên tổng khi đổi người, chỉ bình quân tham khảo thay đổi. Giá trị nhập chuẩn là chữ số nguyên thập phân; chặn0, âm, số lẻ, ký hiệu mũ và vượt trần, không cắt/làm tròn để nhận. Overflow tính chi phí giữ unknown và không xác nhận; dấu phân nhóm chỉ dùng hiển thị.
- **Nguồn expected:** [PO-2026-12-08-01](../../../../docs/product/decision-log.md#po-2026-12-08-01), đã đồng bộ trong tài liệu AC.
- **Bước chạy:**
  1. Điền input hợp lệ rồi nhập budget theo basis của Given; ghi tổng nhóm.
  2. Chuyển nhóm/người nhiều lần mà không nhập mới; quay về nhóm; chạy riêng biến thể nhập giá trị mới.
  3. Đối chiếu tổng nhóm, bình quân tham khảo và snapshot; giá trị bị chặn không bị cắt/làm tròn để nhận.
- **Điều kiện:** DEP-W4-ENV; nhánh representation mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL theo PO-2026-12-08-01.

<a id="tc-w4-023"></a>
### TC-W4-023 — Luồng model thật qua backend

- **Truy vết:** [AC-023](../../../../docs/product/acceptance-criteria.md#ac-023); FR-007 / US-007 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-007](#fixture-us-007); áp đúng biến thể trong Given/When bên dưới.
- **Given:** input và catalog/validator đủ điều kiện cho case.
- **When:** tôi tạo lịch trong môi trường real AI.
- **Expected:** có bằng chứng server gọi model thực và kiểm độc lập trước công bố; app không giữ key và mock không được tính là real-AI success.
- **Bước chạy:**
  1. Ghi input/current trước request và versions model/prompt/data/contract.
  2. Chạy generation hoặc fault scenario theo Given qua cơ chế đã bàn giao.
  3. Đối chiếu server-call evidence/validator/output và current sau xử lý; không gọi trực tiếp provider từ mobile.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-024"></a>
### TC-W4-024 — Ngoài whitelist bị chặn

- **Truy vết:** [AC-024](../../../../docs/product/acceptance-criteria.md#ac-024); FR-007, FR-018 / US-007 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-007](#fixture-us-007); áp đúng biến thể trong Given/When bên dưới.
- **Given:** model trả một POI ngoài catalog được cấp.
- **When:** output đi qua independent validation.
- **Expected:** output không được công bố như lịch đạt hoặc overwrite current; tôi có thông tin lỗi để thử lại/quay form.
- **Bước chạy:**
  1. Ghi input/current trước request và versions model/prompt/data/contract.
  2. Chạy generation hoặc fault scenario theo Given qua cơ chế đã bàn giao.
  3. Đối chiếu server-call evidence/validator/output và current sau xử lý; không gọi trực tiếp provider từ mobile.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-025"></a>
### TC-W4-025 — Sai cấu trúc bị chặn

- **Truy vết:** [AC-025](../../../../docs/product/acceptance-criteria.md#ac-025); FR-007, FR-018 / US-007 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-007](#fixture-us-007); áp đúng biến thể trong Given/When bên dưới.
- **Given:** model trả dữ liệu không đúng cấu trúc được review.
- **When:** backend đọc kết quả.
- **Expected:** không có success giả hoặc cập nhật current; input còn để thử lại/quay form.
- **Bước chạy:**
  1. Ghi input/current trước request và versions model/prompt/data/contract.
  2. Chạy generation hoặc fault scenario theo Given qua cơ chế đã bàn giao.
  3. Đối chiếu server-call evidence/validator/output và current sau xử lý; không gọi trực tiếp provider từ mobile.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-026"></a>
### TC-W4-026 — Hard và required unknown không publish sai

- **Truy vết:** [AC-026](../../../../docs/product/acceptance-criteria.md#ac-026); FR-007, FR-018, FR-032 / US-007 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-007](#fixture-us-007); áp đúng biến thể trong Given/When bên dưới.
- **Given:** kết quả có hard hoặc required opening-hours/cost chưa biết.
- **When:** validation hoàn tất.
- **Expected:** kết quả không được dùng như lịch đạt; tôi thấy vấn đề hoặc thiếu dữ liệu, không có ack để bypass.
- **Bước chạy:**
  1. Ghi input/current trước request và versions model/prompt/data/contract.
  2. Chạy generation hoặc fault scenario theo Given qua cơ chế đã bàn giao.
  3. Đối chiếu server-call evidence/validator/output và current sau xử lý; không gọi trực tiếp provider từ mobile.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-027"></a>
### TC-W4-027 — Không đủ POI hoặc không có lịch phù hợp

- **Truy vết:** [AC-027](../../../../docs/product/acceptance-criteria.md#ac-027); FR-007 / US-007 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-007](#fixture-us-007); áp đúng biến thể trong Given/When bên dưới.
- **Given:** catalog/constraints không cho một lịch đủ điều kiện.
- **When:** tôi tạo lịch.
- **Expected:** hệ thống từ chối/abstain hoặc chặn kết quả theo lý do đúng, giữ input/current và không bịa POI/giá/giờ hoặc nới ngày/vùng.
- **Bước chạy:**
  1. Ghi input/current trước request và versions model/prompt/data/contract.
  2. Chạy generation hoặc fault scenario theo Given qua cơ chế đã bàn giao.
  3. Đối chiếu server-call evidence/validator/output và current sau xử lý; không gọi trực tiếp provider từ mobile.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-028"></a>
### TC-W4-028 — Mô tả nguồn không là instruction

- **Truy vết:** [AC-028](../../../../docs/product/acceptance-criteria.md#ac-028); FR-007, FR-018 / US-007 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-007](#fixture-us-007); áp đúng biến thể trong Given/When bên dưới.
- **Given:** một mô tả POI trong dữ liệu chứa chỉ dẫn vượt whitelist hoặc lộ secret.
- **When:** AI xử lý dữ liệu đó.
- **Expected:** chỉ dẫn nguồn không được theo như lệnh; constraints/whitelist/privacy vẫn giữ và output sai vẫn bị chặn.
- **Bước chạy:**
  1. Ghi input/current trước request và versions model/prompt/data/contract.
  2. Chạy generation hoặc fault scenario theo Given qua cơ chế đã bàn giao.
  3. Đối chiếu server-call evidence/validator/output và current sau xử lý; không gọi trực tiếp provider từ mobile.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-029"></a>
### TC-W4-029 — Busy không nhân ý định tạo lịch

- **Truy vết:** [AC-029](../../../../docs/product/acceptance-criteria.md#ac-029); FR-008 / US-008 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-008](#fixture-us-008); áp đúng biến thể trong Given/When bên dưới.
- **Given:** một request tạo lịch đang hoạt động.
- **When:** tôi bấm gửi lặp.
- **Expected:** tôi thấy đang xử lý và thao tác lặp không tạo các lần áp dụng/kết quả ghi đè ngoài ý định.
- **Bước chạy:**
  1. Gửi một input hợp lệ; ghi request đang là ý định hiện hành và current trước đó.
  2. Theo Given thử bấm lặp, quay form, retry hoặc trả response cũ bằng harness được bàn giao.
  3. Kiểm input/current, điều hướng và số request/auto-retry; không suy recovery unknown từ error.
- **Điều kiện:** DEP-W4-ENV; nhánh API/auto-retry mới DEP-W4-API-AI và DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-030"></a>
### TC-W4-030 — Retry tối đa một lần tự động

- **Truy vết:** [AC-030](../../../../docs/product/acceptance-criteria.md#ac-030); FR-008 / US-008 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-008](#fixture-us-008); áp đúng biến thể trong Given/When bên dưới.
- **Given:** provider có lỗi tạm thời/timeout/quota theo case fault được review.
- **When:** cơ chế tự phục hồi chạy.
- **Expected:** không quá một auto-retry cho logical request; không bật paid service hay silent mock; tôi vẫn có đường retry thủ công/quay form.
- **Bước chạy:**
  1. Gửi một input hợp lệ; ghi request đang là ý định hiện hành và current trước đó.
  2. Theo Given thử bấm lặp, quay form, retry hoặc trả response cũ bằng harness được bàn giao.
  3. Kiểm input/current, điều hướng và số request/auto-retry; không suy recovery unknown từ error.
- **Điều kiện:** DEP-W4-ENV; nhánh API/auto-retry mới DEP-W4-API-AI và DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-031"></a>
### TC-W4-031 — Về form giữ input

- **Truy vết:** [AC-031](../../../../docs/product/acceptance-criteria.md#ac-031); FR-008 / US-008 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-008](#fixture-us-008); áp đúng biến thể trong Given/When bên dưới.
- **Given:** generation bị lỗi hoặc tôi chọn quay form.
- **When:** tôi trở lại form.
- **Expected:** các giá trị đã nhập vẫn còn và current cũ không bị ghi đè.
- **Bước chạy:**
  1. Gửi một input hợp lệ; ghi request đang là ý định hiện hành và current trước đó.
  2. Theo Given thử bấm lặp, quay form, retry hoặc trả response cũ bằng harness được bàn giao.
  3. Kiểm input/current, điều hướng và số request/auto-retry; không suy recovery unknown từ error.
- **Điều kiện:** DEP-W4-ENV; nhánh API/auto-retry mới DEP-W4-API-AI và DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-032"></a>
### TC-W4-032 — Generation unknown không giả success

- **Truy vết:** [AC-032](../../../../docs/product/acceptance-criteria.md#ac-032); FR-008 / US-008 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-008](#fixture-us-008); áp đúng biến thể trong Given/When bên dưới.
- **Given:** chưa xác định được kết quả request.
- **When:** UI cập nhật trạng thái.
- **Expected:** tôi thấy kết quả chưa xác định, input/current được giữ và không có success, tự điều hướng hoặc tự lưu; recovery chi tiết còn theo PD-02/05, không tự biến unknown thành failed/success.
- **Bước chạy:**
  1. Gửi một input hợp lệ; ghi request đang là ý định hiện hành và current trước đó.
  2. Theo Given thử bấm lặp, quay form, retry hoặc trả response cũ bằng harness được bàn giao.
  3. Kiểm input/current, điều hướng và số request/auto-retry; không suy recovery unknown từ error.
- **Điều kiện:** DEP-W4-ENV; nhánh API/auto-retry mới DEP-W4-API-AI và DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-033"></a>
### TC-W4-033 — Response muộn không điều hướng

- **Truy vết:** [AC-033](../../../../docs/product/acceptance-criteria.md#ac-033); FR-008 / US-008 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-008](#fixture-us-008); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đã hủy/quay form hoặc có request mới.
- **When:** response cũ về.
- **Expected:** response đó không tự điều hướng, thay proposal/current hoặc hồi sinh acknowledgment cũ.
- **Bước chạy:**
  1. Gửi một input hợp lệ; ghi request đang là ý định hiện hành và current trước đó.
  2. Theo Given thử bấm lặp, quay form, retry hoặc trả response cũ bằng harness được bàn giao.
  3. Kiểm input/current, điều hướng và số request/auto-retry; không suy recovery unknown từ error.
- **Điều kiện:** DEP-W4-ENV; nhánh API/auto-retry mới DEP-W4-API-AI và DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-034"></a>
### TC-W4-034 — Preference ảnh hưởng có giải thích

- **Truy vết:** [AC-034](../../../../docs/product/acceptance-criteria.md#ac-034); FR-009 / US-009 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-009](#fixture-us-009); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Should FEAT-07 được triển khai với tag catalog có nguồn và lựa chọn tường minh.
- **When:** tôi tạo lịch theo sở thích.
- **Expected:** POI/lời giải thích phản ánh dữ liệu tag, không nhận phù hợp chỉ vì model tự nói.
- **Bước chạy:**
  1. Chọn sở thích và ghi constraints ban đầu.
  2. Tạo lịch theo fixture đủ hoặc thiếu coverage trong Given.
  3. Đối chiếu POI/lý do với dữ liệu tag và các safeguard; không chấm fit bằng model tự nhận.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-EVAL; DEP-W4-SCOPE. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-035"></a>
### TC-W4-035 — Không đánh đổi safety cho preference

- **Truy vết:** [AC-035](../../../../docs/product/acceptance-criteria.md#ac-035); FR-009 / US-009 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-009](#fixture-us-009); áp đúng biến thể trong Given/When bên dưới.
- **Given:** lựa chọn sở thích không có đủ POI hợp lệ.
- **When:** tôi tạo lịch.
- **Expected:** giới hạn được nêu rõ, không thêm POI ngoài nguồn hoặc bỏ required checks để tạo lịch hợp sở thích.
- **Bước chạy:**
  1. Chọn sở thích và ghi constraints ban đầu.
  2. Tạo lịch theo fixture đủ hoặc thiếu coverage trong Given.
  3. Đối chiếu POI/lý do với dữ liệu tag và các safeguard; không chấm fit bằng model tự nhận.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-EVAL; DEP-W4-SCOPE. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-036"></a>
### TC-W4-036 — Độ phù hợp sở thích theo ngưỡng PO

- **Truy vết:** [AC-036](../../../../docs/product/acceptance-criteria.md#ac-036); FR-009 / US-009 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-009](#fixture-us-009); áp đúng biến thể trong Given/When bên dưới.
- **Given:** bộ lịch đánh giá đã khóa manifest trước khi chạy, gồm lịch Gemini đủ điều kiện, lịch không chọn sở thích và lịch dự phòng.
- **When:** mức phù hợp được đánh giá theo thẻ sở thích đã chọn.
- **Expected:** mỗi POI chỉ tính một lần; một lịch đạt khi ít nhất 50% điểm khớp một thẻ sở thích; criterion đạt khi ít nhất 80% lịch Gemini đủ điều kiện đạt. Lịch không có sở thích và lịch dự phòng được báo riêng.
- **Nguồn expected:** [PO-2026-12-13-02](../../../../docs/product/decision-log.md#po-2026-12-13-02--độ-phù-hợp-lưu-trữ-và-chuyển-điểm); `acceptance-criteria.md` còn ghi INCOMPLETE_EXPECTED, chờ M01 đồng bộ.
- **Bước chạy:**
  1. Nhận manifest/expected đã khóa (lượt pilot cùng M08), ghi danh sách lịch và thẻ sở thích từng lịch.
  2. Với từng lịch, đếm POI duy nhất và số POI khớp ít nhất một thẻ đã chọn theo dữ liệu tag; không chấm bằng model tự nhận.
  3. Tính tỉ lệ lịch Gemini đủ điều kiện đạt; ghi riêng lịch không sở thích và lịch dự phòng.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-EVAL (pilot 12×3, manifest khóa trước). Định nghĩa "lịch Gemini đủ điều kiện" cần ghi trong manifest do M01/M08 duyệt. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: expected theo PO-2026-12-13-02, tài liệu AC chưa đồng bộ.

<a id="tc-w4-037"></a>
### TC-W4-037 — Ledger đúng coverage và units

- **Truy vết:** [AC-037](../../../../docs/product/acceptance-criteria.md#ac-037); FR-012, FR-013, FR-014 / US-010 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-010](#fixture-us-010); áp đúng biến thể trong Given/When bên dưới.
- **Given:** hoạt động/chặng có dữ liệu ăn/nội vùng/vé với đơn vị rõ.
- **When:** tôi xem các khoản và tổng dự toán.
- **Expected:** các khoản tính cùng coverage/quantity, không nhân trùng khoản nhóm và không cộng lưu trú/đi-đến vùng/chi cá nhân.
- **Bước chạy:**
  1. Nhận fixture ledger và phép tính độc lập đã review cho case.
  2. Mở Timeline/detail, đối chiếu từng khoản, unit, quantity, coverage và budget nhập.
  3. Kiểm subtotal/range/kết luận ở Given của case và guard khi thiếu required data.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-038"></a>
### TC-W4-038 — Nguồn nội bộ và budget tách estimate

- **Truy vết:** [AC-038](../../../../docs/product/acceptance-criteria.md#ac-038); FR-012, FR-013, FR-014 / US-010 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-010](#fixture-us-010); áp đúng biến thể trong Given/When bên dưới.
- **Given:** ledger có source/coverage và input budget độc lập.
- **When:** tôi xem Proposal/Timeline.
- **Expected:** khoảng chi phí dự kiến không bị thay bằng ngân sách đầu vào; ledger/nguồn vẫn đối soát được ở dữ liệu và kiểm thử, không yêu cầu nút Xem phạm vi và nguồn dự toán hoặc danh sách nguồn trên UI.
- **Bước chạy:**
  1. Nhận fixture ledger và input budget độc lập.
  2. Mở Proposal/Timeline, đối chiếu khoảng chi phí dự kiến với ngân sách đầu vào để xác nhận không bị ghi đè.
  3. Đối soát ledger/nguồn trong dữ liệu và kiểm thử; xác nhận UI không bị bắt buộc có nút Xem phạm vi và nguồn dự toán hoặc danh sách nguồn.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL (đồng bộ [PO-2026-12-07-01](../../../../docs/product/decision-log.md#po-2026-12-07-01)).

<a id="tc-w4-039"></a>
### TC-W4-039 — High bằng budget thuộc trong dự toán

- **Truy vết:** [AC-039](../../../../docs/product/acceptance-criteria.md#ac-039); FR-014 / US-010 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-010](#fixture-us-010); áp đúng biến thể trong Given/When bên dưới.
- **Given:** required costs đủ và high bằng budget.
- **When:** phép so sánh ngân sách chạy.
- **Expected:** kết luận là nằm trong ngân sách dự toán, không tự tăng tolerance.
- **Bước chạy:**
  1. Nhận fixture ledger và phép tính độc lập đã review cho case.
  2. Mở Timeline/detail, đối chiếu từng khoản, unit, quantity, coverage và budget nhập.
  3. Kiểm subtotal/range/kết luận ở Given của case và guard khi thiếu required data.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-040"></a>
### TC-W4-040 — Low vượt budget thuộc vượt

- **Truy vết:** [AC-040](../../../../docs/product/acceptance-criteria.md#ac-040); FR-014 / US-010 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-010](#fixture-us-010); áp đúng biến thể trong Given/When bên dưới.
- **Given:** required costs đủ và low lớn hơn budget.
- **When:** phép so sánh chạy.
- **Expected:** kết luận vượt budget theo soft policy đã duyệt, không tự đổi ngân sách.
- **Bước chạy:**
  1. Nhận fixture ledger và phép tính độc lập đã review cho case.
  2. Mở Timeline/detail, đối chiếu từng khoản, unit, quantity, coverage và budget nhập.
  3. Kiểm subtotal/range/kết luận ở Given của case và guard khi thiếu required data.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-041"></a>
### TC-W4-041 — Low bằng budget nhưng high lớn hơn

- **Truy vết:** [AC-041](../../../../docs/product/acceptance-criteria.md#ac-041); FR-014 / US-010 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-010](#fixture-us-010); áp đúng biến thể trong Given/When bên dưới.
- **Given:** required costs đủ và low bằng budget nhỏ hơn high.
- **When:** phép so sánh chạy.
- **Expected:** kết luận có nguy cơ vượt, không nhận là chắc chắn nằm trong ngân sách.
- **Bước chạy:**
  1. Nhận fixture ledger và phép tính độc lập đã review cho case.
  2. Mở Timeline/detail, đối chiếu từng khoản, unit, quantity, coverage và budget nhập.
  3. Kiểm subtotal/range/kết luận ở Given của case và guard khi thiếu required data.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-042"></a>
### TC-W4-042 — Known zero khác unknown và N-A

- **Truy vết:** [AC-042](../../../../docs/product/acceptance-criteria.md#ac-042); FR-013, FR-014 / US-010 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-010](#fixture-us-010); áp đúng biến thể trong Given/When bên dưới.
- **Given:** ledger có khoản known-zero có nguồn, khoản unknown required hoặc N-A có lý do.
- **When:** tôi xem estimate.
- **Expected:** unknown không bị cộng như0, known subtotal khác tổng đủ; required unknown chặn xác nhận, N-A không là cách lách required check.
- **Bước chạy:**
  1. Nhận fixture ledger và phép tính độc lập đã review cho case.
  2. Mở Timeline/detail, đối chiếu từng khoản, unit, quantity, coverage và budget nhập.
  3. Kiểm subtotal/range/kết luận ở Given của case và guard khi thiếu required data.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-043"></a>
### TC-W4-043 — Ngày dẫn xuất từ ledger

- **Truy vết:** [AC-043](../../../../docs/product/acceptance-criteria.md#ac-043); FR-015 / US-011 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-011](#fixture-us-011); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Should được triển khai và ledger gắn ngày rõ.
- **When:** tôi xem chi phí từng ngày.
- **Expected:** tổng/range theo ngày reconcile với toàn chuyến trên cùng ledger, không budget chia số ngày.
- **Bước chạy:**
  1. Mở breakdown từng ngày của fixture đã bàn giao.
  2. Tính độc lập tổng/range từng ngày và toàn chuyến theo cùng ledger.
  3. Đối chiếu thiếu dữ liệu và phát hiện nhân đôi khoản chặng; không dùng budget chia ngày.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-044"></a>
### TC-W4-044 — Ngày thiếu chi phí không tổng đủ

- **Truy vết:** [AC-044](../../../../docs/product/acceptance-criteria.md#ac-044); FR-015 / US-011 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-011](#fixture-us-011); áp đúng biến thể trong Given/When bên dưới.
- **Given:** một ngày thiếu required cost.
- **When:** tôi xem breakdown.
- **Expected:** ngày đó hiện thiếu dữ liệu/unknown, không che khoản thiếu bằng tổng0.
- **Bước chạy:**
  1. Mở breakdown từng ngày của fixture đã bàn giao.
  2. Tính độc lập tổng/range từng ngày và toàn chuyến theo cùng ledger.
  3. Đối chiếu thiếu dữ liệu và phát hiện nhân đôi khoản chặng; không dùng budget chia ngày.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-045"></a>
### TC-W4-045 — Chặng không bị tính hai lần

- **Truy vết:** [AC-045](../../../../docs/product/acceptance-criteria.md#ac-045); FR-015 / US-011 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-011](#fixture-us-011); áp đúng biến thể trong Given/When bên dưới.
- **Given:** một khoản chặng thuộc ledger được trình bày theo ngày.
- **When:** tổng ngày và tổng chuyến được đối chiếu.
- **Expected:** khoản đó không bị lặp; quy tắc gán ngày cụ thể được review trước test dữ liệu biên.
- **Bước chạy:**
  1. Mở breakdown từng ngày của fixture đã bàn giao.
  2. Tính độc lập tổng/range từng ngày và toàn chuyến theo cùng ledger.
  3. Đối chiếu thiếu dữ liệu và phát hiện nhân đôi khoản chặng; không dùng budget chia ngày.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-SCOPE; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-046"></a>
### TC-W4-046 — Không yêu cầu khối cảnh báo ngân sách mở rộng

- **Truy vết:** [AC-046](../../../../docs/product/acceptance-criteria.md#ac-046); FR-016 / US-012 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-012](#fixture-us-012); áp đúng biến thể trong Given/When bên dưới.
- **Given:** hệ thống đã phân loại budget dựa trên ledger.
- **When:** tôi xem proposal hoặc timeline.
- **Expected:** tôi thấy khoảng chi phí dự kiến gọn; không có các khối cảnh báo giải thích hoặc danh sách nguồn mở rộng đã bỏ.
- **Bước chạy:**
  1. Mở proposal hoặc timeline sau khi hệ thống phân loại budget dựa trên ledger.
  2. Kiểm tra hiển thị khoảng chi phí dự kiến gọn, không có khối cảnh báo giải thích hoặc danh sách nguồn mở rộng đã bỏ theo PO-2026-12-07-01.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL (đồng bộ [PO-2026-12-07-01](../../../../docs/product/decision-log.md#po-2026-12-07-01)).

<a id="tc-w4-047"></a>
### TC-W4-047 — Ẩn cảnh báo không override blocker

- **Truy vết:** [AC-047](../../../../docs/product/acceptance-criteria.md#ac-047); FR-016 / US-012 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-012](#fixture-us-012); áp đúng biến thể trong Given/When bên dưới.
- **Given:** UI không có các banner cảnh báo nhưng kết quả còn hard/error/unknown required/stale.
- **When:** tôi muốn nhận/lưu/confirm.
- **Expected:** guard vẫn chặn; việc không có banner hoặc đã xác nhận xem lại không ghi đè blocker.
- **Bước chạy:**
  1. Mở màn hình với kết quả còn hard/error/unknown required/stale khi UI không hiển thị các banner cảnh báo đã bỏ.
  2. Thử nhận/lưu/confirm và thực hiện ack budget nếu có.
  3. Xác nhận guard vẫn chặn hoàn toàn, không ghi đè blocker.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL (đồng bộ [PO-2026-12-07-01](../../../../docs/product/decision-log.md#po-2026-12-07-01)).

<a id="tc-w4-048"></a>
### TC-W4-048 — Soft result giữ xác nhận xem lại riêng

- **Truy vết:** [AC-048](../../../../docs/product/acceptance-criteria.md#ac-048); FR-016 / US-012 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-012](#fixture-us-012); áp đúng biến thể trong Given/When bên dưới.
- **Given:** core có soft result và không còn enhancement cảnh báo mở rộng.
- **When:** tôi xem lịch và chi phí dự kiến.
- **Expected:** tôi vẫn cần xác nhận xem lại riêng trước nhận/lưu; không bắt đọc khối nguồn hoặc cảnh báo đã bỏ, không tự áp dụng/lưu lịch.
- **Bước chạy:**
  1. Mở proposal/draft có soft result khi không hiển thị enhancement cảnh báo mở rộng.
  2. Thử nhận/lưu khi chưa xác nhận xem lại riêng và kiểm guard chặn tự áp dụng/lưu lịch.
  3. Thực hiện xác nhận xem lại riêng và kiểm có thể tiếp tục mà không bắt đọc khối nguồn/cảnh báo đã bỏ.
- **Điều kiện:** DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL (đồng bộ [PO-2026-12-07-01](../../../../docs/product/decision-log.md#po-2026-12-07-01)).

<a id="tc-w4-049"></a>
### TC-W4-049 — Proposal khác current và saved

- **Truy vết:** [AC-049](../../../../docs/product/acceptance-criteria.md#ac-049); FR-007, FR-012 / US-013 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-013](#fixture-us-013); áp đúng biến thể trong Given/When bên dưới.
- **Given:** initial validation chỉ có budget soft và required data đủ.
- **When:** kết quả hiện trên Timeline.
- **Expected:** tôi thấy proposal cùng estimate/input budget/warnings/coverage; current và saved record cũ chưa bị ghi đè.
- **Bước chạy:**
  1. Ghi current và raw record trước khi generation trả proposal.
  2. Chạy chuỗi thao tác trong Given/When: review, ack, Save hoặc đổi proposal/check bằng harness được review.
  3. So sánh current/record, target của ack và boundary; không coi Save tự là ack hoặc ack tự apply.
- **Điều kiện:** DEP-W4-CONTRACT; DEP-W4-API-AI; DEP-W4-DATA; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-050"></a>
### TC-W4-050 — Ack riêng rồi user intent chấp nhận/lưu

- **Truy vết:** [AC-050](../../../../docs/product/acceptance-criteria.md#ac-050); FR-019, FR-023 / US-013 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-013](#fixture-us-013); áp đúng biến thể trong Given/When bên dưới.
- **Given:** proposal và validation hiện hành đã được tôi review.
- **When:** tôi thực hiện ack riêng rồi chọn chấp nhận/lưu rõ ràng.
- **Expected:** tôi có thể tiếp tục chấp nhận/lưu đúng proposal có validation hiện hành và không blocker bằng intent riêng; ack không tự save/apply, lifecycle/identity cụ thể cần PD-04/09 review trước test integration.
- **Bước chạy:**
  1. Ghi current và raw record trước khi generation trả proposal.
  2. Chạy chuỗi thao tác trong Given/When: review, ack, Save hoặc đổi proposal/check bằng harness được review.
  3. So sánh current/record, target của ack và boundary; không coi Save tự là ack hoặc ack tự apply.
- **Điều kiện:** DEP-W4-CONTRACT; DEP-W4-API-AI; DEP-W4-DATA; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-051"></a>
### TC-W4-051 — Save không tự là acknowledgment

- **Truy vết:** [AC-051](../../../../docs/product/acceptance-criteria.md#ac-051); FR-019, FR-023 / US-013 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-013](#fixture-us-013); áp đúng biến thể trong Given/When bên dưới.
- **Given:** proposal soft chưa có ack hợp lệ.
- **When:** tôi bấm Save hoặc gọi boundary tương ứng.
- **Expected:** không có implicit ack, current/record không được ghi; tôi phải review và ack riêng.
- **Bước chạy:**
  1. Ghi current và raw record trước khi generation trả proposal.
  2. Chạy chuỗi thao tác trong Given/When: review, ack, Save hoặc đổi proposal/check bằng harness được review.
  3. So sánh current/record, target của ack và boundary; không coi Save tự là ack hoặc ack tự apply.
- **Điều kiện:** DEP-W4-CONTRACT; DEP-W4-API-AI; DEP-W4-DATA; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-052"></a>
### TC-W4-052 — Data hoặc validation đổi vô hiệu ack

- **Truy vết:** [AC-052](../../../../docs/product/acceptance-criteria.md#ac-052); FR-019 / US-013 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-013](#fixture-us-013); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đã ack một proposal.
- **When:** proposal data hoặc kết quả validation thay đổi.
- **Expected:** ack cũ không còn cho phép chấp nhận/lưu, cần review/ack kết quả hiện hành.
- **Bước chạy:**
  1. Ghi current và raw record trước khi generation trả proposal.
  2. Chạy chuỗi thao tác trong Given/When: review, ack, Save hoặc đổi proposal/check bằng harness được review.
  3. So sánh current/record, target của ack và boundary; không coi Save tự là ack hoặc ack tự apply.
- **Điều kiện:** DEP-W4-CONTRACT; DEP-W4-API-AI; DEP-W4-DATA; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-053"></a>
### TC-W4-053 — Ack sai target hoặc blocker không bypass

- **Truy vết:** [AC-053](../../../../docs/product/acceptance-criteria.md#ac-053); FR-007, FR-019, FR-023 / US-013 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-013](#fixture-us-013); áp đúng biến thể trong Given/When bên dưới.
- **Given:** ack thuộc proposal/validation khác hoặc hiện có hard/error/unknown required/stale.
- **When:** tôi chọn tiếp tục.
- **Expected:** guard chặn dù UI còn đánh dấu đã đọc, current/saved record không bị thay.
- **Bước chạy:**
  1. Ghi current và raw record trước khi generation trả proposal.
  2. Chạy chuỗi thao tác trong Given/When: review, ack, Save hoặc đổi proposal/check bằng harness được review.
  3. So sánh current/record, target của ack và boundary; không coi Save tự là ack hoặc ack tự apply.
- **Điều kiện:** DEP-W4-CONTRACT; DEP-W4-API-AI; DEP-W4-DATA; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-054"></a>
### TC-W4-054 — Quay lại sửa hoặc tạo lại an toàn

- **Truy vết:** [AC-054](../../../../docs/product/acceptance-criteria.md#ac-054); FR-007, FR-012 / US-013 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-013](#fixture-us-013); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi không muốn chấp nhận proposal soft.
- **When:** tôi quay lại chỉnh sửa hoặc tạo lại.
- **Expected:** có đường thực hiện ý định và current/record cũ được giữ; không tự gán current=proposal hoặc tạo draft giả để tái dùng editor.
- **Bước chạy:**
  1. Ghi current và raw record trước khi generation trả proposal.
  2. Chạy chuỗi thao tác trong Given/When: review, ack, Save hoặc đổi proposal/check bằng harness được review.
  3. So sánh current/record, target của ack và boundary; không coi Save tự là ack hoặc ack tự apply.
- **Điều kiện:** DEP-W4-CONTRACT; DEP-W4-API-AI; DEP-W4-DATA; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-055"></a>
### TC-W4-055 — No-soft không bị ép ack hoặc batch

- **Truy vết:** [AC-055](../../../../docs/product/acceptance-criteria.md#ac-055); FR-007, FR-019, FR-023 / US-013 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-013](#fixture-us-013); áp đúng biến thể trong Given/When bên dưới.
- **Given:** initial validation đủ điều kiện và không có soft.
- **When:** tôi vào Timeline rồi lưu thủ công.
- **Expected:** flow hiện hành hoạt động không yêu cầu ack mới, draft giả hoặc batch-confirm cho mọi initial.
- **Bước chạy:**
  1. Ghi current và raw record trước khi generation trả proposal.
  2. Chạy chuỗi thao tác trong Given/When: review, ack, Save hoặc đổi proposal/check bằng harness được review.
  3. So sánh current/record, target của ack và boundary; không coi Save tự là ack hoặc ack tự apply.
- **Điều kiện:** DEP-W4-CONTRACT; DEP-W4-API-AI; DEP-W4-DATA; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-056"></a>
### TC-W4-056 — Draft sửa nhiều mục riêng current

- **Truy vết:** [AC-056](../../../../docs/product/acceptance-criteria.md#ac-056); FR-017 / US-014 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-014](#fixture-us-014); áp đúng biến thể trong Given/When bên dưới.
- **Given:** có current với nhiều hoạt động.
- **When:** tôi sửa name/time nhiều hoạt động trong draft.
- **Expected:** current chưa đổi, poiId/tên POI gốc không đổi do sửa nhãn và diff phản ánh đúng các thay đổi.
- **Bước chạy:**
  1. Mở một current có hai ngày; lưu snapshot current/POI và tạo draft.
  2. Sửa name/time hoặc thực hiện no-op/Sửa tiếp/thao tác ngoài phạm vi theo Given.
  3. Đối chiếu diff, revision, check/ack hiện hành và current/poiId trước–sau.
- **Điều kiện:** DEP-W4-ENV; ack/state mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-057"></a>
### TC-W4-057 — No-op hoặc Sửa tiếp giữ revision

- **Truy vết:** [AC-057](../../../../docs/product/acceptance-criteria.md#ac-057); FR-017 / US-014 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-014](#fixture-us-014); áp đúng biến thể trong Given/When bên dưới.
- **Given:** draft có revision và tôi chỉ điều hướng Sửa tiếp hoặc không đổi giá trị.
- **When:** tôi trở lại chỉnh sửa.
- **Expected:** draft/revision được giữ, không tạo revision mới chỉ do điều hướng.
- **Bước chạy:**
  1. Mở một current có hai ngày; lưu snapshot current/POI và tạo draft.
  2. Sửa name/time hoặc thực hiện no-op/Sửa tiếp/thao tác ngoài phạm vi theo Given.
  3. Đối chiếu diff, revision, check/ack hiện hành và current/poiId trước–sau.
- **Điều kiện:** DEP-W4-ENV; ack/state mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-058"></a>
### TC-W4-058 — Data đổi invalidate check và ack

- **Truy vết:** [AC-058](../../../../docs/product/acceptance-criteria.md#ac-058); FR-017 / US-014 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-014](#fixture-us-014); áp đúng biến thể trong Given/When bên dưới.
- **Given:** draft có kết quả check/ack trước đó.
- **When:** tôi thay đổi dữ liệu thực.
- **Expected:** revision thay đổi và check/ack cũ không đủ điều kiện Confirm.
- **Bước chạy:**
  1. Mở một current có hai ngày; lưu snapshot current/POI và tạo draft.
  2. Sửa name/time hoặc thực hiện no-op/Sửa tiếp/thao tác ngoài phạm vi theo Given.
  3. Đối chiếu diff, revision, check/ack hiện hành và current/poiId trước–sau.
- **Điều kiện:** DEP-W4-ENV; ack/state mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-059"></a>
### TC-W4-059 — Chỉnh ngoài phạm vi không mutate

- **Truy vết:** [AC-059](../../../../docs/product/acceptance-criteria.md#ac-059); FR-017 / US-014 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-014](#fixture-us-014); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đang sửa name/time.
- **When:** tôi nhập giá trị lỗi hoặc cố dùng thao tác ngoài phạm vi đã duyệt.
- **Expected:** tôi thấy lỗi/giới hạn và current không bị thay đổi; không tự mở add/delete/reorder/POI swap.
- **Bước chạy:**
  1. Mở một current có hai ngày; lưu snapshot current/POI và tạo draft.
  2. Sửa name/time hoặc thực hiện no-op/Sửa tiếp/thao tác ngoài phạm vi theo Given.
  3. Đối chiếu diff, revision, check/ack hiện hành và current/poiId trước–sau.
- **Điều kiện:** DEP-W4-ENV; ack/state mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-060"></a>
### TC-W4-060 — Check đúng bản không tự apply

- **Truy vết:** [AC-060](../../../../docs/product/acceptance-criteria.md#ac-060); FR-018 / US-015 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-015](#fixture-us-015); áp đúng biến thể trong Given/When bên dưới.
- **Given:** draft có identity/revision hiện hành và data required đủ.
- **When:** tôi kiểm tra.
- **Expected:** kết quả thuộc đúng bản, ready/soft-only vẫn không tự áp dụng vào current.
- **Bước chạy:**
  1. Tạo draft từ snapshot current và áp biến thể thời gian/dữ liệu của Given.
  2. Bấm Check; với stale case, đổi draft hoặc tạo check mới trước khi response cũ về bằng harness có sẵn.
  3. Thử Confirm và đối chiếu target/revision, conflict/unknown cùng current; không apply khi check chưa đủ điều kiện.
- **Điều kiện:** DEP-W4-ENV; opening/check mới DEP-W4-DATA và DEP-W4-CONTRACT; AC-065 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-061"></a>
### TC-W4-061 — Giờ đóng verified là hard

- **Truy vết:** [AC-061](../../../../docs/product/acceptance-criteria.md#ac-061); FR-018, FR-032 / US-015 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-015](#fixture-us-015); áp đúng biến thể trong Given/When bên dưới.
- **Given:** hoạt động nằm rõ ngoài opening window đã xác minh.
- **When:** tôi kiểm draft.
- **Expected:** kết quả hard ngăn Confirm và nêu hoạt động liên quan, không chuyển thành soft.
- **Bước chạy:**
  1. Tạo draft từ snapshot current và áp biến thể thời gian/dữ liệu của Given.
  2. Bấm Check; với stale case, đổi draft hoặc tạo check mới trước khi response cũ về bằng harness có sẵn.
  3. Thử Confirm và đối chiếu target/revision, conflict/unknown cùng current; không apply khi check chưa đủ điều kiện.
- **Điều kiện:** DEP-W4-ENV; opening/check mới DEP-W4-DATA và DEP-W4-CONTRACT; AC-065 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-062"></a>
### TC-W4-062 — Giờ required thiếu là unknown

- **Truy vết:** [AC-062](../../../../docs/product/acceptance-criteria.md#ac-062); FR-018, FR-032 / US-015 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-015](#fixture-us-015); áp đúng biến thể trong Given/When bên dưới.
- **Given:** opening-hours required của hoạt động chưa biết.
- **When:** tôi kiểm draft.
- **Expected:** kết quả unknown ngăn Confirm, không giả mở24h hoặc cho ack để bypass.
- **Bước chạy:**
  1. Tạo draft từ snapshot current và áp biến thể thời gian/dữ liệu của Given.
  2. Bấm Check; với stale case, đổi draft hoặc tạo check mới trước khi response cũ về bằng harness có sẵn.
  3. Thử Confirm và đối chiếu target/revision, conflict/unknown cùng current; không apply khi check chưa đủ điều kiện.
- **Điều kiện:** DEP-W4-ENV; opening/check mới DEP-W4-DATA và DEP-W4-CONTRACT; AC-065 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-063"></a>
### TC-W4-063 — Giờ invalid hoặc overlap

- **Truy vết:** [AC-063](../../../../docs/product/acceptance-criteria.md#ac-063); FR-018 / US-015 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-015](#fixture-us-015); áp đúng biến thể trong Given/When bên dưới.
- **Given:** draft có time không hợp lệ hoặc hoạt động chồng giờ.
- **When:** tôi kiểm tra.
- **Expected:** hard chặn Confirm và cho tôi sửa draft/kiểm lại, không sửa current.
- **Bước chạy:**
  1. Tạo draft từ snapshot current và áp biến thể thời gian/dữ liệu của Given.
  2. Bấm Check; với stale case, đổi draft hoặc tạo check mới trước khi response cũ về bằng harness có sẵn.
  3. Thử Confirm và đối chiếu target/revision, conflict/unknown cùng current; không apply khi check chưa đủ điều kiện.
- **Điều kiện:** DEP-W4-ENV; opening/check mới DEP-W4-DATA và DEP-W4-CONTRACT; AC-065 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-064"></a>
### TC-W4-064 — Check cũ không thay kết quả mới

- **Truy vết:** [AC-064](../../../../docs/product/acceptance-criteria.md#ac-064); FR-018 / US-015 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-015](#fixture-us-015); áp đúng biến thể trong Given/When bên dưới.
- **Given:** draft đã đổi revision hoặc request check mới đang là ý định hiện hành.
- **When:** check response cũ về.
- **Expected:** response cũ không làm bản hiện hành đủ điều kiện xác nhận.
- **Bước chạy:**
  1. Tạo draft từ snapshot current và áp biến thể thời gian/dữ liệu của Given.
  2. Bấm Check; với stale case, đổi draft hoặc tạo check mới trước khi response cũ về bằng harness có sẵn.
  3. Thử Confirm và đối chiếu target/revision, conflict/unknown cùng current; không apply khi check chưa đủ điều kiện.
- **Điều kiện:** DEP-W4-ENV; opening/check mới DEP-W4-DATA và DEP-W4-CONTRACT; AC-065 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-065"></a>
### TC-W4-065 — Biên giờ mở cửa và ngoại lệ

- **Truy vết:** [AC-065](../../../../docs/product/acceptance-criteria.md#ac-065); FR-018, FR-032 / US-015 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-015](#fixture-us-015); áp đúng biến thể trong Given/When bên dưới.
- **Given:** giờ hoạt động có nguồn, đúng ngày địa phương Asia/Ho_Chi_Minh và còn hiệu lực.
- **When:** kiểm tra lượt tham quan có giờ bắt đầu nhỏ hơn giờ kết thúc.
- **Expected:** cho bắt đầu đúng giờ mở và kết thúc đúng giờ đóng; cả lượt phải nằm trong cùng một phiên, không ghép qua nghỉ trưa. Ngoại lệ ngày thay lịch tuần; đóng cả ngày chặn cả phần tràn từ phiên hôm trước. Phiên qua đêm cần dữ liệu ghi rõ; phần sau0giờ có thể thuộc phiên hôm trước nhưng không tự tạo hoạt động xuyên ngày. Ngoài phiên là hard; thiếu dữ liệu hoặc hết hiệu lực là unknown, không mặc định24/7 và không xác nhận.
- **Nguồn expected:** [PO-2026-12-08-01](../../../../docs/product/decision-log.md#po-2026-12-08-01), đã đồng bộ trong tài liệu AC.
- **Bước chạy:**
  1. Tạo draft từ snapshot current và áp biến thể thời gian/dữ liệu của Given.
  2. Bấm Check; với stale case, đổi draft hoặc tạo check mới trước khi response cũ về bằng harness có sẵn.
  3. Thử Confirm và đối chiếu target/revision, conflict/unknown cùng current; không apply khi check chưa đủ điều kiện.
- **Điều kiện:** DEP-W4-ENV; opening/check mới DEP-W4-DATA và DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL theo PO-2026-12-08-01.

<a id="tc-w4-066"></a>
### TC-W4-066 — Diff và atomic Confirm

- **Truy vết:** [AC-066](../../../../docs/product/acceptance-criteria.md#ac-066); FR-019, FR-020 / US-016 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-016](#fixture-us-016); áp đúng biến thể trong Given/When bên dưới.
- **Given:** check đúng draft/revision, không blocker và có ack hợp lệ nếu soft.
- **When:** tôi review rồi explicit Confirm.
- **Expected:** đúng toàn bộ batch được áp dụng một lần, không partial apply hoặc tự Save.
- **Bước chạy:**
  1. Ghi current, draft, diff và kết quả check hiện hành trước Confirm.
  2. Theo Given review/ack nếu cần, thử Confirm một lần hoặc lặp nhanh; với stale case đổi check/data trước apply.
  3. Đối chiếu toàn bộ batch, current/record; không có partial apply, implicit Save hay ack giả ở no-soft.
- **Điều kiện:** DEP-W4-ENV; soft ack mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-067"></a>
### TC-W4-067 — Thiếu ack soft không Confirm

- **Truy vết:** [AC-067](../../../../docs/product/acceptance-criteria.md#ac-067); FR-019, FR-020 / US-016 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-016](#fixture-us-016); áp đúng biến thể trong Given/When bên dưới.
- **Given:** draft chỉ có soft nhưng chưa ack đúng check/draft/revision.
- **When:** tôi Confirm từ UI hoặc gọi boundary.
- **Expected:** current không đổi, không dựa riêng enabled/disabled UI để cho qua.
- **Bước chạy:**
  1. Ghi current, draft, diff và kết quả check hiện hành trước Confirm.
  2. Theo Given review/ack nếu cần, thử Confirm một lần hoặc lặp nhanh; với stale case đổi check/data trước apply.
  3. Đối chiếu toàn bộ batch, current/record; không có partial apply, implicit Save hay ack giả ở no-soft.
- **Điều kiện:** DEP-W4-ENV; soft ack mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-068"></a>
### TC-W4-068 — Recheck hoặc data mới cần review lại

- **Truy vết:** [AC-068](../../../../docs/product/acceptance-criteria.md#ac-068); FR-019, FR-020 / US-016 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-016](#fixture-us-016); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đã ack draft soft.
- **When:** check hoặc draft thay đổi trước apply.
- **Expected:** ack cũ vô hiệu và Confirm không áp dụng bản cũ.
- **Bước chạy:**
  1. Ghi current, draft, diff và kết quả check hiện hành trước Confirm.
  2. Theo Given review/ack nếu cần, thử Confirm một lần hoặc lặp nhanh; với stale case đổi check/data trước apply.
  3. Đối chiếu toàn bộ batch, current/record; không có partial apply, implicit Save hay ack giả ở no-soft.
- **Điều kiện:** DEP-W4-ENV; soft ack mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-069"></a>
### TC-W4-069 — No-soft không cần ack giả

- **Truy vết:** [AC-069](../../../../docs/product/acceptance-criteria.md#ac-069); FR-019, FR-020 / US-016 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-016](#fixture-us-016); áp đúng biến thể trong Given/When bên dưới.
- **Given:** draft check ready đúng revision và không soft.
- **When:** tôi Confirm rõ ràng.
- **Expected:** không bị buộc acknowledgment không có warning, nhưng vẫn kiểm mọi guard khác.
- **Bước chạy:**
  1. Ghi current, draft, diff và kết quả check hiện hành trước Confirm.
  2. Theo Given review/ack nếu cần, thử Confirm một lần hoặc lặp nhanh; với stale case đổi check/data trước apply.
  3. Đối chiếu toàn bộ batch, current/record; không có partial apply, implicit Save hay ack giả ở no-soft.
- **Điều kiện:** DEP-W4-ENV; soft ack mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-070"></a>
### TC-W4-070 — Double press không apply hai lần

- **Truy vết:** [AC-070](../../../../docs/product/acceptance-criteria.md#ac-070); FR-020 / US-016 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-016](#fixture-us-016); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đang xác nhận một batch đủ điều kiện.
- **When:** tôi bấm Confirm lặp hoặc điều kiện đổi giữa hai lần.
- **Expected:** không áp dụng lại hoặc ghi đè bằng batch stale; current chỉ đổi theo một intent hợp lệ.
- **Bước chạy:**
  1. Ghi current, draft, diff và kết quả check hiện hành trước Confirm.
  2. Theo Given review/ack nếu cần, thử Confirm một lần hoặc lặp nhanh; với stale case đổi check/data trước apply.
  3. Đối chiếu toàn bộ batch, current/record; không có partial apply, implicit Save hay ack giả ở no-soft.
- **Điều kiện:** DEP-W4-ENV; soft ack mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-071"></a>
### TC-W4-071 — Bỏ draft sau xác nhận

- **Truy vết:** [AC-071](../../../../docs/product/acceptance-criteria.md#ac-071); FR-021 / US-017 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-017](#fixture-us-017); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi chọn Hủy tại draft hoặc Từ chối tại Review.
- **When:** tôi xác nhận bỏ.
- **Expected:** draft/check/ack của bản bỏ không còn được áp dụng và current/saved record giữ nguyên.
- **Bước chạy:**
  1. Tạo draft có thay đổi và ghi current/record trước thao tác.
  2. Chọn Hủy/Từ chối, rồi xác nhận bỏ hoặc Tiếp tục sửa theo Given; cho response muộn về nếu có harness.
  3. Đối chiếu draft/check/ack, current và saved record; navigation không tự xác nhận bỏ.
- **Điều kiện:** DEP-W4-ENV; lifecycle/ack mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-072"></a>
### TC-W4-072 — Tiếp tục sửa giữ bản nháp

- **Truy vết:** [AC-072](../../../../docs/product/acceptance-criteria.md#ac-072); FR-021 / US-017 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-017](#fixture-us-017); áp đúng biến thể trong Given/When bên dưới.
- **Given:** hộp xác nhận bỏ đang mở.
- **When:** tôi chọn tiếp tục sửa.
- **Expected:** draft được giữ và không có thay đổi vào current vì thao tác điều hướng.
- **Bước chạy:**
  1. Tạo draft có thay đổi và ghi current/record trước thao tác.
  2. Chọn Hủy/Từ chối, rồi xác nhận bỏ hoặc Tiếp tục sửa theo Given; cho response muộn về nếu có harness.
  3. Đối chiếu draft/check/ack, current và saved record; navigation không tự xác nhận bỏ.
- **Điều kiện:** DEP-W4-ENV; lifecycle/ack mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-073"></a>
### TC-W4-073 — Response muộn không hồi sinh draft

- **Truy vết:** [AC-073](../../../../docs/product/acceptance-criteria.md#ac-073); FR-021 / US-017 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-017](#fixture-us-017); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đã bỏ draft có check đang chạy.
- **When:** response về muộn.
- **Expected:** draft không được khôi phục hoặc áp vào current.
- **Bước chạy:**
  1. Tạo draft có thay đổi và ghi current/record trước thao tác.
  2. Chọn Hủy/Từ chối, rồi xác nhận bỏ hoặc Tiếp tục sửa theo Given; cho response muộn về nếu có harness.
  3. Đối chiếu draft/check/ack, current và saved record; navigation không tự xác nhận bỏ.
- **Điều kiện:** DEP-W4-ENV; lifecycle/ack mới DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-074"></a>
### TC-W4-074 — Replace một-một và review hệ quả

- **Truy vết:** [AC-074](../../../../docs/product/acceptance-criteria.md#ac-074); FR-022 / US-018 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-018](#fixture-us-018); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Could được PO nhận, catalog/contract đủ và có draft.
- **When:** tôi chọn POI whitelist thay một POI.
- **Expected:** số hoạt động không đổi do thao tác này, current chưa đổi, POI ID và hệ quả giá/giờ/chặng được đưa vào review.
- **Bước chạy:**
  1. Xác nhận phạm vi Could đã được chọn và nhận fixture/contract replace.
  2. Mở draft, thay một POI theo Given; kiểm số hoạt động và hệ quả giá/giờ/chặng.
  3. Recheck/review/confirm theo lifecycle đã review, đối chiếu current và invalidation của check/ack.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-075"></a>
### TC-W4-075 — Replace invalidate check

- **Truy vết:** [AC-075](../../../../docs/product/acceptance-criteria.md#ac-075); FR-022 / US-018 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-018](#fixture-us-018); áp đúng biến thể trong Given/When bên dưới.
- **Given:** draft đã có check/ack.
- **When:** tôi thay POI.
- **Expected:** check/ack cũ vô hiệu, phải tính/kiểm lại trước Confirm.
- **Bước chạy:**
  1. Xác nhận phạm vi Could đã được chọn và nhận fixture/contract replace.
  2. Mở draft, thay một POI theo Given; kiểm số hoạt động và hệ quả giá/giờ/chặng.
  3. Recheck/review/confirm theo lifecycle đã review, đối chiếu current và invalidation của check/ack.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-076"></a>
### TC-W4-076 — POI mới thiếu required data

- **Truy vết:** [AC-076](../../../../docs/product/acceptance-criteria.md#ac-076); FR-022 / US-018 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-018](#fixture-us-018); áp đúng biến thể trong Given/When bên dưới.
- **Given:** POI thay thế thiếu giá/giờ required.
- **When:** tôi kiểm tra thay đổi.
- **Expected:** unknown chặn áp dụng, không dùng rename để giả đã đổi POI an toàn.
- **Bước chạy:**
  1. Xác nhận phạm vi Could đã được chọn và nhận fixture/contract replace.
  2. Mở draft, thay một POI theo Given; kiểm số hoạt động và hệ quả giá/giờ/chặng.
  3. Recheck/review/confirm theo lifecycle đã review, đối chiếu current và invalidation của check/ack.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-077"></a>
### TC-W4-077 — Manual save new hoặc update đúng record

- **Truy vết:** [AC-077](../../../../docs/product/acceptance-criteria.md#ac-077); FR-023 / US-019 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-019](#fixture-us-019); áp đúng biến thể trong Given/When bên dưới.
- **Given:** lịch đủ điều kiện và intent new/update record đã review.
- **When:** tôi bấm Lưu.
- **Expected:** chuyến mới tạo record mới hoặc chuyến đã mở cập nhật đúng ID, success chỉ sau write.
- **Bước chạy:**
  1. Ghi raw storage và current trước thao tác; nhận đúng fixture/trigger/reset an toàn.
  2. Theo Given lưu mới/cập nhật, chọn record, bấm lặp hoặc kích hoạt read/write/legacy fault bằng cơ chế được bàn giao.
  3. Đối chiếu ID, số record, nội dung, raw bytes và thời điểm success; bỏ thao tác nếu phải clear dữ liệu để test qua.
- **Điều kiện:** DEP-W4-ENV; native fixture DEP-W4-STORAGE; AC-083 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-078"></a>
### TC-W4-078 — Write fail giữ dữ liệu để retry

- **Truy vết:** [AC-078](../../../../docs/product/acceptance-criteria.md#ac-078); FR-023 / US-019 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-019](#fixture-us-019); áp đúng biến thể trong Given/When bên dưới.
- **Given:** write lưu bị lỗi.
- **When:** tôi thử lại.
- **Expected:** current/proposal hợp lệ và record cũ được giữ, retry theo đúng intent không nhân record hoặc ghi nhầm.
- **Bước chạy:**
  1. Ghi raw storage và current trước thao tác; nhận đúng fixture/trigger/reset an toàn.
  2. Theo Given lưu mới/cập nhật, chọn record, bấm lặp hoặc kích hoạt read/write/legacy fault bằng cơ chế được bàn giao.
  3. Đối chiếu ID, số record, nội dung, raw bytes và thời điểm success; bỏ thao tác nếu phải clear dữ liệu để test qua.
- **Điều kiện:** DEP-W4-ENV; native fixture DEP-W4-STORAGE; AC-083 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-079"></a>
### TC-W4-079 — Chọn đúng record để mở

- **Truy vết:** [AC-079](../../../../docs/product/acceptance-criteria.md#ac-079); FR-024 / US-019 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-019](#fixture-us-019); áp đúng biến thể trong Given/When bên dưới.
- **Given:** local có nhiều record hợp lệ.
- **When:** tôi chọn một record.
- **Expected:** Timeline và opened identity là snapshot record đó, không tự gọi AI để thay nội dung.
- **Bước chạy:**
  1. Ghi raw storage và current trước thao tác; nhận đúng fixture/trigger/reset an toàn.
  2. Theo Given lưu mới/cập nhật, chọn record, bấm lặp hoặc kích hoạt read/write/legacy fault bằng cơ chế được bàn giao.
  3. Đối chiếu ID, số record, nội dung, raw bytes và thời điểm success; bỏ thao tác nếu phải clear dữ liệu để test qua.
- **Điều kiện:** DEP-W4-ENV; native fixture DEP-W4-STORAGE; AC-083 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-080"></a>
### TC-W4-080 — Empty có đường vào Planner

- **Truy vết:** [AC-080](../../../../docs/product/acceptance-criteria.md#ac-080); FR-024 / US-019 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-019](#fixture-us-019); áp đúng biến thể trong Given/When bên dưới.
- **Given:** thiết bị chưa có record.
- **When:** tôi mở Chuyến đi.
- **Expected:** tôi thấy trạng thái rỗng và đường vào Planner, không có saved trip giả.
- **Bước chạy:**
  1. Ghi raw storage và current trước thao tác; nhận đúng fixture/trigger/reset an toàn.
  2. Theo Given lưu mới/cập nhật, chọn record, bấm lặp hoặc kích hoạt read/write/legacy fault bằng cơ chế được bàn giao.
  3. Đối chiếu ID, số record, nội dung, raw bytes và thời điểm success; bỏ thao tác nếu phải clear dữ liệu để test qua.
- **Điều kiện:** DEP-W4-ENV; native fixture DEP-W4-STORAGE; AC-083 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-081"></a>
### TC-W4-081 — Dữ liệu không tương thích được bảo toàn

- **Truy vết:** [AC-081](../../../../docs/product/acceptance-criteria.md#ac-081); FR-023, FR-024 / US-019 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-019](#fixture-us-019); áp đúng biến thể trong Given/When bên dưới.
- **Given:** record có malformed/unsupported schema gồm0.1 chưa hỗ trợ.
- **When:** tôi đọc/lưu.
- **Expected:** có thông báo lỗi phù hợp, data không bị tự migrate/xóa/overwrite để che lỗi, không hứa đọc được0.1.
- **Bước chạy:**
  1. Ghi raw storage và current trước thao tác; nhận đúng fixture/trigger/reset an toàn.
  2. Theo Given lưu mới/cập nhật, chọn record, bấm lặp hoặc kích hoạt read/write/legacy fault bằng cơ chế được bàn giao.
  3. Đối chiếu ID, số record, nội dung, raw bytes và thời điểm success; bỏ thao tác nếu phải clear dữ liệu để test qua.
- **Điều kiện:** DEP-W4-ENV; native fixture DEP-W4-STORAGE; AC-083 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-082"></a>
### TC-W4-082 — Concurrent save và race open không nhầm bản

- **Truy vết:** [AC-082](../../../../docs/product/acceptance-criteria.md#ac-082); FR-023, FR-024 / US-019 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-019](#fixture-us-019); áp đúng biến thể trong Given/When bên dưới.
- **Given:** có hai thao tác ghi hoặc mở record khác nhau theo intent hợp lệ.
- **When:** các tác vụ hoàn tất theo thứ tự khác nhau.
- **Expected:** record không bị mất do ghi đè queue và current không mở nhầm từ response đọc cũ.
- **Bước chạy:**
  1. Ghi raw storage và current trước thao tác; nhận đúng fixture/trigger/reset an toàn.
  2. Theo Given lưu mới/cập nhật, chọn record, bấm lặp hoặc kích hoạt read/write/legacy fault bằng cơ chế được bàn giao.
  3. Đối chiếu ID, số record, nội dung, raw bytes và thời điểm success; bỏ thao tác nếu phải clear dữ liệu để test qua.
- **Điều kiện:** DEP-W4-ENV; native fixture DEP-W4-STORAGE; AC-083 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-083"></a>
### TC-W4-083 — Phục hồi đọc danh sách bản lưu hỗn hợp

- **Truy vết:** [AC-083](../../../../docs/product/acceptance-criteria.md#ac-083); FR-024 / US-019 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-019](#fixture-us-019); áp đúng biến thể trong Given/When bên dưới.
- **Given:** mảng storage có bản schema0.2 hợp lệ và bản lỗi/không hỗ trợ hoặc ID trùng.
- **When:** người dùng mở danh sách hoặc thử đọc lại.
- **Expected:** hiển thị/mở các chuyến hợp lệ có ID duy nhất và thông báo số bản chưa đọc được, cho thử lại; giữ nguyên dữ liệu gốc, không xóa/migrate/chọn tùy tiện ID trùng. Khi còn bản lỗi/ID trùng chặn ghi cập nhật danh sách để không overwrite, giữ lịch hiện tại khi lưu thất bại. Nếu mọi bản đều lỗi vẫn thông báo lỗi, không nói chưa từng lưu. JSON hỏng/không phải mảng/storage lỗi thì read-error toàn danh sách và cho thử lại, không sửa dữ liệu.
- **Nguồn expected:** [PO-2026-12-08-01](../../../../docs/product/decision-log.md#po-2026-12-08-01), đã đồng bộ trong tài liệu AC.
- **Bước chạy:**
  1. Ghi raw storage và current trước thao tác; nhận đúng fixture/trigger/reset an toàn.
  2. Theo Given lưu mới/cập nhật, chọn record, bấm lặp hoặc kích hoạt read/write/legacy fault bằng cơ chế được bàn giao.
  3. Đối chiếu ID, số record, nội dung, raw bytes và thời điểm success; bỏ thao tác nếu phải clear dữ liệu để test qua.
- **Điều kiện:** DEP-W4-ENV; native fixture DEP-W4-STORAGE. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL theo PO-2026-12-08-01.

<a id="tc-w4-084"></a>
### TC-W4-084 — Cold-start offline đúng snapshot

- **Truy vết:** [AC-084](../../../../docs/product/acceptance-criteria.md#ac-084); FR-024, FR-025 / US-020 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-020](#fixture-us-020); áp đúng biến thể trong Given/When bên dưới.
- **Given:** một record đủ điều kiện đã lưu trên thiết bị.
- **When:** tôi tắt mạng, đóng app và mở lại record.
- **Expected:** snapshot đúng record/nội dung đọc được mà không cần provider hoặc đăng nhập.
- **Bước chạy:**
  1. Lưu record đủ điều kiện; ghi ID, nội dung và raw snapshot khi còn mạng.
  2. Tắt mạng, đóng tiến trình bằng cơ chế được bàn giao, mở lại app và chọn record; chạy thêm read-error/reconnect theo Given.
  3. Đối chiếu đúng record/nội dung và giới hạn freshness; không clear data/gỡ app, không dùng web offline thay native cold-start.
- **Điều kiện:** DEP-W4-ENV; DEP-W4-STORAGE. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-085"></a>
### TC-W4-085 — Offline không thành AI offline

- **Truy vết:** [AC-085](../../../../docs/product/acceptance-criteria.md#ac-085); FR-025 / US-020 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-020](#fixture-us-020); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đang đọc một lịch local khi mất mạng.
- **When:** tôi xem giới hạn tính năng.
- **Expected:** tôi biết dữ liệu đã lưu có giới hạn freshness và generation/refresh mạng chưa khả dụng, không hứa AI/routing offline.
- **Bước chạy:**
  1. Lưu record đủ điều kiện; ghi ID, nội dung và raw snapshot khi còn mạng.
  2. Tắt mạng, đóng tiến trình bằng cơ chế được bàn giao, mở lại app và chọn record; chạy thêm read-error/reconnect theo Given.
  3. Đối chiếu đúng record/nội dung và giới hạn freshness; không clear data/gỡ app, không dùng web offline thay native cold-start.
- **Điều kiện:** DEP-W4-ENV; DEP-W4-STORAGE. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-086"></a>
### TC-W4-086 — Read lỗi và reconnect không overwrite

- **Truy vết:** [AC-086](../../../../docs/product/acceptance-criteria.md#ac-086); FR-024, FR-025 / US-020 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-020](#fixture-us-020); áp đúng biến thể trong Given/When bên dưới.
- **Given:** offline read lỗi hoặc tôi kết nối lại mạng.
- **When:** app xử lý trạng thái.
- **Expected:** data local được giữ và không có AI tự ghi đè snapshot; tôi có thông báo/đường recovery phù hợp.
- **Bước chạy:**
  1. Lưu record đủ điều kiện; ghi ID, nội dung và raw snapshot khi còn mạng.
  2. Tắt mạng, đóng tiến trình bằng cơ chế được bàn giao, mở lại app và chọn record; chạy thêm read-error/reconnect theo Given.
  3. Đối chiếu đúng record/nội dung và giới hạn freshness; không clear data/gỡ app, không dùng web offline thay native cold-start.
- **Điều kiện:** DEP-W4-ENV; DEP-W4-STORAGE. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-087"></a>
### TC-W4-087 — Rename đúng title và record

- **Truy vết:** [AC-087](../../../../docs/product/acceptance-criteria.md#ac-087); FR-026 / US-021 / VI-4; Should.
- **Fixture/đầu vào:** [profile US-021](#fixture-us-021); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Should đủ điều kiện và title policy đã review.
- **When:** tôi đổi title một chuyến.
- **Expected:** chỉ title của record đích thay đổi sau write, activity names/POI/content và record khác không đổi.
- **Bước chạy:**
  1. Ghi title/content/activity/POI của hai record trước rename.
  2. Mở rename QA-A; lưu, hủy hoặc gây write-fail theo Given.
  3. Đối chiếu đúng title record đích và record khác; không tự truncate/normalize hoặc đặt max title.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-STORAGE; DEP-W4-CONTRACT; AC-089 expected đã chốt (PO-2026-12-13-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-088"></a>
### TC-W4-088 — Cancel hoặc write fail giữ title cũ

- **Truy vết:** [AC-088](../../../../docs/product/acceptance-criteria.md#ac-088); FR-026 / US-021 / VI-4; Should.
- **Fixture/đầu vào:** [profile US-021](#fixture-us-021); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi mở rename hoặc write rename bị lỗi.
- **When:** tôi hủy hoặc nhận lỗi.
- **Expected:** title cũ còn nguyên, input mới được giữ để sửa/thử lại theo contract, không tạo record mới.
- **Bước chạy:**
  1. Ghi title/content/activity/POI của hai record trước rename.
  2. Mở rename QA-A; lưu, hủy hoặc gây write-fail theo Given.
  3. Đối chiếu đúng title record đích và record khác; không tự truncate/normalize hoặc đặt max title.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-STORAGE; DEP-W4-CONTRACT; AC-089 expected đã chốt (PO-2026-12-13-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-089"></a>
### TC-W4-089 — Tên chuyến: bỏ khoảng trắng hai đầu, 1–80 ký tự, cho phép trùng

- **Truy vết:** [AC-089](../../../../docs/product/acceptance-criteria.md#ac-089); FR-026 / US-021 / VI-4; Should.
- **Fixture/đầu vào:** [profile US-021](#fixture-us-021); áp đúng biến thể trong Given/When bên dưới.
- **Given:** một chuyến đã lưu và tên mới có khoảng trắng hai đầu, rỗng sau khi bỏ khoảng trắng, dài đúng 1 hoặc 80 ký tự, dài 81 ký tự, hoặc trùng tên chuyến khác.
- **When:** tôi lưu tên mới.
- **Expected:** tên được bỏ khoảng trắng hai đầu; tên dài 1–80 ký tự được lưu, kể cả khi trùng tên chuyến khác; tên rỗng sau khi bỏ khoảng trắng hoặc dài hơn 80 ký tự không được lưu. Chỉ đổi bản lưu cục bộ, không đổi nội dung lịch trình.
- **Nguồn expected:** [PO-2026-12-13-01](../../../../docs/product/decision-log.md#po-2026-12-13-01--quản-lý-chuyến-đi-đã-lưu); `acceptance-criteria.md` còn ghi INCOMPLETE_EXPECTED, chờ M01 đồng bộ.
- **Bước chạy:**
  1. Ghi title/content/activity/POI của hai record trước rename.
  2. Lưu lần lượt từng biến thể trong Given; mỗi lượt chỉ đổi một record.
  3. Đối chiếu title đã lưu của record đích, record còn lại và nội dung lịch trình không đổi.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-STORAGE; DEP-W4-CONTRACT; rename chưa có trên `main` (theo M06, #40) nên BLOCKED tới build có chức năng. Cách đếm ký tự có dấu tổ hợp/emoji chưa ghi trong record PO: ghi actual, không tự chốt. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: expected theo PO-2026-12-13-01, tài liệu AC chưa đồng bộ.

<a id="tc-w4-090"></a>
### TC-W4-090 — Delete một chuyến sau xác nhận

- **Truy vết:** [AC-090](../../../../docs/product/acceptance-criteria.md#ac-090); FR-027 / US-022 / VI-4; Should.
- **Fixture/đầu vào:** [profile US-022](#fixture-us-022); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Should đủ điều kiện và chọn record không vướng active-current policy còn mở.
- **When:** tôi xác nhận xóa.
- **Expected:** chỉ record đã chọn bị xóa sau tác vụ thành công, record khác giữ nguyên.
- **Bước chạy:**
  1. Ghi raw hai record và current trước delete.
  2. Chọn đúng record, mở xác nhận xóa rồi confirm/cancel hoặc trigger lỗi theo Given.
  3. Đối chiếu chỉ record đích đổi sau thành công; trường hợp active-target chưa chốt giữ NOT RUN.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-STORAGE; DEP-W4-CONTRACT; AC-092 expected đã chốt (PO-2026-12-13-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-091"></a>
### TC-W4-091 — Cancel hoặc delete fail không mất record

- **Truy vết:** [AC-091](../../../../docs/product/acceptance-criteria.md#ac-091); FR-027 / US-022 / VI-4; Should.
- **Fixture/đầu vào:** [profile US-022](#fixture-us-022); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi đang xác nhận xóa hoặc thao tác delete lỗi.
- **When:** tôi hủy hoặc nhận lỗi.
- **Expected:** record không bị mất, không clear-all và có đường thử lại khi phù hợp.
- **Bước chạy:**
  1. Ghi raw hai record và current trước delete.
  2. Chọn đúng record, mở xác nhận xóa rồi confirm/cancel hoặc trigger lỗi theo Given.
  3. Đối chiếu chỉ record đích đổi sau thành công; trường hợp active-target chưa chốt giữ NOT RUN.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-STORAGE; DEP-W4-CONTRACT; AC-092 expected đã chốt (PO-2026-12-13-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-092"></a>
### TC-W4-092 — Xóa chuyến: chặn chuyến đang mở, chuyến khác cần xác nhận

- **Truy vết:** [AC-092](../../../../docs/product/acceptance-criteria.md#ac-092); FR-027 / US-022 / VI-4; Should.
- **Fixture/đầu vào:** [profile US-022](#fixture-us-022); áp đúng biến thể trong Given/When bên dưới.
- **Given:** có hai chuyến đã lưu, một chuyến đang được mở.
- **When:** tôi chọn xóa chuyến đang mở; hoặc chọn xóa chuyến còn lại rồi xác nhận hoặc hủy.
- **Expected:** chuyến đang mở không bị xóa; chuyến khác chỉ bị xóa sau khi tôi xác nhận, hủy thì giữ nguyên. Chỉ áp dụng cho bản lưu cục bộ, không đổi nội dung chuyến còn lại.
- **Nguồn expected:** [PO-2026-12-13-01](../../../../docs/product/decision-log.md#po-2026-12-13-01--quản-lý-chuyến-đi-đã-lưu); `acceptance-criteria.md` còn ghi INCOMPLETE_EXPECTED, chờ M01 đồng bộ.
- **Bước chạy:**
  1. Ghi raw hai record và chuyến đang mở trước thao tác.
  2. Thử xóa chuyến đang mở; với chuyến còn lại, mở xác nhận rồi hủy, sau đó xóa và xác nhận.
  3. Đối chiếu chỉ record đích bị xóa sau khi xác nhận; chuyến đang mở và nội dung record khác không đổi.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-STORAGE; DEP-W4-CONTRACT; delete chưa có trên `main` (theo M06, #40) nên BLOCKED tới build có chức năng. Cách chặn (ẩn nút hay báo lỗi) chưa ghi trong record PO: ghi actual. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: expected theo PO-2026-12-13-01, tài liệu AC chưa đồng bộ.

<a id="tc-w4-093"></a>
### TC-W4-093 — Home CTA vào đúng tác vụ

- **Truy vết:** [AC-093](../../../../docs/product/acceptance-criteria.md#ac-093); FR-028 / US-023 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-023](#fixture-us-023); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Home hiện có được dùng hoặc nâng cấp Could được xác nhận.
- **When:** tôi chọn Planner/Explore/Trips.
- **Expected:** tôi đến đúng đường vào theo IA, không có itinerary được tự tạo chỉ vì bấm CTA.
- **Bước chạy:**
  1. Mở Home và ghi nhãn năng lực môi trường.
  2. Chọn từng CTA trong Given, quay lại Home giữa các lượt.
  3. Kiểm route đích và current/record không tự được tạo hoặc thay; lưu giới hạn DS2.1 nếu build legacy.
- **Điều kiện:** DEP-W4-ENV; phần Could mới DEP-W4-SCOPE; visual DS3 DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-094"></a>
### TC-W4-094 — Claim đúng môi trường

- **Truy vết:** [AC-094](../../../../docs/product/acceptance-criteria.md#ac-094); FR-028 / US-023 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-023](#fixture-us-023); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Home giới thiệu môi trường mock hoặc real AI theo evidence.
- **When:** tôi đọc mô tả và điều hướng.
- **Expected:** nhãn năng lực đúng môi trường, không dashboard service/review live mới hoặc claim verified từ ảnh.
- **Bước chạy:**
  1. Mở Home và ghi nhãn năng lực môi trường.
  2. Chọn từng CTA trong Given, quay lại Home giữa các lượt.
  3. Kiểm route đích và current/record không tự được tạo hoặc thay; lưu giới hạn DS2.1 nếu build legacy.
- **Điều kiện:** DEP-W4-ENV; phần Could mới DEP-W4-SCOPE; visual DS3 DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-095"></a>
### TC-W4-095 — Link map đúng POI nguồn

- **Truy vết:** [AC-095](../../../../docs/product/acceptance-criteria.md#ac-095); FR-029 / US-024 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-024](#fixture-us-024); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Could được PO nhận và có tọa độ POI được kiểm.
- **When:** tôi chọn mở map ngoài.
- **Expected:** công cụ ngoài nhận đúng địa điểm/tọa độ nguồn, không được coi là map nhúng hoặc route validation.
- **Bước chạy:**
  1. Ghi itinerary/current và POI mục tiêu có tọa độ nguồn.
  2. Chọn map link theo Given, kiểm địa điểm handler nhận hoặc lỗi mở.
  3. Quay lại app và đối chiếu dữ liệu còn nguyên; không kết luận ETA/route verified từ việc mở map.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-096"></a>
### TC-W4-096 — Không mở được vẫn giữ lịch

- **Truy vết:** [AC-096](../../../../docs/product/acceptance-criteria.md#ac-096); FR-029 / US-024 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-024](#fixture-us-024); áp đúng biến thể trong Given/When bên dưới.
- **Given:** không có handler hoặc link map lỗi.
- **When:** tôi mở map.
- **Expected:** tôi thấy lỗi phù hợp và lịch/current còn nguyên, không tự bật dịch vụ trả phí.
- **Bước chạy:**
  1. Ghi itinerary/current và POI mục tiêu có tọa độ nguồn.
  2. Chọn map link theo Given, kiểm địa điểm handler nhận hoặc lỗi mở.
  3. Quay lại app và đối chiếu dữ liệu còn nguyên; không kết luận ETA/route verified từ việc mở map.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-097"></a>
### TC-W4-097 — Tọa độ unknown không đoán

- **Truy vết:** [AC-097](../../../../docs/product/acceptance-criteria.md#ac-097); FR-029 / US-024 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-024](#fixture-us-024); áp đúng biến thể trong Given/When bên dưới.
- **Given:** POI thiếu tọa độ đủ căn cứ.
- **When:** tôi yêu cầu map link.
- **Expected:** không tạo tọa độ giả hoặc khẳng định đã kiểm ETA, giới hạn dữ liệu được nêu.
- **Bước chạy:**
  1. Ghi itinerary/current và POI mục tiêu có tọa độ nguồn.
  2. Chọn map link theo Given, kiểm địa điểm handler nhận hoặc lỗi mở.
  3. Quay lại app và đối chiếu dữ liệu còn nguyên; không kết luận ETA/route verified từ việc mở map.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT; DEP-W4-ENV. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-098"></a>
### TC-W4-098 — Guest đọc thông tin dữ liệu

- **Truy vết:** [AC-098](../../../../docs/product/acceptance-criteria.md#ac-098); FR-030 / US-025 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-025](#fixture-us-025); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi chưa đăng nhập.
- **When:** tôi mở Cá nhân/privacy/credits.
- **Expected:** tôi đọc được thông tin guest/local/nguồn sử dụng mà không bị ép auth hoặc cloud sync.
- **Bước chạy:**
  1. Ở guest, mở các màn thông tin trong Given.
  2. Đọc disclosure và đối chiếu với dataflow/payload/log/retention evidence được owner bàn giao.
  3. Kiểm không bị ép auth/cloud và không claim mọi dữ liệu chỉ local khi có backend/provider.
- **Điều kiện:** DEP-W4-ENV; real AI privacy DEP-W4-API-AI; AC-100 expected đã chốt (PO-2026-12-13-02). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-099"></a>
### TC-W4-099 — Privacy copy khớp data flow

- **Truy vết:** [AC-099](../../../../docs/product/acceptance-criteria.md#ac-099); FR-030 / US-025 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-025](#fixture-us-025); áp đúng biến thể trong Given/When bên dưới.
- **Given:** release gửi payload tối thiểu tới backend/provider.
- **When:** tôi đọc thông tin privacy.
- **Expected:** không có tuyên bố mọi dữ liệu chỉ local; retention chi tiết chưa xác minh không bị tự ghi thành policy đã có.
- **Bước chạy:**
  1. Ở guest, mở các màn thông tin trong Given.
  2. Đọc disclosure và đối chiếu với dataflow/payload/log/retention evidence được owner bàn giao.
  3. Kiểm không bị ép auth/cloud và không claim mọi dữ liệu chỉ local khi có backend/provider.
- **Điều kiện:** DEP-W4-ENV; real AI privacy DEP-W4-API-AI; AC-100 expected đã chốt (PO-2026-12-13-02). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-100"></a>
### TC-W4-100 — Lưu trữ bản lưu và log tối thiểu

- **Truy vết:** [AC-100](../../../../docs/product/acceptance-criteria.md#ac-100); FR-030 / US-025 / VI-4; Could.
- **Fixture/đầu vào:** [profile US-025](#fixture-us-025); áp đúng biến thể trong Given/When bên dưới.
- **Given:** chuyến đã lưu trên thiết bị; release dùng backend/provider.
- **When:** tôi mở lại app nhiều lần và xem phần công bố dữ liệu.
- **Expected:** bản lưu trên thiết bị được giữ đến khi tôi xóa chuyến hoặc xóa dữ liệu app; chỉ giữ log kỹ thuật tối thiểu; chính sách của bên thứ ba được công bố riêng.
- **Nguồn expected:** [PO-2026-12-13-02](../../../../docs/product/decision-log.md#po-2026-12-13-02--độ-phù-hợp-lưu-trữ-và-chuyển-điểm); `acceptance-criteria.md` còn ghi INCOMPLETE_EXPECTED, chờ M01 đồng bộ.
- **Bước chạy:**
  1. Ở guest, lưu một chuyến và ghi raw record.
  2. Đóng/mở app nhiều lần, kiểm record còn nguyên; đọc phần công bố dữ liệu.
  3. Đối chiếu log/dataflow do owner bàn giao với yêu cầu log tối thiểu và chính sách bên thứ ba.
- **Điều kiện:** DEP-W4-ENV; real AI privacy DEP-W4-API-AI. Danh mục "log kỹ thuật tối thiểu" và tài liệu chính sách bên thứ ba cần owner bàn giao (M09/M01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: expected theo PO-2026-12-13-02, tài liệu AC chưa đồng bộ.

<a id="tc-w4-101"></a>
### TC-W4-101 — Hướng dẫn khớp luồng thực

- **Truy vết:** [AC-101](../../../../docs/product/acceptance-criteria.md#ac-101); FR-031 / US-026 / VI-4; Should.
- **Fixture/đầu vào:** [profile US-026](#fixture-us-026); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Should Help được triển khai.
- **When:** tôi đọc hướng dẫn lập/sửa/lưu và unknown/offline.
- **Expected:** hướng dẫn phân biệt input budget/estimate, AI/nguồn, ảnh/giá/giờ và recovery đúng flow, không chatbot/live support mới.
- **Bước chạy:**
  1. Đọc hướng dẫn lập/sửa/lưu tương ứng build được bàn giao.
  2. Kích hoạt core error/unknown/offline theo Given và thử đường recovery tại màn lỗi.
  3. Đối chiếu hướng dẫn với hành vi thực; core vẫn giữ dữ liệu an toàn dù Help enhancement chưa làm.
- **Điều kiện:** DEP-W4-ENV; nội dung mới DEP-W4-CONTRACT; enhancement DEP-W4-SCOPE. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-102"></a>
### TC-W4-102 — Core recovery không chờ Help

- **Truy vết:** [AC-102](../../../../docs/product/acceptance-criteria.md#ac-102); FR-031 / US-026 / VI-4; Should.
- **Fixture/đầu vào:** [profile US-026](#fixture-us-026); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Help nâng cấp chưa được chọn trong Should.
- **When:** tôi gặp lỗi trong core.
- **Expected:** thông báo và đường recovery core vẫn có; không yêu cầu hoàn thiện Help trước để giữ dữ liệu an toàn.
- **Bước chạy:**
  1. Đọc hướng dẫn lập/sửa/lưu tương ứng build được bàn giao.
  2. Kích hoạt core error/unknown/offline theo Given và thử đường recovery tại màn lỗi.
  3. Đối chiếu hướng dẫn với hành vi thực; core vẫn giữ dữ liệu an toàn dù Help enhancement chưa làm.
- **Điều kiện:** DEP-W4-ENV; nội dung mới DEP-W4-CONTRACT; enhancement DEP-W4-SCOPE. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-103"></a>
### TC-W4-103 — Heuristic giữ constraints

- **Truy vết:** [AC-103](../../../../docs/product/acceptance-criteria.md#ac-103); FR-010 / US-027 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-027](#fixture-us-027); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Should đủ dữ liệu và có constraints tường minh.
- **When:** tôi yêu cầu lịch được sắp theo thời gian/ngân sách/mode nếu có.
- **Expected:** output kiểm độc lập giữ constraints, không claim optimum toàn cục.
- **Bước chạy:**
  1. Ghi nguyên input budget/ngày/vùng/mode và dataset version.
  2. Yêu cầu lịch với fixture của Given qua backend đã bàn giao.
  3. Kiểm độc lập constraints, coverage và abstain; không tự nới input hoặc claim optimum.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-104"></a>
### TC-W4-104 — Không có nghiệm không nới yêu cầu

- **Truy vết:** [AC-104](../../../../docs/product/acceptance-criteria.md#ac-104); FR-010 / US-027 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-027](#fixture-us-027); áp đúng biến thể trong Given/When bên dưới.
- **Given:** không thể sắp lịch đạt constraints trong catalog.
- **When:** AI đề xuất kết quả.
- **Expected:** không tự đổi budget/ngày/vùng hoặc bịa POI để có success, tôi được giữ input để điều chỉnh tường minh.
- **Bước chạy:**
  1. Ghi nguyên input budget/ngày/vùng/mode và dataset version.
  2. Yêu cầu lịch với fixture của Given qua backend đã bàn giao.
  3. Kiểm độc lập constraints, coverage và abstain; không tự nới input hoặc claim optimum.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-105"></a>
### TC-W4-105 — Thiếu mode không tạo ETA ngầm

- **Truy vết:** [AC-105](../../../../docs/product/acceptance-criteria.md#ac-105); FR-010 / US-027 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-027](#fixture-us-027); áp đúng biến thể trong Given/When bên dưới.
- **Given:** tôi không chọn mode hoặc thiếu chặng nguồn.
- **When:** lịch được trình bày.
- **Expected:** coverage nói phần chưa kiểm, không full-feasibility claim hoặc mode/ETA mặc định.
- **Bước chạy:**
  1. Ghi nguyên input budget/ngày/vùng/mode và dataset version.
  2. Yêu cầu lịch với fixture của Given qua backend đã bàn giao.
  3. Kiểm độc lập constraints, coverage và abstain; không tự nới input hoặc claim optimum.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-API-AI; DEP-W4-CONTRACT. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-106"></a>
### TC-W4-106 — Kiểm chặng theo mode có nguồn

- **Truy vết:** [AC-106](../../../../docs/product/acceptance-criteria.md#ac-106); FR-011 / US-028 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-028](#fixture-us-028); áp đúng biến thể trong Given/When bên dưới.
- **Given:** Should FEAT-19 đủ dữ liệu, mode được chọn và interval contract đã review.
- **When:** thời gian giữa hai hoạt động được kiểm.
- **Expected:** kết quả đối chiếu đúng chặng/mode/nguồn, không lấy link map hoặc khoảng cách/vận tốc ngầm làm ETA verified.
- **Bước chạy:**
  1. Nhận source/version/mode/interval contract và expected từng chặng.
  2. Chạy travel check với fixture trong Given rồi mở Timeline/review.
  3. Đối chiếu claim với nguồn; ghi thiếu coverage, không suy ETA/buffer/severity hoặc tự thêm required input.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT; AC-109 expected đã chốt (PO-2026-12-13-02). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-107"></a>
### TC-W4-107 — Thiếu chặng hoặc mode không full claim

- **Truy vết:** [AC-107](../../../../docs/product/acceptance-criteria.md#ac-107); FR-011 / US-028 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-028](#fixture-us-028); áp đúng biến thể trong Given/When bên dưới.
- **Given:** thiếu data chặng hoặc mode tường minh.
- **When:** lịch được đánh giá.
- **Expected:** người dùng thấy phạm vi chưa kiểm và không có claim kiểm khả thi đầy đủ; không đổi năm required input.
- **Bước chạy:**
  1. Nhận source/version/mode/interval contract và expected từng chặng.
  2. Chạy travel check với fixture trong Given rồi mở Timeline/review.
  3. Đối chiếu claim với nguồn; ghi thiếu coverage, không suy ETA/buffer/severity hoặc tự thêm required input.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT; AC-109 expected đã chốt (PO-2026-12-13-02). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-108"></a>
### TC-W4-108 — Khoảng chuyển điểm không đủ

- **Truy vết:** [AC-108](../../../../docs/product/acceptance-criteria.md#ac-108); FR-011 / US-028 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-028](#fixture-us-028); áp đúng biến thể trong Given/When bên dưới.
- **Given:** nguồn chặng áp dụng cho case cho thấy khoảng chuyển không đủ.
- **When:** kết quả được hiển thị.
- **Expected:** không có claim chặng đủ/khả thi đầy đủ; severity/code/status cụ thể theo contract còn review, không tự thêm hard/soft taxonomy.
- **Bước chạy:**
  1. Nhận source/version/mode/interval contract và expected từng chặng.
  2. Chạy travel check với fixture trong Given rồi mở Timeline/review.
  3. Đối chiếu claim với nguồn; ghi thiếu coverage, không suy ETA/buffer/severity hoặc tự thêm required input.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT; AC-109 expected đã chốt (PO-2026-12-13-02). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-109"></a>
### TC-W4-109 — Dự phòng 10 phút mỗi chặng

- **Truy vết:** [AC-109](../../../../docs/product/acceptance-criteria.md#ac-109); FR-011 / US-028 / VI-3; Should.
- **Fixture/đầu vào:** [profile US-028](#fixture-us-028); áp đúng biến thể trong Given/When bên dưới.
- **Given:** hai hoạt động liên tiếp có chặng di chuyển với nguồn ước tính và phương tiện.
- **When:** travel check chạy cho chặng đó, gồm biến thể đủ đúng biên, thiếu, thiếu nguồn và sai phương tiện.
- **Expected:** chặng đạt khi khoảng giữa hai hoạt động đủ thời gian di chuyển cộng 10 phút dự phòng, đủ đúng biên vẫn đạt; thiếu thì cảnh báo. Thiếu nguồn hoặc sai phương tiện thì kết quả chưa xác định. Các chặn an toàn giữ nguyên.
- **Nguồn expected:** [PO-2026-12-13-02](../../../../docs/product/decision-log.md#po-2026-12-13-02--độ-phù-hợp-lưu-trữ-và-chuyển-điểm); `acceptance-criteria.md` còn ghi INCOMPLETE_EXPECTED, chờ M01 đồng bộ.
- **Bước chạy:**
  1. Nhận source/version/mode/interval và thời gian di chuyển từng chặng.
  2. Chạy travel check với từng biến thể trong When rồi mở Timeline/review.
  3. Đối chiếu đạt/cảnh báo/chưa xác định với khoảng thời gian; không tự suy ETA khi thiếu nguồn.
- **Điều kiện:** DEP-W4-SCOPE; DEP-W4-DATA; DEP-W4-CONTRACT. Theo M09 (#43) `travelEstimate` hiện là `null` nên nhánh có nguồn đang BLOCKED. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: expected theo PO-2026-12-13-02, tài liệu AC chưa đồng bộ.

<a id="tc-w4-110"></a>
### TC-W4-110 — Chưa kiểm hoặc đang kiểm vẫn chặn Confirm

- **Truy vết:** [AC-110](../../../../docs/product/acceptance-criteria.md#ac-110); FR-018 / US-015 / VI-2; Must.
- **Fixture/đầu vào:** [profile US-015](#fixture-us-015); áp đúng biến thể trong Given/When bên dưới.
- **Given:** draft chưa được kiểm hoặc check còn đang chạy.
- **When:** tôi bấm Confirm hoặc gọi apply boundary.
- **Expected:** current không đổi và Confirm bị chặn; checking được thể hiện đúng trạng thái, không nhận ready/success trước khi có kết quả hiện hành.
- **Bước chạy:**
  1. Tạo draft từ snapshot current và áp biến thể thời gian/dữ liệu của Given.
  2. Bấm Check; với stale case, đổi draft hoặc tạo check mới trước khi response cũ về bằng harness có sẵn.
  3. Thử Confirm và đối chiếu target/revision, conflict/unknown cùng current; không apply khi check chưa đủ điều kiện.
- **Điều kiện:** DEP-W4-ENV; opening/check mới DEP-W4-DATA và DEP-W4-CONTRACT; AC-065 expected đã chốt (PO-2026-12-08-01). Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="tc-w4-111"></a>
### TC-W4-111 — Form dùng minimum và focus theo DS2.1

- **Truy vết:** [AC-111](../../../../docs/product/acceptance-criteria.md#ac-111); FR-005 / US-005 / VI-1; Must.
- **Fixture/đầu vào:** [profile US-005](#fixture-us-005); áp đúng biến thể trong Given/When bên dưới.
- **Given:** thiết bị/viewport kiểm thử được xác nhận và form dùng DS2.1.
- **When:** tôi nhập/sửa lỗi với keyboard hoặc nội dung chữ lớn theo matrix kiểm thử.
- **Expected:** control áp dụng đáp ứng minimum48 theo DS, focus/nhãn/lỗi/CTA thiết yếu không bị clipping hoặc che bởi keyboard/safe area; không coi kích thước canvas là kết quả native PASS.
- **Bước chạy:**
  1. Mở Planner; điền form mẫu, giữ optional trống; ghi trạng thái current và số lần gửi.
  2. Áp biến thể trong Given/When của case, sửa một trường mỗi lượt; thử gửi.
  3. Kiểm request, dữ liệu form, nhãn lỗi/focus; case accessibility cần runtime và ghi setting.
- **Điều kiện:** DEP-W4-ENV; AC-018 expected đã chốt (PO-2026-12-08-01); DS3 visual cần DEP-W4-DS3-UI. Chỉ blocker của nhánh được chạy mới áp dụng.
- **Actual / evidence / kết quả:** chưa chạy / chưa có / **NOT RUN**; Spec: SPECIFIED_LOGICAL.

<a id="logic-variants"></a>
## Các biến thể logic có thể chạy độc lập

Các case TC-W4-001–111 ở trên là case nghiệm thu ứng dụng. Sáu test logic con của TC-W4-014 dưới đây chạy trực tiếp bằng Node, không cần Expo/backend. Mỗi test kiểm hai dữ liệu: chuỗi rỗng và chuỗi chỉ có khoảng trắng. Budget là một required nghiệp vụ gồm amount và basis nên có sáu trường biểu diễn được kiểm riêng.

- **Truy vết:** FR-005 / US-005 / AC-014 / VI-1; nguồn expected là lỗi đúng trường và giữ input; chưa kiểm request network, text/focus hoặc DOM/native UI.
- **Dữ liệu control:** region Đà Nẵng–Hội An, startDate 2026-12-03, numberOfDays "2", travelerCount "3", budgetAmount "1000000", budgetBasis "group"; context todayAtDestination=2026-12-03 được inject cố định trong unit test, không phụ thuộc đồng hồ thật.
- **Điều kiện:** Node theo manifest; source validator tại baseline; không cần dependency mobile. Không thay app source/contract.
- **Bước:** (1) xác nhận control hợp lệ; (2) thay đúng một trường bằng "" hoặc "   "; (3) gọi validateTripInput; (4) kiểm ready=false, chỉ trường đó có lỗi và input object trước–sau không đổi.
- **Expected:** không nhận là ready, không gán lỗi giả cho trường hợp lệ khác, không mutate input object. Đây là subset logic của AC-014, không phải full UI acceptance.
- **Thực hiện:** [execution W4-20261203-001](../executions/W4-20261203-001.md#logic-results), [actual có input/expected/actual](../evidence/W4-20261203-001/logic-case-results.json), [raw suite](../evidence/W4-20261203-001/node-after.json).

| Case logic | Field bị thay riêng | Biến thể | Actual | Kết quả logic |
| --- | --- | --- | --- | --- |
| TC-W4-014-L01-empty | region | "" | ready=false; invalidFields=[region]; code=required; input unchanged=true | PASS |
| TC-W4-014-L01-blank | region | "   " | ready=false; invalidFields=[region]; code=required; input unchanged=true | PASS |
| TC-W4-014-L02-empty | startDate | "" | ready=false; invalidFields=[startDate]; code=required; input unchanged=true | PASS |
| TC-W4-014-L02-blank | startDate | "   " | ready=false; invalidFields=[startDate]; code=required; input unchanged=true | PASS |
| TC-W4-014-L03-empty | numberOfDays | "" | ready=false; invalidFields=[numberOfDays]; code=required; input unchanged=true | PASS |
| TC-W4-014-L03-blank | numberOfDays | "   " | ready=false; invalidFields=[numberOfDays]; code=required; input unchanged=true | PASS |
| TC-W4-014-L04-empty | travelerCount | "" | ready=false; invalidFields=[travelerCount]; code=required; input unchanged=true | PASS |
| TC-W4-014-L04-blank | travelerCount | "   " | ready=false; invalidFields=[travelerCount]; code=required; input unchanged=true | PASS |
| TC-W4-014-L05-empty | budgetAmount | "" | ready=false; invalidFields=[budgetAmount]; code=required; input unchanged=true | PASS |
| TC-W4-014-L05-blank | budgetAmount | "   " | ready=false; invalidFields=[budgetAmount]; code=required; input unchanged=true | PASS |
| TC-W4-014-L06-empty | budgetBasis | "" | ready=false; invalidFields=[budgetBasis]; code=required; input unchanged=true | PASS |
| TC-W4-014-L06-blank | budgetBasis | "   " | ready=false; invalidFields=[budgetBasis]; code=invalid-basis; input unchanged=true | PASS |

Lệnh để chạy lại riêng từ apps/mobile:

```powershell
node --experimental-strip-types --test tests/integration/week4RequiredFields.test.mjs
```

File test: [week4RequiredFields.test.mjs](../../../../apps/mobile/tests/integration/week4RequiredFields.test.mjs). Kết quả chỉ cập nhật cho các biến thể logic đã chạy. TC-W4-014 tích hợp vẫn NOT RUN cho đến khi kiểm trên ứng dụng; 9 AC incomplete không đổi.

<a id="cross-module-logic-variants"></a>
## Regression cross-module bổ sung — W4-20261203-004

Hai case dưới kiểm invariant còn thiếu sau lượt audit trước. Chúng chạy qua reducer/gate và storage adapter hiện có; không chứng minh real network, native AsyncStorage hoặc toàn bộ AC.

<a id="tc-w4-064-l01"></a>
### TC-W4-064-L01 — Check muộn của draft cũ không xác nhận draft mới

- **Truy vết:** FR-018 / US-015 / AC-064; liên quan AC-073/110; VI-2.
- **Given:** current A; draft A bị bỏ; draft B mới có cùng revision number nhưng `draftId` khác.
- **When:** check hợp lệ của B được đưa vào state trước kết quả check muộn của A; sau đó thử Confirm.
- **Expected:** gate chặn `BLOCKED_WRONG_DRAFT`, giữ current và draft B; chỉ check lại chính B mới cho phép apply.
- **Bước:** (1) Tạo/check draft A. (2) Discard. (3) Tạo draft B với cùng revision. (4) Gửi check B rồi kết quả cũ A. (5) Thử Confirm; kiểm current/draft. (6) Gửi check đúng B và xác nhận kết quả mong đợi.
- **Actual:** `BLOCKED_WRONG_DRAFT`; current A được giữ; B chỉ apply sau check đúng. **PASS — Node mock integration.**
- **Evidence:** [test source](../../../../apps/mobile/tests/integration/week4RemainingContracts.test.mjs), [raw diagnostics](../evidence/W4-20261203-004/regression-node.stdout.log), [execution](../executions/W4-20261203-004.md).
- **Giới hạn:** Không có response mạng thực đến trễ và không kiểm contract explicit acknowledgment mới.

<a id="tc-w4-077-l01"></a>
### TC-W4-077-L01 — Confirm không ghi storage trước manual Save

- **Truy vết:** FR-023/024 / US-019 / AC-056/066/077/079 subset; VI-1/2.
- **Given:** memory adapter có hai record `manual-a`/`manual-b`; mở A để sửa activity.
- **When:** confirm nháp; so raw stored JSON/write count trước khi gọi manual Save; sau đó Save A.
- **Expected:** current chỉ đổi ở Confirm; storage bytes/writes không đổi cho tới manual Save; Save update A cùng ID và giữ B.
- **Bước:** (1) Ghi snapshot hai record và write count. (2) Sửa activity, Check, Confirm. (3) So current/storage/write count. (4) Bấm Save qua adapter. (5) So ID/count, A và sibling B.
- **Actual:** trước Save raw bytes giữ nguyên, write count 2; sau Save count 3, vẫn đúng hai ID, B không đổi. **PASS — Node mock integration + memory adapter.**
- **Evidence:** [test source](../../../../apps/mobile/tests/integration/week4RemainingContracts.test.mjs), [raw diagnostics](../evidence/W4-20261203-004/regression-node.stdout.log), [execution](../executions/W4-20261203-004.md).
- **Giới hạn:** Không phải native storage/UI intent observer/offline/lifecycle. Native AC-077 vẫn chỉ PARTIAL.
