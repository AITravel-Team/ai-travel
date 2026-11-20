---
status: draft
reviewer: M08 — AI Experience Review
date: 2026-11-20
scope: Day 2 — Screen Contracts v0.3 review, remaining risks, M02 copy criteria, PO guidance on OQ-03a/03b
execution_authorized: false
---

# M08 — AI Experience Review · Day 2

## Căn cứ và phạm vi

Nguồn đọc theo quy định:
- `docs/reviews/m08-day1.md` (kết quả rà soát cấu trúc và rủi ro Ngày 1)
- `docs/planning/week-02-plan.md` (kế hoạch Tuần 2 và bảng phân tích OQ-01..08)
- `origin/feature/m03-screen-contracts` (commit `ebd9829`):
  - `docs/design/design-system.md` (Screen Contracts v0.3)
  - `docs/design/m03-ux-flow-screen-specification.md` (UX Flow & Screen Spec v0.3)

> [!IMPORTANT]
> **Tuyên bố phạm vi và trạng thái:**
> - Toàn bộ đối chiếu dưới đây dựa trên **văn bản đặc tả draft v0.3** của M03.
> - **Chưa có mã nguồn UI sản phẩm** (chưa có code SC-01–SC-06 trên Expo Router).
> - Đặc tả v0.3 đang ở trạng thái `[Drafted]` và `[Reviewed / Pending]`, **chưa được PO (M01) phê duyệt chính thức**.
> - Không có runtime để chạy; tài liệu này là review văn bản thiết kế, **không gán PASS** cho bất kỳ tiêu chí nào.

---

## 1. Đối chiếu Screen Contracts v0.3 (4 nhãn trạng thái, R2-02, R3-05)

*Ghi chú: Đối chiếu trên văn bản đặc tả draft; các trích dẫn sử dụng tên mục trong tài liệu.*

### 1.1. SC-03: Nhãn hiển thị lịch trình
- **Tên mục:**
  - `design-system.md` → mục `Screen Contracts SC-01 đến SC-06`
  - `m03-ux-flow-screen-specification.md` → mục `Screen Map`, mục `User Flow 10 bước (Bước 4)`, mục `Screen States Matrix` và mục `Nguyên tắc Draft vs Committed`
- **Trích dẫn ngắn:**
  > `nhãn hiển thị là "Lịch trình mẫu ($I_C$)" (không dùng "Lịch chính thức" hay từ ngữ mang hàm ý đã kiểm chứng/thẩm định tính khả thi)`
- **Kết luận:** **Đặc tả đã xử lý**. Cụm từ "Lịch chính thức" đã được thay thế hoàn toàn bằng "Lịch trình mẫu ($I_C$)" (hoặc "Lịch trình mẫu").

### 1.2. SC-02: Thông báo trạng thái thành công (Success State)
- **Tên mục:**
  - `design-system.md` → mục `Screen Contracts SC-01 đến SC-06`
  - `m03-ux-flow-screen-specification.md` → mục `User Flow 10 bước (Bước 3)` và mục `Screen States Matrix`
- **Trích dẫn ngắn:**
  > `Khi thành công hiển thị: "Đã tạo lịch trình mẫu thành công (Mock Engine)"`
- **Kết luận:** **Đặc tả đã xử lý**. Thông báo thành công được định danh nguồn tạo từ `Mock Engine`, tránh ngộ nhận là kết quả từ mô hình AI/LLM thật hoặc API backend.

### 1.3. SC-04: Nhãn trạng thái lý tưởng của bản nháp (Ideal State)
- **Tên mục:**
  - `design-system.md` → mục `Screen Contracts SC-01 đến SC-06`
  - `m03-ux-flow-screen-specification.md` → mục `Screen States Matrix` và mục `User Flow 10 bước (Bước 5)`
- **Trích dẫn ngắn:**
  > `trạng thái khi hiển thị là "Bản nháp đang được chỉnh sửa" (chưa qua Constraint Check); nút Xem lại sẵn sàng bấm (dữ liệu hiển thị bình thường không đồng nghĩa đã vượt qua Constraint Check)`
- **Kết luận:** **Đặc tả đã xử lý**. Cụm từ "Dữ liệu nháp hợp lệ" đã bị loại bỏ hoàn toàn, làm rõ bản nháp mới chỉ ở trạng thái đang sửa, chưa được kiểm tra ràng buộc.

### 1.4. SC-05: Tách biệt trạng thái Đang kiểm tra vs Đã có kết quả (Loading vs Result State)
- **Tên mục:**
  - `design-system.md` → mục `Screen Contracts SC-01 đến SC-06`
  - `m03-ux-flow-screen-specification.md` → mục `Screen Map`, mục `User Flow 10 bước (Bước 6 & 7)` và mục `Screen States Matrix`
- **Trích dẫn ngắn:**
  > `tách biệt Loading State ("Đang kiểm tra lịch trình... / Busy/Checking") và Result State (Before/After); canConfirm phụ thuộc kết quả review và policy OQ-03 (nút không mặc định "luôn mở")`
- **Kết luận:** **Đặc tả đã xử lý**. Đã phân tách rạch ròi giữa quá trình chạy kiểm tra và kết quả đối soát Before/After.

### 1.5. R2-02: Xử lý trạng thái Unknown tại SC-02 (Mock Generation)
- **Tên mục:**
  - `design-system.md` → mục `Screen Contracts SC-01 đến SC-06`
  - `m03-ux-flow-screen-specification.md` → mục `Quy tắc chi tiết bổ sung: R2-02 và R3-05 (Mục 6.3.1)`
- **Trích dẫn ngắn:**
  > `Thông báo: "Không thể xác định trạng thái sinh lịch trình mẫu. Vui lòng thử lại hoặc quay lại kiểm tra thông tin đầu vào."; cung cấp 2 nút Thử lại (Primary CTA) và Quay lại giữ nguyên dữ liệu form (Secondary CTA); tuyệt đối không tự coi unknown là thành công; không tự chuyển sang SC-03.`
- **Kết luận:** **Đặc tả đã xử lý**. Đặc tả đã có đầy đủ câu copy chuẩn, quy định 2 nút tương tác và 2 bất biến an toàn luồng.

### 1.6. R3-05: Navigation Guard tại SC-05 (Review & Confirmation)
- **Tên mục:**
  - `design-system.md` → mục `Screen Contracts SC-01 đến SC-06`
  - `m03-ux-flow-screen-specification.md` → mục `Quy tắc chi tiết bổ sung: R2-02 và R3-05 (Mục 6.3.2)`
- **Trích dẫn ngắn:**
  > `Hộp thoại cảnh báo: Tiêu đề "Thay đổi chưa được áp dụng", nội dung "Các thay đổi trong bản nháp chưa được xác nhận áp dụng vào lịch trình. Bạn có chắc muốn rời màn hình?", 2 lựa chọn "Ở lại" và "Rời màn hình". Bất biến nguyên tử: dù chọn phương án nào, bản nháp $I_D$ không bao giờ tự động áp dụng vào $I_C$.`
- **Kết luận:** **Đặc tả đã xử lý**. Đã có cơ chế chặn điều hướng khi chưa bấm xác nhận, bảo vệ tính bất biến của lịch trình hiện tại.

---

## 2. Các nguy cơ còn lại trong bản v0.3

Dù tài liệu v0.3 đã sửa các lỗi câu từ cơ bản, việc rà soát trải nghiệm người dùng và tính minh bạch của AI cho thấy 6 nguy cơ còn tồn tại:

1. **(a) Thiếu chuỗi copy cụ thể cho SC-05 khi có 0 xung đột (Clean Check Result):**
   - *Hiện trạng:* Khi mock constraint check trả về không có lỗi, tài liệu chỉ ghi chung là hiển thị Result State Before/After và `canConfirm` phụ thuộc OQ-03.
   - *Nguy cơ:* Nếu lập trình viên tự đặt copy như "Lịch trình tối ưu", "Đã xác thực khả thi" hoặc "Lịch trình hợp lệ", người dùng sẽ hiểu nhầm hệ thống AI đã bảo đảm tính khả thi thực tế ngoài đời thực (vi phạm D06).
2. **(b) Thiếu nhãn hiển thị bắt buộc cho Giá và Thời gian của từng POI/Activity:**
   - *Hiện trạng:* Schema ghi chú giá và thời gian là estimate, nhưng trong Screen Contract SC-03/SC-04 và Component Contract `TimelineCard` chưa có quy định bắt buộc nhãn hiển thị trực quan đi kèm.
   - *Nguy cơ:* Người dùng thấy các con số cụ thể (ví dụ: 150.000 đ, 08:30) mà không có nhãn disclaimer (ví dụ: "Giá tham khảo", "Thời gian dự kiến") sẽ hiểu nhầm là giá niêm yết chính xác hoặc giờ mở cửa đã được kiểm chứng (vi phạm D05/D06).
3. **(c) Thiếu chuỗi copy cụ thể cho trạng thái Loading của SC-02:**
   - *Hiện trạng:* Tài liệu chỉ ghi "Spinner xoay + thông điệp mock AI", chưa có câu text tiếng Việt cụ thể (trong khi trạng thái Unknown đã có câu chuẩn).
   - *Nguy cơ:* Lập trình viên có thể sử dụng câu copy mặc định như "AI đang tạo lịch trình tốt nhất cho bạn...", tạo cảm giác hệ thống đang gọi LLM/API thật xử lý (vi phạm D05).
4. **(d) Nguy cơ chuyển màn hình tự động (Auto-redirect) từ SC-02 sang SC-03 quá nhanh:**
   - *Hiện trạng:* Đặc tả ghi khi thành công hiển thị "Đã tạo lịch trình mẫu thành công (Mock Engine)" và tự động chuyển sang SC-03.
   - *Nguy cơ:* Nếu chuyển cảnh diễn ra tức thì, người dùng không kịp đọc nhãn "(Mock Engine)". Khi vào SC-03 thấy một lịch trình hoàn chỉnh, họ vẫn có thể tin rằng AI thật đã vừa phân tích dữ liệu thời gian thực.
5. **(e) Nhãn "Lịch trình mẫu ($I_C$)" chứa ký hiệu toán học / kỹ thuật nội bộ:**
   - *Hiện trạng:* Đặc tả v0.3 quy định nhãn hiển thị là `"Lịch trình mẫu ($I_C$)"`.
   - *Nguy cơ:* Ký hiệu `$I_C$` (Committed Itinerary) là thuật ngữ kiến trúc kỹ thuật nội bộ của đội ngũ phát triển. Đưa ký hiệu này lên giao diện người dùng cuối sẽ gây khó hiểu, kém tự nhiên và trông như lỗi hiển thị chuỗi (chưa parse KaTeX/biến). Nhãn hiển thị cho người dùng chỉ nên là `"Lịch trình mẫu"`.
6. **(f) Vòng đời lưu trữ bản nháp khi rời màn hình SC-05/SC-04 còn TBD (D-OQ-05):**
   - *Hiện trạng:* Dù R3-05 bảo vệ lịch hiện tại không bị ghi đè, việc bản nháp $I_D$ bị hủy ngay hay được lưu tạm khi người dùng chọn "Rời màn hình" vẫn là `Pending PO Decision` (D-OQ-05).
   - *Nguy cơ:* Nếu bản nháp được lưu ngầm mà không có thông báo rõ ràng, khi người dùng quay lại họ thấy các thay đổi vẫn còn và có thể lầm tưởng các thay đổi đó đã có hiệu lực chính thức.

---

## 3. Tiêu chí review copy cho M02 (Content Guidelines)

*M08 chỉ cung cấp tiêu chí đánh giá, KHÔNG tự soạn copy thay cho M02.*

Khi M02 xây dựng bộ UI copy và kịch bản cho prototype, M08 sẽ sử dụng 5 tiêu chí sau để đối soát:

1. **Tiêu chí 1 — Tính minh bạch về Mock (Minh bạch D05):**
   - Copy tại các điểm sinh lịch và đối soát phải nêu rõ bản chất là "dữ liệu mẫu" hoặc "giả lập".
   - Tuyệt đối không dùng các từ ngữ khẳng định năng lực AI thời gian thực như: *"AI đang suy nghĩ"*, *"Đang phân tích dữ liệu du lịch trực tuyến"*, *"Trí tuệ nhân tạo đã chọn lọc"*.
2. **Tiêu chí 2 — Không cam kết tính khả thi thực tế (Minh bạch D06):**
   - Khi hiển thị kết quả kiểm tra ràng buộc không có lỗi, copy không được dùng từ *"khả thi"*, *"chính thức"*, *"đã kiểm chứng"*, *"đã xác thực"*.
   - Mọi thông tin về chi phí, giờ mở cửa, thời gian di chuyển phải đi kèm từ định tính: *"ước lượng"*, *"tham khảo"*, *"dự kiến"*.
3. **Tiêu chí 3 — Rõ ràng về ranh giới Xác nhận và Áp dụng (Tuân thủ D09/D13):**
   - Phân biệt rõ hành động thao tác trên "bản nháp" với "áp dụng vào lịch trình".
   - Copy nút bấm và tiêu đề phải thể hiện rõ: thay đổi chỉ có hiệu lực sau khi bấm xác nhận cả nhóm; hành vi quay lại/từ chối/hủy sẽ không thay đổi lịch hiện hành.
4. **Tiêu chí 4 — Trạng thái lỗi và Unknown không ngụy trang thành công (Bảo vệ D06):**
   - Khi gặp lỗi hoặc thiếu dữ liệu (`unknown`), copy phải phản ánh trung thực rằng hệ thống chưa có dữ liệu, hướng dẫn rõ cách thử lại hoặc quay lại; không dùng tông giọng tích cực hay làm mờ rủi ro.
5. **Tiêu chí 5 — Ngôn ngữ tự nhiên, không lộ mã kỹ thuật:**
   - Copy phải bằng tiếng Việt tự nhiên, phù hợp ứng dụng du lịch.
   - Tuyệt đối không để lộ các định danh kỹ thuật nội bộ (`$I_C$`, `$I_D$`, mã lỗi hệ thống, mã scenario, `SC-xx`, `D-OQ-xx`) ra màn hình người dùng cuối.

---

## 4. Thông tin cho PO về OQ-03a/03b (Phân tích Lợi / Hại)

*M08 tổng hợp từ bảng câu hỏi mở trong Kế hoạch Tuần 2 (`docs/planning/week-02-plan.md`) nhằm cung cấp góc nhìn về trải nghiệm người dùng và tính tin cậy của AI. Quyết định cuối cùng thuộc thẩm quyền của PO (M01).*

Ý không gắn nhãn lấy từ kế hoạch Tuần 2; ý gắn nhãn là nhận định của M08, PO có thể bỏ qua.

### 4.1. OQ-03a: Xác nhận khi có xung đột (Conflict Gating & canConfirm)

| Phương án | Nội dung theo kế hoạch Tuần 2 | Lợi ích (Ưu điểm) | Rủi ro / Bất lợi (Nhược điểm) |
|---|---|---|---|
| **Phương án A** | Chặn hard conflict (nút Xác nhận bị khóa), chỉ cho phép soft warning kèm giải thích rõ ràng. | - Bảo vệ tính khả thi theo D06.<br>- Tránh việc người dùng vô tình áp dụng một lịch trình có lỗi logic nghiêm trọng (ví dụ: trùng giờ, địa điểm đóng cửa) (nhận định của M08). | - Cần danh mục hard/soft.<br>- Có thể làm nghẽn luồng thử nghiệm prototype nếu fixture cố ý tạo conflict mà người dùng muốn bấm thử để xem kết quả (nhận định của M08). |
| **Phương án B** | Cảnh báo rõ ràng và cho phép người dùng xác nhận áp dụng cả hard conflict lẫn soft warning (nếu PO chấp thuận giới hạn). | - Giữ quyền chọn cho người dùng.<br>- Đảm bảo luồng kiểm thử prototype diễn ra thông suốt, người dùng có thể tự chịu trách nhiệm với lựa chọn của mình (nhận định của M08). | - Người dùng có thể đánh giá AI sinh lịch kém chất lượng nếu hệ thống cho phép lưu lịch có lỗi (nhận định của M08).<br>- Không được gọi lịch còn conflict là đã khả thi.<br>- D09/D13 vẫn cấm tự áp dụng (phải bấm xác nhận mới áp dụng, không tự áp dụng). |

### 4.2. OQ-03b: Thiếu dữ liệu hoặc lỗi kiểm tra ràng buộc (Missing Data / Constraint Check Error)

| Phương án | Nội dung theo kế hoạch Tuần 2 | Lợi ích (Ưu điểm) | Rủi ro / Bất lợi (Nhược điểm) |
|---|---|---|---|
| **Phương án A** | Giữ nguyên bản nháp và chặn áp dụng vào lịch hiện hành cho đến khi kiểm tra được đầy đủ. | - Giữ draft và chặn áp dụng đến khi kiểm tra được.<br>- Ngăn chặn hoàn toàn việc đưa dữ liệu chưa xác minh vào lịch hiện hành (nhận định của M08). | - Dễ gây ức chế nếu dữ liệu POI thực tế thường xuyên thiếu giờ mở cửa/giá vé, khiến người dùng bị kẹt không thể hoàn thành lịch trình (nhận định của M08).<br>- Đây là lựa chọn hành vi, chưa có thuật toán thật. |
| **Phương án B** | Cho phép xem xét trạng thái chưa xác minh (`unknown`) và PO định rõ điều kiện cụ thể để người dùng quyết định có áp dụng hay không. | - Cho review trạng thái chưa xác minh và PO định rõ điều kiện xác nhận.<br>- Phù hợp với thực tế dữ liệu du lịch luôn có khoảng trống (nhận định của M08). | - Không được đổi unknown thành pass.<br>- Đây là lựa chọn hành vi, chưa có thuật toán thật.<br>- Phải có cơ chế cảnh báo trực quan rất mạnh để người dùng không bỏ qua rủi ro (nhận định của M08). |

---

## 5. Mục bị chặn và trạng thái kiểm thử (Blockers & Test Status)

Căn cứ hiện trạng Ngày 2, các hạng mục phụ thuộc sau chưa có đầu vào:

| Hạng mục phụ thuộc | Trạng thái | Ghi chú & Trách nhiệm |
|---|---|---|
| Bộ UI Copy tiếng Việt chi tiết | **TBD / NOT RUN** | M08 chưa thấy draft copy đầy đủ cho 6 màn hình. M08 chưa thể review từng chuỗi text thực tế. |
| Bộ Mock Data Fixtures (scenario IDs, POI data) | **TBD / NOT RUN** | M08 chưa thấy fixture set; chưa thể đối soát nhãn mock/verified/unknown trên dữ liệu mẫu. |
| Triển khai mã nguồn UI sản phẩm (SC-01–SC-06) | **NOT RUN** | Trên nhánh main tại commit fe24f9b, ứng dụng Expo mới có khung kỹ thuật (FoundationScreen.tsx), chưa có màn hình sản phẩm. |
| Đề xuất code nháp Part B (M07) | **NOT RUN** | Ghi nhận: PR #3 của M07 (nhánh M07-mobile-ui-part-b) đề xuất code nháp cho SC-03, SC-04, SC-05; M08 chưa review, trạng thái NOT RUN. |
| Ma trận kiểm thử QA-W2-01 đến QA-W2-05 | **NOT RUN** | Kế hoạch kiểm thử của M10 chưa có môi trường và dữ liệu chạy thực tế. |

> [!NOTE]
> M08 giữ nguyên trạng thái **TBD** và **NOT RUN** cho tất cả các nội dung chưa có dữ liệu thật. Không gán nhãn PASS cho bất kỳ tiêu chí runtime nào khi chưa có sản phẩm thực tế chạy được.
