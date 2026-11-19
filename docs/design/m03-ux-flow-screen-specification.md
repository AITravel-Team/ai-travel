---
status: draft
version: "0.1"
updated: 2026-11-19
owner: M03 — UX Analyst / UX Designer
consumers: M06 (Part A: SC-01, SC-02, SC-06), M07 (Part B: SC-03, SC-04, SC-05)
reviewers: M01 (PO), M08 (AI Review), M09 (Tech Lead), M10 (QA)
approval: pending_review
---

# M03 — UX Flow & Screen Specification (Screen Contracts v0.1)

Tài liệu đặc tả luồng người dùng (**User Flow**), bản đồ màn hình (**Screen Map**), ma trận trạng thái (**Screen States Matrix**) và hợp đồng giao diện (**Screen Contracts v0.1**) cho 6 màn hình thuộc phạm vi Tuần 2 của dự án AI Travel. Tài liệu phục vụ bàn giao trực tiếp cho **M06 (Part A)** và **M07 (Part B)** triển khai.

---

## 1. Giới thiệu & Mục tiêu phạm vi M03

### 1.1. Mục tiêu
- Chuẩn hóa luồng tương tác và trải nghiệm người dùng từ lúc nhập thông tin chuyến đi đến khi chỉnh sửa và lưu trữ lịch trình.
- Xác lập hợp đồng giao diện rõ ràng (Input, Output, Trạng thái, Navigation, Acceptance Criteria) cho 6 màn hình: `SC-01` đến `SC-06`.
- Đảm bảo tính nhất quán tuyệt đối với các quyết định kinh doanh đã duyệt (**D01–D13**) trong Decision Log.

### 1.2. Phân định trách nhiệm và phạm vi
- **Phân hệ Part A (M06):** Phụ trách các màn hình `SC-01` (Trip Input), `SC-02` (Mock Generation), `SC-06` (Save & Reopen).
- **Phân hệ Part B (M07):** Phụ trách các màn hình `SC-03` (Timeline), `SC-04` (Draft Editing), `SC-05` (Review & Confirmation).
- **Trách nhiệm M03:** Đặc tả UX/UI, Screen Map, User Flow, Screen States và Screen Contracts v0.1. Không can thiệp code ứng dụng.

---

## 2. Ràng buộc nghiệp vụ bắt buộc & Tình trạng quyết định

### 2.1. Các quyết định đã duyệt (Approved Invariants — Decision Log D01–D13)
- **D01 (Persona):** Sinh viên và người trẻ 18–25 tuổi đi du lịch tự túc (`PER-01`).
- **D02 (Phạm vi địa lý & thời gian):** Điểm đến: **Đà Nẵng – Hội An**. Thời lượng: **1 đến 3 ngày** (giới hạn cứng của MVP, không hỗ trợ 4 ngày).
- **D03 (Phạm vi chức năng MVP):** Nhập liệu có cấu trúc $\to$ Sinh lịch trình mẫu $\to$ Chỉnh sửa & Lưu. Hoãn: Chatbot, cộng tác nhóm, theo dõi thực chi.
- **D04 (Lưu trữ):** **Không bắt buộc đăng nhập**. Lưu và mở lại lịch trình từ bộ nhớ thiết bị. Hoãn Cloud Sync và chia sẻ.
- **D05 & D06 (AI/Data):** Dùng Mock Engine & Mock Data cho Tuần 2, không gọi API LLM thật. Thứ tự ưu tiên: Khả thi $\to$ Phù hợp $\to$ Tốc độ.
- **D07 (Offline):** Hoãn ngoại tuyến sau MVP (xem OQ-04c về mở lịch local).
- **D09 & D13 (Draft & Batch Confirmation):** Mọi thao tác chỉnh sửa nằm trên **Bản nháp (Draft)** độc lập. Lịch trình chính thức (**Committed Itinerary**) không đổi trong suốt quá trình sửa. Người dùng phải chủ động bấm **Xác nhận áp dụng tất cả (Batch Confirmation)** tại SC-05 thì lịch mới cập nhật. Tuyệt đối không tự động áp dụng.
- **D10 (Timeline):** Timeline dạng danh sách là **bắt buộc**. Bản đồ (Map) **hoãn, không có trong MVP**.
- **D11 (Đầu vào):** **5 trường bắt buộc:** Điểm đến (Đà Nẵng–Hội An), Ngày bắt đầu, Số ngày (1–3), Số người, Ngân sách. Các trường sở thích, phương tiện, điểm đón là **tùy chọn** (không tự biến thành bắt buộc).
- **D12 (Ngân sách):** Nhập tổng ngân sách, cho phép chọn cơ sở tính **theo người** hoặc **cả nhóm**.

### 2.2. Các câu hỏi đang chờ PO quyết định (Pending PO Decision — Giữ nguyên TBD)
- **OQ-01 (Budget):** Khoản mục bao gồm và tiền tệ $\to$ `Pending PO Decision` (Đề xuất M06: chi tại điểm đến, cố định VND chỉ là tham khảo).
- **OQ-02 (Input Defaults & Validation):** Giá trị mặc định khi thiếu trường tùy chọn; biên số người/ngân sách $\to$ `Pending PO Decision`.
- **OQ-03 (Conflict Policy):** Xung đột cứng (Hard Conflict) có chặn hoàn toàn nút xác nhận hay không $\to$ `Pending PO Decision`.
- **OQ-04 (Local Persistence):** Thời điểm lưu (thủ công hay autosave); mở local khi mất mạng $\to$ `Pending PO/Tech Decision`.
- **Data Schema:** Cấu trúc thực thể mang nhãn `Pending M02 Schema`.

---

## 3. Screen Map & Sơ đồ điều hướng (Screen Navigation Flow)

### 3.1. Sơ đồ luồng tổng thể (Screen Navigation Flow)

Sơ đồ điều hướng hiển thị trực quan các màn hình dạng hình chữ nhật với mã `SC-01` đến `SC-06`, đường nối có chú thích hành động và các nhánh quay lại (`Back`, `Retry`, `Discard`, `Reject`):

![Sơ đồ luồng tổng thể - Screen Navigation Flow](assets/navigation-flow.png)

```text
                          ┌────────────────────────┐
                          │   SC-01: Trip Input    │◄───────────────────────────┐
                          └───────────┬────────────┘                            │
                                      │                                         │
                                      │ (Submit valid input)                    │
                                      ▼                                         │
                          ┌────────────────────────┐                            │
            ┌─────────────┤ SC-02: Mock Generation ├─────────────┐              │
            │             └───────────┬────────────┘             │ (Retry)      │
            │                         │                          ▼              │
            │ (Back / Error)          │ (Mock Generation   [ SC-02: Retry ]     │
            │                         │  Success)                               │
            │                         ▼                                         │
            │             ┌────────────────────────┐ (Save / Reopen) ┌──────────┴──────────┐
            │             │    SC-03: Timeline     │◄───────────────►│ SC-06: Save & Reopen │
            │             │  (Lịch chính thức Ic)  │                 └─────────────────────┘
            │             └───────────┬────────────┘                            ▲
            │                         │                                         │
            │                         │ (Edit requested: Tạo Draft)             │
            │                         ▼                                         │
            │             ┌────────────────────────┐                            │
            │             │  SC-04: Draft Editing  │                            │
            │             │       (Draft Id)       ├────────(Discard Draft)─────┤
            │             └───────────┬────────────┘                            │
            │                         │                                         │
            │                         │ (Review requested: Xem lại)             │
            │                         ▼                                         │
            │             ┌────────────────────────┐                            │
            │             │ SC-05: Review & Conf.  │                            │
            │             └─────┬──────┬─────┬─────┘                            │
            │                   │      │     │                                  │
            │   (Batch Confirm) │      │     │ (Reject Changes)                 │
            │                   │      │     └──────────────────────────────────┤
            │                   │      │ (Continue Edit)                        │
            │                   │      └────────────────────┐                   │
            │                   ▼                           ▼                   │
            │       ┌────────────────────────┐  ┌────────────────────────┐      │
            └──────►│    SC-03: Timeline     │  │  SC-04: Draft Editing  │      │
                    │  (Commit & Cập nhật)   │  │     (Sửa tiếp nháp)    │      │
                    └────────────────────────┘  └────────────────────────┘      │
                                ▲                                               │
                                └───────────────────────────────────────────────┘
```

### 3.2. Bảng mô tả chi tiết Screen Map

| Mã MH | Tên màn hình | Phụ trách | Mục đích chính | Route đề xuất | Màn hình trước | Màn hình sau |
|---|---|---|---|---|---|---|
| **SC-01** | Trip Input | M06 (Part A) | Nhập 5 trường bắt buộc (D11/D02) và các tùy chọn; live validation chặn dữ liệu sai biên. | `/` | Khởi động / SC-06 | SC-02 |
| **SC-02** | Mock Generation | M06 (Part A) | Màn hình chờ tạo lịch trình mẫu bằng Mock Engine; hiển thị nhãn minh bạch Mock AI; xử lý Thử lại/Quay lại khi lỗi. | `/generation` | SC-01 | SC-03 (thành công)<br>SC-01 (quay lại) |
| **SC-03** | Timeline | M07 (Part B) | Hiển thị Lịch trình chính thức ($I_C$) theo từng ngày (1–3 ngày); không có bản đồ (D10); nút chuyển sang sửa nháp hoặc lưu. | `/itinerary` | SC-02 / SC-05 / SC-06 | SC-04 (sửa)<br>SC-06 (lưu) |
| **SC-04** | Draft Editing | M07 (Part B) | Không gian chỉnh sửa trên Bản nháp ($I_D$) độc lập (thêm, xóa, đổi thứ tự, đổi POI); $I_C$ không đổi; nút hủy nháp. | `/itinerary/edit` | SC-03 / SC-05 | SC-05 (xem lại)<br>SC-03 (hủy nháp) |
| **SC-05** | Review & Confirmation | M07 (Part B) | Đối soát Before/After, hệ quả chi phí/thời gian và xung đột; chốt chặn duy nhất để người dùng bấm Xác nhận nhóm (Batch Confirmation). | `/itinerary/review` | SC-04 | SC-03 (xác nhận/từ chối)<br>SC-04 (sửa tiếp) |
| **SC-06** | Save & Reopen | M06 (Part A) | Lưu $I_C$ vào bộ nhớ thiết bị; hiển thị danh sách các chuyến đi đã lưu; nạp lại lịch mà không cần đăng nhập (D04). | `/saved` | SC-03 / Menu | SC-03 (mở lịch)<br>SC-01 (tạo mới) |

---

## 4. User Flow tổng thể (10 bước)

### 4.1. Sơ đồ User Flow

Sơ đồ thể hiện chuỗi 10 bước nghiệp vụ được bố trí theo chiều dọc, mỗi bước là một ô chữ nhật rõ ràng với các đường nối mang nhãn hành động và các nhánh quay lại (`Back`, `Retry`, `Discard`, `Reject`):

![Sơ đồ User Flow chi tiết](assets/user-flow.png)

```text
┌────────────────────────────────────────────────────────┐
│             BƯỚC 1: SC-01 - Trip Input                 │
│      (Nhập 5 trường bắt buộc: Điểm đến, ngày,          │
│       số ngày 1-3, số người >= 1, ngân sách > 0)       │
└───────────────────────────┬────────────────────────────┘
                            │
                            │ (Nhập liệu & kiểm tra tại máy)
                            ▼
┌────────────────────────────────────────────────────────┐
│             BƯỚC 2: SC-01 - Form Validation            │
│         (Kiểm thực 5 trường bắt buộc & biên số)        ├─(Lỗi biên / Thiếu trường)─► [ Báo lỗi đỏ tại chỗ ]
└───────────────────────────┬────────────────────────────┘
                            │
                            │ (Form hợp lệ -> Bấm 'Tạo lịch trình')
                            ▼
┌────────────────────────────────────────────────────────┐
│             BƯỚC 3: SC-02 - Mock Generation            │
│       (Chạy Mock Engine tạo mẫu, minh bạch D05)        ├─(Lỗi giả lập / Timeout)───► [ Bấm Thử lại / Quay lại ]
└───────────────────────────┬────────────────────────────┘
                            │
                            │ (Tạo mẫu thành công)
                            ▼
┌────────────────────────────────────────────────────────┐ (Lưu chuyến đi) ┌───────────────────────────────┐
│             BƯỚC 4: SC-03 - Timeline                   ├────────────────►│      BƯỚC 10a: SC-06 - Save   │
│      (Hiển thị lịch chính thức Ic theo từng ngày,      │                 │    (Lưu vào bộ nhớ máy D04)   │
│       tuyệt đối không có bản đồ số theo D10)           │◄─(Mở lại lịch)──┤                               │
└───────────────────────────┬────────────────────────────┘                 │     BƯỚC 10b: SC-06 - Reopen  │
                            │                                              │   (Nạp lịch từ máy không login)│
                            │ (Bấm 'Chỉnh sửa' -> Tạo Draft Id độc lập)    └───────────────────────────────┘
                            ▼                                                              ▲
┌────────────────────────────────────────────────────────┐                                 │
│             BƯỚC 5: SC-04 - Draft Editing              │                                 │
│      (Thêm, xóa, đổi thứ tự, đổi POI trên Id;          ├───────(Bấm 'Hủy bỏ bản nháp')───┤
│       Lịch chính thức Ic giữ nguyên hoàn toàn)         │                                 │
└───────────────────────────┬────────────────────────────┘                                 │
                            │                                                              │
                            │ (Bấm 'Xem lại & Kiểm tra' khi có >= 1 thay đổi)              │
                            ▼                                                              │
┌────────────────────────────────────────────────────────┐                                 │
│      BƯỚC 6: Engine - Kiểm tra ràng buộc & Xung đột    │                                 │
│     (Đối soát giờ mở cửa, ngân sách, thời gian đi)     │                                 │
└───────────────────────────┬────────────────────────────┘                                 │
                            │                                                              │
                            │ (Hoàn tất kiểm tra -> Chuyển màn hình)                       │
                            ▼                                                              │
┌────────────────────────────────────────────────────────┐                                 │
│             BƯỚC 7: SC-05 - Review & Confirmation      │                                 │
│     (Xem bảng Before/After, chi phí lệch, cảnh báo)    │                                 │
└───────┬───────────────────┬────────────────────┬───────┘                                 │
        │                   │                    │                                         │
        │ (Tiếp tục sửa)    │ (Từ chối thay đổi) │ (Chủ động bấm 'Xác nhận áp dụng tất cả')│
        ▼                   ▼                    ▼                                         │
[ Quay lại BƯỚC 5: SC-04 ]  [ Về BƯỚC 4: SC-03 ] ┌───────────────────────────────────────┐ │
                                                 │      BƯỚC 8: SC-05 - Chốt chặn        │ │
                                                 │       Batch Confirmation (D09/D13)    │ │
                                                 └──────────────────┬────────────────────┘ │
                                                                    │                      │
                                                                    │ (Cam kết nguyên tử:  │
                                                                    │  Ic := Id, xóa Id)   │
                                                                    ▼                      │
                                                 ┌───────────────────────────────────────┐ │
                                                 │      BƯỚC 9: SC-03 - Cập nhật Timeline│ │
                                                 │   (Render lại lịch mới & Báo Toast)   ├─┘
                                                 └───────────────────────────────────────┘
```

### 4.2. Bảng phân tích chi tiết 10 bước của User Flow

| Bước | Tên bước | Màn hình | Tác nhân | Điều kiện đầu vào | Hành động & Xử lý hệ thống | Điều kiện chuyển bước | Kết quả đầu ra | Nhánh ngoại lệ / Lỗi |
|---|---|---|---|---|---|---|---|---|
| **1** | Nhập thông tin | `SC-01` | Người dùng | Mở ứng dụng (không cần login). | Người dùng điền 5 trường bắt buộc (D11) và tùy chọn; hệ thống lưu form state. | Người dùng nhập liệu. | `TripInputFormState`. | Nhập sai ký tự $\to$ Chặn nhập. |
| **2** | Kiểm thực đầu vào | `SC-01` | Hệ thống | Form có thay đổi. | Hệ thống kiểm tra: đủ 5 trường, ngày hợp lệ, số ngày 1–3 (D02), người $\ge 1$, ngân sách $>0$. | 5 trường hợp lệ $\to$ Nút Submit mở khóa (`enabled`). | Form sẵn sàng submit. | Thiếu/sai $\to$ Báo lỗi tại chỗ (`errorText`), nút khóa (`disabled`). |
| **3** | Tạo lịch trình mẫu | `SC-02` | Hệ thống | Submit form hợp lệ từ SC-01. | Hệ thống hiện spinner + nhãn Mock Data (D05); Mock Engine tạo fixture mẫu (1–2s). | Engine thành công $\to$ Tự chuyển SC-03. | Lịch trình ban đầu ($I_C$). | Lỗi mock/timeout $\to$ Hiện banner lỗi kèm nút "Thử lại" và "Quay lại SC-01". |
| **4** | Xem Timeline | `SC-03` | Người dùng | $I_C$ từ SC-02, SC-05 hoặc SC-06. | Hệ thống hiển thị dòng thời gian theo ngày (không có map theo D10); người dùng duyệt lịch. | Bấm "Sửa" $\to$ SC-04.<br>Bấm "Lưu" $\to$ SC-06. | Dòng thời gian chính thức hiển thị. | Thiếu thông tin POI $\to$ Hiện nhãn `[Chưa có thông tin]`. |
| **5** | Sửa bản nháp | `SC-04` | Người dùng | Bấm "Chỉnh sửa" từ SC-03. | Hệ thống tạo $I_D = \text{DeepClone}(I_C)$; người dùng thêm, xóa, đổi thứ tự, đổi POI trên $I_D$. | Bấm "Xem lại" (có $\ge 1$ thay đổi) $\to$ SC-05. | Bản nháp $I_D$ + danh sách thay đổi. | Bấm "Hủy nháp" $\to$ Hộp thoại xác nhận $\to$ Hủy $I_D$, về SC-03 giữ nguyên lịch cũ. |
| **6** | Kiểm tra ràng buộc | `SC-04/05` | Hệ thống | Bấm "Xem lại" tại SC-04. | Mock Engine kiểm tra $I_D$ với giờ mở cửa POI, ngân sách, thời gian di chuyển. | Kiểm tra xong $\to$ Chuyển SC-05. | Kết quả kiểm tra ràng buộc & xung đột. | Lỗi engine kiểm tra $\to$ Báo lỗi tại SC-05, xử lý nút xác nhận theo OQ-03b. |
| **7** | Đối soát thay đổi | `SC-05` | Người dùng | Nhận $I_D, I_C$ và kết quả kiểm tra. | Hệ thống hiện danh sách Before/After, chênh lệch chi phí/thời gian, cảnh báo xung đột. | Bấm xác nhận / sửa tiếp / từ chối. | Quyết định của người dùng. | Có Hard Conflict $\to$ Đánh dấu đỏ; khóa nút xác nhận theo OQ-03a (Pending PO). |
| **8** | Xác nhận nhóm | `SC-05` | Người dùng | Bấm "Xác nhận áp dụng tất cả" (D09/D13). | Người dùng chủ động xác nhận; hệ thống kiểm tra điều kiện chốt chặn xung đột. | Thỏa mãn điều kiện xác nhận. | Lệnh cam kết nguyên tử (Atomic Commit). | Bị chặn xung đột $\to$ Yêu cầu quay lại SC-04 sửa. |
| **9** | Cập nhật Timeline | `SC-03` | Hệ thống | Nhận lệnh Atomic Commit từ bước 8. | Hệ thống ghi đè $I_C := I_D$; xóa bỏ $I_D$; render lại SC-03 với lịch trình mới. | Cập nhật xong $\to$ Hiện toast thành công. | $I_C$ được cập nhật mới hoàn toàn. | N/A (xử lý in-memory phiên). |
| **10** | Lưu & Mở lại | `SC-06` | Người dùng | Bấm "Lưu" tại SC-03 hoặc mở quản lý chuyến đi đã lưu. | • Lưu: Đặt tên, ghi $I_C$ vào storage máy (D04).<br>• Mở: Chọn chuyến đi, đọc storage, nạp vào $I_C$, mở SC-03. | Lưu xong $\to$ Về SC-03.<br>Mở xong $\to$ Nạp vào SC-03. | Bản ghi lưu trữ cục bộ (`LocalRecord`). | Bộ nhớ đầy / tệp hỏng $\to$ Báo lỗi tại chỗ, cho phép xóa bản ghi hỏng. |

---

## 5. Phân công trách nhiệm màn hình (Screen Ownership & RACI)

| Mã MH | Tên màn hình | Phân hệ | Responsible (R) | Accountable (A) | Consulted (C) | Informed (I) | Approver |
|---|---|---|---|---|---|---|---|
| **SC-01** | Trip Input | Part A | **M03** (Thiết kế UX) | **M06** (Lead Part A) | M04 (Tokens), M05 (Components), M02 (Schema) | M09 (Tích hợp), M10 (QA) | **M01** (PO) |
| **SC-02** | Mock Generation | Part A | **M03** (Thiết kế UX) | **M06** (Lead Part A) | M08 (AI Review), M09 (Mock Adapter) | M10 (QA) | **M01** (PO) |
| **SC-03** | Timeline | Part B | **M03** (Thiết kế UX) | **M07** (Lead Part B) | M04 (Typography), M05 (Card), M02 (Schema) | M09 (Router), M10 (QA) | **M01** (PO) |
| **SC-04** | Draft Editing | Part B | **M03** (Thiết kế UX) | **M07** (Lead Part B) | M05 (Reorder UI), M09 (State Invariants) | M08 (AI Copy), M10 (QA) | **M01** (PO) |
| **SC-05** | Review & Confirmation | Part B | **M03** (Thiết kế UX) | **M07** (Lead Part B) | M08 (Conflict Copy), M05 (ReviewPanel), M09 (Commit) | M10 (QA) | **M01** (PO) |
| **SC-06** | Save & Reopen | Part A | **M03** (Thiết kế UX) | **M06** (Lead Part A) | M09 (Local Storage), M05 (Dialog/Card) | M10 (QA) | **M01** (PO) |

*Ghi chú:* M06 chịu trách nhiệm phân hệ Part A (SC-01, SC-02, SC-06); M07 chịu trách nhiệm phân hệ Part B (SC-03, SC-04, SC-05); M03 chịu trách nhiệm thiết kế đặc tả UX; M01 (PO) là người phê duyệt duy nhất.

---

## 6. Screen States Matrix – Ma trận 7 trạng thái giao diện chuẩn

### 6.1. Bảng đối chiếu 7 trạng thái trên 6 màn hình

| Mã MH | 1. Empty State | 2. Loading / Busy State | 3. Ideal / Active State | 4. Error State | 5. Success State | 6. Conflict / Warning State | 7. Permission State |
|---|---|---|---|---|---|---|---|
| **SC-01** | Form mở ban đầu, ô nhập trống, nút Submit khóa (`disabled`). | `N/A` (Validation chạy đồng bộ tại máy khách). | Đủ 5 trường bắt buộc hợp lệ, nút Submit mở (`enabled`). | Báo lỗi validation đỏ dưới trường sai (`errorText`). | Bấm Submit $\to$ Form khóa nhẹ, chuyển SC-02. | Cảnh báo vàng nếu ngân sách thấp so với số ngày. | `N/A` (Không dùng quyền hệ thống theo D04/D10). |
| **SC-02** | `N/A` (Màn hình chuyển tiếp nhận snapshot). | Spinner xoay + thông điệp tiến trình Mock AI (1–2s). | Đồng nhất Loading State (màn hình chuyển tiếp). | Banner đỏ báo lỗi tạo mẫu kèm nút Thử lại & Quay lại. | Tạo mẫu xong $\to$ Tự động chuyển tiếp sang SC-03. | Cảnh báo trễ (Timeout) khi tiến trình vượt ngưỡng chờ. | `N/A` (Chạy mock nội bộ, không quyền thiết bị). |
| **SC-03** | Ngày trống (chưa có hoạt động nào trong ngày). | Skeleton loading khi nạp lịch từ bộ nhớ máy. | Lịch chính thức ($I_C$) hiển thị đầy đủ thẻ theo ngày. | Banner đỏ báo tệp lịch trình hỏng/không đọc được. | Toast xanh báo cập nhật lịch thành công. | `N/A` (Lịch chính thức đã qua duyệt từ trước). | `N/A` (Không dùng bản đồ số GPS theo D10). |
| **SC-04** | Bản nháp mới mở (`Clean Draft`), nút Xem lại khóa. | Busy ngắn khi thả thẻ/đổi POI (100ms chống race-condition). | Bản nháp có sửa (`Dirty Draft`), badge đếm mục sửa, nút Xem lại mở. | Banner đỏ chặn xóa hết hoạt động trong một ngày. | Dữ liệu nháp hợp lệ, nút Xem lại sẵn sàng bấm. | Thẻ hoạt động viền vàng cảnh báo mốc giờ sơ bộ. | `N/A` (Thao tác hoàn toàn in-memory). |
| **SC-05** | `N/A` (Chỉ vào khi có $\ge 1$ thay đổi từ SC-04). | Hoạt ảnh kiểm tra ràng buộc mẫu (500ms–1s). | Bảng Before/After sẵn sàng, nút Xác nhận mở rõ. | Banner đỏ báo lỗi engine kiểm tra ràng buộc. | Toast xanh xác nhận thành công $\to$ Về SC-03. | Khung cảnh báo Soft Warning (vàng) hoặc Hard Conflict (đỏ). | `N/A` (Xử lý thuật toán dữ liệu thuần túy). |
| **SC-06** | Chưa lưu chuyến đi nào (hình minh họa trống + nút Tạo mới). | Đang đọc/ghi I/O tệp bộ nhớ máy (<100ms). | Danh sách chuyến đi hiển thị đầy đủ; ô nhập tên sẵn sàng lưu. | Banner đỏ báo bộ nhớ đầy hoặc tệp hỏng. | Toast xanh xác nhận lưu chuyến đi thành công. | Cảnh báo vàng hỏi ghi đè khi lưu trùng tên chuyến đi. | `N/A` (Dùng sandbox app storage, không quyền ngoài). |

### 6.2. Nguyên tắc áp dụng N/A
- **Permission State = N/A trên cả 6 màn hình:** MVP Tuần 2 tuân thủ nghiêm ngặt **D04** (không tài khoản) và **D10** (không bản đồ), không sử dụng GPS, Camera, Danh bạ hay Push Notifications, lưu trữ dùng sandbox nội bộ ứng dụng.
- **Empty State = N/A tại SC-02 và SC-05:** SC-02 chỉ xuất hiện khi đã có snapshot hợp lệ; SC-05 chỉ xuất hiện khi có $\ge 1$ thay đổi từ SC-04.
- **Loading State = N/A tại SC-01:** Form kiểm thực đồng bộ tại client, không có tác vụ mạng bất đồng bộ.

---

## 7. Chi tiết Screen Contracts v0.1 (SC-01 đến SC-06)

### SC-01: Trip Input
- **Owner:** M06 (Part A) | **Route đề xuất:** `/` (hoặc `/trip-input`).
- **Mục đích:** Thu thập 5 trường bắt buộc (D11) và các tùy chọn; kiểm thực dữ liệu trước khi tạo lịch trình.
- **Dữ liệu vào (Input):** Form người dùng nhập. `[Pending M02 Schema]`:
  - 5 trường bắt buộc: `destinationRegion` ("Đà Nẵng – Hội An" - D02), `startDate` (YYYY-MM-DD), `numberOfDays` (1 | 2 | 3 - D02), `travelerCount` ($\ge 1$), `budget` (số tiền $>0$ + `budgetBasis`: `per_person` | `per_group` - D12).
  - Tùy chọn (D11): `travelPreferences` (tags), `transportMode`, `startPoint`.
- **Dữ liệu ra (Output):** Sự kiện `SubmitTripInput` mang đối tượng `TripInputSnapshot`.
- **Thành phần UI chính:** Region display (read-only), DatePickerControl, DurationSegmentControl (1, 2, 3 ngày), TravelerStepper, BudgetInputBlock (ô tiền + toggle Theo người/Cả nhóm), OptionalAccordion, SubmitActionButton, FeedbackBanner.
- **Hành vi & Validation:**
  - Live validation: Nút "Tạo lịch trình" chỉ mở khóa khi đủ 5 trường bắt buộc, số ngày $\in [1, 3]$ và ngân sách $>0$.
  - Thiếu hoặc sai $\to$ Hiện lỗi đỏ dưới chân trường đó (`errorText`), nút submit bị khóa (`disabled`).
- **Điều hướng:** Submit hợp lệ $\to$ Chuyển sang `SC-02`.
- **Tiêu chí nghiệm thu (AC):**
  - [ ] Hiển thị đúng 5 trường bắt buộc, phân biệt rõ với trường tùy chọn (D11).
  - [ ] Giới hạn cứng số ngày 1–3 ngày, không chọn được giá trị khác (D02).
  - [ ] Nút "Tạo lịch trình" chỉ bấm được khi form hợp lệ.
  - [ ] Không yêu cầu đăng nhập tài khoản (D04).

---

### SC-02: Mock Generation
- **Owner:** M06 (Part A) | **Route đề xuất:** `/generation`.
- **Mục đích:** Màn hình chờ mô phỏng tạo lịch trình mẫu bằng Mock Engine; minh bạch dữ liệu mẫu (D05); xử lý lỗi/thử lại.
- **Dữ liệu vào (Input):** `TripInputSnapshot` từ SC-01.
- **Dữ liệu ra (Output):** Thực thể Lịch trình cam kết ban đầu ($I_C$) khi thành công; hoặc thông báo lỗi khi thất bại.
- **Thành phần UI chính:** ProgressSpinnerBlock, StatusMessageLabel, TransparencyBadge ("Bản thử nghiệm — Sử dụng dữ liệu mô phỏng Mock Data"), ErrorDisplayPanel, RetryButton, BackButton.
- **Hành vi:**
  - Chạy Mock Adapter nội bộ (1–2s), tuyệt đối không gọi API thật (D05).
  - Thành công $\to$ Tự động chuyển sang `SC-03`.
  - Lỗi giả lập/Timeout $\to$ Hiện banner lỗi đỏ + nút "Thử lại" và "Quay lại chỉnh sửa".
- **Điều hướng:** Thành công $\to$ `SC-03`; Bấm quay lại $\to$ `SC-01` (khôi phục dữ liệu đã điền).
- **Tiêu chí nghiệm thu (AC):**
  - [ ] Có chỉ báo loading và thông điệp minh bạch về Mock AI (D05).
  - [ ] Tự động chuyển tiếp sang SC-03 khi tạo mẫu thành công.
  - [ ] Cung cấp nút "Thử lại" và "Quay lại" khi gặp lỗi giả lập.

---

### SC-03: Timeline
- **Owner:** M07 (Part B) | **Route đề xuất:** `/itinerary`.
- **Mục đích:** Hiển thị Lịch trình chính thức ($I_C$) theo từng ngày; điểm xuất phát để sửa nháp (SC-04) hoặc lưu (SC-06).
- **Dữ liệu vào (Input):** `currentItinerary` ($I_C$) gồm: thông tin chuyến đi (1–3 ngày) và mảng các ngày với danh sách hoạt động (giờ, POI, thời lượng, chi phí, di chuyển). `[Pending M02 Schema]`.
- **Dữ liệu ra (Output):** Sự kiện `RequestEdit` (sao chép sang Draft) hoặc `SaveTrip` (sang SC-06).
- **Thành phần UI chính:** TripOverviewHeader, DayNavigationTabs (Day 1..Day N, tối đa 3 tab), TimelineFeed (`TimelineCard` chế độ xem, TransitIndicatorCard), StatusCommitmentBadge ("Lịch trình chính thức"), BottomActionDock ("Chỉnh sửa lịch trình" - Primary, "Lưu chuyến đi" - Secondary). **Tuyệt đối không có bản đồ (D10)**.
- **Hành vi:**
  - Hiển thị dữ liệu $I_C$ chuẩn xác theo ngày và giờ. Không thể chỉnh sửa trực tiếp tại đây.
  - Bấm "Chỉnh sửa lịch trình" $\to$ Tạo bản sao sâu $I_D = \text{DeepClone}(I_C)$, giữ nguyên $I_C$, chuyển `SC-04`.
  - Bấm "Lưu chuyến đi" $\to$ Chuyển sang `SC-06`.
- **Điều hướng:** Sang sửa $\to$ `SC-04`; Sang lưu $\to$ `SC-06`.
- **Tiêu chí nghiệm thu (AC):**
  - [ ] Hiển thị dòng thời gian theo từng ngày (1–3 ngày), không có bản đồ (D10).
  - [ ] Thể hiện rõ nhãn nhận biết Lịch trình chính thức.
  - [ ] Bấm "Chỉnh sửa" tạo bản sao Draft độc lập và chuyển sang SC-04 mà không làm thay đổi lịch hiện hành.

---

### SC-04: Draft Editing
- **Owner:** M07 (Part B) | **Route đề xuất:** `/itinerary/edit`.
- **Mục đích:** Không gian chỉnh sửa trên Bản nháp ($I_D$) độc lập (thêm, xóa, đổi thứ tự, đổi POI); bảo vệ tuyệt đối $I_C$ (D09, D13).
- **Dữ liệu vào (Input):** Bản sao $I_D$, `pendingChangesList = []`, danh sách POI thay thế mẫu.
- **Dữ liệu ra (Output):** $I_D$ đã sửa, danh sách thay đổi `pendingChangesList`, yêu cầu kiểm tra sang SC-05.
- **Thành phần UI chính:** DraftModeBanner ("Chế độ chỉnh sửa bản nháp — Thay đổi chưa áp dụng vào lịch chính thức"), DayNavigationTabs, EditableTimelineFeed (có tay nắm kéo thả, nút xóa, nút đổi POI, nút chỉnh giờ), AddActivityButton, ChangeCounterBadge ("Đã sửa N mục"), ReviewChangesButton, DiscardDraftButton.
- **Hành vi:**
  - Mọi thao tác thêm/xóa/đổi vị trí chỉ biến đổi trên $I_D$ và ghi vết vào `pendingChangesList`. $I_C$ không bị mutate.
  - Nút "Xem lại & Kiểm tra" chỉ mở khóa khi có $\ge 1$ thay đổi.
  - Bấm "Hủy bỏ bản nháp" $\to$ Hộp thoại xác nhận $\to$ Hủy $I_D$, quay về SC-03 với $I_C$ nguyên vẹn.
- **Điều hướng:** Bấm xem lại $\to$ Chuyển `SC-05`; Bấm hủy $\to$ Về `SC-03`.
- **Tiêu chí nghiệm thu (AC):**
  - [ ] Banner nhận diện chế độ Bản nháp hiển thị nổi bật (D09).
  - [ ] Cho phép thực hiện nhiều thay đổi (thêm, xóa, đổi thứ tự) trên cùng bản nháp (D13).
  - [ ] Committed Itinerary hoàn toàn không bị thay đổi trong suốt quá trình sửa nháp.
  - [ ] Nút "Hủy bỏ bản nháp" khôi phục nguyên vẹn màn hình SC-03.

---

### SC-05: Review & Confirmation
- **Owner:** M07 (Part B) | **Route đề xuất:** `/itinerary/review`.
- **Mục đích:** Đối soát Before/After, tính toán hệ quả và cảnh báo xung đột; chốt chặn duy nhất để thực thi Xác nhận nhóm (Batch Confirmation - D09, D13).
- **Dữ liệu vào (Input):** $I_D, I_C$, `pendingChangesList`, kết quả kiểm tra ràng buộc mẫu (`consequences`, `conflicts`).
- **Dữ liệu ra (Output):** Lệnh Atomic Commit cập nhật lịch chính; hoặc lệnh hủy bỏ bản nháp.
- **Thành phần UI chính:** ReviewHeader, ConsequenceDeltaCard (chênh lệch chi phí +/- VND, chênh lệch thời gian di chuyển), ChangeComparisonList (thẻ Before/After: xóa gạch đỏ, thêm viền xanh, đổi giờ), ConflictAlertBlock (tam giác vàng cho Soft Warning, khiên đỏ cho Hard Conflict), ConfirmBatchButton ("Xác nhận áp dụng tất cả"), ContinueEditingButton, RejectAllChangesButton.
- **Hành vi:**
  - Chạy Mock Constraint Check hiển thị hệ quả và cảnh báo ngay khi vào màn hình.
  - **Batch Confirmation:** Chỉ khi người dùng bấm "Xác nhận áp dụng tất cả":
    $$I_C := \text{Commit}(I_D), \quad \text{Giải phóng } I_D, \quad \text{Chuyển về } SC-03 \text{ với lịch mới}$$
  - Bấm "Từ chối thay đổi" $\to$ Hủy $I_D$, chuyển về SC-03 với $I_C$ cũ.
  - Bấm "Tiếp tục sửa" $\to$ Quay lại SC-04 giữ nguyên $I_D$ đang sửa dở.
- **Điều hướng:** Xác nhận $\to$ Về `SC-03` (lịch mới); Sửa tiếp $\to$ Về `SC-04`; Từ chối $\to$ Về `SC-03` (lịch cũ).
- **Tiêu chí nghiệm thu (AC):**
  - [ ] Hiển thị đầy đủ danh sách so sánh Before/After các mục đã sửa (D13).
  - [ ] Hiển thị chênh lệch chi phí và thời gian di chuyển rõ ràng.
  - [ ] Nút "Xác nhận áp dụng tất cả" áp dụng toàn bộ nhóm thay đổi cùng lúc (D09, D13).
  - [ ] Nếu thoát hoặc bấm từ chối, Committed Itinerary tại SC-03 giữ nguyên 100% dữ liệu gốc.

---

### SC-06: Save & Reopen
- **Owner:** M06 (Part A) | **Route đề xuất:** `/saved`.
- **Mục đích:** Lưu $I_C$ vào bộ nhớ thiết bị và quản lý danh sách chuyến đi đã lưu; mở lại lịch mà không cần đăng nhập (D04).
- **Dữ liệu vào (Input):** $I_C$ cần lưu (thao tác lưu); hoặc danh sách bản ghi tệp cục bộ `savedItinerariesList` (thao tác mở).
- **Dữ liệu ra (Output):** Bản ghi `LocalRecord` được ghi vào máy; hoặc $I_C$ được nạp lại vào SC-03.
- **Thành phần UI chính:** SaveActionDialog (ô nhập tên + nút "Lưu vào máy"), SavedTripsManagerSection (danh sách thẻ chuyến đi: tên, ngày, số ngày, chi phí, ngày lưu; nút "Mở lịch trình" và icon Xóa), PersistenceFeedbackBanner, EmptyStateIllustration.
- **Hành vi:**
  - Hoạt động hoàn toàn trên bộ nhớ thiết bị, không yêu cầu tài khoản/mật khẩu (**D04**).
  - Lưu: Tuần tự hóa $I_C$ ghi vào Local Storage.
  - Mở lại: Đọc storage, giải tuần tự hóa, nạp thành $I_C$ hiện hành và chuyển sang `SC-03`.
- **Điều hướng:** Mở lại thành công $\to$ `SC-03`; Lưu xong $\to$ `SC-03`; Tạo mới $\to$ `SC-01`.
- **Tiêu chí nghiệm thu (AC):**
  - [ ] Lưu thành công và mở lại được lịch trình nguyên vẹn từ bộ nhớ thiết bị (D04).
  - [ ] Không yêu cầu đăng nhập tài khoản ở bất kỳ bước nào (D04).
  - [ ] Tắt hẳn app và mở lại vẫn giữ danh sách chuyến đi đã lưu (chứng minh lưu storage thật).

---

## 8. Nguyên tắc cốt lõi: Draft vs Committed & Batch Confirmation (D09/D13)

1. **Phân tách 2 vùng trạng thái:**
   - **Committed Itinerary ($I_C$):** Lịch trình chính thức, hiển thị tại SC-03. **Bất biến** trong suốt quá trình người dùng chỉnh sửa.
   - **Draft Itinerary ($I_D$):** Bản sao độc lập, hiển thị tại SC-04 và SC-05. Cho phép tự do thêm, xóa, đổi thứ tự.
2. **Cơ chế Batch Confirmation (D09, D13):**
   - Hệ thống chỉ đề xuất, người dùng xác nhận mới áp dụng.
   - Người dùng có thể sửa nhiều mục trên SC-04; hệ thống gộp thành 1 nhóm thay đổi.
   - Người dùng bấm **1 lần duy nhất** nút "Xác nhận áp dụng tất cả" tại SC-05 để cam kết toàn bộ nhóm thay đổi vào $I_C$.
   - Tuyệt đối không tự động áp dụng từng phần khi chưa có thao tác xác nhận chủ động.

---

## 9. Quản lý Open Questions (OQ) & Quyết định dự án

### 9.1. Bảng theo dõi Open Questions (OQ-01 đến OQ-04)
Mọi đề xuất từ báo cáo M06 chỉ là tham khảo kỹ thuật, tiếp tục giữ nguyên trạng thái chờ PO:

| Mã OQ | Nội dung câu hỏi còn mở | Trạng thái | Đề xuất tham khảo từ M06 | Quyết định bắt buộc |
|---|---|---|---|---|
| **OQ-01** | Khoản mục ngân sách & tiền tệ | `Pending PO Decision` | Chi tại điểm đến; cố định VND. | Chờ M01 chốt chính thức. |
| **OQ-02** | Mặc định trường tùy chọn & biên form | `Pending PO Decision` | Giữ unknown; ngày $\ge$ nay; người 1–10. D02 chốt 1–3 ngày. | Chờ M01 chốt chính thức. |
| **OQ-03** | Phân loại xung đột & khóa nút xác nhận | `Pending PO Decision` | Hard conflict chặn xác nhận; soft warning cảnh báo. | Chờ M01 chốt chính thức. |
| **OQ-04** | Lưu thủ công/autosave; mở local mất mạng | `Pending PO/Tech Decision` | Bấm lưu thủ công; chỉ lưu lịch chính thức. | Chờ M01/M09 chốt chính thức. |

### 9.2. Handoff Matrix giữa các nhiệm vụ

| Nhiệm vụ nhận bàn giao | Thành phần bàn giao từ M03 | Ràng buộc kỹ thuật |
|---|---|---|
| **M06 (Part A)** | Screen Contracts cho SC-01, SC-02, SC-06. | 5 trường bắt buộc, 1–3 ngày, D04 local storage không login. |
| **M07 (Part B)** | Screen Contracts cho SC-03, SC-04, SC-05. | Timeline không bản đồ (D10), Draft độc lập, Batch Confirmation (D09/D13). |
| **M08 (AI Review)** | Luồng hiển thị thông điệp và nhãn Mock Data tại SC-02 và SC-05. | Minh bạch thông điệp dữ liệu mô phỏng theo D05. |
| **M09 (Tech Lead)** | Screen Navigation Flow và State Lifecycle ($I_C, I_D$). | Bảo đảm tính bất biến của $I_C$ và Atomic Commit tại SC-05. |
| **M10 (QA)** | 7 States Matrix và Acceptance Criteria từng màn hình. | Kiểm thử tính toàn vẹn của các kịch bản ngoại lệ và nút hủy/quay lại. |

---

## 10. Checklist nghiệm thu M03

- [x] Đủ 6 Screen Contracts (SC-01 đến SC-06) với đầy đủ Input, Output, UI, Validation, Navigation, AC.
- [x] Sơ đồ luồng tổng thể (Section 3.1) và Sơ đồ User Flow (Section 4.1) hiển thị trực quan dưới dạng hình ảnh PNG và sơ đồ ASCII box-and-arrow đơn giản, không để mã raw Mermaid.
- [x] Tách biệt rõ ràng Draft Itinerary và Committed Itinerary; không mutate lịch chính khi sửa nháp (D09, D13).
- [x] Cơ chế Batch Confirmation được quy định rõ tại SC-05; không tự động áp dụng thay đổi.
- [x] Đáp ứng yêu cầu Save & Reopen trên thiết bị không cần tài khoản (D04, SC-06).
- [x] Giữ nguyên 5 trường bắt buộc (D11), số ngày 1–3 và Đà Nẵng–Hội An (D02); không có bản đồ (D10).
- [x] Toàn bộ OQ-01 đến OQ-04 giữ nguyên trạng thái Pending PO Decision.
- [x] Ma trận RACI và 7 Screen States được phân tích cụ thể, giải thích rõ các trường hợp N/A.
