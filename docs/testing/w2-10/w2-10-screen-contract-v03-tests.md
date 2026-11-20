---
status: draft
version: "0.1"
updated: 2026-11-20
task: W2-10
owner: M10
method: deliver-acceptance-criteria
review_status: pending
source_commit: 01d66e89cf7eefef74c4e9c97f2a7ab40da5862d
---

# W2-10 — Test bổ sung cho Screen Contracts v0.3

Sáu case dưới bổ sung cho [16 case ban đầu](w2-10-qa-usability.md#test-cases), tập trung vào nhãn dữ liệu mẫu, trạng thái kiểm tra, unknown, hủy và rời luồng chỉnh sửa. Nguồn thiết kế là [Screen Contracts v0.3](../../design/design-system.md#screens) và [M03 UX Flow v0.3](../../design/m03-ux-flow-screen-specification.md). Cả hai còn draft; M01 chưa phê duyệt chính thức v0.3.

Căn cứ sản phẩm: [D03/D04/D06/D09/D10/D13](../../product/decision-log.md). Quyền xác nhận và việc giữ nguyên lịch hiện hành trước xác nhận đã được duyệt. Nhãn cụ thể, nút bấm, điều hướng và cách xử lý lỗi bên dưới vẫn cần review/chốt theo từng mục. Mã QA-W2-Sxx là mã test, không phải yêu cầu sản phẩm mới.

## Danh sách lần thử

| Case | Biến thể cần ghi riêng | Trạng thái | Điều kiện còn thiếu |
| --- | --- | --- | --- |
| [QA-W2-S01](#case-qa-w2-s01) | SC02_SUCCESS_LABEL, SC03_CURRENT_LABEL, SC04_DRAFT_LABEL | NOT RUN | SC02–04; M08/M01 review nhãn; FX-16 |
| [QA-W2-S02](#case-qa-w2-s02) | SC05_CHECKING, SC05_RESULT, SC05_CHECK_ERROR | NOT RUN | SC04–05; OQ-03; quy tắc chuyển trạng thái; FX-17 |
| [QA-W2-S03](#case-qa-w2-s03) | SC02_UNKNOWN_RETRY, SC02_UNKNOWN_BACK | NOT RUN | R2-02 được PO duyệt; thống nhất schema unknown; FX-18 |
| [QA-W2-S04](#case-qa-w2-s04) | SC02_CANCEL, SC02_LATE_RESULT | NOT RUN | PO chốt hủy/giữ form; M09 bàn giao tác vụ trả muộn; FX-19 |
| [QA-W2-S05](#case-qa-w2-s05) | SC05_HEADER_STAY, SC05_HEADER_LEAVE, SC05_ANDROID_BACK_STAY, SC05_ANDROID_BACK_LEAVE | NOT RUN | R3-05 và D-OQ-05; back/header thực có trong build; FX-20 |
| [QA-W2-S06](#case-qa-w2-s06) | SC04_DISCARD | NOT RUN | Thao tác Discard, điều hướng và D-OQ-05; FX-21 |

Tổng: **6 case, 15 biến thể**. Dùng [mẫu ghi kết quả](w2-10-qa-usability.md#evidence) cho từng lượt. Chưa có build/runtime để thực hiện; thiếu UI hoặc quyết định không được chuyển thành N/A. Phần đã thử nhưng expected chưa đủ căn cứ ghi NOT VERIFIED; chỉ PASS khi kiểm tra thành công và đủ bằng chứng.

## Luồng chính — cách trình bày và kết quả kiểm tra

<a id="case-qa-w2-s01"></a>

### QA-W2-S01 — Phân biệt lịch mẫu, lịch hiện hành và bản nháp

Nguồn: D03/D06/D10/D13; SC02–04 v0.3. Nội dung nhãn là đề xuất đang chờ M08/M01 review. Case này bổ sung mục tiêu kiểm tra cách diễn đạt cho QA-W2-01.1/02.1, không thay kiểm tra dữ liệu ở các case đó.

**Given** fixture có nhãn mock, đã vào được luồng sinh thành công và chỉnh sửa; có danh sách nhãn được duyệt để đối chiếu.

**When** lần lượt quan sát thông báo sinh xong ở SC02, tiêu đề lịch hiện hành ở SC03 và trạng thái bản nháp chưa kiểm tra ở SC04.

**Then** các vị trí dùng đúng nhãn đã chốt, phân biệt dữ liệu mẫu với kết quả đã được xác minh và bản nháp với lịch hiện hành. Bản đề xuất v0.3 lần lượt dùng “Đã tạo lịch trình mẫu thành công”, “Lịch trình mẫu” và “Bản nháp đang được chỉnh sửa”; chưa dùng các câu này làm expected bắt buộc trước khi được duyệt.

Bằng chứng: ảnh từng vị trí, fixture/version, trạng thái kiểm tra tại thời điểm chụp và nguồn duyệt nhãn. Ghi riêng mọi diễn đạt khiến người thử hiểu rằng xác nhận thay đổi đồng nghĩa lịch thực tế đã khả thi.

<a id="case-qa-w2-s02"></a>

### QA-W2-S02 — Tách đang kiểm tra, có kết quả và lỗi kiểm tra

Nguồn: D09/D13; SC04–05 v0.3; OQ-03. Quy tắc hiển thị chi tiết và canConfirm còn chờ quyết định.

**Given** lịch hiện hành A, bản nháp B có ít nhất hai thay đổi và fixture cho phép giữ trạng thái checking rồi trả kết quả hoặc lỗi.

**When** yêu cầu kiểm tra và quan sát lần lượt checking, kết quả và nhánh lỗi trong các lượt riêng.

**Then** lịch hiện hành A giữ nguyên khi chưa xác nhận theo D09/D13. Đề xuất v0.3 phân biệt thông báo đang kiểm tra với kết quả Before/After và lỗi; trạng thái nút xác nhận đối chiếu OQ-03 sau khi chốt, không mặc định luôn bật hoặc luôn khóa.

Bằng chứng: video chuyển trạng thái, log chọn nhánh và dữ liệu A/B trước/sau. Một ảnh kết quả cuối chưa đủ chứng minh trạng thái chờ đã chạy đúng. Thời gian giả lập 500ms–1s không phải SLA.

## Trường hợp biên — hủy và rời luồng sửa

<a id="case-qa-w2-s04"></a>

### QA-W2-S04 — Hủy sinh lịch và xử lý kết quả trả muộn

Nguồn: D03; đề xuất hủy tại SC02 trong v0.3. Hành vi hủy, giữ form và bỏ qua kết quả cũ chưa được PO duyệt.

**Given** tác vụ sinh mock đang chờ với input A và có cách chủ động cho kết quả trả về muộn.

**When** hủy tác vụ theo thao tác đã duyệt; ở lượt trả muộn, quan sát màn hình và dữ liệu sau khi kết quả A về.

**Then** đối chiếu hành vi đã được PO chốt. Đề xuất hiện tại là quay về SC01 giữ form, kết quả A không tự chuyển màn hình hoặc ghi đè trạng thái sau hủy. Chưa kết luận thiếu nút Hủy là lỗi khi đề xuất này còn pending.

Bằng chứng: request/scenario ID, input A, thời điểm hủy/trả kết quả và video đến sau lúc trả muộn. M09 cần cung cấp trigger ổn định; không dùng chờ ngẫu nhiên để khẳng định đã thử race condition.

<a id="case-qa-w2-s05"></a>

### QA-W2-S05 — Rời SC05 khi chưa xác nhận

Nguồn: D09/D13; R3-05 và D-OQ-05 trong M03 v0.3. Hộp thoại navigation guard là đề xuất chờ PO duyệt.

**Given** lịch hiện hành A và bản nháp B chưa xác nhận tại SC05; build Android có đường quay lại trên header và nút Back hệ thống như phạm vi được bàn giao.

**When** thử từng đường quay lại và lần lượt chọn ở lại/rời màn hình trong hộp thoại, nếu hành vi này đã được duyệt.

**Then** A giữ nguyên trong mọi lượt khi chưa xác nhận theo D09/D13. Đối chiếu việc hiện hộp thoại, ở lại hoặc chuyển màn hình với R3-05 sau khi PO duyệt. Bản nháp được giữ hay bỏ đối chiếu D-OQ-05; chưa chọn thay PO.

Bằng chứng: bốn video theo biến thể, hành động back thực tế, màn hình đích và dữ liệu A/B. Gesture iOS hoặc chuyển tab chưa tính trong bốn biến thể Android này; chỉ bổ sung khi có phạm vi/build tương ứng.

<a id="case-qa-w2-s06"></a>

### QA-W2-S06 — Bỏ chỉnh sửa từ SC04

Nguồn: D09/D13; nhánh Discard tại SC04 v0.3; D-OQ-05. Case QA-W2-03.2 đã bao phủ từ chối ở SC05; case này kiểm tra điểm thoát từ SC04.

**Given** lịch hiện hành A và bản nháp B đã sửa nhưng chưa xác nhận; có thao tác Discard theo đặc tả được duyệt.

**When** bỏ chỉnh sửa từ SC04.

**Then** A không nhận thay đổi từ B. Hướng điều hướng về SC03 trong draft v0.3 và việc giữ/bỏ B cần đối chiếu quyết định đã chốt; không mặc định Discard đồng nghĩa xóa mọi bản nháp hoặc dữ liệu đã lưu.

Bằng chứng: dữ liệu A/B trước thao tác, video thoát và dữ liệu lịch hiện hành sau thao tác. Nếu kiểm tra mở lại bản nháp, ghi riêng expected theo D-OQ-05.

## Nhánh lỗi — trạng thái sinh lịch chưa xác định

<a id="case-qa-w2-s03"></a>

### QA-W2-S03 — Unknown tại SC02

Nguồn: D03/D06; R2-02 trong M03 v0.3. Toàn bộ hành vi R2-02 còn chờ PO duyệt; Mock Schema v0.1 hiện chưa có unknown trong enum MockGeneration.

**Given** fixture unknown có cách kích hoạt ổn định, schema và hành vi R2-02 đã được chốt.

**When** vào unknown, quan sát trước khi bấm nút; sau đó thử riêng hai nhánh Thử lại và Quay lại.

**Then** đối chiếu quy tắc đã được duyệt. Đề xuất R2-02 là thông báo trạng thái chưa xác định, không báo thành công/không tự sang SC03; Thử lại dùng snapshot hiện tại, Quay lại về SC01 giữ form.

Bằng chứng: scenario ID, trạng thái trả về, snapshot form và video từng nhánh. Mốc timeout do M09 bàn giao sau review, chưa đặt ngưỡng dựa trên thời gian giả lập của mock.

## Kiểm tra phi chức năng

Áp dụng [checklist giao diện/accessibility của kế hoạch gốc](w2-10-qa-usability.md#dependencies) cho màn hình được bàn giao: TalkBack đọc thông báo và trạng thái, focus khi mở/đóng hộp thoại, cỡ chữ lớn và vùng chạm trên Android. Đây vẫn là kế hoạch, chưa có kết quả đo. Cơ chế tự chuyển focus/live region cụ thể cần M03/M05/M09 thống nhất trước khi kết luận phần đó.

Với các trạng thái đã có quyết định không áp dụng, ghi N/A kèm nguồn và lý do theo build thực tế. Không sao chép toàn bộ ô N/A của ma trận draft thành kết quả kiểm thử.

## Dữ liệu và cách kích hoạt cần nhận thêm

Các mã dưới nối tiếp FX-01–15; hiện chưa có fixture được tạo hoặc bàn giao.

| Mã | Cần bàn giao | Case | Người phụ trách đề nghị |
| --- | --- | --- | --- |
| FX-16 | Luồng sinh thành công → current → draft, metadata mock và bộ nhãn đã review | S01 | M02/M03/M08, M09 hỗ trợ trigger |
| FX-17 | A/B có ít nhất hai thay đổi; điều khiển checking/result/error và quan sát dữ liệu | S02 | M02/M09; M01 chốt OQ-03 |
| FX-18 | Unknown generation, snapshot form và trigger thử lại/quay lại; thống nhất schema | S03 | M02/M09; M01 chốt R2-02 |
| FX-19 | Tác vụ đang chờ có thể hủy, kiểm soát thứ tự trả kết quả và reset | S04 | M09; M01 chốt hành vi |
| FX-20 | A/B chưa confirm, đường back thực có trong build và cách quan sát sau rời màn hình | S05 | M09/M07; M01 chốt R3-05/D-OQ-05 |
| FX-21 | A/B dirty draft, thao tác Discard và cách đối chiếu current/draft sau thoát | S06 | M02/M07/M09; M01 chốt D-OQ-05 |

Các đề xuất chặn xóa hết hoạt động (D-OQ-06), cảnh báo ngân sách thấp (D-OQ-07) và phạm vi thêm/xóa/đổi POI/đổi thứ tự (D-OQ-08) tiếp tục chờ PO. Chưa có expected đủ rõ để thêm thành case bắt buộc. Hai case CAND-REGION/CAND-STALE-CHECK trong báo cáo trước vẫn là đề xuất riêng.

Khi có fix, tạo execution retest mới, dẫn issue và build sửa theo [quy trình retest](w2-10-qa-usability.md#issues). Hiện chưa có lần retest ứng dụng.
