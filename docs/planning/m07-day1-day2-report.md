# Báo cáo Tuần 2 — Vai trò M07 (Mobile UI Part B) v0.2

**Nhiệm vụ:** Phụ trách SC-03 (Timeline), SC-04 (Draft Editing), SC-05 (Review & Confirmation)  
**Trạng thái:** Hoàn thành tài liệu Day 1 & Day 2 (W2-07-D1 & W2-07-D2 — Docs-only). Toàn bộ source code thử nghiệm đã được tách sang nhánh riêng `experimental/m07-itinerary-ui` để chờ duyệt Gate Day 3.  
**Căn cứ quyết định:** [Decision Log](../product/decision-log.md) (D01, D02, D03, D09, D10, D11, D12, D13), [Screen Contracts v0.1](../design/design-system.md#screens) & Ý kiến review của M01.

---

## PHẦN 1: KẾT QUẢ DAY 1 (W2-07-D1) — RÀ SOÁT NHU CẦU & COMPONENT

### 1. Đặc tả màn hình SC-03 (Timeline)
* **Mục tiêu:** Hiển thị lịch trình chuyến đi theo từng ngày và thứ tự mốc thời gian.
* **Nguyên tắc cốt lõi đã chốt:**
  * Chỉ hiển thị 1–3 ngày tại Đà Nẵng – Hội An theo D02.
  * **Không triển khai bản đồ (Map)** trong phạm vi Tuần 2 theo quyết định D10 (bản đồ không bắt buộc / deferred trong MVP).
* **Trạng thái UI dự kiến:**
  * `populated`: Hiển thị danh sách hoạt động kèm mốc giờ (`start` - `end`), địa điểm, ước tính di chuyển và chi phí. Nhãn dữ liệu phải ghi rõ `mock` theo D05 vì chưa có dữ liệu thực địa đã xác minh.
  * `empty` / `no-result`: Trạng thái rỗng khi chưa có lịch hoặc lỗi tạo lịch.
  * `error` / `unknown`: Trạng thái lỗi hoặc dữ liệu chưa xác định; phải hiển thị style cảnh báo/trung tính, tuyệt đối không hiển thị dạng success.
* **Thao tác chính:** Chuyển đổi qua lại giữa các ngày (`DayHeader`); nút chuyển sang chỉnh sửa bản nháp SC-04. Vị trí nút "Lưu lịch trình" (ở SC-03 hay SC-05) là **[Pending — Chờ M03/M06/PO thống nhất luồng]**.

### 2. Đặc tả màn hình SC-04 (Draft Editing)
* **Mục tiêu:** Cho phép người dùng chỉnh sửa thông tin các hoạt động trên **Bản nháp (Draft)**.
* **Nguyên tắc cốt lõi (D09 & D13):**
  * Tách rời hoàn toàn `draftItinerary` và `committedItinerary`. Mọi thao tác sửa đổi ở SC-04 chỉ tác động vào `draftItinerary`.
  * Lịch trình chính thức (`committedItinerary`) tuyệt đối **không bị thay đổi** trong suốt quá trình người dùng thao tác tại SC-04.
  * Không ghi nhận pending change nếu người dùng mở sửa nhưng dữ liệu thực tế không thay đổi so với bản gốc.
* **Trạng thái UI dự kiến:**
  * `clean`: Bản nháp chưa có thay đổi nào so với lịch gốc.
  * `dirty`: Đang có thay đổi chưa qua kiểm tra. Hiển thị banner thông tin số lượng mục đã chỉnh sửa.
  * `checking`: Trạng thái đang chạy mock kiểm tra ràng buộc.
* **Thao tác chính:**
  * Bấm sửa hoạt động $\rightarrow$ Mở form/modal cập nhật giờ, tên hoạt động.
  * Nút "Xem lại & Kiểm tra thay đổi" $\rightarrow$ Chuyển sang SC-05.
  * Nút "Hủy bỏ nháp" (Discard) $\rightarrow$ Hoàn tác toàn bộ thay đổi, giữ nguyên 100% lịch gốc và quay về SC-03. Chính sách xóa hẳn hay lưu tạm draft khi Discard là **[ĐỀ XUẤT - CHỜ PO DUYỆT TẠI OQ-04/D-OQ-05]**.

### 3. Đặc tả màn hình SC-05 (Review & Confirmation)
* **Mục tiêu:** Hiển thị tổng hợp thay đổi (Diff), cảnh báo hệ quả và xung đột; thực hiện xác nhận cả nhóm một lần.
* **Nguyên tắc cốt lõi (D09 & D13):**
  * Hệ thống chỉ đề xuất thay đổi, người dùng xác nhận mới áp dụng.
  * Xác nhận theo nhóm (Batch Confirmation): Áp dụng tất cả thay đổi cùng lúc khi bấm xác nhận.
  * Nếu người dùng bấm **Từ chối (Reject)** hoặc thoát giữa chừng $\rightarrow$ Không áp dụng bất kỳ thay đổi nào vào lịch hiện hành.
  * **Lưu ý quan trọng theo review M01:** Không được kết luận "Lịch trình khả thi" chỉ vì không phát hiện hard conflict trong mock check; kết quả mock không bảo đảm tính khả thi ngoài đời thực.
* **Trạng thái UI dự kiến:**
  * `unreviewed`: Mới chuyển từ SC-04 sang.
  * `ready`: Không phát hiện xung đột thời gian trong bộ mock check.
  * `conflict`: Phát hiện xung đột (ví dụ: mốc thời gian trùng lặp hoặc giờ kết thúc trước giờ bắt đầu).
  * `unknown` / `error`: Trạng thái kiểm tra lỗi hoặc chưa xác định. Phải dùng style trung tính, không hiển thị màu xanh success.
* **Thao tác chính:**
  * "Xác nhận áp dụng toàn bộ (Batch Confirm)" $\rightarrow$ Ghi đè draft vào committed và chuyển về SC-03. Điều kiện cho phép xác nhận phụ thuộc **[Pending PO Decision — OQ-03]**. Reducer phải tự bảo vệ điều kiện này, không chỉ dựa vào thuộc tính disabled của nút bấm.
  * "Quay lại sửa tiếp" $\rightarrow$ **Phải điều hướng về SC-04 và giữ nguyên draft đang sửa** (đã sửa lỗi điều hướng nhầm về SC-03).
  * "Từ chối tất cả thay đổi" (Reject) $\rightarrow$ Hủy áp dụng, quay về SC-03 với lịch gốc. Hành vi giữ hay dọn dẹp draft là **[Pending PO Decision — OQ-03/D-OQ-05]**.

### 4. Đề xuất Component cần M05 cung cấp (Tránh chuẩn UI song song)
* `DayHeader`: Hỗ trợ hiển thị tab các ngày (Day 1..3), prop `selectedDayIndex`, event `onSelectDay`.
* `TimelineCard`: Hỗ trợ 2 chế độ (`interactionMode: 'view' | 'draft'`).
* `ActionButton`: Các biến thể `primary`, `secondary`, `danger`, hỗ trợ prop `disabled` và `busy`.
* `FeedbackBanner`: Hiển thị thông báo phân biệt rõ 4 mức `severity: 'error' | 'warning' | 'success' | 'unknown'` (đặc biệt `unknown` dùng style xám trung tính, không dùng màu xanh của `success`).
* `ReviewConfirmationPanel`: Khung tổng hợp diff và danh sách xung đột.

---

## PHẦN 2: KẾT QUẢ DAY 2 (W2-07-D2) — TEST MATRIX & ALLOWLIST

### 1. Ma trận kiểm thử Part B (Test Matrix)
*Toàn bộ các test case dưới đây ở trạng thái **NOT RUN** vì chưa có lệnh triển khai code và chưa chạy kiểm thử thực tế. Các kết quả mong đợi phụ thuộc OQ-03 được đánh dấu `[Pending OQ-03]`.*

| Test ID | Kịch bản / Thao tác | Điều kiện tiên quyết | Kết quả mong đợi (Có căn cứ D/Contracts) | Tình trạng |
| :--- | :--- | :--- | :--- | :--- |
| **M07-01** | Mở SC-03 Timeline xem lịch trình | Có mock itinerary hợp lệ | Hiển thị đúng 3 ngày Đà Nẵng - Hội An, các mốc giờ, không hiển thị bản đồ (D10). Toàn bộ dữ liệu gắn nhãn `mock` (D05). | `NOT RUN` |
| **M07-02** | Sửa hoạt động #1 trên SC-04 | Đang ở SC-03 $\rightarrow$ bấm Sửa | Dữ liệu cập nhật vào `draftItinerary`; `committedItinerary` hoàn toàn không đổi (D09). Nếu sửa trùng dữ liệu cũ thì không tăng pending change. | `NOT RUN` |
| **M07-03** | Tiếp tục sửa hoạt động #2 trên SC-04 | Đã sửa hoạt động #1 | Cả 2 thay đổi nằm trong `pendingChanges`; lịch hiện hành vẫn giữ nguyên trạng (D13). | `NOT RUN` |
| **M07-04** | Chuyển sang SC-05 Review rồi bấm "Quay lại sửa tiếp" | Đang ở SC-05 | Điều hướng quay lại SC-04, dữ liệu draft và pending changes được giữ nguyên vẹn. | `NOT RUN` |
| **M07-05** | Bấm Từ chối (Reject) tại SC-05 | Đang ở SC-05 | Lịch hiện hành giữ nguyên 100% (D09/D13). Việc xóa sạch hay lưu nháp phụ thuộc: `[Pending OQ-03 — Chờ PO duyệt]`. | `NOT RUN` |
| **M07-06** | Bấm Xác nhận (Batch Confirm) tại SC-05 khi không có xung đột | SC-05 ở trạng thái `ready` | Cả nhóm thay đổi được áp dụng vào `committedItinerary`; SC-03 hiển thị dữ liệu mới (D13). Điều kiện xác nhận chi tiết: `[Pending OQ-03 — Chờ PO duyệt]`. | `NOT RUN` |
| **M07-07** | Phát hiện xung đột (Conflict) tại SC-05 | Mock check trả về conflict | Hiển thị danh sách xung đột. Chính sách chặn hoàn toàn nút Confirm hay cho phép xác nhận kèm cảnh báo: `[Pending OQ-03 — Chờ PO duyệt]`. Reducer tự bảo vệ điều kiện chặn. | `NOT RUN` |

### 2. Danh sách file đề xuất (File Allowlist — Chờ M01/M09 duyệt trước khi code)
Khi Gate Day 3 được mở, M07 đề xuất chỉ làm việc trong phạm vi các file:
* `apps/mobile/src/features/itinerary/types.ts` (Chờ M02/M09 review)
* `apps/mobile/src/features/itinerary/mockData.ts` (Chờ M02/M08 review)
* `apps/mobile/src/features/itinerary/itineraryReducer.ts` (Chờ M09 review state ownership)
* `apps/mobile/src/features/itinerary/components/SharedComponentsMock.tsx` (Chờ M05 bàn giao component chính thức để thay thế)
* `apps/mobile/src/features/itinerary/SC03_TimelineView.tsx`
* `apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx`
* `apps/mobile/src/features/itinerary/SC05_ReviewConfirmationView.tsx`
* `apps/mobile/src/features/itinerary/ItineraryModule.tsx`
* `apps/mobile/src/features/itinerary/index.ts`

---

## PHẦN 3: ĐỀ XUẤT CHO OQ-03 (CHỜ M01/PO DUYỆT)
*Toàn bộ nội dung dưới đây là ĐỀ XUẤT KỸ THUẬT TỪ M07 ĐỂ PO CÂN NHẮC, TUYỆT ĐỐI CHƯA ĐƯỢC COI LÀ QUYẾT ĐỊNH ĐÃ DUYỆT.*

* **OQ-03a (Chính sách khi có xung đột) — [ĐỀ XUẤT - CHỜ PO DUYỆT]:**  
  * *Đề xuất Phương án A:* Khóa nút Confirm khi gặp Hard Conflict (trùng giờ, giờ kết thúc trước giờ bắt đầu); hiển thị cảnh báo vàng với Soft Conflict (khoảng cách di chuyển gấp).
  * *Ràng buộc:* Dù chọn phương án nào, reducer phải có guard bảo vệ điều kiện này, không phó mặc cho trạng thái disabled của UI.
* **OQ-03b (Thiếu dữ liệu / Lỗi kiểm tra mock) — [ĐỀ XUẤT - CHỜ PO DUYỆT]:**  
  * Giữ trạng thái `unknown` hoặc `error`. Không được tự động chuyển thành pass hoặc dùng style success màu xanh.
* **D-OQ-05 (Xử lý Draft sau Discard / Reject) — [ĐỀ XUẤT - CHỜ PO DUYỆT]:**  
  * Đề xuất xóa draft trong bộ nhớ tạm (memory) và quay về hiển thị lịch hiện hành.

---

## PHẦN 4: TIẾN ĐỘ KHẮC PHỤC SOURCE CODE TRÊN NHÁNH THỬ NGHIỆM
Theo yêu cầu của M01 về việc tách source code khỏi PR tài liệu Day 1–2, M07 đã:
1. **Tách toàn bộ mã nguồn** sang nhánh thử nghiệm riêng: `origin/experimental/m07-itinerary-ui`.
2. **Khắc phục toàn bộ 7 lỗi source code** theo nhận xét của M01 trên nhánh thử nghiệm:
   - ✅ Sửa nút "Quay lại sửa tiếp" điều hướng về SC-04 và giữ nguyên draft (thay vì về SC-03).
   - ✅ Sửa nội dung thông báo tại SC-05: Không báo "Lịch trình khả thi"; nêu rõ mock check không chứng minh tính khả thi thực tế.
   - ✅ Sửa `FeedbackBanner`: Trạng thái `unknown` hiển thị nền xám trung tính riêng, tách biệt hoàn toàn với màu xanh `success`.
   - ✅ Bổ sung guard bảo vệ trong `itineraryReducer`: Chặn hành động `CONFIRM_BATCH_CHANGES` nếu còn Hard Conflict.
   - ✅ Chuyển toàn bộ nhãn `evidence` trong fixture `mockData.ts` từ `verified` thành `mock` (tuân thủ D05).
   - ✅ Sửa logic reducer: Không ghi nhận pending change nếu dữ liệu nhập vào trùng khớp dữ liệu gốc.
   - ✅ PR hiện tại (`M07-mobile-ui-part-b`) chỉ lưu giữ duy nhất tài liệu báo cáo `m07-day1-day2-report.md` đúng chuẩn scope Day 1–2.
