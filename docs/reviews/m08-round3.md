---
status: draft
reviewer: M08 — AI Experience Review
date: 2026-11-20
scope: Round 3 — Đối chiếu UI Copy & Fixture mới của M02 với spec M03 và baseline Day 1/Day 2
execution_authorized: false
---

# M08 — AI Experience Review · Vòng 3

## 1. Căn cứ và phiên bản được review

### 1.1. Phiên bản tài liệu và commit đối chiếu
- **Nhánh M02:** `origin/docs/m02-w2-02-deliverables`
  - Commit được review: `5acd3eb` (`5acd3eb3c9067f227b8cb43d4e43caee4155ffe2` — *docs(m02): address W2-02 review feedback*)
  - Commit trước đó để so sánh diff: `c129d30` (`c129d30a417fb75233638897e9485f0892f97077` — *docs(m02): add W2-02 deliverables draft*)
  - File đối chiếu chính: `docs/deliverables/M02_W2-02_Deliverables.md`
- **Nhánh M03:** `origin/feature/m03-screen-contracts`
  - Commit mới nhất đọc được: `b7c43ef` (`b7c43ef153baddab29616fd6d4aab71edcd2f7e3` — *docs(design): M03 v0.3 final sync per M01 review*)
  - Files đối chiếu: `docs/design/m03-ux-flow-screen-specification.md` và `docs/design/design-system.md`
- **Lịch sử baseline review:**
  - `docs/reviews/m08-day1.md` (Baseline rà soát cấu trúc, rủi ro R1–R4)
  - `docs/reviews/m08-day2.md` (Đối chiếu Screen Contracts v0.3 của M03)

### 1.2. Tuyên bố phạm vi và nguyên tắc thẩm quyền
- **Không gán PASS:** Đây là review đối chiếu văn bản đặc tả, kịch bản và dữ liệu mẫu (mock fixture); chưa có ứng dụng runtime chạy thực tế trên thiết bị. Mọi kết luận giữ nguyên trạng thái `Draft / Pending Review`, không gán nhãn PASS cho bất kỳ tiêu chí nào.
- **Không tự chốt Open Questions:** Giữ nguyên các câu hỏi mở OQ-03a, OQ-03b, OQ-04b/D-OQ-05 và OQ-01..08 ở trạng thái `Pending PO Decision`. M08 không có thẩm quyền phê duyệt thay cho PO (M01).
- **Phân biệt rõ ràng:** Phân biệt rạch ròi giữa "đặc tả / UI copy đã được bổ sung" (bởi M02/M03) với "hành vi sản phẩm đã được PO phê duyệt". Mọi quy tắc hành vi chưa có quyết định phê duyệt chính thức từ PO (như R2-02, R3-05) phải ghi nhận trạng thái **TBD**.
- **Nguyên tắc đọc:** Giữ Day 1 làm lịch sử baseline. Mọi điểm không tìm thấy trong tài liệu đối chiếu được ghi nhận là "không thấy", không suy diễn hoặc phỏng đoán.

---

## 2. Bảng đối chiếu chi tiết các mục review cũ

### 2.1. Mục R1-04: UI Copy cho trạng thái Loading tại SC-02 (Mock Generation)
- **Vấn đề Day 1 ghi nhận:** Copy placeholder cho màn hình loading chưa được đặc tả; nguy cơ developer tự viết câu khẳng định AI thật đang phân tích thời gian thực (vi phạm D05/D06).
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 3.2):
    ```markdown
    | Loading | Đang phân tích và tạo lịch trình... |
    ```
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`, mục 3.2):
    ```markdown
    | Loading | Đang tạo lịch trình mẫu... |
    | Ghi chú dữ liệu | Kết quả hiển thị là dữ liệu mẫu, chưa phải kết quả AI thực tế. |
    ```
  - Đối chiếu M03 (`m03-ux-flow-screen-specification.md` commit `b7c43ef`, mục Screen States Matrix):
    Ghi: `Spinner xoay + thông điệp mock AI`.
- **Đánh giá & Phân biệt:** Bản trước dùng cụm từ "Đang phân tích và tạo lịch trình..." dễ tạo cảm giác thuật toán AI/LLM thật đang phân tích dữ liệu. Bản sau của M02 đã sửa thành "Đang tạo lịch trình mẫu..." và bổ sung rõ ràng dòng ghi chú minh bạch dữ liệu mẫu. Đây là đề xuất copy từ M02, cần được PO phê duyệt khi chốt bộ copy chuẩn.
- **Kết luận:** **ĐÃ XỬ LÝ** (về mặt đề xuất UI copy từ M02).

---

### 2.2. Mục R2-02: Xử lý trạng thái Unknown tại SC-02 (Mock Generation)
- **Vấn đề Day 1 ghi nhận:** Trạng thái `unknown` không có mô tả UX; người dùng không biết cần làm gì (thiếu hướng dẫn retry/back); nguy cơ bị treo hoặc màn hình trắng.
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 3.2):
    *Không thấy* dòng trạng thái `Unknown` hay nút `Back` trong bảng SC-02 (chỉ có Loading, Success, Error, Retry).
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`, mục 3.2):
    ```markdown
    | Unknown | Chưa xác định được kết quả tạo lịch trình mẫu. Vui lòng thử lại hoặc quay lại. |
    | Retry | Thử lại |
    | Back | Quay lại |
    ```
    Kèm quy tắc:
    ```markdown
    Trạng thái unknown không được xem là thành công hoặc thất bại đã xác định.
    ```
  - Đối chiếu M03 (`m03-ux-flow-screen-specification.md` commit `b7c43ef`, mục 6.3.1):
    ```markdown
    - Thông báo hiển thị (Copy chuẩn):
      "Không thể xác định trạng thái sinh lịch trình mẫu. Vui lòng thử lại hoặc quay lại kiểm tra thông tin đầu vào."
    - Hành vi tương tác (CTA Buttons):
      - Nút 1 (Primary CTA — "Thử lại"): Kích hoạt lại Mock Generation với fixture/snapshot hiện tại.
      - Nút 2 (Secondary CTA — "Quay lại"): Điều hướng quay về SC-01 (Trip Input) và giữ nguyên toàn bộ dữ liệu form đã nhập...
    - Ràng buộc bất biến cốt lõi: Tuyệt đối KHÔNG tự động coi unknown là thành công; Tuyệt đối KHÔNG tự động điều hướng sang SC-03...
    ```
- **Đánh giá & Phân biệt:** M02 đã bổ sung copy và 2 action tương ứng với spec của M03. Tuy nhiên, cần phân biệt: quy tắc R2-02 (Unknown Handling với 2 nút tương tác và điều hướng giữ form) là **đề xuất hành vi UX mới đang chờ PO (M01) phê duyệt chính thức**. M09 review kỹ thuật (timeout/retry) không thay thế quyết định sản phẩm của PO.
- **Kết luận:** **MỘT PHẦN** (Đặc tả copy đã bổ sung; Hành vi sản phẩm: **TBD** chờ PO duyệt).

---

### 2.3. Mục R2-03: Trạng thái Ready / Không có xung đột tại SC-05
- **Vấn đề Day 1 ghi nhận:** Khi `MockCheck.status = ready` hoặc không có xung đột, UI copy có thể dùng ngôn ngữ "Lịch trình đã sẵn sàng" hoặc "Lịch trình hợp lệ/khả thi", gây ngộ nhận là AI đã kiểm chứng thực tế ngoài đời (vi phạm D06).
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 3.3):
    *Không thấy* dòng nào cho kết quả kiểm tra khi không có xung đột (chỉ có Tiêu đề, Xác nhận, Từ chối).
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`, mục 3.3 và 3.5):
    ```markdown
    | SC-05 | Không có xung đột | Không phát hiện xung đột trong dữ liệu kiểm tra. |
    ```
    Kèm quy tắc giải thích:
    ```markdown
    Trạng thái không có xung đột trong dữ liệu mẫu không đồng nghĩa với lịch trình đã được xác minh thực tế.
    ```
    Và tại mục 3.5:
    ```markdown
    - Không thông báo lịch trình đã khả thi khi dữ liệu POI chưa được xác minh.
    ```
- **Đánh giá & Phân biệt:** M02 đã bổ sung câu copy trung tính ("Không phát hiện xung đột trong dữ liệu kiểm tra"), hoàn toàn tránh các từ cấm ("khả thi", "hợp lệ", "đã xác thực"). Đây là đề xuất copy đạt chuẩn minh bạch D06, cần PO duyệt trong bộ copy chung.
- **Kết luận:** **ĐÃ XỬ LÝ** (về mặt đề xuất UI copy).

---

### 2.4. Mục R3-02: Phân biệt rõ hành động Xác nhận vs Từ chối tại SC-05
- **Vấn đề Day 1 ghi nhận:** Flow ghi "Reject không đổi committed" nhưng copy nút bấm chưa phân biệt rõ ràng: Xác nhận = áp dụng toàn bộ nhóm thay đổi vào lịch hiện hành; Từ chối = giữ nguyên lịch hiện hành.
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 3.3):
    ```markdown
    | SC-05 | Xác nhận | Xác nhận tất cả thay đổi |
    | SC-05 | Từ chối | Không áp dụng thay đổi |
    ```
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`, mục 3.3):
    ```markdown
    | SC-05 | Xác nhận | Xác nhận áp dụng tất cả |
    | SC-05 | Từ chối | Giữ nguyên lịch trình hiện tại |
    ```
    Kèm quy tắc:
    ```markdown
    Việc xác nhận phải áp dụng cho toàn bộ nhóm thay đổi theo D13. Không hiển thị trạng thái đã cập nhật trước khi người dùng xác nhận.
    ```
- **Đánh giá & Phân biệt:** Bản sau đã nêu rõ hành vi áp dụng nhóm ("Xác nhận áp dụng tất cả") và hành vi từ chối ("Giữ nguyên lịch trình hiện tại"). Tuy nhiên, câu chữ của nút Từ chối có nguy cơ gây phân vân ngữ nghĩa (chi tiết tại mục 3).
- **Kết luận:** **ĐÃ XỬ LÝ** (về mặt đặc tả phân biệt 2 hành động theo D09/D13).

---

### 2.5. Mục R3-05: Navigation Guard tại SC-05 (Thoát màn hình khi chưa xác nhận)
- **Vấn đề Day 1 ghi nhận:** Chưa có đặc tả và ca kiểm thử rõ ràng cho trường hợp người dùng thoát ra khỏi SC-05 mà không bấm Xác nhận thì Committed Itinerary có bị thay đổi không.
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 5.3):
    Mô tả kịch bản QA-W2-03 / FX-03:
    ```markdown
    Expected behavior:
    - Không áp dụng thay đổi vào itinerary hiện hành.
    - Không thông báo cập nhật thành công.
    - Giữ sự phân biệt giữa Draft và itinerary đã xác nhận.
    Nội dung chờ quyết định:
    - Draft có được giữ lại sau khi người dùng từ chối hay không.
    - Chính sách lưu Draft và thời điểm lưu theo OQ-04.
    ```
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`):
    Nội dung mục 5.3 giữ nguyên không đổi so với commit `c129d30`.
  - Đối chiếu M03 (`m03-ux-flow-screen-specification.md` commit `b7c43ef`, mục 6.3.2):
    ```markdown
    - Hệ thống chặn hành vi điều hướng mặc định và hiển thị Modal/Dialog cảnh báo:
      - Tiêu đề: "Thay đổi chưa được áp dụng"
      - Nội dung (Copy): "Các thay đổi trong bản nháp chưa được xác nhận áp dụng vào lịch trình. Bạn có chắc muốn rời màn hình?"
      - Lựa chọn 1 — "Ở lại" (Stay): Đóng hộp thoại cảnh báo...
      - Lựa chọn 2 — "Rời màn hình" (Leave): Cho phép thoát khỏi SC-05...
    - Bất biến nguyên tử (Atomic Invariant): Dù người dùng chọn "Ở lại" hay "Rời màn hình", bản nháp KHÔNG BAO GIỜ được tự động áp dụng vào lịch hiện hành.
    ```
- **Đánh giá & Phân biệt:** M03 đã đặc tả chi tiết hộp thoại cảnh báo và 2 lựa chọn. M02 đã chuẩn bị kịch bản FX-03 tương thích với nguyên tắc này. Tuy nhiên, quy tắc Navigation Guard R3-05 là **đề xuất hành vi UX mới đang chờ PO (M01) phê duyệt chính thức**. Hơn nữa, việc bản nháp dở dang sau khi rời màn hình bị xóa hay giữ lại vẫn thuộc `Pending PO Decision` (D-OQ-05 / OQ-04b).
- **Kết luận:** **MỘT PHẦN** (Đặc tả thiết kế đã có; Hành vi sản phẩm: **TBD** chờ PO duyệt).

---

### 2.6. Mục R4-03: Chuẩn hóa danh mục scenarioId cho Fixture Set
- **Vấn đề Day 1 ghi nhận:** Yêu cầu kịch bản phải chọn rõ để test và tái hiện được, nhưng chưa có danh sách `scenarioId` cụ thể (chưa có fixture set).
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 6.6):
    ```markdown
    | MockGeneration.scenarioId | String ID | Required cho fixture có kịch bản | ID ổn định, tái hiện được |
    ```
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`, mục 6.6):
    ```markdown
    | MockGeneration.scenarioId | String ID | Required cho fixture có kịch bản | Dùng mã FX-01 đến FX-05; không dùng mã màn hình SC-01 đến SC-06 |
    ```
    Đồng thời, Phần 5 đã chi tiết hóa 5 fixture `FX-01` đến `FX-05` tương ứng với 5 mã kiểm thử `QA-W2-01` đến `QA-W2-05`:
    - `FX-01`: Valid Trip Input (QA-W2-01)
    - `FX-02`: Multiple Draft Changes (QA-W2-02)
    - `FX-03`: Reject/Unconfirmed Changes (QA-W2-03)
    - `FX-04`: Missing Data/Error (QA-W2-04)
    - `FX-05`: Save and Reopen (QA-W2-05)
- **Đánh giá & Phân biệt:** M02 đã chuẩn hóa định danh fixture bằng tiền tố `FX-01` đến `FX-05`, tách biệt hoàn toàn với mã màn hình `SC-xx` và gắn chặt với kế hoạch kiểm thử Tuần 2.
- **Kết luận:** **ĐÃ XỬ LÝ**.

---

## 3. Đối chiếu 4 nhãn trạng thái cụ thể

### 3.1. Nhãn "Lịch chính thức" (SC-03 Timeline)
- **Vấn đề:** Không được dùng cụm từ "Lịch chính thức" để tránh gây ngộ nhận tính khả thi đã kiểm chứng ngoài đời thực (vi phạm D06).
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 3.3):
    ```markdown
    | SC-03 | Tiêu đề | Lịch trình chuyến đi |
    ```
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`, mục 3.3):
    ```markdown
    | SC-03 | Tiêu đề | Lịch trình mẫu |
    ```
  - Đối chiếu M03 (`m03-ux-flow-screen-specification.md` commit `b7c43ef`):
    Quy định nhãn là: `"Lịch trình mẫu ($I_C$)"` (M03 ghi kèm ký hiệu $I_C$ = lịch hiện hành).
- **Đánh giá:** M02 hoàn toàn không sử dụng "Lịch chính thức", đồng thời đề xuất nhãn `"Lịch trình mẫu"` thuần Việt tự nhiên, khắc phục được việc để lộ ký hiệu toán học lịch hiện hành của M03 lên UI người dùng cuối.
- **Kết luận:** **ĐÃ XỬ LÝ**.

---

### 3.2. Nhãn "Sinh mẫu xong" / Success State tại SC-02 (Mock Generation)
- **Vấn đề:** Thông báo thành công phải nêu rõ nguồn gốc giả lập (Mock Engine), không để người dùng ngộ nhận là kết quả từ AI/LLM thật (vi phạm D05).
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 3.2):
    ```markdown
    | Success | Đã tạo lịch trình thành công |
    ```
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`, mục 3.2):
    ```markdown
    | Success | Đã tạo lịch trình mẫu thành công (Mock Engine). |
    ```
  - Đối chiếu M03 (`m03-ux-flow-screen-specification.md` commit `b7c43ef`, mục 6.3.1):
    ```markdown
    Thông báo: "Đã tạo lịch trình mẫu thành công (Mock Engine)"
    ```
- **Đánh giá:** M02 đã đồng bộ hoàn toàn với đặc tả M03, bổ sung cụm từ định danh nguồn sinh mock. (Lưu ý về từ ngữ "(Mock Engine)" xem tại mục 4).
- **Kết luận:** **ĐÃ XỬ LÝ**.

---

### 3.3. Nhãn "Dữ liệu nháp hợp lệ" / Ideal State tại SC-04 (Draft Editing)
- **Vấn đề:** Không được dùng cụm từ "Dữ liệu nháp hợp lệ" vì dữ liệu hiển thị bình thường chưa đồng nghĩa với việc đã vượt qua bước kiểm tra ràng buộc (Constraint Check).
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 3.3):
    ```markdown
    | SC-04 | Tiêu đề | Các thay đổi đang chờ xác nhận |
    ```
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`, mục 3.3):
    ```markdown
    | SC-04 | Tiêu đề | Bản nháp đang được chỉnh sửa |
    ```
  - Đối chiếu M03 (`m03-ux-flow-screen-specification.md` commit `b7c43ef`, mục Screen States Matrix):
    Quy định trạng thái hiển thị là: `"Bản nháp đang được chỉnh sửa"`.
- **Đánh giá:** M02 đã đồng bộ tiêu đề SC-04 thành "Bản nháp đang được chỉnh sửa", loại bỏ hoàn toàn các từ ngữ mang hàm ý dữ liệu đã được xác thực hay hợp lệ.
- **Kết luận:** **ĐÃ XỬ LÝ**.

---

### 3.4. Tách biệt Loading tại SC-05 (Review & Confirmation)
- **Vấn đề:** Cần tách biệt rõ ràng giữa trạng thái đang chạy kiểm tra ràng buộc (Loading State) và trạng thái hiển thị kết quả đối soát Before/After (Result State).
- **Trích nguyên văn bản trước:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `c129d30`, mục 3.3):
    *Không thấy* mục Loading cho SC-05 trong bảng (chỉ có Tiêu đề, Xác nhận, Từ chối).
- **Trích nguyên văn bản sau:**
  - File: `docs/deliverables/M02_W2-02_Deliverables.md` (commit `5acd3eb`, mục 3.3):
    ```markdown
    | SC-05 | Loading | Đang kiểm tra các thay đổi trong dữ liệu mẫu... |
    ```
  - Đối chiếu M03 (`m03-ux-flow-screen-specification.md` commit `b7c43ef`, mục Screen States Matrix):
    Quy định: `Tách biệt Loading State ("Đang kiểm tra lịch trình...") và Result State (Before/After)`.
- **Đánh giá:** M02 đã bổ sung dòng mô tả rõ ràng cho trạng thái Loading tại SC-05, nhấn mạnh phạm vi kiểm tra là "trong dữ liệu mẫu".
- **Kết luận:** **ĐÃ XỬ LÝ**.

---

## 4. Các điểm còn lại (Nhận định của M08)

Các nhận định dưới đây đại diện cho góc nhìn chuyên môn của vai trò **M08 – AI Experience Review** về độ minh bạch dữ liệu và trải nghiệm người dùng, **không tự quyết định thay PO (M01)**:

### 4.1. Sự khác biệt về chuỗi thông báo Unknown tại SC-02 giữa M02 và M03
- **Hiện trạng trích dẫn:**
  - M03 đề xuất (`m03-ux-flow-screen-specification.md` mục 6.3.1):
    > *"Không thể xác định trạng thái sinh lịch trình mẫu. Vui lòng thử lại hoặc quay lại kiểm tra thông tin đầu vào."*
  - M02 đề xuất (`M02_W2-02_Deliverables.md` mục 3.2):
    > *"Chưa xác định được kết quả tạo lịch trình mẫu. Vui lòng thử lại hoặc quay lại."*
- **Nhận định của M08:**
  - Cả hai câu đều truyền tải đúng bản chất của trạng thái `unknown` và gợi ý hai hành động khắc phục (Thử lại / Quay lại).
  - Bản của M03 nêu rõ mục đích của hành động quay lại ("kiểm tra thông tin đầu vào"), giúp người dùng hiểu vì sao nên quay lại SC-01 nếu thử lại nhiều lần vẫn thất bại.
  - Bản của M02 ngắn gọn hơn, phù hợp với không gian hiển thị trên màn hình di động hẹp.
  - *Kiến nghị:* M02 và M03 cần ngồi lại thống nhất một chuỗi văn bản duy nhất trước khi bàn giao cho M06 lập trình; câu chữ cuối cùng cần được PO (M01) phê duyệt.

### 4.2. Nút "Giữ nguyên lịch trình hiện tại" (SC-05) có thể bị hiểu nhầm
- **Hiện trạng trích dẫn:**
  - M02 đề xuất (`M02_W2-02_Deliverables.md` mục 3.3):
    > `| SC-05 | Từ chối | Giữ nguyên lịch trình hiện tại |`
- **Nhận định của M08:**
  - Cụm từ "Giữ nguyên lịch trình hiện tại" về mặt kỹ thuật phản ánh đúng nguyên tắc bảo vệ Committed Itinerary (lịch hiện hành không đổi).
  - Tuy nhiên, trong ngữ cảnh người dùng vừa dành thời gian chỉnh sửa nhiều hoạt động trên bản nháp, từ "hiện tại" có thể bị hiểu nhầm thành "lịch trình với các thay đổi tôi vừa làm". Người dùng có thể băn khoăn: "Hiện tại là cái ban đầu hay cái tôi vừa sửa xong?".
  - Hơn nữa, việc bản nháp dở dang sau khi bấm nút này sẽ bị hủy bỏ (discard) hay được lưu tạm vẫn đang là câu hỏi mở chưa có quyết định của PO (D-OQ-05 / OQ-04b).
  - *Kiến nghị:* Cân nhắc dùng từ ngữ rạch ròi hơn như: *"Hủy bỏ thay đổi nháp"* hoặc *"Quay lại lịch ban đầu (bỏ thay đổi)"*, kèm hộp thoại xác nhận nếu việc từ chối đồng nghĩa với việc xóa sạch các chỉnh sửa vừa thực hiện. Quyết định này phụ thuộc việc PO chốt D-OQ-05.

### 4.3. Cụm từ "(Mock Engine)" xuất hiện trực tiếp trong copy người dùng
- **Hiện trạng trích dẫn:**
  - M02 đề xuất (`M02_W2-02_Deliverables.md` mục 3.2):
    > `| Success | Đã tạo lịch trình mẫu thành công (Mock Engine). |`
  - M03 đề xuất (`m03-ux-flow-screen-specification.md` mục 6.3.1):
    > `Khi thành công hiển thị: "Đã tạo lịch trình mẫu thành công (Mock Engine)"`
- **Nhận định của M08:**
  - Mục đích đưa cụm từ này là nhằm tuân thủ nghiêm ngặt D05 (minh bạch đây là dữ liệu giả lập, không gọi API LLM thật).
  - Tuy nhiên, cụm từ tiếng Anh `"Mock Engine"` là thuật ngữ kỹ thuật của lập trình viên. Đối với nhóm người dùng mục tiêu (PER-01: sinh viên, giới trẻ 18–25 tuổi), chuỗi này tạo cảm giác khó hiểu, xa lạ, hoặc trông giống như một lỗi debug chưa được gỡ bỏ trước khi release.
  - Bản thân M02 đã bổ sung một dòng rất tốt ngay bên dưới: *"Ghi chú dữ liệu: Kết quả hiển thị là dữ liệu mẫu, chưa phải kết quả AI thực tế."*
  - *Kiến nghị:* Thay vì chèn thẳng cụm từ kỹ thuật `(Mock Engine)` vào tiêu đề thông báo chính, nên sử dụng tiếng Việt tự nhiên như: *"Đã tạo lịch trình mẫu thành công"* kèm nhãn tag nhỏ hoặc phụ đề: *"(Dữ liệu mô phỏng)"* hoặc hiển thị dòng ghi chú dữ liệu mẫu như M02 đã đề xuất.

### 4.4. Dữ liệu Giá và Giờ chưa có căn cứ xác minh (R1-02, R1-03 vẫn giữ TBD)
- **Hiện trạng trích dẫn:**
  - M02 đề xuất trong cấu trúc Mock Data Schema (bảng 6.6) và fixture FX-01, FX-04:
    - `POI.openingHours`: nullable, *cần nguồn xác minh và quy ước giờ*.
    - `POI.visitDuration`: nullable estimate, *đơn vị cần được xác định*.
    - `POI.estimatedPrice`: nullable estimate, *currency và phạm vi giá cần xác định*.
    - `Activity.start / end`: *có thể thiếu, timezone/format cần review*.
    - `Activity.priceEstimate`: *currency và coverage TBD*.
- **Nhận định của M08:**
  - M02 đã xử lý rất chuẩn mực về mặt mô hình dữ liệu: không tự ý bịa giờ mở cửa, giá vé hay thời lượng tham quan, để giá trị `null` và nhãn `unknown` khi chưa có dữ liệu.
  - Tuy nhiên, trên phương diện giao diện người dùng (UI Copy và Screen Contracts), **vẫn chưa có quy định bắt buộc về nhãn hiển thị trực quan** (như "Giá tham khảo", "Giờ dự kiến") đi kèm các con số khi render trên `TimelineCard` (SC-03) hay `DraftCard` (SC-04).
  - Nếu thiếu nhãn này, khi fixture đưa vào các con số minh họa cụ thể (ví dụ: 150.000 đ, 08:30), người dùng cuối vẫn có thể lầm tưởng đó là giá niêm yết chính thức hoặc giờ hoạt động chính xác.
  - *Kết luận:* Mục **R1-02** và **R1-03** tiếp tục giữ trạng thái **TBD** cho đến khi Screen Contracts hoặc Component Contracts khóa nhãn disclaimer hiển thị bắt buộc vào đặc tả component.

---

## 5. Trạng thái câu hỏi mở và thẩm quyền PO (OQ-03a/03b, OQ-04b/D-OQ-05)

M08 tái khẳng định nguyên tắc phân định thẩm quyền: M08 không tự chốt bất kỳ câu hỏi mở nào. Các câu hỏi mở dưới đây tiếp tục giữ trạng thái chờ PO (M01) ra quyết định:

| Mã câu hỏi mở | Nội dung | Trạng thái | Tác động đến trải nghiệm AI & UI Copy |
|---|---|---|---|
| **OQ-03a** | Điều kiện `canConfirm`: Cho phép xác nhận khi có xung đột (hard/soft conflict policy)? | `Pending PO Decision` | Quyết định nút Xác nhận tại SC-05 bị khóa hoàn toàn hay mở kèm cảnh báo. |
| **OQ-03b** | Xử lý khi thiếu dữ liệu hoặc lỗi kiểm tra ràng buộc (Missing data / Check error)? | `Pending PO Decision` | Quyết định việc cho phép áp dụng lịch khi có dữ liệu `unknown` hay chặn tuyệt đối. |
| **OQ-04b / D-OQ-05** | Vòng đời của bản nháp sau khi Discard (SC-04) hoặc Reject (SC-05): Giữ lại nháp hay xóa sạch? | `Pending PO Decision` | Quyết định microcopy giải thích cho nút "Giữ nguyên lịch trình hiện tại" và thông báo cảnh báo khi rời màn hình. |
| **OQ-01 / OQ-02** | Tiền tệ, phạm vi ngân sách, giá trị mặc định và quy tắc validation đầu vào | `Pending PO Decision` | Quyết định copy thông báo lỗi và cảnh báo biên tại form nhập liệu SC-01. |

---

## 6. Tổng kết trạng thái đối chiếu Vòng 3

| Hạng mục đối chiếu | Đánh giá Vòng 3 | Ghi chú & Thẩm quyền |
|---|---|---|
| **R1-04** (Loading copy SC-02) | **ĐÃ XỬ LÝ** | M02 đã đổi thành "Đang tạo lịch trình mẫu..." kèm ghi chú dữ liệu mẫu. |
| **R2-02** (Unknown state SC-02) | **MỘT PHẦN** | Đã bổ sung copy & nút Back/Retry; Hành vi UX: **TBD** chờ PO duyệt. |
| **R2-03** (Copy kết quả không xung đột SC-05) | **ĐÃ XỬ LÝ** | M02 dùng "Không phát hiện xung đột trong dữ liệu kiểm tra", minh bạch D06. |
| **R3-02** (Copy Confirm vs Reject SC-05) | **ĐÃ XỬ LÝ** | Đã phân biệt "Xác nhận áp dụng tất cả" vs "Giữ nguyên lịch trình hiện tại". |
| **R3-05** (Navigation Guard SC-05) | **MỘT PHẦN** | M03 có spec guard, M02 có FX-03; Hành vi UX: **TBD** chờ PO duyệt (D-OQ-05 mở). |
| **R4-03** (Scenario IDs cho Fixture) | **ĐÃ XỬ LÝ** | M02 đã chuẩn hóa mã `FX-01` đến `FX-05`, tách biệt với mã màn hình `SC-xx`. |
| Nhãn **"Lịch chính thức"** | **ĐÃ XỬ LÝ** | Thay bằng "Lịch trình mẫu", không dùng từ "chính thức", không lộ ký hiệu toán học lịch hiện hành. |
| Nhãn **"Sinh mẫu xong"** (Success SC-02) | **ĐÃ XỬ LÝ** | Đã gắn định danh nguồn `(Mock Engine)`, đồng bộ với M03. |
| Nhãn **"Dữ liệu nháp hợp lệ"** (SC-04) | **ĐÃ XỬ LÝ** | Đã đổi tiêu đề thành "Bản nháp đang được chỉnh sửa", không dùng từ "hợp lệ". |
| **Loading SC-05** | **ĐÃ XỬ LÝ** | Đã bổ sung "Đang kiểm tra các thay đổi trong dữ liệu mẫu...". |
| **R1-02 & R1-03** (Nhãn giá/giờ trên UI) | **TBD** | Schema đã quy định null/estimate nhưng chưa khóa nhãn bắt buộc trên UI contract. |
| **Runtime Implementation** | **NOT RUN** | Chưa có code UI sản phẩm SC-01–SC-06 trên Expo; không gán nhãn PASS. |

---

## 7. Baseline cập nhật: main 281632c

### 7.1. Căn cứ và phiên bản đối chiếu
- **Commit đối chiếu:** `281632c` (`281632c Merge pull request #11 from AITravel-Team/feat/week2-shared-contracts`).
- **Phạm vi tài liệu và code trên nhánh:**
  - `docs/deliverables/M02_W2-02_Deliverables.md` (v0.1 + mục đồng bộ baseline kỹ thuật 21/11/2026).
  - `docs/design/m03-ux-flow-screen-specification.md` (v0.3).
  - `docs/design/design-system.md` (v0.5 — Screens v0.5, Mock Schema v0.3, Components v0.2, Tokens v0.2).
  - `docs/product/decision-log.md` (đặc biệt các bản ghi phê duyệt mới: PO-2026-11-20-01, PO-2026-11-20-02, PO-2026-11-21-01).
  - Mã nguồn mobile mới xuất hiện: `apps/mobile/src/app/*.tsx`, `apps/mobile/src/components/*`, `apps/mobile/src/contracts/types.ts`, `apps/mobile/src/services/storage/*`.
- **Nguyên tắc thẩm quyền & chất lượng:**
  - **Không gán PASS:** Toàn bộ trạng thái tiếp tục giữ `Pending Review / Draft`. Không cấp nhãn PASS khi chưa có kiểm thử runtime thực tế trên thiết bị.
  - **Không tự chốt Open Questions:** Tôn trọng ranh giới thẩm quyền của PO (M01); các OQ chưa có quyết định tiếp tục duy trì trạng thái pending.
  - **Phân định rạch ròi:** Phân biệt "đặc tả/đề xuất đã bổ sung" trong tài liệu M02/M03/M05 với "policy PO đã duyệt" trong `decision-log.md`.

---

### 7.2. Đối chiếu chi tiết các mục đã review ở Vòng 3 so với bản hiện tại trong main (281632c)

| Hạng mục | Trích nguyên văn bản hiện tại trong main `281632c` (kèm file + dòng) | Kết luận đối chiếu | Ghi chú đánh giá AI & Thẩm quyền PO |
|---|---|---|---|
| **R1-04**<br>(Loading copy SC-02) | • `docs/deliverables/M02_W2-02_Deliverables.md` (L112-113):<br>`\| Loading \| Đang tạo lịch trình mẫu... \|`<br>`\| Ghi chú dữ liệu \| Kết quả hiển thị là dữ liệu mẫu, chưa phải kết quả AI thực tế. \|`<br>• `docs/design/m03-ux-flow-screen-specification.md` (L299):<br>`Spinner xoay + thông điệp mock AI; thời gian ước lượng giả lập (1–2s), không phải SLA.`<br>• `docs/design/design-system.md` (L164):<br>`loading/success/error/unknown; nhãn lịch trình mẫu; ... không backend LLM thật, không coi delay mock là SLA` | **KHÔNG ĐỔI** | Copy đề xuất của M02 giữ nguyên, bảo đảm tính minh bạch dữ liệu mẫu theo D05/D06. Chưa có thay đổi mới. |
| **R2-02**<br>(Xử lý Unknown SC-02) | • `docs/deliverables/M02_W2-02_Deliverables.md` (L116-120):<br>`\| Unknown \| Chưa xác định được kết quả tạo lịch trình mẫu. Vui lòng thử lại hoặc quay lại. \|`<br>`\| Retry \| Thử lại \|`<br>`\| Back \| Quay lại \|`<br>`Trạng thái unknown không được xem là thành công hoặc thất bại đã xác định.`<br>• `docs/design/m03-ux-flow-screen-specification.md` (L322-329):<br>`Copy chuẩn: "Không thể xác định trạng thái sinh lịch trình mẫu. Vui lòng thử lại hoặc quay lại kiểm tra thông tin đầu vào."`<br>`Nút 1: "Thử lại"; Nút 2: "Quay lại" (giữ nguyên toàn bộ dữ liệu form đã nhập)`<br>`Tuyệt đối KHÔNG tự động coi unknown là thành công; Tuyệt đối KHÔNG tự động điều hướng sang SC-03...`<br>• `apps/mobile/src/contracts/types.ts` (L5):<br>`export type MockGenerationStatus = 'idle' \| 'loading' \| 'success' \| 'error' \| 'unknown';`<br>• `docs/product/decision-log.md` (L330, L355):<br>`Sinh lịch lỗi cho phép thử lại hoặc về form, giữ dữ liệu đã nhập. Kết quả đến trễ không tự chuyển màn hình.`<br>`Generation Status tách Check Status... notChecked/checking/hard/error/unknown chặn confirm` | **ĐÃ ĐỔI**<br>(về chính sách PO & contract types);<br>**KHÔNG ĐỔI**<br>(về chuỗi copy đề xuất) | **Chỗ đổi:** PO-2026-11-20-02 và PO-2026-11-21-01 đã chính thức duyệt nguyên tắc: sinh lịch lỗi cho thử lại/về form giữ input, kết quả trễ không tự chuyển màn hình; và tách biệt `MockGenerationStatus` ('unknown') khỏi check status trong code contract (`types.ts` L5).<br>**Chưa đổi:** Chuỗi văn bản chi tiết giữa M02 và M03 vẫn còn lệch nhau; copy cụ thể và hành vi Hủy khi đang loading **vẫn pending PO phê duyệt**. |
| **R2-03**<br>(Không xung đột SC-05) | • `docs/deliverables/M02_W2-02_Deliverables.md` (L132, L136-137, L157):<br>`\| SC-05 \| Không có xung đột \| Không phát hiện xung đột trong dữ liệu kiểm tra. \|`<br>`Trạng thái không có xung đột trong dữ liệu mẫu không đồng nghĩa với lịch trình đã được xác minh thực tế.`<br>`- Không thông báo lịch trình đã khả thi khi dữ liệu POI chưa được xác minh.`<br>• `docs/design/design-system.md` (L167, L226):<br>`Tách checking/result; chặn hard/error/unknown; soft-only cho confirm nếu không hard/error/unknown.`<br>• `docs/product/decision-log.md` (L328, L355):<br>`Cho xác nhận khi chỉ có soft warning nếu không có hard conflict, error hoặc unknown... không báo đã khả thi thực địa.` | **ĐÃ ĐỔI**<br>(về chính sách PO);<br>**KHÔNG ĐỔI**<br>(về chuỗi copy đề xuất) | **Chỗ đổi:** PO-2026-11-20-02 và PO-2026-11-21-01 đã chốt policy: chỉ cho confirm khi không có hard conflict/error/unknown và phải gắn đúng draft revision; không báo đã khả thi thực địa.<br>**Chưa đổi:** Câu copy trung tính của M02 ("Không phát hiện xung đột trong dữ liệu kiểm tra") được giữ nguyên. |
| **R3-02**<br>(Xác nhận vs Từ chối SC-05) | • `docs/deliverables/M02_W2-02_Deliverables.md` (L133-134):<br>`\| SC-05 \| Xác nhận \| Xác nhận áp dụng tất cả \|`<br>`\| SC-05 \| Từ chối \| Giữ nguyên lịch trình hiện tại \|`<br>• `docs/design/design-system.md` (L167, L175):<br>`Batch confirm chủ động; Sửa tiếp giữ draft; Từ chối yêu cầu xác nhận bỏ thay đổi... không đổi Ic (PO-2026-11-20-02)`<br>• `docs/product/decision-log.md` (L329):<br>`Hủy/Từ chối yêu cầu xác nhận bỏ thay đổi; không ảnh hưởng lịch trình hiện hành. Chỉ bỏ thay đổi sau khi người dùng xác nhận.` | **ĐÃ ĐỔI**<br>(về chính sách PO);<br>**KHÔNG ĐỔI**<br>(về chuỗi copy đề xuất) | **Chỗ đổi:** PO-2026-11-20-02 đã phê duyệt nguyên tắc: Hủy/Từ chối bắt buộc phải có bước xác nhận bỏ thay đổi và không làm ảnh hưởng current itinerary.<br>**Chưa đổi:** Copy nút của M02 vẫn ghi "Giữ nguyên lịch trình hiện tại" (nguy cơ hiểu lầm ngữ nghĩa theo mục 4.2). Copy nút bấm và hộp thoại xác nhận bỏ thay đổi **vẫn pending PO phê duyệt**. |
| **R3-05**<br>(Navigation Guard SC-05) | • `docs/deliverables/M02_W2-02_Deliverables.md` (L260-270):<br>`Expected behavior: Không áp dụng thay đổi vào itinerary hiện hành... Nội dung chờ quyết định: Draft có được giữ lại sau khi người dùng từ chối hay không...`<br>• `docs/design/m03-ux-flow-screen-specification.md` (L336-343):<br>`Tiêu đề: "Thay đổi chưa được áp dụng"`<br>`Nội dung: "Các thay đổi trong bản nháp chưa được xác nhận áp dụng vào lịch trình. Bạn có chắc muốn rời màn hình?"`<br>`Lựa chọn: "Ở lại" / "Rời màn hình"`<br>`Bất biến: Dù người dùng chọn "Ở lại" hay "Rời màn hình", bản nháp Id KHÔNG BAO GIỜ được tự động áp dụng vào lịch hiện tại Ic.`<br>• `docs/design/design-system.md` (L167, L179):<br>`Sửa tiếp giữ draft, Hủy/Từ chối xác nhận bỏ thay đổi... R3-05 ngoài hành vi đã nêu vẫn pending; không tự apply`<br>• `docs/product/decision-log.md` (L329, L294):<br>`Không tự duyệt toàn bộ R3-05. Chỉ duyệt Sửa tiếp giữ draft; Hủy/Từ chối yêu cầu xác nhận bỏ thay đổi... Copy/nút/đích điều hướng, Back/gesture/rời màn hình khác, background/đóng app... còn pending.` | **ĐÃ ĐỔI**<br>(về phạm vi duyệt của PO);<br>**KHÔNG ĐỔI**<br>(về đặc tả modal của M03) | **Chỗ đổi:** PO-2026-11-20-02 làm rõ chỉ duyệt nhánh Hủy/Từ chối hỏi xác nhận bỏ thay đổi; các trường hợp navigation guard khác (rời màn hình, gesture back, background, kill app) của R3-05 **chưa được duyệt toàn bộ, tiếp tục pending PO**.<br>**Chưa đổi:** Đặc tả modal cảnh báo trong M03 giữ nguyên. |
| **R4-03**<br>(Danh mục scenarioId Fixture) | • `docs/deliverables/M02_W2-02_Deliverables.md` (L451, L197-321, L563):<br>`MockGeneration.scenarioId: Dùng mã FX-01 đến FX-05; không dùng mã màn hình SC-01 đến SC-06`<br>`L563: Fixture storage test đã cập nhật; FX-01–05 trong báo cáo vẫn là draft minh họa, chưa tuyên bố bộ fixture ứng dụng đã tích hợp/kiểm thử.`<br>• `docs/design/design-system.md` (L227, L265):<br>`Fixture hiện đã triển khai chỉ là fixture của storage tests; FX-01–05 trong báo cáo M02 còn cần chuyển thành dữ liệu tích hợp.`<br>• `apps/mobile/src/contracts/types.ts` (L102-107):<br>`export interface MockGeneration { scenarioId: string; status: MockGenerationStatus; ... }` | **ĐÃ ĐỔI**<br>(về trạng thái kỹ thuật và đối chiếu);<br>**KHÔNG ĐỔI**<br>(về quy ước mã FX-01..05) | **Chỗ đổi:** M02 và Design System cập nhật baseline làm rõ: FX-01–05 trong báo cáo vẫn là draft minh họa; bộ fixture thực tế hiện có trên repo mới chỉ là fixture phục vụ unit test của storage (`apps/mobile/tests/storage/tripStorage.test.mjs`).<br>**Chưa đổi:** Quy ước tiền tố mã `FX-01` đến `FX-05` tách biệt khỏi `SC-xx` giữ nguyên. |
| **Nhãn "Lịch chính thức"**<br>(SC-03) | • `docs/deliverables/M02_W2-02_Deliverables.md` (L126): `\| SC-03 \| Tiêu đề \| Lịch trình mẫu \|`<br>• `docs/design/m03-ux-flow-screen-specification.md` (L149, L161, L205, L263, L300, L371): `nhãn hiển thị là "Lịch trình mẫu ($I_C$)"`<br>• `docs/design/design-system.md` (L165, L172): `nhãn hiển thị là "Lịch trình mẫu ($I_C$)"`<br>• `apps/mobile/src/app/timeline.tsx` (L4): `<PlaceholderScreen title="SC-03, SC-04, SC-05 Timeline, Draft và Review" owner="M07" />` | **KHÔNG ĐỔI** | Cụm từ "Lịch chính thức" hoàn toàn không còn xuất hiện trong toàn bộ tài liệu. Tuy nhiên, phát hiện vi phạm Issue #20 do để lộ ký hiệu `$I_C$` trong đặc tả và lộ mã `SC-xx` trong placeholder UI (chi tiết mục 7.3). |
| **Nhãn "Sinh mẫu xong"**<br>(Success SC-02) | • `docs/deliverables/M02_W2-02_Deliverables.md` (L114):<br>`\| Success \| Đã tạo lịch trình mẫu thành công (Mock Engine). \|`<br>• `docs/design/m03-ux-flow-screen-specification.md` (L107-108, L195 vs L262, L299, L319):<br>L107, L195: `"Đã tạo lịch trình mẫu thành công"`<br>L262, L299, L319: `"Đã tạo lịch trình mẫu thành công (Mock Engine)"`<br>• `docs/design/design-system.md` (L164): `Mock success/error; ... nhãn lịch trình mẫu` | **KHÔNG ĐỔI**<br>(trong M02);<br>**ĐÃ ĐỔI**<br>(lệch nội bộ trong M03) | Trong M02 vẫn giữ nguyên cụm `(Mock Engine)`. Trong M03 có sự không đồng nhất: sơ đồ và tóm tắt bỏ cụm `(Mock Engine)`, nhưng chi tiết States Matrix và mục 6.3.1 vẫn giữ. Cụm từ kỹ thuật này vi phạm tiêu chí UX của Issue #20 (mục 7.3). |
| **Nhãn "Dữ liệu nháp hợp lệ"**<br>(SC-04) | • `docs/deliverables/M02_W2-02_Deliverables.md` (L128): `\| SC-04 \| Tiêu đề \| Bản nháp đang được chỉnh sửa \|`<br>• `docs/design/m03-ux-flow-screen-specification.md` (L162, L214, L264, L301, L440): `"Bản nháp đang được chỉnh sửa"`<br>• `docs/design/design-system.md` (L172): `"Bản nháp đang sửa"` | **KHÔNG ĐỔI** | Không xuất hiện từ "hợp lệ". Cả M02 và M03 giữ vững tiêu đề "Bản nháp đang được chỉnh sửa", bảo đảm người dùng không ngộ nhận dữ liệu đã qua kiểm tra. |
| **Loading SC-05** | • `docs/deliverables/M02_W2-02_Deliverables.md` (L131):<br>`\| SC-05 \| Loading \| Đang kiểm tra các thay đổi trong dữ liệu mẫu... \|`<br>• `docs/design/m03-ux-flow-screen-specification.md` (L87, L163, L223, L265, L302):<br>`Loading State ("Đang kiểm tra lịch trình...")`<br>• `docs/design/design-system.md` (L174):<br>`tại SC-05 tách biệt Loading State ("Đang kiểm tra lịch trình...") và Result State (Before/After)` | **KHÔNG ĐỔI** | Đã tách biệt rõ ràng Loading State và Result State. Câu chữ giữa M02 ("trong dữ liệu mẫu") và M03 ("Đang kiểm tra lịch trình...") vẫn có độ lệch nhỏ nhưng đều đạt tiêu chí phân tách trạng thái. |

---

### 7.3. Rà soát chuyên sâu theo tiêu chí Issue #20

#### 7.3.1. Copy mock không hứa AI thật / verified / khả thi thực địa
- **Đánh giá:** **TUÂN THỦ TỐT VỀ NGUYÊN TẮC**, nhưng **CÒN TỒN TẠI TỪ NGỮ KỸ THUẬT**.
- Các tài liệu đều quán triệt nghiêm ngặt D05 và D06:
  - M02 (`M02_W2-02_Deliverables.md` L46, L113, L136, L156-157): Khẳng định "chưa phải kết quả AI thực tế", "không đồng nghĩa với lịch trình đã được xác minh thực tế", cấm hiển thị mock dưới nhãn verified.
  - M03 (`m03-ux-flow-screen-specification.md` L161, L263, L300): Nhấn mạnh "không dùng từ ngữ mang hàm ý đã kiểm chứng/thẩm định tính khả thi".
  - Design System (`design-system.md` L164, L185): Ghi rõ dữ liệu thiếu giữ unknown, không hứa hẹn thuật toán thật.
- **Điểm cần khắc phục:** Cụm từ tiếng Anh kỹ thuật `(Mock Engine)` vẫn xuất hiện tại M02 (L114) và M03 (L262, L299, L319). Đối với người dùng phổ thông (PER-01), đây là thuật ngữ nội bộ, gây cảm giác khó hiểu hoặc giống lỗi hiển thị.

#### 7.3.2. Giá và Giờ ghi rõ tính chất minh họa
- **Đánh giá:** **ĐẠT VỀ MẶT SCHEMA DỮ LIỆU**, **CHƯA ĐẠT TRÊN UI CONTRACT (TBD)**.
- Trong schema (`M02_W2-02_Deliverables.md` L429-431, L441-444 và `apps/mobile/src/contracts/types.ts` L41-43, L51-55): các trường `openingHours`, `visitDuration`, `estimatedPrice`, `Activity.start/end`, `priceEstimate` đều nullable và gắn nhãn estimate.
- Tuy nhiên, trên UI component contract (`design-system.md` L88) và Screen Contracts: **chưa có quy định bắt buộc về nhãn disclaimer hiển thị trực tiếp** (ví dụ: "Giá tham khảo", "Giờ dự kiến") đi kèm các con số trên thẻ `TimelineCard` (SC-03) và `DraftCard` (SC-04). Mục **R1-02 và R1-03 tiếp tục giữ trạng thái TBD**.
- Về ngân sách: PO-2026-11-20-02 (mục 1-2) và PO-2026-11-21-01 (Baseline 4) đã chốt coverage và nguyên tắc: hiển thị rõ khoản tính/loại trừ; chia lẻ hiển thị xấp xỉ có nhãn, giữ nguyên tổng nhóm chuẩn VND. Format và rounding hiển thị cụ thể vẫn pending.

#### 7.3.3. Trạng thái Unknown / Error không hiển thị như thành công
- **Đánh giá:** **TUÂN THỦ ĐẦY ĐỦ VÀ NHẤT QUÁN**.
- Quy tắc R2-02 tại M03 L328-329 cấm tuyệt đối việc coi unknown là thành công hoặc tự động chuyển sang SC-03.
- Design System (L37, L90, L226) quy định token `unknown` không dùng màu success; `MockCheckStatus` có giá trị `unknown` riêng và chặn nút xác nhận.
- Contract code (`apps/mobile/src/contracts/types.ts` L3, L5) tách riêng `MockGenerationStatus` và `MockCheckStatus`, đều có giá trị `'unknown'`.
- PO-2026-11-21-01 (Baseline 2) đã phê duyệt nguyên tắc `notChecked/checking/hard/error/unknown` chặn xác nhận.

#### 7.3.4. Nút Xác nhận / Hủy rõ nghĩa
- **Đánh giá:** **ĐÃ CÓ QUY ĐỊNH POLICY, CẦN CHUẨN HÓA COPY**.
- M02 đề xuất: "Xác nhận áp dụng tất cả" và "Giữ nguyên lịch trình hiện tại" (L133-134).
- PO-2026-11-20-02 (mục 6, L329) đã phê duyệt nguyên tắc: Sửa tiếp giữ draft; Hủy/Từ chối bắt buộc phải có bước xác nhận bỏ thay đổi và không ảnh hưởng current itinerary.
- Nhận định M08: Cụm từ "Giữ nguyên lịch trình hiện tại" dễ gây phân vân ngữ nghĩa (người dùng không rõ "hiện tại" là bản nháp vừa sửa xong hay bản gốc ban đầu). Cần chuẩn hóa thành: *"Hủy bỏ thay đổi"* kèm hộp thoại hỏi lại trước khi thoát luồng sửa.

#### 7.3.5. Danh mục chuỗi vi phạm lộ mã kỹ thuật (SC-xx, D-OQ, OQ-xx, biến nháp $I_C$) hiển thị cho người dùng
Rà soát toàn bộ cây thư mục trên commit `281632c` phát hiện các chuỗi vi phạm tiêu chí hiển thị của Issue #20 sau đây:

| STT | File vi phạm | Số dòng | Chuỗi copy vi phạm | Loại vi phạm | Đánh giá & Kiến nghị khắc phục |
|---|---|---|---|---|---|
| 1 | `apps/mobile/src/components/PlaceholderScreen.tsx` | L7 | `label: 'SC-01, SC-02 Trip Input và Mock Generation'` | Lộ mã màn hình `SC-01, SC-02` | **CẦN THAY TRƯỚC KHI THÀNH UI SẢN PHẨM:** Chuỗi này được render trực tiếp ra thẻ `<Link>` trên giao diện di động. Cần đổi thành tên thân thiện người dùng: `"Nhập thông tin & Tạo lịch trình"`. Đây là màn hình giữ chỗ kỹ thuật tạm (PlaceholderScreen), chưa phải copy sản phẩm; ghi nhận để owner thay khi làm màn hình thật. Không phải lỗi đã vào sản phẩm. |
| 2 | `apps/mobile/src/components/PlaceholderScreen.tsx` | L8 | `label: 'SC-03, SC-04, SC-05 Timeline, Draft và Review'` | Lộ mã màn hình `SC-03, SC-04, SC-05` | **CẦN THAY TRƯỚC KHI THÀNH UI SẢN PHẨM:** Render ra thẻ `<Link>`. Cần đổi thành: `"Lịch trình, Chỉnh sửa & Xem lại"`. Đây là màn hình giữ chỗ kỹ thuật tạm (PlaceholderScreen), chưa phải copy sản phẩm; ghi nhận để owner thay khi làm màn hình thật. Không phải lỗi đã vào sản phẩm. |
| 3 | `apps/mobile/src/components/PlaceholderScreen.tsx` | L9 | `label: 'SC-06 Save/Reopen'` | Lộ mã màn hình `SC-06` | **CẦN THAY TRƯỚC KHI THÀNH UI SẢN PHẨM:** Render ra thẻ `<Link>`. Cần đổi thành: `"Lịch trình đã lưu"`. Đây là màn hình giữ chỗ kỹ thuật tạm (PlaceholderScreen), chưa phải copy sản phẩm; ghi nhận để owner thay khi làm màn hình thật. Không phải lỗi đã vào sản phẩm. |
| 4 | `apps/mobile/src/app/trip-input.tsx` | L4 | `title="SC-01, SC-02 Trip Input và Mock Generation"` | Lộ mã màn hình `SC-01, SC-02` | **CẦN THAY TRƯỚC KHI THÀNH UI SẢN PHẨM:** `title` được truyền vào `PlaceholderScreen` và render ra thẻ `<Text>` tiêu đề cỡ 24pt đập vào mắt người dùng. Cần bỏ mã `SC-01, SC-02`. Đây là màn hình giữ chỗ kỹ thuật tạm (PlaceholderScreen), chưa phải copy sản phẩm; ghi nhận để owner thay khi làm màn hình thật. Không phải lỗi đã vào sản phẩm. |
| 5 | `apps/mobile/src/app/timeline.tsx` | L4 | `title="SC-03, SC-04, SC-05 Timeline, Draft và Review"` | Lộ mã màn hình `SC-03, SC-04, SC-05` | **CẦN THAY TRƯỚC KHI THÀNH UI SẢN PHẨM:** Render ra tiêu đề màn hình. Cần bỏ mã `SC-03, SC-04, SC-05`. Đây là màn hình giữ chỗ kỹ thuật tạm (PlaceholderScreen), chưa phải copy sản phẩm; ghi nhận để owner thay khi làm màn hình thật. Không phải lỗi đã vào sản phẩm. |
| 6 | `apps/mobile/src/app/saved-trips.tsx` | L4 | `title="SC-06 Save/Reopen"` | Lộ mã màn hình `SC-06` | **CẦN THAY TRƯỚC KHI THÀNH UI SẢN PHẨM:** Render ra tiêu đề màn hình. Cần bỏ mã `SC-06`. Đây là màn hình giữ chỗ kỹ thuật tạm (PlaceholderScreen), chưa phải copy sản phẩm; ghi nhận để owner thay khi làm màn hình thật. Không phải lỗi đã vào sản phẩm. |
| 7 | `docs/design/m03-ux-flow-screen-specification.md` | L161, L205, L263, L300, L371 | `nhãn hiển thị là "Lịch trình mẫu ($I_C$)"` | Lộ biến nháp / ký hiệu toán học `$I_C$` | **VI PHẠM TRONG ĐẶC TẢ COPY:** Đặc tả ghi rõ chuỗi hiển thị cho người dùng có chứa ký hiệu toán học `$I_C$`. Developer căn cứ vào đây sẽ hiển thị nguyên văn lên UI. Cần loại bỏ `($I_C$)`, chỉ giữ `"Lịch trình mẫu"`. |
| 8 | `docs/design/design-system.md` | L165 | `nhãn hiển thị là "Lịch trình mẫu ($I_C$)"` | Lộ biến nháp / ký hiệu toán học `$I_C$` | **VI PHẠM TRONG ĐẶC TẢ CONTRACT:** Tương tự M03, cần xóa bỏ ký hiệu `$I_C$` khỏi nhãn hiển thị người dùng. |
| 9 | `docs/deliverables/M02_W2-02_Deliverables.md` & `m03-ux-flow-screen-specification.md` | M02: L114<br>M03: L262, L299, L319 | `"Đã tạo lịch trình mẫu thành công (Mock Engine)"` | Lộ thuật ngữ engine kỹ thuật `(Mock Engine)` | **KHÔNG PHÙ HỢP PER-01:** Chứa biệt ngữ lập trình `(Mock Engine)`. Cần chuyển thành tiếng Việt tự nhiên: `"Đã tạo lịch trình mẫu thành công"` kèm chú thích phụ `"(Dữ liệu mô phỏng)"` hoặc dòng ghi chú minh bạch dữ liệu mẫu. |

---

### 7.4. Phân định ranh giới: Đề xuất / đặc tả bổ sung vs Policy PO đã duyệt

Căn cứ `docs/product/decision-log.md` (PO-2026-11-20-01, PO-2026-11-20-02, PO-2026-11-21-01), M08 làm rõ ranh giới thẩm quyền:

1. **Các nội dung ĐÃ ĐƯỢC PO PHÊ DUYỆT (Policy Approved):**
   - **Baseline 21/11/2026 (PO-2026-11-21-01):**
     - `Activity.name`: bổ sung độc lập, sửa nhãn không đổi `poiId` hoặc tên POI gốc.
     - `Conflict & Unknown`: Conflict chuẩn hóa code/severity/message/activityIds; tách riêng `GenerationStatus` và `CheckStatus`; `notChecked/checking/hard/error/unknown` chặn confirm; soft-only được confirm sau review nếu không có trạng thái chặn; kết quả gắn draft revision; sửa mới làm vô hiệu kết quả cũ.
     - `ActionButton`: chuẩn hóa props `label`, `busy`, `disabled`, `variant`, `onPress`, `accessibilityLabel`; busy hiện spinner và chặn bấm lặp.
     - `Budget precision`: tổng nhóm nguyên VND là chuẩn; chia lẻ hiển thị xấp xỉ có nhãn, không tính ngược tổng từ số làm tròn.
   - **Baseline 20/11/2026 (PO-2026-11-20-01 & PO-2026-11-20-02):**
     - D01–D13 giữ nguyên hiệu lực.
     - Phạm vi ngân sách (Coverage): tính ăn uống, di chuyển nội vùng, vé tham quan; loại trừ lưu trú, đi/đến khu vực, chi cá nhân; hiển thị rõ cho người dùng.
     - Không tự gán giá trị mặc định cho sở thích và phương tiện tùy chọn.
     - Hard conflict: gồm thời gian không hợp lệ và hoạt động chồng giờ; chặn xác nhận.
     - Sửa tiếp giữ draft; Hủy/Từ chối yêu cầu xác nhận bỏ thay đổi, không ảnh hưởng lịch hiện hành.
     - Sinh lịch lỗi cho thử lại hoặc về form giữ input; kết quả trễ không tự chuyển màn hình.
     - Lưu thủ công từ Timeline; mở lại được kể cả khi không có mạng; chuyến mới tạo record, chuyến đã mở cập nhật record, lỗi lưu giữ dữ liệu cho thử lại.

2. **Các nội dung ĐỀ XUẤT / ĐẶC TẢ BỔ SUNG (Chưa duyệt / Pending PO):**
   - Toàn bộ chuỗi UI Copy chi tiết cho các trạng thái Unknown, Hủy khi đang loading, Modal Navigation Guard R3-05, và nút Từ chối SC-05: **đang chờ PO duyệt bộ chữ chuẩn**.
   - Toàn bộ hộp thoại cảnh báo và interceptor của R3-05 khi thoát bằng nút Back hệ thống, gesture vuốt cạnh, chuyển tab hoặc đưa app vào background: **chưa được duyệt toàn bộ**.
   - Danh mục mã lỗi và ngưỡng soft conflict (Soft Taxonomy): **chưa được duyệt**, cấm tự tiện bổ sung mã giả.
   - Định dạng hiển thị cụ thể của tiền tệ (format, rounding xấp xỉ) và giới hạn trần tiền: **vẫn pending**.
   - Bộ fixture `FX-01` đến `FX-05` trong báo cáo M02: **là draft minh họa, chưa tích hợp runtime**.
   - Bộ component UI và các màn hình nghiệp vụ SC-01 đến SC-06: **chưa có lệnh code, chưa triển khai implementation**.

---

### 7.5. Tổng kết cập nhật Vòng 3 và các hạng mục không xác minh được

#### 7.5.1. Bảng tổng kết đối chiếu cập nhật
| Nhóm hạng mục | Đánh giá cập nhật trên `main 281632c` | Trạng thái thẩm quyền |
|---|---|---|
| **R1-04** (Loading SC-02) | **KHÔNG ĐỔI** so với bản đã review | Đề xuất copy đạt chuẩn minh bạch D05/D06; chờ PO duyệt copy chuẩn. |
| **R2-02** (Unknown SC-02) | **ĐÃ ĐỔI** (policy PO & types); **KHÔNG ĐỔI** (chuỗi copy) | Policy retry/về form đã duyệt; `MockGenerationStatus` có unknown; copy cụ thể **pending PO**. |
| **R2-03** (Không xung đột SC-05) | **ĐÃ ĐỔI** (policy PO); **KHÔNG ĐỔI** (chuỗi copy) | Policy soft-only/revision đã duyệt; copy trung tính M02 đạt chuẩn D06. |
| **R3-02** (Xác nhận vs Từ chối SC-05) | **ĐÃ ĐỔI** (policy PO); **KHÔNG ĐỔI** (chuỗi copy) | Policy xác nhận bỏ thay đổi đã duyệt; copy nút Từ chối cần sửa tránh hiểu nhầm; **pending PO**. |
| **R3-05** (Navigation Guard SC-05) | **ĐÃ ĐỔI** (phạm vi duyệt); **KHÔNG ĐỔI** (đặc tả M03) | PO chỉ duyệt nhánh Hủy/Từ chối; các nhánh guard khác và modal **vẫn pending PO**. |
| **R4-03** (Scenario IDs) | **ĐÃ ĐỔI** (baseline làm rõ); **KHÔNG ĐỔI** (mã FX-01..05) | FX-01..05 là draft minh họa; fixture test mới chỉ có cho storage unit test; **chưa có runtime fixture**. |
| Nhãn **"Lịch chính thức"** | **KHÔNG ĐỔI** (đã loại bỏ); **PHÁT HIỆN CHUỖI CẦN THAY** | Không còn từ "chính thức"; phát hiện vi phạm lộ biến `$I_C$` trong M03/Design System và lộ `SC-xx` trên UI placeholder. |
| Nhãn **"Sinh mẫu xong"** | **KHÔNG ĐỔI** (M02); **LỆCH NỘI BỘ** (M03) | Cụm `(Mock Engine)` vi phạm tiêu chí thân thiện PER-01; kiến nghị đổi thành `(Dữ liệu mô phỏng)`. |
| Nhãn **"Dữ liệu nháp hợp lệ"** | **KHÔNG ĐỔI** | Giữ vững "Bản nháp đang được chỉnh sửa", không dùng từ "hợp lệ". |
| **Loading SC-05** | **KHÔNG ĐỔI** | Tách biệt Loading State và Result State rõ ràng. |
| **R1-02 & R1-03** (Nhãn giá/giờ) | **TBD** | Chưa khóa nhãn disclaimer bắt buộc vào component spec. |
| **Issue #20 Copy Validation** | **PHÁT HIỆN 9 CHUỖI VI PHẠM** | Liệt kê chi tiết tại mục 7.3.5 (lộ mã `SC-xx`, lộ `$I_C$`, lộ `(Mock Engine)`). |

#### 7.5.2. Các hạng mục không xác minh được (Unverified)
1. **Trải nghiệm UI runtime thực tế:** Hiện tại trên nhánh `main 281632c`, ứng dụng Expo mới chỉ có khung nền tảng (`FoundationScreen.tsx`), 3 route giữ chỗ (`trip-input.tsx`, `timeline.tsx`, `saved-trips.tsx`) hiển thị component tạm `PlaceholderScreen.tsx`, và module lưu trữ kỹ thuật `tripStorageCore.ts`. Chưa có bất kỳ màn hình nghiệp vụ nào (SC-01 đến SC-06) được xây dựng hay render thực tế.
2. **Khả năng hiển thị nhãn disclaimer giá/giờ trên giao diện:** Chưa có component thẻ `TimelineCard` hay `DraftCard` được lập trình, không thể kiểm chứng việc hiển thị trực quan các nhãn "Giá tham khảo" / "Giờ dự kiến".
3. **Cơ chế Navigation Guard trên thiết bị thật:** Chưa có navigation interceptor cài đặt trong Expo Router để kiểm tra hành vi chặn vuốt gesture back trên iOS hay nút back cứng trên Android.

