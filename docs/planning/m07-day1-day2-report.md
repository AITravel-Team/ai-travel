# Báo cáo Tuần 2 — Vai trò M07 (Mobile UI Part B)

**Nhiệm vụ:** Phụ trách SC-03 (Timeline), SC-04 (Draft Editing), SC-05 (Review & Confirmation)  
**Trạng thái:** Hoàn thành tài liệu Day 1 & Day 2 (W2-07-D1 & W2-07-D2) + Bộ mã nguồn nháp sẵn sàng cho Gate Day 3  
**Căn cứ quyết định:** [Decision Log](../product/decision-log.md) (D01, D02, D03, D09, D10, D11, D12, D13) & [Screen Contracts v0.1](../design/design-system.md#screens)

---

## PHẦN 1: KẾT QUẢ DAY 1 (W2-07-D1) — RÀ SOÁT NHU CẦU & COMPONENT

### 1. Đặc tả màn hình SC-03 (Timeline)
* **Mục tiêu:** Hiển thị lịch trình chuyến đi theo từng ngày và thứ tự mốc thời gian.
* **Nguyên tắc bất biến:**
  * Chỉ hiển thị 1–3 ngày tại Đà Nẵng – Hội An theo D02.
  * **Không hiển thị bản đồ (Map)** theo quyết định D10 (bản đồ không bắt buộc / deferred).
* **Trạng thái UI:**
  * `populated`: Hiển thị danh sách hoạt động kèm mốc giờ (`start` - `end`), địa điểm, ước tính di chuyển và chi phí.
  * `empty` / `no-result`: Trạng thái rỗng khi chưa có lịch hoặc lỗi sinh lịch trình.
  * `error` / `unknown`: Trạng thái dữ liệu chưa kiểm chứng.
* **Thao tác chính:** Chuyển đổi qua lại giữa các ngày (DayHeader); nút "Chỉnh sửa lịch trình" để mở SC-04.

### 2. Đặc tả màn hình SC-04 (Draft Editing)
* **Mục tiêu:** Cho phép người dùng chỉnh sửa thông tin các hoạt động trên **Bản nháp (Draft)**.
* **Nguyên tắc bất biến (D09 & D13):**
  * Tách rời hoàn toàn `draftItinerary` và `committedItinerary`. Mọi thao tác sửa đổi ở SC-04 chỉ tác động vào `draftItinerary`.
  * Lịch trình chính thức (`committedItinerary`) tuyệt đối **không bị thay đổi** trong suốt quá trình người dùng thao tác tại SC-04.
* **Trạng thái UI:**
  * `clean`: Bản nháp chưa có thay đổi nào so với lịch gốc.
  * `dirty`: Đang có thay đổi chưa qua kiểm tra. Hiển thị banner cảnh báo số lượng mục đã chỉnh sửa.
  * `checking`: Trạng thái đang chạy mock kiểm tra ràng buộc.
* **Thao tác chính:**
  * Bấm sửa hoạt động $\rightarrow$ Mở form/modal cập nhật giờ, tên hoạt động.
  * Nút "Xem lại & Kiểm tra thay đổi" $\rightarrow$ Chuyển sang SC-05.
  * Nút "Hủy bỏ nháp" (Discard) $\rightarrow$ Hoàn tác toàn bộ thay đổi, giữ nguyên 100% lịch gốc và quay về SC-03.

### 3. Đặc tả màn hình SC-05 (Review & Confirmation)
* **Mục tiêu:** Hiển thị tổng hợp thay đổi (Diff), cảnh báo hệ quả và xung đột; thực hiện xác nhận cả nhóm một lần.
* **Nguyên tắc bất biến (D09 & D13):**
  * Hệ thống chỉ đề xuất thay đổi, người dùng xác nhận mới áp dụng.
  * Xác nhận theo nhóm (Batch Confirmation): Áp dụng tất cả thay đổi cùng lúc khi bấm xác nhận.
  * Nếu người dùng bấm **Từ chối (Reject)** hoặc thoát giữa chừng $\rightarrow$ Không áp dụng bất kỳ thay đổi nào vào lịch hiện hành.
* **Trạng thái UI:**
  * `unreviewed`: Mới chuyển từ SC-04 sang.
  * `ready`: Không có xung đột chặn, nút xác nhận ở trạng thái khả dụng.
  * `conflict`: Phát hiện xung đột (ví dụ: mốc thời gian trùng lặp hoặc giờ kết thúc trước giờ bắt đầu). Nút xác nhận bị khóa hoặc cảnh báo theo OQ-03.
* **Thao tác chính:**
  * "Xác nhận áp dụng toàn bộ (Batch Confirm)" $\rightarrow$ Ghi đè draft vào committed và chuyển về SC-03.
  * "Quay lại sửa tiếp" $\rightarrow$ Trở về SC-04 giữ nguyên dữ liệu draft.
  * "Từ chối tất cả thay đổi" $\rightarrow$ Hủy bỏ nháp, quay về SC-03 với lịch gốc.

### 4. Đề xuất Component cần M05 cung cấp
* `DayHeader`: Hỗ trợ hiển thị tab các ngày (Day 1..3), prop `selectedDayIndex`, event `onSelectDay`.
* `TimelineCard`: Hỗ trợ 2 chế độ (`interactionMode: 'view' | 'draft'`).
* `ActionButton`: Các biến thể `primary`, `secondary`, `danger`, hỗ trợ prop `disabled` và `busy`.
* `FeedbackBanner`: Hiển thị thông báo với các mức `severity: 'error' | 'warning' | 'success' | 'unknown'`.
* `ReviewConfirmationPanel`: Khung tổng hợp diff và danh sách xung đột.

---

## PHẦN 2: KẾT QUẢ DAY 2 (W2-07-D2) — TEST MATRIX & ALLOWLIST

### 1. Ma trận kiểm thử Part B (Test Matrix)

| Test ID | Kịch bản / Thao tác | Điều kiện tiên quyết | Kết quả mong đợi (Có căn cứ D/Contracts) | Tình trạng |
| :--- | :--- | :--- | :--- | :--- |
| **M07-01** | Mở SC-03 Timeline xem lịch trình | Có mock itinerary hợp lệ | Hiển thị đúng 3 ngày Đà Nẵng - Hội An, các mốc giờ, không hiển thị bản đồ (D10). | `READY` |
| **M07-02** | Sửa hoạt động #1 trên SC-04 | Đang ở SC-03 $\rightarrow$ bấm Sửa | Dữ liệu cập nhật vào `draftItinerary`; `committedItinerary` hoàn toàn không đổi (D09). | `READY` |
| **M07-03** | Tiếp tục sửa hoạt động #2 trên SC-04 | Đã sửa hoạt động #1 | Cả 2 thay đổi nằm trong `pendingChanges`; lịch hiện hành vẫn giữ nguyên trạng (D13). | `READY` |
| **M07-04** | Chuyển sang SC-05 Review rồi thoát về SC-03 | Đang ở SC-05, chưa confirm | Lịch trình hiện hành không bị áp dụng thay đổi (D09/D13). | `READY` |
| **M07-05** | Bấm Từ chối (Reject) tại SC-05 | Đang ở SC-05 | Toàn bộ thay đổi bị hủy; lịch hiện hành giữ nguyên 100% (D09/D13). | `READY` |
| **M07-06** | Bấm Xác nhận (Batch Confirm) tại SC-05 | SC-05 ở trạng thái `ready` | Cả nhóm thay đổi được áp dụng vào `committedItinerary`; SC-03 hiển thị dữ liệu mới. | `READY` |
| **M07-07** | Phát hiện xung đột (Conflict) tại SC-05 | Mock check trả về conflict | Hiển thị danh sách xung đột; khóa nút xác nhận nếu là Hard Conflict theo OQ-03. | `READY` |

### 2. Danh sách file được phép chỉnh sửa (Allowlist)
M07 đề xuất phạm vi file sở hữu độc quyền, không gây xung đột với M05, M06, M09:
* `apps/mobile/src/features/itinerary/types.ts`
* `apps/mobile/src/features/itinerary/mockData.ts`
* `apps/mobile/src/features/itinerary/itineraryReducer.ts`
* `apps/mobile/src/features/itinerary/components/SharedComponentsMock.tsx`
* `apps/mobile/src/features/itinerary/SC03_TimelineView.tsx`
* `apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx`
* `apps/mobile/src/features/itinerary/SC05_ReviewConfirmationView.tsx`
* `apps/mobile/src/features/itinerary/ItineraryModule.tsx`
* `apps/mobile/src/features/itinerary/index.ts`

---

## PHẦN 3: ĐỀ XUẤT CHO OQ-03 (CHỜ M01/PO DUYỆT)
*Đây là đề xuất kỹ thuật từ M07 để PO xem xét:*

* **OQ-03a (Xử lý khi có xung đột):**  
  * Đề xuất **Phương án A (Chặn hard conflict, cảnh báo soft conflict)**:
    * *Hard Conflict:* Trùng lặp giờ, giờ kết thúc trước giờ bắt đầu $\rightarrow$ **Khóa nút Confirm**, bắt buộc người dùng quay lại sửa.
    * *Soft Conflict:* Khoảng cách di chuyển gấp gáp hoặc thời gian tham quan ngắn $\rightarrow$ Hiển thị cảnh báo màu vàng nhưng vẫn cho phép Confirm nếu người dùng chấp nhận.
* **OQ-03b (Thiếu dữ liệu / Lỗi kiểm tra mock):**  
  * Giữ trạng thái `unknown`, cảnh báo người dùng và không tự ý chuyển thành `pass`.
* **Hành vi Discard / Reject:**  
  * Khi người dùng bấm "Hủy bỏ nháp" hoặc "Từ chối", xóa sạch `draftItinerary` trong memory và trở về lịch cũ.

---

## PHẦN 4: TỔNG HỢP CÁC MỤC CHỜ THỐNG NHẤT

| # | Nội dung | Bên liên quan |
|---|----------|---------------|
| 1 | Quyết định chính thức về OQ-03 (Hard/Soft conflict policy) | M01/PO |
| 2 | Duyệt Allowlist và lệnh mở Gate Day 3 | M01 & M09 |
| 3 | Bàn giao interface chính thức của Component Library | M05 |
| 4 | Thống nhất vị trí nút "Lưu lịch trình" (SC-03 hay SC-05) | M06 & M03 |
