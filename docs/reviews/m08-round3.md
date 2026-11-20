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
