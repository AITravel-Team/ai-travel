---
status: draft
version: "0.1"
updated: 2026-11-19
task: W2-10
owner: M10
method: deliver-acceptance-criteria
source_commit: fe24f9baa7d534b6e63c4cc5c676f2782410d6cc
review_status: pending
---

# W2-10 — Báo cáo chuẩn bị kiểm thử

M10 đã chuẩn bị 16 test case, tách thành 30 biến thể, kèm danh sách dữ liệu cần nhận và câu hỏi cần chốt. **Chưa chạy kiểm thử ứng dụng.** Báo cáo này đi cùng [Test Plan v0.2](w2-10-qa-usability.md#qa), phục vụ task [W2-10](../../planning/week-02-plan.md#backlog).

Căn cứ: [D03/D04/D06/D08/D09–D13](../../product/decision-log.md); D01/D02/D07 xác định người dùng, khu vực và giới hạn offline. [Screen/Mock Contracts v0.1](../../design/design-system.md#screens) đang ở trạng thái draft; [OQ-01–04 và OQ-07](../../research/open-questions.md) chưa có quyết định.

Tra cứu: [Việc đã làm](#delivery) · [Test case](#case-review) · [Câu hỏi PO](#questions) · [Dữ liệu kiểm thử](#fixtures) · [Nội dung bàn giao](#handoff) · [Môi trường](#environment) · [Usability](#usability) · [Mục cần review](#review).

Ngày cập nhật: 19/11/2026, múi giờ Asia/Bangkok. Môi trường dự kiến: **Android emulator trên máy hiện tại**, theo lựa chọn của người phụ trách M10. Phạm vi nền tảng sản phẩm giữ theo quyết định đã duyệt. Tài liệu được soạn với hỗ trợ của Codex; đang chờ M01/M02/M03/M08/M09 review.

<a id="delivery"></a>

## 1. Việc đã làm và phần còn chờ

| STT | Việc đã làm | Kết quả | Phần còn chờ |
| --- | --- | --- | --- |
| 1 | Đối chiếu 16 case với Dxx và contracts | Tách hành vi đã duyệt khỏi phần còn chờ quyết định | Review chuyên môn từ M08/M09 và các bên liên quan |
| 2 | Tách các trường hợp cần chạy riêng | 30 biến thể; 15 yêu cầu dữ liệu/cách kích hoạt, có đối chiếu với case | M02/M09 bàn giao fixture và cách chạy từng nhánh |
| 3 | Tổng hợp câu hỏi cho PO | 10 câu hỏi, có nguồn OQ và case bị ảnh hưởng | M01 chốt; M03/M09 cập nhật đặc tả theo phân công |
| 4 | Soạn nội dung nhờ review và bàn giao | Bản nháp cho M01, M02, M03/M08 và M09 | Chưa gửi, chưa có phản hồi |
| 5 | Kiểm tra công cụ trên máy | Liệt kê được AVD; ADB báo lỗi; checkout thiếu dependencies | M09 kiểm tra môi trường và bàn giao build nghiệp vụ |
| 6 | Chuẩn bị buổi thử usability và cách ghi kết quả | Kịch bản, phiếu quan sát, mẫu môi trường và thứ tự test/retest | Người thử, build, fixture và quy tắc xử lý đã được chốt |

**Tình trạng kiểm thử:** 16 case và 30 biến thể đều `NOT RUN`. Chưa có buổi thử usability, lỗi ứng dụng được ghi nhận qua chạy thử hoặc lần retest. Mục 6 chỉ ghi kết quả kiểm tra công cụ. Phần chạy test và báo cáo kết quả D6/D7 của W2-10 còn chờ đầu vào.

<a id="case-review"></a>

## 2. Rà soát test case

Đã đối chiếu [16 case Given/When/Then](w2-10-qa-usability.md#test-cases) với [Decision Log](../../product/decision-log.md), [Screen Contracts](../../design/design-system.md#screens) và [Mock Schema](../../design/design-system.md#mock). Bảng dưới tách phần đã có căn cứ để kiểm tra và phần cần làm rõ. M08/M09 chưa review bảng này. Mã biến thể dùng để theo dõi lần chạy; dữ liệu cho các biến thể chưa được bàn giao.

| Case | Hành vi đã duyệt, có thể kiểm tra khi có UI | Expected/đầu vào còn chờ | Biến thể cần ghi riêng |
| --- | --- | --- | --- |
| [QA-W2-01.1](w2-10-qa-usability.md#case-qa-w2-01-1) | D03/D10: sinh và xem timeline; D04: không bắt buộc đăng nhập | Fixture hợp lệ và quy tắc đầu vào OQ-01/02 | HAPPY_PATH |
| [QA-W2-01.2](w2-10-qa-usability.md#case-qa-w2-01-2) | D11: năm trường bắt buộc | Cách báo lỗi/hỏi lại, giữ input theo OQ-02 | MISSING_REGION, MISSING_DATE, MISSING_DAYS, MISSING_TRAVELERS, MISSING_BUDGET |
| [QA-W2-01.3](w2-10-qa-usability.md#case-qa-w2-01-3) | D11: sở thích/phương tiện/điểm xuất phát tùy chọn | Giá trị mặc định và bước tiếp theo OQ-02 | NO_PREFERENCES, NO_TRANSPORT, NO_START_ANCHOR, ALL_OPTIONAL_EMPTY |
| [QA-W2-01.4](w2-10-qa-usability.md#case-qa-w2-01-4) | D02: 1–3 ngày; 0/4 không thuộc chuyến hợp lệ | Cách UI giới hạn/khắc phục input, OQ-02 | DAYS_1, DAYS_3, DAYS_0, DAYS_4 |
| [QA-W2-01.5](w2-10-qa-usability.md#case-qa-w2-01-5) | D12: tổng ngân sách theo người/cả nhóm | Tiền tệ, khoản bao gồm và quy đổi OQ-01 | BASIS_PERSON, BASIS_GROUP |
| [QA-W2-02.1](w2-10-qa-usability.md#case-qa-w2-02-1) | D09/D13: sửa nhiều mục trên nháp chưa làm đổi lịch hiện hành | Thao tác sửa cụ thể và fixture có ít nhất hai thay đổi, M03/M02 | EDIT_TWO_ITEMS |
| [QA-W2-02.2](w2-10-qa-usability.md#case-qa-w2-02-2) | D13: kiểm tra và hiển thị hệ quả/xung đột trước xác nhận | Danh mục ràng buộc, ý nghĩa kết quả theo OQ-03 | REVIEW_CHANGES |
| [QA-W2-02.3](w2-10-qa-usability.md#case-qa-w2-02-3) | D09/D13: áp dụng cả nhóm sau xác nhận | Điều kiện canConfirm OQ-03 và baseline so sánh | CONFIRM_BATCH |
| [QA-W2-03.1](w2-10-qa-usability.md#case-qa-w2-03-1) | D09/D13: chưa xác nhận không áp dụng, kể cả check thành công | Cách vào trạng thái đã kiểm tra do M09 bàn giao | LEAVE_UNCONFIRMED |
| [QA-W2-03.2](w2-10-qa-usability.md#case-qa-w2-03-2) | D09: từ chối không áp dụng | Giữ/bỏ nháp chưa chốt; vẫn có thể kiểm tra lịch hiện hành được giữ nguyên | REJECT_BATCH |
| [QA-W2-04.1](w2-10-qa-usability.md#case-qa-w2-04-1) | D03: luồng sinh lịch; D05: AI thật qua backend | Mock-only theo kế hoạch Tuần 2; UI lỗi/recovery cần review; OQ-02 nếu giữ input | GENERATION_ERROR |
| [QA-W2-04.2](w2-10-qa-usability.md#case-qa-w2-04-2) | D09/D13: lỗi kiểm tra không tự áp dụng | Thông báo lỗi và điều kiện cho phép/chặn xác nhận theo OQ-03 | CHECK_ERROR |
| [QA-W2-04.3](w2-10-qa-usability.md#case-qa-w2-04-3) | D06/D13: ưu tiên khả thi, review hệ quả/xung đột | Phân loại hard/soft, unknown và canConfirm OQ-03; M08 review copy | HARD_CONFLICT, SOFT_CONFLICT, MISSING_HOURS, MISSING_PRICE |
| [QA-W2-05.1](w2-10-qa-usability.md#case-qa-w2-05-1) | D04: lưu thiết bị và mở lại không ép đăng nhập | Trigger lưu, trường cần bảo toàn, cách mở lại OQ-04 | REOPEN_SAVED_CURRENT |
| [QA-W2-05.2](w2-10-qa-usability.md#case-qa-w2-05-2) | D04 xác định nhu cầu lưu | Hành vi khi ghi lỗi/recovery là đề nghị cần chốt OQ-04 | LOCAL_WRITE_ERROR |
| [QA-W2-05.3](w2-10-qa-usability.md#case-qa-w2-05-3) | D04 xác định nhu cầu mở lại | Hành vi khi đọc lỗi/recovery là đề nghị cần chốt OQ-04 | LOCAL_READ_ERROR |

Tổng cộng **16 case, 30 biến thể**, chưa tính lượt theo thiết bị, retest, accessibility hoặc người thử. Nếu UI chỉ cho chọn giá trị hợp lệ, lưu bằng chứng giới hạn lựa chọn và ghi đúng phạm vi đã kiểm tra. Với case có nhiều expected, ghi kết quả từng phần; phần còn TBD hoặc chưa chạy không được gộp vào kết luận PASS. Dùng NOT VERIFIED khi đã thử nhưng chưa đủ căn cứ kết luận.

### Những điểm cần lưu ý khi chạy test

| Review ID | Nhận xét có căn cứ | Cách xử lý đã chuẩn bị / cần review |
| --- | --- | --- |
| QA-REV-01 | Một số case gồm hành vi đã duyệt và phần xử lý lỗi/canConfirm còn TBD | Ghi nguồn expected và kết quả riêng cho từng phần |
| QA-REV-02 | Các case thiếu trường, optional, giá trị biên và xung đột cần nhiều lần thử | Dùng 30 mã biến thể và danh sách fixture bên dưới để theo dõi từng lượt |
| QA-REV-03 | Một ảnh chụp chưa đủ chứng minh nháp tách khỏi lịch hiện hành, áp dụng cả nhóm hoặc lưu qua lần mở app | So sánh dữ liệu trước/sau; nhờ M09 bàn giao cách quan sát, theo thiết kế kỹ thuật của nhóm |
| QA-REV-04 | Chưa có case riêng cho khu vực ngoài Đà Nẵng–Hội An | Nhờ M03/M09 review đề xuất CAND-REGION trong phạm vi D02 |
| QA-REV-05 | Contract yêu cầu kết quả kiểm tra gắn đúng bản nháp, nhưng chưa rõ cách xử lý khi sửa trong lúc kiểm tra | Nhờ review CAND-STALE-CHECK và chốt quy tắc liên quan; giải pháp kỹ thuật để M09 đề xuất |

Hai case đề xuất dưới đây đang chờ review, **chưa tính vào 16 case/30 biến thể** và chưa thêm vào Test Plan:

- **CAND-REGION; D02, SC01.** **Given** các trường còn lại hợp lệ. **When** thử lựa chọn/nhập một khu vực ngoài Đà Nẵng–Hội An nếu UI cho phép. **Then** không coi đó là yêu cầu hợp lệ trong phạm vi MVP đã duyệt. Cách giới hạn lựa chọn và thông báo theo OQ-02/M03; nếu UI chỉ có vùng đã duyệt thì thu evidence danh sách lựa chọn.
- **CAND-STALE-CHECK; D09/D13, SC04–05.** **Given** hệ thống đang kiểm tra bản nháp A. **When** người dùng sửa thành bản nháp B rồi kết quả của A trả về. **Then** lịch hiện hành vẫn giữ nguyên khi chưa xác nhận; đề nghị kiểm tra thêm việc kết quả của A bị hiển thị như kết quả của B. Cách xử lý kết quả cũ và điều kiện xác nhận cần M03/M09 review, M01 chốt quy tắc liên quan. Undo và lịch sử phiên bản chưa thuộc đề xuất này.

<a id="questions"></a>

## 3. Câu hỏi cần PO chốt

Các câu hỏi ASK-01–10 hiện đều PENDING, chưa gửi cho PO. M01 chốt quyết định; M03/M08/M09 hỗ trợ theo chuyên môn. Mã ASK dùng để theo dõi câu hỏi, còn quyết định và trạng thái OQ vẫn cập nhật tại tài liệu nguồn.

| Mục / nguồn | Câu hỏi cần trả lời cụ thể | Case/phần liên quan | Cần ghi khi có đáp án |
| --- | --- | --- | --- |
| ASK-01; OQ-01/D12 | Prototype dùng tiền tệ nào? Ngân sách bao gồm khoản nào, có tính di chuyển đến vùng và khách sạn không? | 01.1, 01.5 và dữ liệu tính chi phí | Tiền tệ, khoản bao gồm, phạm vi prototype/sản phẩm và nguồn duyệt |
| ASK-02; OQ-01/D12 | Quy đổi ngân sách người/nhóm, nhóm tuổi/trẻ em nếu có, thuế/phí, làm tròn và dự phòng thế nào? Trường hợp chưa hỗ trợ sẽ giới hạn demo ra sao? | 01.5, fixture ngân sách | Quy tắc hoặc mục hoãn; tiền chưa biết không mặc định là 0 |
| ASK-03; OQ-02/D11 | Ngày đi hợp lệ, múi giờ và cách tính ngày thế nào? Giới hạn số người/số tiền, giá trị rỗng/âm/thập phân được xử lý ra sao? | 01.1/01.2/01.4 | Bảng đầu vào hợp lệ/không hợp lệ và cách xử lý; giữ giới hạn 1–3 ngày D02 |
| ASK-04; OQ-02/D11 | Khi thiếu sở thích/phương tiện/điểm xuất phát, giữ unknown, dùng giá trị mặc định hay hỏi lại? Khi sinh lịch lỗi, có giữ đầu vào và cho thử lại/hủy/quay lại không? | 01.3, 04.1 | Quy tắc từng nhánh; ba trường tùy chọn vẫn giữ tùy chọn |
| ASK-05; OQ-03/D06/D13 | Những trường hợp nào là hard conflict/soft warning? Khi nào đủ điều kiện xác nhận? | 02.2/02.3/04.3 | Danh mục ràng buộc, canConfirm và thông báo tương ứng |
| ASK-06; OQ-03/D09/D13 | Nếu thiếu giờ/giá hoặc check lỗi thì hiển thị gì, có cho xác nhận không và phục hồi ra sao? | 04.2/04.3 | Phân biệt unknown với pass; hành vi sau lỗi |
| ASK-07; OQ-03/D13 và câu mở của Screen Contract | Prototype cho phép thao tác sửa nào? Sau từ chối/bỏ nháp, bản nháp được giữ hay xóa? Nếu sửa trong lúc kiểm tra thì xử lý kết quả cũ thế nào? | 02.1/03.2 và CAND-STALE-CHECK | Luồng/thao tác được chọn; lịch hiện hành không đổi khi chưa xác nhận |
| ASK-08; OQ-04/D04/D07 | Lưu bằng nút hay tự lưu, ở thời điểm nào; lưu những trường nào; có lưu nháp riêng không? | 05.1 và dữ liệu gốc để đối chiếu | Thời điểm/cách lưu, dữ liệu được bảo toàn, ranh giới nháp/hiện hành |
| ASK-09; OQ-04/D04/D07 | Có bắt buộc đọc local khi mất mạng? Lỗi đọc/ghi thì thông báo, giữ dữ liệu và retry/recovery thế nào? | 05.1/05.2/05.3 | Expected cụ thể; không mở thành offline AI/map/queue |
| ASK-10; OQ-07/D06 | Vòng này chỉ walkthrough/usability hay có đánh giá định lượng? Ngưỡng, baseline, cách đo và lịch review nào đã được duyệt? | Kết luận khả thi/phù hợp/tốc độ | Nếu chưa có thì chỉ báo quan sát, không đặt tỷ lệ PASS/latency/mức cải thiện thay PO |

Khi có câu trả lời, ghi mã ASK/OQ, quyết định, phạm vi áp dụng, người duyệt, ngày và bằng chứng; nhờ người phụ trách cập nhật tài liệu nguồn. Các mục chưa được trả lời tiếp tục giữ PENDING.

<a id="fixtures"></a>

## 4. Dữ liệu kiểm thử cần M02/M09 bàn giao

Danh sách dưới là **yêu cầu dữ liệu**, chưa có fixture ứng dụng tương ứng. M02 phụ trách nội dung, M08 review thông báo/trải nghiệm AI, M09 review cấu trúc và cách kích hoạt. Mã FX chỉ dùng trong hồ sơ QA; danh sách này chưa thay đổi Mock Schema hoặc mã ứng dụng.

| Mã yêu cầu | Nội dung cần bàn giao | Case/biến thể sử dụng | Điểm cần chốt |
| --- | --- | --- | --- |
| FX-01 | Một bộ đầu vào và lịch minh họa 1 ngày trong vùng; có ID ổn định, nhãn mock | 01.1, DAYS_1; dữ liệu gốc cho nhánh thiếu trường/tùy chọn | Ngày, số người, tiền tệ/phạm vi chi và quy tắc đầu vào OQ-01/02 |
| FX-02 | Biến thể 3 ngày cùng quy ước với FX-01 | DAYS_3 | Ví dụ 4 ngày không thuộc luồng hợp lệ |
| FX-03 | FX-01 với từng trường bắt buộc để trống, chỉ đổi một trường mỗi lượt | Năm biến thể 01.2 | Quy ước giá trị rỗng theo interface; giữ khác với 0 hoặc ngày hiện tại |
| FX-04 | FX-01 bỏ từng trường tùy chọn và bỏ cả ba | Bốn biến thể 01.3 | Giá trị mặc định, gồm phương tiện/điểm xuất phát, chờ OQ-02 |
| FX-05 | Input 0 và 4 ngày, chỉ dùng negative test nếu UI cho nhập | DAYS_0, DAYS_4 | Không tạo lịch sinh thành công ngoài phạm vi |
| FX-06 | Hai bộ input ngân sách person/group có cơ sở và đơn vị rõ | BASIS_PERSON, BASIS_GROUP | Chưa có expected phép tính khi OQ-01 còn TBD |
| FX-07 | Lịch hiện hành gốc và bản nháp có ít nhất hai thay đổi cho phép, kèm dữ liệu trước/sau và tóm tắt thay đổi | Nhóm 02 và 03 | M03 xác định thao tác; OQ-03 xác định kiểm tra/canConfirm; bước chuẩn bị fixture phải giữ đúng lịch gốc |
| FX-08 | Sinh mock lỗi có scenario ID và cách kích hoạt ổn định | 04.1 | Copy/recovery cần review, không gọi AI thật |
| FX-09 | Constraint-check lỗi trên draft đã biết | 04.2 | OQ-03, current baseline quan sát được |
| FX-10 | Hai scenario xung đột hard/soft được PO phân loại | Hai biến thể conflict của 04.3 | Phân loại và canConfirm chưa được tự gán |
| FX-11 | Thiếu giờ mở cửa với metadata unknown | MISSING_HOURS | Không tạo giờ giả; M08 review wording |
| FX-12 | Thiếu giá với metadata unknown | MISSING_PRICE | Không diễn giải miễn phí hoặc verified |
| FX-13 | Scenario lỗi ghi local có cách kích hoạt/khôi phục để M10 tái hiện | 05.2 | M09 cung cấp harness được phép; OQ-04 |
| FX-14 | Scenario lỗi đọc local có cách kích hoạt/khôi phục để M10 tái hiện | 05.3 | Không phá dữ liệu cá nhân; OQ-04 |
| FX-15 | Lịch current và bản ghi local để so sánh sau đóng/mở tiến trình | 05.1 | Trường cần bảo toàn, save/read trigger theo OQ-04; memory-only không chứng minh persistence |

Mỗi fixture cần kèm mã FX/scenario, version, case áp dụng, nguồn D/OQ, dữ liệu đầu vào và kết quả mong đợi. Ghi rõ đơn vị, nhãn mock/unknown, contract version và cách chọn/reset/tái hiện. Nhánh lỗi cần kích hoạt được ổn định. Ngày, giá, giờ minh họa phải có nhãn synthetic/mock; phần tính toán chưa có quy tắc được duyệt giữ TBD.

### Cách so sánh dữ liệu để phát hiện lỗi

- Nhóm 02/03: nhận lịch hiện hành A, bản nháp B và ID/trường đã thay đổi từ M02/M09. Trước xác nhận hoặc sau từ chối, đối chiếu với A; sau xác nhận, đối chiếu toàn bộ nhóm thay đổi đã review. Ghi cả thay đổi ngoài nhóm nếu có để M03/M09 kiểm tra.
- Nhóm 05: sau lưu, ghi nội dung lịch và trạng thái lưu; đóng tiến trình rồi mở cùng app trên cùng AVD, đọc lại và so sánh các trường đã chốt. Cần chứng minh dữ liệu được đọc lại từ thiết bị. Giữ dữ liệu app trong case này; không gỡ app hoặc clear data.
- Nhánh lỗi: lưu FX/version, thao tác kích hoạt và video/log của nhánh đã chạy. Reset theo hướng dẫn M09 trước case sau, chỉ tác động dữ liệu fixture dành riêng cho QA.

<a id="handoff"></a>

## 5. Nội dung nhờ review và bàn giao — chưa gửi

Các đoạn dưới có thể dùng để trao đổi với từng người sau khi M10 review. Khi gửi, đính kèm đường dẫn hai file trong `docs/testing/w2-10/`. Hiện chưa có phản hồi hoặc lịch bàn giao được xác nhận.

### M01 — chốt các quy tắc còn mở

```text
Mình đã chuẩn bị test cho W2-10 và tổng hợp 10 câu hỏi ASK-01–10
trong w2-10-qa-readiness-review.md. Nhờ PO chốt giúp các mục còn mở
về đầu vào, ngân sách, canConfirm và lưu/mở lại lịch.
Nguồn: D04/D06/D09/D11–D13; OQ-01–04/OQ-07.
Mỗi câu trả lời cần ghi phạm vi prototype hay sản phẩm, người duyệt, ngày và nguồn.
Mục nào chưa chốt được thì ghi pending. Các quyết định đã duyệt giữ nguyên.
Mình sẽ test từng phần khi có đủ quy tắc, UI và fixture.
```

### M02 — fixture và người thử

```text
Mình đã liệt kê 15 yêu cầu FX-01–15 để chạy 30 biến thể của W2-10.
Nhờ M02 review và chuẩn bị dữ liệu, kèm version, scenario ID, input/output,
đơn vị và nhãn mock/unknown. Phần phụ thuộc OQ chưa chốt thì giữ TBD.
Nhờ phối hợp M09 về cách chọn/reset scenario và tái hiện lỗi đọc/ghi local.
Với usability, nhờ M02 xác nhận người thử phù hợp D01, lịch có thể tham gia
và cách lấy đồng ý tham gia/ghi hình. Thông tin liên hệ người thử lưu riêng,
chỉ đưa mã ẩn danh và thông tin cần thiết cho buổi thử vào hồ sơ QA.
```

### M03/M08 — đặc tả và trải nghiệm AI

```text
Nhờ M03/M08 review 16 case, 30 biến thể và hai case đề xuất của W2-10.
M03: xác nhận thao tác sửa, luồng lỗi/từ chối/bỏ nháp và expected còn thiếu;
cùng M09 xem CAND-REGION và trường hợp kết quả check trả về sau khi sửa tiếp.
M08: review thông báo loading/error/unknown, cách ghi nhãn mock,
và lời giao nhiệm vụ usability về hệ quả thay đổi/quyền xác nhận.
Khi góp ý, nhờ ghi case hoặc mục, điểm cần sửa, nguồn D/OQ và cách kiểm tra.
Phần cần quyết định quy tắc sản phẩm sẽ chuyển M01 chốt.
```

### M09 — build, môi trường và trigger

```text
Mình dự kiến chạy W2-10 trên Android emulator ở máy hiện tại.
Đã liệt kê được AVD Medium_Phone_API_37.0, nhưng adb version/devices
trong phiên Codex báo Cannot mkdir ... Permission denied (ENV-M10-01).
Hai lần thử env trong process con vẫn lỗi; chưa xác minh boot/kết nối/app.
Env hệ thống giữ nguyên. Checkout chưa có node_modules; pnpm chưa có trong PATH.
Nhờ M09 kiểm tra toolchain và bàn giao build/commit, runtime tương thích,
danh sách SC đã làm, contract/fixture versions và cách chọn/reset scenario.
Mình cũng cần cách đối chiếu current/draft và tái hiện lỗi đọc/ghi local.
Có thể bàn giao từng nhóm UI để test theo phạm vi mock của Tuần 2.
```

<a id="environment"></a>

## 6. Kết quả kiểm tra môi trường Android

Đã kiểm tra công cụ và danh sách AVD. Chưa khởi động AVD, chạy app hoặc cài dependencies; cấu hình SDK và hệ thống giữ nguyên. Các phiên bản dưới được đọc từ công cụ hoặc manifest, chưa xác nhận tương thích khi chạy app.

Các lệnh được chạy trong môi trường thực thi của Codex. ADB lỗi tại đây; cần M09 thử lại trong terminal phát triển thông thường để xác định phạm vi và nguyên nhân.

| Lệnh / nguồn | Kết quả ghi nhận | Ý nghĩa |
| --- | --- | --- |
| `git rev-parse HEAD` | `fe24f9baa7d534b6e63c4cc5c676f2782410d6cc` | Source baseline của lần review |
| `rg --files apps/mobile/src apps/api` | Mobile có 5 file source: routes, Screen, FoundationScreen, theme; API chỉ có hướng dẫn | Chưa có SC-01–06 hoặc backend để test nghiệp vụ |
| `Get-Command node,python,corepack,adb,emulator,java` | Tìm thấy các công cụ này | Đã xác định đường dẫn công cụ; cần kiểm tra khi chạy app |
| `node --version`; `python --version` | `v24.21.0`; `Python 3.12.10` | Lệnh thực thi thành công |
| `Get-Command pnpm,pnpm.cmd` và `Test-Path` dependencies | Không tìm được pnpm trong PATH; root/mobile chưa có node_modules | Chưa thể chạy lại typecheck/export từ checkout hiện tại mà không chuẩn bị dependencies |
| Mobile manifest | Expo `58.0.26`, React Native `0.88.1`, app version `0.0.0` | Giá trị khai báo; chưa xác nhận build đang chạy hoặc Expo Go tương thích |
| `emulator -list-avds` | Exit 0; có `Medium_Phone_API_37.0` | Có AVD được cấu hình; chưa chứng minh boot được, chưa xác nhận OS/image thực tế |
| `adb version`; `adb devices -l` | Cả hai exit `3221226505`; `Cannot mkdir '\.android': Permission denied` | Probe thất bại; kết nối thiết bị NOT VERIFIED, không kết luận không có thiết bị |
| Probe ADB với env process con | `ANDROID_USER_HOME` tới thư mục cấu hình đang tồn tại; tiếp đó thử thêm `ANDROID_SDK_HOME` tới thư mục cha; version vẫn cùng lỗi | Workaround chưa thành công; không đổi HOME, env hệ thống hoặc cấu hình repo. Dừng probe kết nối tiếp khi version vẫn lỗi |
| App/runtime/a11y | Chưa thực hiện | Không có PASS cho ứng dụng, screen reader, text scaling hoặc persistence |

Hai lần thử env trong process con dựa trên mô tả về preferences và biến legacy tại [Android Developers — Environment variables](https://developer.android.com/tools/variables). Cả hai chưa khắc phục được lỗi; nguyên nhân vẫn cần M09 kiểm tra.

### ENV-M10-01 — ADB lỗi trong môi trường thực thi Codex

| Trường | Ghi nhận thực tế |
| --- | --- |
| Loại / state | Environment dependency / OPEN; không phải runtime defect của ứng dụng |
| Liên quan | W2-10/D08; khả năng nhận build/thu evidence cho các nhóm case; không tính vào số test nghiệp vụ |
| Baseline / môi trường | Source `fe24f9b`, Windows/context Codex hiện tại; có executable ADB và AVD liệt kê được |
| Preconditions / steps | Trong context này chạy `adb version`, rồi `adb devices -l`; các thử nghiệm env process con có kết quả version riêng ở bảng probe |
| Expected công cụ | Lệnh version trả thông tin phiên bản; lệnh devices trả danh sách/trạng thái hoặc không có thiết bị, không bị abort bởi lỗi thư mục cấu hình |
| Actual / evidence | Cả hai lệnh mặc định exit `3221226505`, stderr `Cannot mkdir ... Permission denied`; chưa xác minh được thiết bị. Hai lần thử env process con vẫn cùng lỗi ở version |
| Tác động | Chưa thể xác nhận ADB connectivity/capture trong context này; chưa kết luận AVD hoặc app có lỗi |
| Owner/reviewer đề nghị | M09 kiểm tra; chưa có xác nhận tiếp nhận, severity/priority hoặc lịch xử lý |
| Hướng đối chiếu | Thử trong terminal môi trường phát triển bình thường và so sánh executable/config path; không đổi HOME, không cài lại SDK chỉ từ kết quả probe này |
| Fix / retest | Chưa có fix reference; retest sau xử lý NOT RUN; không đóng chỉ vì đã có AVD |

ENV-M10-01 hiện chỉ được ghi trong báo cáo, chưa gửi hoặc tạo trên hệ thống issue. Đây là một vướng mắc môi trường, tách khỏi thống kê lỗi ứng dụng.

### Thông tin cần bổ sung trước lần test đầu

```text
Environment ID: <đặt khi chốt build/môi trường>
Platform dự kiến: Android emulator, do người dùng chọn
AVD tìm thấy: Medium_Phone_API_37.0
Boot/device connection: NOT VERIFIED; ADB probe đang lỗi
Android version/API thực tế: TBD sau khi boot/quan sát được
Screen size/density, orientation, locale/timezone: TBD, ghi giá trị thực dùng
App commit/build/install identity: TBD
Runtime: Expo Go hoặc development build theo hướng dẫn tương thích từ M09; TBD
Contract + fixture versions, source of approved policies: TBD
Network, theme, font scale, TalkBack: TBD theo từng lần chạy
Local test data trước chạy/reset procedure: TBD từ M09
Evidence capture method + vị trí artifact: TBD sau thử capture thành công
```

iOS và thiết bị Android thật chưa được kiểm tra. Môi trường emulator chỉ được xác nhận sẵn sàng sau khi boot, kết nối và mở được đúng build cần thử.

<a id="usability"></a>

## 7. Kịch bản usability và phiếu quan sát

Kịch bản dựa trên D01/D02/D06/D09/D13 và [Validation Plan](../../research/validation-plan.md), đang chờ M02/M08 review. Chưa có người tham gia hoặc buổi thử. Số người, thời lượng và ngưỡng đánh giá cần được thống nhất với M01.

1. **Chuẩn bị:** xác nhận build, môi trường, fixture mock và quy tắc của nhánh thử. Ghi loại buổi thử là internal walkthrough hay target-user; thử với thành viên nội bộ không được tính thành nghiên cứu người dùng mục tiêu. M02 xác nhận đồng ý tham gia/ghi hình.
2. **Mở đầu:** “Nhóm đang thử prototype lập lịch chuyến đi để tìm chỗ khó dùng. Dữ liệu trong bài là minh họa. Bạn có thể dừng bất cứ lúc nào. Trong lúc làm, bạn cứ nói điều mình đang nghĩ hoặc chỗ chưa rõ.” Chỉ ghi hình sau khi đã được đồng ý.
3. **Tìm hiểu bối cảnh:** hỏi về lần gần nhất người thử trực tiếp chuẩn bị chuyến đi và cách họ lập lịch. M02 xác nhận tiêu chí tuyển; chỉ thu thông tin cần cho buổi thử, tránh dữ liệu đặt chỗ hoặc thông tin nhạy cảm.
4. **Giao nhiệm vụ:** dùng năm lời giao trong [Test Plan](w2-10-qa-usability.md#usability) cho phần UI đã có đủ fixture và quy tắc xử lý. Để người thử tự tìm cách làm trước khi hướng dẫn nút bấm; phần chưa bàn giao giữ NOT RUN.
5. **Quan sát:** ghi hành động, chỗ do dự/hiểu nhầm và lần cần trợ giúp. Sau thao tác có thể hỏi “Bạn nghĩ điều gì vừa xảy ra?” hoặc “Lúc này bạn đang xem lịch nào?”. Ghi nguyên văn câu nói thực tế, kèm case và mốc bằng chứng.
6. **Kết thúc:** hỏi chỗ khó dùng nhất, thông tin còn thiếu và kỳ vọng tiếp theo. Ghi mong muốn tính năng mới thành đề xuất để PO xem xét. Nhắc rõ lịch minh họa chưa được xác minh để sử dụng thực tế.

Mẫu phiếu cho từng buổi thử, hiện chưa có dữ liệu:

```text
Session ID / anonymous participant code:
Loại phiên: internal walkthrough | target-user
Người điều phối/quan sát / ngày giờ timezone:
Đồng ý tham gia/ghi hình: ghi trạng thái thực tế và nơi lưu được phép
Build / environment / fixture versions / policy references:
Task + case + variant:
Task start/end / các khoảng chờ quan sát được:
Hành động và đoạn do dự theo thời gian:
Trợ giúp: có/không; ai hỗ trợ, lúc nào, nội dung gì:
Outcome: completed | assisted | not completed (sau khi thống nhất cách phân loại)
Hiểu nháp/current và thời điểm áp dụng: ghi câu trả lời/hành vi quan sát
Quote thực tế + evidence timestamp (nếu có):
Usability observation / runtime defect / specification question:
Issue hoặc ASK liên quan / phần chưa thể kết luận:
```

Ghi riêng thời gian thao tác và thời gian chờ; đánh dấu nếu có khoảng chồng lấp. Khi OQ-07 chưa có baseline/ngưỡng, báo số lượt thử, mức hỗ trợ và quan sát thực tế. Chưa đủ căn cứ để kết luận usability đạt cho cả nhóm người dùng hoặc AI nhanh hơn cách làm cũ.

<a id="evidence"></a>

## 8. Cách nhận từng phần và chạy test

Có thể nhận từng phần để test khi build chạy được, expected rõ và fixture đầy đủ. Các phần dưới đây đều chưa chạy; thứ tự bàn giao sẽ thống nhất với nhóm phát triển.

| Phần bàn giao | Có thể kiểm tra trước | Phần tiếp tục chờ nếu chưa rõ |
| --- | --- | --- |
| SC01 form | Required/optional, giới hạn 1–3 ngày, lựa chọn basis theo D11/D12 | Default, validation message, currency/quy đổi còn TBD; không bắt cả case PASS |
| SC02/03 mock generation và timeline | Nhập → nhận fixture → đọc timeline; loading/error sau review copy | Tính khả thi thực và AI/provider thật không thuộc bằng chứng mock |
| SC04/05 draft/review | Current không đổi khi sửa/check/chưa confirm hoặc reject | Confirm batch phụ thuộc canConfirm; draft discard theo policy riêng |
| SC06 local persistence | Save/read và đóng/mở lại khi trigger/trường bảo toàn được chốt | Draft persistence, read-offline, recovery theo OQ-04 |
| Các phần đã tích hợp | Luồng xuyên suốt, a11y và regression ảnh hưởng theo phạm vi thực bàn giao | Phần chưa có tiếp tục NOT RUN, không lấy mock/demo để nghiệm thu implementation thật |

### Trước mỗi lần chạy

- Xác định commit/build hoặc base commit kèm diff; ghi SC đã có và version quy tắc/contract áp dụng.
- Chọn phần có expected rõ. Nhánh TBD chờ quyết định riêng; vẫn có thể test hành vi độc lập đã được duyệt.
- Kiểm tra môi trường, FX/version, cách chọn/reset và dữ liệu current/draft/local để đối chiếu.
- Thử cách thu screenshot/video/log. Kết quả PASS phải có bằng chứng và build xác định.

### Thứ tự smoke test và regression đề nghị

Trước tiên mở đúng app/build và vào phần được bàn giao; tách lỗi môi trường khỏi lỗi ứng dụng. Khi đủ đầu vào, ưu tiên quyền xác nhận thay đổi theo D09/D13 và lưu/mở lại theo D04. Sau đó kiểm tra giá trị biên, nhánh lỗi và usability. Thứ tự này dựa trên tác động của lỗi; ngưỡng đánh giá D06 vẫn cần PO chốt.

| Khi owner sửa phần này | Case đề nghị retest/regression | Evidence trọng tâm |
| --- | --- | --- |
| Form/input/budget | Nhóm 01 và happy path 01.1 nếu chịu tác động | Input từng biến thể, policy, UI báo lỗi/giá trị; không đổi unit âm thầm |
| Draft/current/check/confirm | 02.1–02.3 và 03.1–03.2; 04.2/04.3 nếu check thay đổi | Before/draft/after, nhóm thay đổi, hành động confirm/reject; không tự apply |
| Generation/error orchestration | 01.1 và 04.1; M09 xác định thêm phần nối bị ảnh hưởng | Scenario ID, log/video vào đúng nhánh, kết quả/feedback |
| Save/read/local state | 05.1–05.3; xác nhận lịch sau edit nếu liên quan | Kết quả ghi/đọc, đóng/mở tiến trình, nội dung trước/sau |
| Shared component/theme/navigation | Case sử dụng component và kiểm tra a11y/layout tương ứng | Build mới, màn hình chịu tác động, setting thiết bị; không tự tuyên bố full regression PASS |

Giữ lần chạy cũ và issue gốc, tạo bản ghi mới khi retest build đã sửa. Còn tái hiện thì REOPENED; chưa đủ bằng chứng thì NOT VERIFIED. Ghi rõ phần regression đã chạy và còn chờ. M10 báo kết quả và vướng mắc; M01 quyết định nghiệm thu theo D08.

### Lưu bằng chứng kiểm thử

Tên file đề nghị: `<execution-id>__<case>__<variant>__<artifact>`. Nhóm thống nhất vị trí lưu trước khi test. Mỗi bản ghi theo [mẫu Test Plan](w2-10-qa-usability.md#evidence) cần đường dẫn tới ảnh/video/log và mốc thời gian tương ứng. Ẩn danh dữ liệu, loại thông tin đăng nhập khỏi bằng chứng. Hiện chưa có artifact từ lần chạy ứng dụng.

<a id="review"></a>

## 9. Các mục chờ review

- [ ] M10 review bộ tài liệu chuẩn bị trước khi gửi nhóm.
- [ ] M01 trả lời ASK-01–10, ghi nguồn và phạm vi; mục chưa chốt giữ pending.
- [ ] M02 review 15 yêu cầu FX, bàn giao fixture và xác nhận khả năng chuẩn bị người thử.
- [ ] M03/M08 review test case, hai case đề xuất và kịch bản usability; chỉ rõ expected cần sửa hoặc còn TBD.
- [ ] M09 kiểm tra Android/ADB, thông tin build, cách chọn/reset scenario, thu bằng chứng và đối chiếu dữ liệu đã lưu.
- [ ] M10 cập nhật bản ghi kiểm thử và QA Report sau khi chạy thực tế.

Các mục trên chưa được xác nhận hoàn thành. [Test Plan](w2-10-qa-usability.md#qa) lưu 16 case và mẫu ghi kết quả; báo cáo này lưu phần rà soát, biến thể và đầu vào cần nhận. Cả hai file nằm trong `docs/testing/w2-10/`; kế hoạch chung và tài liệu quyết định giữ nguyên.

## 10. Kiểm tra bộ tài liệu

Đã kiểm tra tính nhất quán của hai file bằng Python và đối chiếu trạng thái Git. Các mục dưới đạt kiểm tra tài liệu; kết quả ứng dụng vẫn NOT RUN.

| Kiểm tra | Actual |
| --- | --- |
| IDs trong bảng review so với Test Plan | Khớp đủ 16 case, không trùng |
| Biến thể được tách trong bảng | Đủ 30 tên, không trùng |
| Yêu cầu đầu vào | Đủ FX-01–15 và ASK-01–10, không trùng/thiếu mã |
| Hai case đề xuất | Đủ Given, When, Then; chưa tính vào tổng case |
| Liên kết file và mục nội bộ | Có đích tồn tại sau khi chuyển thư mục |
| Whitespace file mới | Không có trailing whitespace |
| Phạm vi file | Hai file M10 nằm trong `docs/testing/w2-10/`. Kế hoạch chung, agent-guide, decision-log, open-questions, design-system, source và tài nguyên upstream giữ nguyên |
| Git/source | HEAD giữ `fe24f9b`; `git diff --check` không báo lỗi trên phần tracked. File mới untracked được kiểm tra whitespace riêng bằng script |
| Status | Tài liệu vẫn draft, owner review pending; không có kết quả test nghiệp vụ được nâng thành PASS |

Lỗi ADB ở mục 6 vẫn còn mở. Chưa chạy typecheck, export, ứng dụng, accessibility hoặc buổi thử usability trong lần chuẩn bị này.

