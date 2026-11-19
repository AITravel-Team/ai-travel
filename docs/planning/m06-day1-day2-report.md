# Báo cáo Tuần 2 - Vai trò M06 (Mobile UI Part A)

**Người thực hiện:** Đỗ Thảo Dương
**Nhiệm vụ:** Phụ trách SC-01, SC-02, SC-06
**Trạng thái:** Hoàn thành tài liệu Day 1 & Day 2 (PLANNED - Chưa code source)
**Ngày báo cáo:** 19/11/2026


---

## PHẦN 1: KẾT QUẢ DAY 1 (W2-06-D1)

### 1. Đặc tả màn hình SC-01 (Trip Input)
*   **5 trường bắt buộc (Theo D11):**
    1.  Điểm đến / Khu vực: Mặc định "Đà Nẵng - Hội An".
    2.  Ngày đi: Chọn ngày khởi hành.
    3.  Số ngày: Chỉ cho phép chọn 1, 2 hoặc 3 ngày.
    4.  Số người: **Tổng số người là bắt buộc** (nhập một con số tổng).
    5.  Ngân sách: Nhập số tiền. Đơn vị **VND là đề xuất, chờ PO duyệt**.
*   **Trường tùy chọn:** Phong cách/Sở thích (Ẩm thực, Biển đảo, Văn hóa...).
*   **Các nội dung chưa chốt (không thuộc 5 trường bắt buộc):**
    *   Tách số người thành Người lớn / Trẻ em: **[ĐỀ XUẤT - CHỜ DUYỆT]**. Nếu PO không duyệt, SC-01 chỉ giữ trường tổng số người.
    *   Đơn vị tiền tệ VND: **[ĐỀ XUẤT - CHỜ DUYỆT]**.
*   **Trạng thái UI:**
    *   *Validation Error:* Viền đỏ, kèm text thông báo lỗi rõ ràng (hỗ trợ accessibility, không chỉ dùng màu sắc). Báo lỗi nếu thiếu trường bắt buộc hoặc Số ngày > 3.
    *   *Ready:* Nút "Tạo lịch trình" bật khi đủ 5 trường bắt buộc.
    *   *Loading:* Nút chuyển sang trạng thái loading (spinner), khóa các trường nhập liệu.

### 2. Đặc tả màn hình SC-02 (Mock Generation)
*   *Loading:* Vòng xoay + Text "Đang phân tích và tạo lịch trình...".
*   *Success:* Báo thành công, tự động chuyển SC-03.
*   *Error:* Báo lỗi + Nút "Thử lại" (Dùng mock data M02).
*   *Hành vi Hủy* **[ĐỀ XUẤT - CHỜ M03 xác nhận]**: Khi user bấm "Hủy" lúc đang Loading, hệ thống quay về SC-01 và giữ nguyên dữ liệu đã nhập. Không tự động ghi đè hoặc chuyển màn hình khác.

### 3. Đặc tả màn hình SC-06 (Save/Reopen)
*   **Lưu thủ công và vị trí nút "Lưu lịch trình" là ĐỀ XUẤT - CHỜ DUYỆT** (xem OQ-04a). Phương án hiện tại: nút hiển thị ở SC-05 sau khi confirm.
*   **Cần thống nhất với M03/M07:** Theo luồng hiện tại, sau khi confirm, flow chuyển về SC-03. Vì vậy vị trí đặt nút "Lưu lịch trình" (SC-05 hay SC-03) và thời điểm hiển thị nút phải được M03 (Screen Contracts) và M07 chốt trước khi triển khai.
*   **Màn hình Danh sách lịch trình đã lưu:**
    *   *Trạng thái rỗng:* Hiển thị thông báo "Chưa có lịch trình nào được lưu".
    *   *Trạng thái có dữ liệu:* Hiển thị danh sách các lịch trình (Tên chuyến đi, ngày đi, số ngày). Bấm vào để mở lại.
    *   *Lỗi đọc:* Hiển thị thông báo lỗi và nút "Thử lại".
*   *Lưu thất bại:* Hiển thị Toast "Lỗi lưu. Vui lòng thử lại".

### 4. Đề xuất Component cần M05 cung cấp
*   `AppTextInput`, `AppNumberStepper`, `AppLoading`, `AppToast`.
*   `ActionButton`: Đề xuất thêm prop `busy` (hoặc `isLoading`) để hiển thị trạng thái chờ. Sẽ thống nhất tên prop cụ thể với M05.

---

## PHẦN 2: KẾT QUẢ DAY 2 (W2-06-D2)

### 1. Ma trận Đánh giá Hợp đồng (Review Matrix)
*   *Screen Contracts (M03):*
    *   Đề xuất bổ sung chi tiết Hành vi Hủy ở SC-02 (quay về SC-01, giữ nguyên data).
    *   Cần thống nhất vị trí nút "Lưu lịch trình" với luồng sau confirm (chuyển về SC-03), phối hợp với M07.
*   *Design Tokens (M04):* Cần thống nhất token `color-border-error` cho trạng thái validation.
*   *Component Contracts (M05):* Cần thống nhất tên prop loading của nút bấm.

### 2. Đề xuất Danh sách file được phép sửa (File Allowlist)
*(Chờ M09 review và chốt đường dẫn cụ thể)*:
*   `apps/mobile/src/features/trip-input/`
*   `apps/mobile/src/features/generation/`
*   `apps/mobile/src/features/saved-itinerary/`

---

## PHẦN 3: ĐỀ XUẤT PHƯƠNG ÁN CHO OQ-04 (CHỜ M01/PO DUYỆT)
*Đây là đề xuất để M01/PO xem xét quyết định, chưa phải tiêu chuẩn triển khai.*

*   **OQ-04a (Lúc lưu):** Đề xuất **Phương án A (Thủ công)**. User bấm nút "Lưu lịch trình". Cả cơ chế lưu thủ công và vị trí nút là đề xuất, cần thống nhất với M03/M07 do luồng sau confirm chuyển về SC-03.
*   **OQ-04b (Lưu draft):** Đề xuất **Phương án A (Chỉ lưu lịch đã xác nhận)**. Theo đề xuất này, nháp đang sửa dở sẽ bị mất khi thoát app. **Hành vi mất draft này vẫn đang chờ PO duyệt**, chưa được coi là quyết định.
*   **OQ-04c (Mất mạng):** Đề xuất cho phép **đọc lại lịch trình đã lưu trên thiết bị khi mất mạng** (dùng AsyncStorage). Phạm vi chỉ giới hạn ở việc đọc dữ liệu đã lưu cục bộ, **không mở rộng sang chức năng AI/tạo lịch trình offline**.
*   **OQ-04d (Lỗi lưu):** Giữ nguyên màn hình, hiển thị Toast báo lỗi.

**Đề xuất kỹ thuật (Chờ M09 duyệt):**
*   Sử dụng thư viện `@react-native-async-storage/async-storage`.
*   Lưu dạng JSON string với Key `@ai_travel_saved_trips`.

---

## PHẦN 4: ĐỀ XUẤT PHƯƠNG ÁN CHO OQ-01 & OQ-02 (CHỜ M01/PO DUYỆT)
*Đây là các đề xuất để PO xem xét, chưa được coi là tiêu chuẩn triển khai.*

**1. Đề xuất OQ-01 (Ngân sách):**
*   **Cơ sở tính:** Giữ lựa chọn cho người dùng chọn tính theo **Người** hoặc **Cả nhóm** (Theo D12).
*   **Phạm vi chi:** Chỉ tính chi tiêu tại điểm đến (ăn uống, di chuyển nội vùng, vé tham quan). Không bao gồm vé máy bay và khách sạn (Phương án A).
*   **Định dạng tiền tệ:** **[ĐỀ XUẤT - CHỜ PO DUYỆT]** Chỉ dùng VND. Đề xuất nhập số nguyên, tự động format dấu phân cách hàng nghìn.
*   **Tách người lớn/trẻ em:** **[ĐỀ XUẤT - CHỜ PO DUYỆT]** Cần PO xác nhận có tách hay không và quy tắc tính. Trước khi được duyệt, chỉ dùng tổng số người (bắt buộc ở SC-01).

**2. Đề xuất OQ-02 (Input không hợp lệ):**
*   **Số ngày:** Bắt buộc từ 1 đến 3 ngày (Theo D02).
*   **Số người** **[ĐỀ XUẤT - CHỜ PO DUYỆT]**:
    *   Là trường bắt buộc, nhập **tổng số người** (người lớn + trẻ em, nếu sau này được tách).
    *   Chỉ nhận số nguyên. Tối thiểu **1**, tối đa **10**.
    *   Lỗi khi để trống, nhập 0, nhập số âm/số thập phân hoặc > 10: viền đỏ + text, ví dụ "Số người phải từ 1 đến 10".
*   **Ngân sách** **[ĐỀ XUẤT - CHỜ PO DUYỆT]**:
    *   Là trường bắt buộc, nhập **số nguyên, đơn vị VND**, là ngân sách **cho toàn bộ chuyến đi** (không phải theo ngày). Điểm này cần PO xác nhận.
    *   Người dùng chọn cơ sở tính: **theo Người** (mỗi người) hoặc **theo Cả nhóm** (tổng cả nhóm).
    *   Giới hạn được kiểm tra trên **ngân sách quy về mỗi người** (với "Cả nhóm" thì lấy số nhập chia cho tổng số người):
        *   Tối thiểu: **1,000,000 VND/người** (cho cả chuyến).
        *   Tối đa: **50,000,000 VND/người**.
    *   Ví dụ: 4 người, chọn "Cả nhóm", nhập 3,000,000 VND thì quy về 750,000 VND/người, nhỏ hơn mức tối thiểu nên báo lỗi. Nếu chọn "theo Người" và nhập 2,000,000 VND thì hợp lệ.
    *   Lý do không dùng mức cố định 100,000 VND: mức này quá thấp để tạo lịch trình có ý nghĩa (ăn uống, di chuyển, vé tham quan trong 1-3 ngày) và không phân biệt được người đi một mình với nhóm đông. Mức 1,000,000 VND/người là ngưỡng tối thiểu hợp lý cho chuyến ngắn 1-3 ngày tại Đà Nẵng - Hội An, đồng thời giúp chặn nhập sai hoặc thiếu số 0.
    *   Lỗi: viền đỏ + text, ví dụ "Ngân sách tối thiểu là 1,000,000 VND mỗi người" (cho thấy số đã quy đổi để người dùng hiểu vì sao bị báo lỗi).
    *   Cần PO xác nhận: (1) các mức 1,000,000 / 50,000,000, (2) ngân sách là cho cả chuyến, (3) việc quy đổi về mỗi người khi kiểm tra.
*   **Xử lý lỗi:** Viền Input chuyển đỏ, hiển thị text cảnh báo (hỗ trợ accessibility, không chỉ dùng màu sắc).

---

## PHẦN 5: TỔNG HỢP CÁC MỤC CÒN CHỜ DUYỆT

| # | Nội dung | Người duyệt |
|---|----------|-------------|
| 1 | Tách người lớn/trẻ em và quy tắc tính | M01/PO |
| 2 | Đơn vị tiền tệ chỉ VND, định dạng nhập | M01/PO |
| 3 | Lưu thủ công và vị trí nút "Lưu lịch trình" (khớp với luồng sau confirm về SC-03) | M01/PO, M03, M07 |
| 4 | Hành vi mất draft khi thoát app | M01/PO |
| 5 | Giới hạn số người (1-10); ngân sách tối thiểu 1,000,000 / tối đa 50,000,000 VND mỗi người cho cả chuyến, kiểm tra sau khi quy về mỗi người | M01/PO |
| 6 | Hành vi Hủy ở SC-02 | M03 |
| 7 | Token `color-border-error`, prop loading của `ActionButton` | M04, M05 |
| 8 | Thư viện AsyncStorage, key lưu trữ, File Allowlist | M09 |