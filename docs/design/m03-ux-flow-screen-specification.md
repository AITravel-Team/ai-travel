---
status: draft
version: "0.3"
updated: 2026-11-20
owner: M03 — UX Analyst / UX Designer
consumers: M06 (Part A: SC-01, SC-02, SC-06), M07 (Part B: SC-03, SC-04, SC-05)
reviewers: M01 (PO), M08 (AI Review), M09 (Tech Lead), M10 (QA)
approval: pending_review
changelog: "v0.3 — Cập nhật toàn diện theo góp ý review M08 và M01: (1) SC-03 đổi nhãn thành 'Lịch trình mẫu (Ic)' thay cho 'Lịch chính thức'; (2) SC-02 đổi thông báo thành công thành 'Đã tạo lịch trình mẫu thành công' (Mock Engine); (3) SC-04 đổi Ideal State thành 'Bản nháp đang được chỉnh sửa'; (4) SC-05 tách biệt Loading State ('Đang kiểm tra lịch trình...') và Result State; (5) Bổ sung quy tắc R2-02 và R3-05 là đề xuất hành vi UX mới chờ PO duyệt (M09 review kỹ thuật không thay thế duyệt sản phẩm); (6) Đổi tên D-OQ-05..08 tránh trùng namespace; dẫn chiếu đúng OQ-01–04 từ docs/research/open-questions.md; giữ đọc lịch local khi mất mạng là Pending PO Decision OQ-04."
---

# M03 — UX Flow & Screen Specification v0.3

> [!IMPORTANT]
> **Nguồn chính thức duy nhất cho Screen Contracts SC-01 đến SC-06** là [`docs/design/design-system.md#screens`](design-system.md#screens).
> File này chỉ chứa UX Flow, sơ đồ điều hướng (Screen Navigation Flow), Screen Map, Screen States Matrix và các ghi chú UX bổ sung. Mọi hợp đồng giao diện, input/output, validation policy và state invariants chính thức được quản lý tập trung tại nguồn trên để tránh trùng lặp.

---

## 1. Mục tiêu & Phạm vi M03

### 1.1. Nội dung tài liệu này
- **Sơ đồ điều hướng (Screen Navigation Flow):** Quan hệ chuyển đổi giữa 6 nhóm màn hình/trạng thái SC-01 đến SC-06 và các nhánh quay lại (`Back`, `Retry`, `Discard`, `Reject`).
- **User Flow 10 bước:** Phân tích chi tiết hành động người dùng, xử lý hệ thống, điều kiện chuyển bước và các nhánh ngoại lệ.
- **Screen Map:** Bảng tổng hợp vai trò, ownership và route đề xuất (cần M09 review trước khi triển khai).
- **Screen States Matrix:** Ma trận 7 trạng thái UI chuẩn theo skill `mobile-uiux-pro-max`, bao gồm trạng thái Offline; sinh/chỉnh lịch AI offline hoãn D07; đọc lịch đã lưu khi mất mạng là Pending OQ-04.
- **Ghi chú UX bổ sung & Quy tắc an toàn luồng:** Accessibility (WCAG 2.2 / skill guidelines), nguyên tắc Draft vs Committed, quy tắc R2-02 (Unknown State tại SC-02), quy tắc R3-05 (Navigation Guard tại SC-05) — R2-02 và R3-05 là đề xuất hành vi UX mới chờ PO duyệt (M09 review kỹ thuật không thay thế duyệt sản phẩm) — và quản lý câu hỏi mở OQ-01..04, D-OQ-05..08.

### 1.2. Phân định trách nhiệm
- **M03 (tài liệu này):** UX Flow, sơ đồ điều hướng, Screen Map, Screen States Matrix, ghi chú UX.
- **M06 (Part A):** Phụ trách triển khai SC-01 (Trip Input), SC-02 (Mock Generation), SC-06 (Save & Reopen).
- **M07 (Part B):** Phụ trách triển khai SC-03 (Timeline), SC-04 (Draft Editing), SC-05 (Review & Confirmation).
- **M01 (PO):** Phê duyệt sản phẩm và các quyết định kinh doanh. RACI trong tài liệu này không thay đổi trách nhiệm đã được M01 xác nhận trong Decision Log.
- **M08:** Review nội dung AI và copy thông báo.
- **M09:** Review kỹ thuật, dữ liệu, state lifecycle, orchestration và route mapping.
- **M10:** Kiểm thử theo kế hoạch D08.

---

## 2. Ràng buộc nghiệp vụ — Diễn giải đúng quyết định đã duyệt

> [!NOTE]
> Phần này diễn giải chính xác các quyết định đã có trong Decision Log ([`docs/product/decision-log.md`](../product/decision-log.md)). Không tự mở rộng hoặc thu hẹp phạm vi quyết định.

### 2.1. Các quyết định đã duyệt — diễn giải đúng phạm vi

| Mã | Nội dung quyết định đã duyệt | Diễn giải đúng phạm vi Tuần 2 | Không suy ra |
|---|---|---|---|
| **D01** | Persona: Sinh viên/người trẻ 18–25 tự túc (`PER-01`). | Thiết kế UX và tông giọng hướng đến nhóm này. | Không loại trừ người dùng khác. |
| **D02** | Điểm đến: Đà Nẵng–Hội An. Thời lượng 1–3 ngày (giới hạn cứng). | Các control giới hạn số ngày 1, 2, 3. | Không hỗ trợ 4 ngày hoặc vùng khác trong prototype Tuần 2. |
| **D03** | Luồng: Nhập liệu → Sinh mẫu → Chỉnh sửa & Lưu. Hoãn: chatbot, cộng tác, thực chi. | Phạm vi 6 màn hình SC-01–SC-06. | Không tự thêm chức năng hoãn vào flow. |
| **D04** | **Không ép đăng nhập.** Lưu/mở lại từ thiết bị. Cloud Sync/chia sẻ hoãn. | SC-06 hoạt động trên thiết bị không cần tài khoản. | **Không đồng nghĩa cấm tài khoản** — tính năng tài khoản chưa đưa vào phạm vi, không phải bị cấm. |
| **D05** | Mock Engine & Mock Data cho **prototype Tuần 2**, không gọi API LLM thật. | SC-02 dùng mock fixture tạo mẫu. | **D05 là phạm vi prototype Tuần 2**, không phải toàn bộ nội dung D05. |
| **D07** | Hoãn ngoại tuyến đầy đủ sau MVP; không mở rộng offline cho sinh/chỉnh lịch bằng AI. | Đọc lịch đã lưu trên thiết bị khi mất mạng: Pending PO Decision — OQ-04 (phân biệt với offline AI generation). | Không tự thêm tính năng offline queue hay offline caching. |
| **D09/D13** | Nhiều thay đổi trên Draft; kiểm tra và hiển thị hệ quả/xung đột trước xác nhận; chưa xác nhận thì không áp dụng. | Batch Confirmation tại SC-05 là chốt chặn duy nhất cập nhật $I_C$. | Không tự mặc định hành vi cụ thể (thao tác sửa, chính sách discard…) chưa được PO duyệt. |
| **D10** | **Timeline bắt buộc.** Map **không bắt buộc** — Tuần 2 không triển khai map theo kế hoạch. | SC-03 chỉ có timeline dạng danh sách. | **D10 không cấm map khỏi toàn bộ MVP.** Map hoãn theo kế hoạch Tuần 2, không phải cấm vĩnh viễn. |
| **D11** | 5 trường bắt buộc; các trường khác là tùy chọn. | SC-01 phân biệt rõ bắt buộc và tùy chọn. | Không tự biến trường tùy chọn thành bắt buộc. |
| **D12** | Ngân sách: nhập tổng, chọn cơ sở theo người hoặc cả nhóm. | SC-01 có toggle basis `per_person` / `per_group`. | Khoản mục/tiền tệ chờ OQ-01. |

### 2.2. Danh mục Open Questions (OQ-01–OQ-04 và D-OQ-05–D-OQ-08)

Các nội dung dưới đây **chưa có quyết định chính thức**, giữ nguyên trạng thái `Pending / TBD / Proposed` ở cả hai file; không đưa thành Acceptance Criteria bắt buộc và không dùng làm căn cứ code cho đến khi M01 phê duyệt:

| Mã OQ | Nội dung câu hỏi mở | Trạng thái | Ghi chú & Thẩm quyền |
|---|---|---|---|
| **OQ-01** | Currency, coverage và các thành phần ngân sách. | `Pending PO Decision` | Đề xuất M06 (chi tại điểm đến, VND) chỉ là tham khảo. |
| **OQ-02** | Defaults cho trường tùy chọn, boundaries số người/ngân sách, valid-date policy. | `Pending PO Decision` | Chờ M01 chốt trước khi M06 lập trình validation. |
| **OQ-03** | Hard/soft conflict và điều kiện `canConfirm` tại SC-05. | `Pending PO Decision` | Nút xác nhận tại SC-05 không mặc định luôn bật. |
| **OQ-04** | Save trigger (thủ công/autosave), đặt tên, ghi đè và xóa lịch tại SC-06. | `Pending PO/Tech Decision` | Chờ M01 và M09 chốt chính thức. |
| **D-OQ-05** | Draft handling sau cả Discard tại SC-04 và Reject tại SC-05 (xóa hay giữ nháp). | `Pending PO Decision` | Không tự suy diễn thành xóa Draft; giữ TBD. |
| **D-OQ-06** | Có chặn xóa toàn bộ activity trong một ngày hay không tại SC-04. | `Pending PO Decision` | Đề xuất bảo vệ lịch; chưa có quyết định approved. |
| **D-OQ-07** | Ngưỡng và hành vi cảnh báo ngân sách thấp tại SC-01. | `Pending PO Decision` | Cảnh báo đề xuất; ngưỡng và loại cảnh báo chưa chốt. |
| **D-OQ-08** | Phạm vi thao tác chỉnh sửa Draft được phép trong prototype (thêm, xóa, đổi POI, đổi thứ tự). | `Pending PO Decision` | Các thao tác này là đề xuất kỹ thuật, không phải AC đã duyệt. |

> **Lưu ý phân biệt và dẫn chiếu mã:** OQ-01 đến OQ-04 dẫn chiếu trực tiếp từ nguồn chính [`docs/research/open-questions.md`](../research/open-questions.md) (OQ-01 ngân sách, OQ-02 mặc định/validation đầu vào, OQ-03 xung đột và canConfirm, OQ-04 lưu và mở lại). Các mã **D-OQ-05 đến D-OQ-08** là câu hỏi mở đề xuất riêng cho thiết kế UX (draft handling, chặn xóa hết hoạt động, cảnh báo ngân sách thấp, phạm vi thao tác sửa draft) nhằm tránh trùng namespace với OQ-05–OQ-08 trong nguồn nghiên cứu (provider/model, chất lượng dữ liệu, ngưỡng MVP, khoảng trống nghiên cứu). Các mã D-OQ-xx là **proposed / chưa được PO duyệt**.
| **Data Schema** | Cấu trúc thực thể và field types. | `Pending M02` | Xem Mock Schema tại [design-system.md#mock](design-system.md#mock). |

---

## 3. Screen Map & Sơ đồ điều hướng (Screen Navigation Flow)

### 3.1. Sơ đồ điều hướng tổng thể

> [!NOTE]
> - SC-01 đến SC-06 là **nhóm màn hình/trạng thái**, không bắt buộc sáu route riêng. Mapping route cụ thể cần M09 review (xem [`docs/planning/agent-guide.md#expo`](../planning/agent-guide.md#expo)).
> - Nhánh **Discard** (hủy draft từ SC-04) và **Reject** (từ chối thay đổi tại SC-05) đều điều hướng về SC-03. Việc giữ hay xóa bản nháp sau Discard/Reject giữ TBD theo D-OQ-05, không tự suy diễn thành xóa Draft.
> - **Constraint Check** được khởi tạo khi người dùng bấm "Xem lại" tại SC-04; kết quả được hiển thị tại SC-05 (tách biệt Loading State "Đang kiểm tra lịch trình..." và Result State Before/After). M09 cần review thứ tự kỹ thuật và state lifecycle.
> - **Quy tắc R2-02 (Unknown State tại SC-02):** Khi Mock Engine trả về `unknown`, hiển thị banner thông báo rõ ràng, cung cấp 2 nút Thử lại / Quay lại SC-01 giữ form; tuyệt đối không tự coi là thành công và không tự chuyển sang SC-03. Đây là đề xuất hành vi UX mới chờ PO duyệt; M09 review kỹ thuật cơ chế timeout/retry không thay thế phê duyệt sản phẩm.
> - **Quy tắc R3-05 (Navigation Guard tại SC-05):** Khi người dùng rời màn hình SC-05 mà chưa bấm "Xác nhận áp dụng tất cả", hệ thống kích hoạt hộp thoại cảnh báo (Modal/Dialog: Ở lại vs Rời màn hình). Bất biến: $I_D$ không bao giờ tự động áp dụng vào $I_C$. Số phận bản nháp dở dang sau khi rời tiếp tục liên kết với D-OQ-05 (Pending PO Decision). Đây là đề xuất hành vi UX mới chờ PO duyệt; M09 review kỹ thuật không thay thế phê duyệt sản phẩm.
> - Đề xuất nút **Hủy khi SC-02 đang loading**: quay về SC-01 giữ dữ liệu form (hành vi đề xuất chờ PO duyệt); kết quả giả lập về muộn không được tự động chuyển màn hình hay ghi đè (yêu cầu kỹ thuật đề xuất để M09 review).
> - Các mốc thời gian (1–2s, 100ms, 500ms–1s, storage <100ms) chỉ là thời gian giả lập đề xuất cho prototype, không phải SLA hoặc tiêu chí nghiệm thu hiệu năng đã duyệt. Delay 100ms không chứng minh xử lý được race condition.

![Sơ đồ điều hướng tổng thể - Screen Navigation Flow](assets/navigation-flow.png)

```text
                          ┌────────────────────────┐
                          │   SC-01: Trip Input    │◄───────────────────────────┐
                          └───────────┬────────────┘                            │
                                      │                                         │
                                      │ (Submit valid input — 5 trường hợp lệ)  │
                                      ▼                                         │
                          ┌────────────────────────┐                            │
            ┌─────────────┤ SC-02: Mock Generation ├─────────────┐              │
            │             └───────────┬────────────┘             │              │
            │                         │                          │              │
            │ (Hủy/Quay lại/Unknown:  │ (Thành công:             │ (Retry: TBD) │
            │  R2-02 copy + Thử lại/  │  "Đã tạo lịch trình mẫu  └──────────────┤
            │  Quay lại giữ form;     │   thành công")                          │
            │  M09 review timeout)    │                                         │
            │                         ▼                                         │
            │             ┌───────────────────────────────┐  (Save)  ┌──────────┴──────────┐
            │             │       SC-03: Timeline         │◄────────►│  SC-06: Save/Reopen  │
            │             │   (Lịch trình mẫu Ic — D10:   │          └─────────────────────┘
            │             │    Timeline bắt buộc; map     │                     ▲
            │             │    không trong Tuần 2)        │                     │
            │             └───────────┬───────────────────┘                     │
            │                         │                                         │
            │                         │ (Bấm Chỉnh sửa → Tạo Draft Id = Clone) │
            │                         ▼                                         │
            │             ┌───────────────────────────────┐                     │
            │             │      SC-04: Draft Editing     │                     │
            │             │   (Id độc lập; sửa TBD D-OQ-08; │──(Discard: về SC-03  │
            │             │    chặn xóa hết TBD D-OQ-06)    │   draft TBD D-OQ-05)──►│
            │             └───────────┬───────────────────┘                     │
            │                         │                                         │
            │                         │ (Bấm Xem lại → Khởi động Check)         │
            │                         ▼                                         │
            │             ┌───────────────────────────────┐                     │
            │             │  SC-05: Review & Confirmation │                     │
            │             │  [canConfirm phụ thuộc OQ-03] │                     │
            │             └───┬───────────┬───────────┬───┘                     │
            │                 │           │           │                         │
            │  (Batch Confirm │  (Continue│  (Reject: │                         │
            │   D09/D13)      │   Edit)   │   về SC-03│                         │
            │                 │           │   draft   │                         │
            │                 │           │   TBD     │                         │
            │                 │           │   D-OQ-05)──┼─────────────────────────┤
            │                 │           ▼           ▼                         │
            │                 │  ┌──────────────────────────┐                   │
            │                 │  │   SC-04: Draft Editing   │                   │
            │                 │  │      (Sửa tiếp nháp)     │                   │
            │                 │  └──────────────────────────┘                   │
            │                 │           ▲                                     │
            │                 │           │ (Rời chưa xác nhận → R3-05 Guard:   │
            │                 │           │  Cảnh báo; không auto-apply;        │
            │                 │           │  draft retention TBD D-OQ-05)         │
            │                 ▼           │                                     │
            └────────────►SC-03: Timeline (Ic cập nhật sau Batch Confirm) ───────┘
                          (Nhãn: Lịch trình mẫu)
```

### 3.2. Bảng Screen Map

> [!NOTE]
> Screen Contracts chi tiết từng màn hình được quản lý duy nhất tại [`docs/design/design-system.md#screens`](design-system.md#screens). Bảng dưới đây định vị vai trò màn hình, route đề xuất (cần M09 review) và liên kết nguồn chính.

| Mã MH | Tên màn hình | Owner | Mục đích chính | Route đề xuất (cần M09 review) | Màn hình trước | Màn hình sau | Chi tiết Contract |
|---|---|---|---|---|---|---|---|
| **SC-01** | Trip Input | M06 Part A | Thu thập 5 trường bắt buộc (D11/D02) và tùy chọn; live validation; cảnh báo ngân sách thấp proposed TBD D-OQ-07. | `/` hoặc `/trip-input` | Khởi động / SC-06 | SC-02 | [SC-01 Contract](design-system.md#screens) |
| **SC-02** | Mock Generation | M06 Part A | Chờ Mock Engine sinh fixture (D05 — Tuần 2); thông báo "Đã tạo lịch trình mẫu thành công"; xử lý Unknown State theo R2-02 (đề xuất chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm, không auto-redirect); đề xuất nút Hủy về form giữ dữ liệu (chờ PO duyệt), trễ không tự điều hướng. | `/generation` hoặc state của SC-01 | SC-01 | SC-03 (thành công) / SC-01 (Hủy/Quay lại/Unknown) | [SC-02 Contract](design-system.md#screens) |
| **SC-03** | Timeline | M07 Part B | Hiển thị $I_C$ theo ngày (D10: timeline bắt buộc, map không trong Tuần 2); nhãn hiển thị là "Lịch trình mẫu ($I_C$)" (không dùng "Lịch chính thức" hay từ ngữ mang hàm ý đã kiểm chứng/thẩm định tính khả thi); dữ liệu thiếu giữ unknown. | `/itinerary` | SC-02 / SC-05 / SC-06 | SC-04 (sửa) / SC-06 (lưu) | [SC-03 Contract](design-system.md#screens) |
| **SC-04** | Draft Editing | M07 Part B | Chỉnh sửa trên $I_D = \text{Clone}(I_C)$ độc lập; $I_C$ không đổi; trạng thái hiển thị là "Bản nháp đang được chỉnh sửa" (chưa chạy Constraint Check); phạm vi sửa proposed TBD D-OQ-08; chặn xóa hết proposed TBD D-OQ-06; Discard về SC-03 draft TBD D-OQ-05. | `/itinerary/edit` hoặc state | SC-03 / SC-05 | SC-05 (xem lại) / SC-03 (Discard — draft TBD D-OQ-05) | [SC-04 Contract](design-system.md#screens) |
| **SC-05** | Review & Confirmation | M07 Part B | Đối soát Before/After; tách biệt Loading State ("Đang kiểm tra lịch trình...") và Result State; chốt chặn Batch Confirmation (D09/D13); áp dụng Navigation Guard R3-05 khi rời màn hình chưa xác nhận (đề xuất chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm); `canConfirm` TBD OQ-03 (nút không mặc định luôn bật); Reject về SC-03 draft TBD D-OQ-05. | `/itinerary/review` hoặc state | SC-04 | SC-03 (xác nhận hoặc Reject — draft TBD D-OQ-05) / SC-04 (sửa tiếp) | [SC-05 Contract](design-system.md#screens) |
| **SC-06** | Save & Reopen | M06 Part A | Lưu $I_C$ vào thiết bị (D04 — không ép login); quản lý danh sách; trigger, đặt tên, ghi đè, xóa lịch TBD OQ-04; draft persistence TBD D-OQ-05; Đọc lịch đã lưu trên thiết bị khi mất mạng: Pending PO Decision — OQ-04; không bao gồm sinh/chỉnh lịch bằng AI offline. | `/saved` | SC-03 / Menu | SC-03 (mở lịch) / SC-01 (tạo mới) | [SC-06 Contract](design-system.md#screens) |

---

## 4. User Flow tổng thể (10 bước)

### 4.1. Sơ đồ User Flow

![Sơ đồ User Flow chi tiết](assets/user-flow.png)

```text
┌────────────────────────────────────────────────────────┐
│          BƯỚC 1: SC-01 — Trip Input                    │
│   Nhập 5 trường bắt buộc (D11): Điểm đến, Ngày bắt    │
│   đầu, Số ngày 1–3, Số người, Ngân sách (D12 basis)   │
│   + Trường tùy chọn (D11); biên số TBD OQ-02          │
└───────────────────────────┬────────────────────────────┘
                            │
                            │ (Người dùng nhập / thay đổi)
                            ▼
┌────────────────────────────────────────────────────────┐
│          BƯỚC 2: SC-01 — Validation form               │
│   Kiểm thực 5 trường bắt buộc theo D02/D11;           │
│   biên OQ-02 chờ PO; cảnh báo ngân sách TBD D-OQ-07     ├─► [ Lỗi: báo tại chỗ + focus trường lỗi đầu ]
└───────────────────────────┬────────────────────────────┘
                            │
                            │ (Form hợp lệ → Người dùng bấm "Tạo lịch trình")
                            ▼
┌────────────────────────────────────────────────────────┐
│          BƯỚC 3: SC-02 — Mock Generation               │
│   Mock Engine sinh fixture (D05 — phạm vi Tuần 2);    │
│   Thành công: "Đã tạo lịch trình mẫu thành công";      ├─► [ Lỗi / Unknown (R2-02): banner + Thử lại / Quay lại ]
│   Unknown: không auto-redirect (M09 review); đề xuất  │    [ Thử lại / Quay lại TBD ]
│   Hủy giữ form data; kết quả trễ không tự điều hướng  │
└───────────────────────────┬────────────────────────────┘
                            │
                            │ (Thành công → tự chuyển sang SC-03)
                            ▼
┌──────────────────────────────────────────────────────────────┐  (Lưu)  ┌───────────────────────┐
│          BƯỚC 4: SC-03 — Timeline                            ├────────►│ BƯỚC 10a: SC-06 Save  │
│   Hiển thị Ic theo ngày (D10 — Timeline bắt buộc;           │         │ Trigger/đặt tên TBD   │
│   map không trong Tuần 2); nhãn "Lịch trình mẫu (Ic)";      │◄(Mở lại)│       OQ-04           │
│   xác nhận người dùng không chứng minh lịch khả thi         │         └───────────────────────┘
└───────────────────────────┬──────────────────────────────────┘                     ▲
                            │                                                        │
                            │ (Bấm Chỉnh sửa → tạo bản sao Draft Id = Clone(Ic))    │
                            ▼                                                        │
┌────────────────────────────────────────────────────────┐                           │
│          BƯỚC 5: SC-04 — Draft Editing                 │                           │
│   Sửa trên Id; Ic không đổi; phạm vi sửa TBD D-OQ-08;   │──(Discard: về SC-03; ─────┘
│   trạng thái: "Bản nháp đang được chỉnh sửa";         │   hành vi với Id TBD D-OQ-05)
│   chặn xóa hết activity/ngày TBD D-OQ-06                │
└───────────────────────────┬────────────────────────────┘
                            │
                            │ (Bấm "Xem lại" khi có ≥ 1 thay đổi
                            │  → Khởi động Constraint Check)
                            ▼
┌────────────────────────────────────────────────────────┐
│          BƯỚC 6: SC-04→05 — Constraint Check           │
│   Loading / Busy State: "Đang kiểm tra lịch trình..."  │
│   Chạy mock check; đối soát Id; timing giả lập         │
└───────────────────────────┬────────────────────────────┘
                            │
                            │ (Có kết quả kiểm tra → Chuyển sang SC-05)
                            ▼
┌────────────────────────────────────────────────────────┐
│          BƯỚC 7: SC-05 — Review & Confirmation         │
│   Result State: Hiển thị Before/After, hệ quả chi phí/ │
│   thời gian; cảnh báo Soft/Hard conflict (OQ-03).      │
│   R3-05 Guard: Cảnh báo khi rời màn hình unconfirmed;  │
│   không auto-apply Id; draft retention TBD D-OQ-05       │
└───────┬───────────────────┬────────────────────┬───────┘
        │                   │                    │
        │ (Continue Edit)   │ (Reject: về SC-03  │ (Chủ động bấm
        │                   │  draft TBD D-OQ-05)  │  "Xác nhận tất cả"
        ▼                   ▼                    │  — D09/D13)
[ SC-04: sửa tiếp ]  [ SC-03: Ic cũ ]           ▼
                                    ┌────────────────────────────┐
                                    │ BƯỚC 8: Batch Confirmation │
                                    │  Điều kiện canConfirm      │
                                    │  phụ thuộc OQ-03           │
                                    └──────────────┬─────────────┘
                                                   │
                                                   │ (Thỏa điều kiện xác nhận)
                                                   ▼
                                    ┌────────────────────────────┐
                                    │ BƯỚC 9: Atomic Commit      │
                                    │  Ic := Id; Id bị giải phóng│
                                    │  SC-03 render lại Ic mới   │
                                    └────────────────────────────┘
```

### 4.2. Bảng phân tích 10 bước User Flow

| Bước | Màn hình | Tác nhân | Đầu vào | Hành động & Xử lý hệ thống | Đầu ra | Nhánh ngoại lệ / Lỗi |
|---|---|---|---|---|---|---|
| **1** | SC-01 | Người dùng | Mở ứng dụng (D04 — không ép login). | Người dùng điền 5 trường bắt buộc (D11/D02) và tùy chọn; hệ thống lưu form state. Biên số TBD OQ-02. | `TripInputFormState`. | Nhập sai ký tự → chặn nhập. |
| **2** | SC-01 | Hệ thống | Form có thay đổi. | Kiểm thực 5 trường bắt buộc; biên OQ-02 TBD; cảnh báo ngân sách thấp TBD D-OQ-07. | Form hợp lệ → Nút Submit mở (`enabled`). | Thiếu/sai → báo lỗi tại trường; focus tự động về trường lỗi đầu tiên (accessibility). |
| **3** | SC-02 | Hệ thống | Submit form hợp lệ từ SC-01. | Mock Engine sinh fixture (D05 — prototype Tuần 2); hiển thị nhãn minh bạch. Khi thành công hiển thị: "Đã tạo lịch trình mẫu thành công (Mock Engine)". Xử lý Unknown State theo R2-02 (banner thông báo, 2 nút Thử lại / Quay lại SC-01, tuyệt đối không auto-redirect sang SC-03; timeout/retry cần M09 review). Đề xuất nút Hủy: quay về SC-01 giữ form; kết quả trễ không tự điều hướng/ghi đè. Thời gian ước lượng giả lập. | Lịch trình mẫu ($I_C$) ban đầu khi thành công; màn hình lỗi/unknown khi thất bại. | Lỗi/timeout/unknown → banner + nút Thử lại / Quay lại (xem chi tiết quy tắc R2-02; đề xuất chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm). |
| **4** | SC-03 | Người dùng | $I_C$ từ SC-02, SC-05 hoặc SC-06. | Hiển thị timeline theo ngày (D10: timeline bắt buộc, map không trong Tuần 2). Nhãn hiển thị là "Lịch trình mẫu ($I_C$)" (không dùng "Lịch chính thức" hay từ ngữ mang hàm ý đã kiểm chứng/thẩm định tính khả thi). Xác nhận người dùng không chứng minh lịch khả thi và SC-03 không có ngữ cảnh constraint check. | Dòng thời gian hiển thị; nút Chỉnh sửa / Lưu. | Thiếu thông tin POI → nhãn `[Chưa có thông tin]`. |
| **5** | SC-04 | Người dùng | Bấm Chỉnh sửa từ SC-03. | Tạo $I_D = \text{Clone}(I_C)$ độc lập. Trạng thái hiển thị là "Bản nháp đang được chỉnh sửa" (chưa qua Constraint Check). Phạm vi thao tác sửa proposed TBD D-OQ-08; chặn xóa hết activity/ngày proposed TBD D-OQ-06. $I_C$ không bị mutate. | $I_D$ + danh sách thay đổi. | Bấm Discard → điều hướng về SC-03; việc giữ hay xóa nháp phụ thuộc D-OQ-05. |
| **6** | SC-04→05 | Hệ thống | Bấm "Xem lại" tại SC-04 (có $\ge 1$ thay đổi). | Khởi động Mock Constraint Check đối soát $I_D$. Hiển thị Loading / Busy State ("Đang kiểm tra lịch trình..."). M09 review thứ tự kỹ thuật và state lifecycle. Mốc thời gian 500ms–1s là ước lượng giả lập. | Kết quả kiểm tra hiển thị tại SC-05. | Lỗi engine check → báo tại SC-05; điều kiện xác nhận phụ thuộc OQ-03. |
| **7** | SC-05 | Người dùng | $I_D, I_C$, kết quả kiểm tra. | Result State: Hiển thị bảng Before/After, hệ quả chi phí/thời gian, cảnh báo xung đột (nếu có). Nút xác nhận không mặc định luôn bật; `canConfirm` TBD OQ-03. Kích hoạt quy tắc R3-05 Navigation Guard nếu người dùng bấm rời khỏi màn hình mà chưa xác nhận áp dụng (đề xuất chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm). | Quyết định của người dùng: xác nhận / sửa tiếp / từ chối. | Có xung đột → hiển thị phân loại; hành vi nút TBD OQ-03. Rời màn hình unconfirmed → cảnh báo theo R3-05. |
| **8** | SC-05 | Người dùng | Bấm "Xác nhận áp dụng tất cả" (D09/D13). | Hệ thống kiểm tra điều kiện `canConfirm` theo policy OQ-03. Không tự động áp dụng khi chưa bấm. | Lệnh Atomic Commit khi thỏa điều kiện. | Bị chặn xung đột theo policy → yêu cầu sửa tiếp tại SC-04. |
| **9** | SC-03 | Hệ thống | Lệnh Atomic Commit từ bước 8. | Cam kết nguyên tử: $I_C := I_D$; giải phóng $I_D$; render lại SC-03 với lịch mới kèm toast thông báo. | $I_C$ được cập nhật mới. | — |
| **10** | SC-06 | Người dùng | Bấm Lưu tại SC-03 hoặc mở quản lý chuyến đi đã lưu. | • Lưu (10a): ghi $I_C$ vào storage máy (D04).<br>• Mở (10b): nạp $I_C$ từ storage vào SC-03.<br>Trigger, đặt tên, ghi đè, xóa TBD OQ-04; draft persistence TBD D-OQ-05; Đọc lịch đã lưu trên thiết bị khi mất mạng: Pending PO Decision — OQ-04; không bao gồm sinh/chỉnh lịch bằng AI offline. | Bản ghi `LocalRecord` / $I_C$ nạp lại. | Bộ nhớ đầy / tệp hỏng → báo lỗi tại chỗ. Chưa code/test nên chưa tuyên bố đáp ứng D04. |

---

## 5. Phân công trách nhiệm màn hình (Screen Ownership & RACI)

> [!IMPORTANT]
> Bảng RACI này phản ánh phân công phối hợp công việc hiện tại. **RACI không thay đổi bất kỳ trách nhiệm nào đã được M01 xác nhận trong Decision Log.** Mọi thay đổi phân công phải do M01 quyết định.

| Mã MH | Tên màn hình | Phân hệ | Responsible (R) — Thiết kế UX | Accountable (A) — Lead triển khai | Consulted (C) | Informed (I) | Approver |
|---|---|---|---|---|---|---|---|
| **SC-01** | Trip Input | Part A | M03 | M06 | M04 (Tokens), M05 (Components), M02 (Schema), M09 (Validation policy OQ-02) | M10 (QA) | **M01** (PO) |
| **SC-02** | Mock Generation | Part A | M03 | M06 | M08 (AI copy/label), M09 (Mock Adapter, cancel behavior) | M10 (QA) | **M01** (PO) |
| **SC-03** | Timeline | Part B | M03 | M07 | M04 (Typography), M05 (Card), M02 (Schema), M09 (Router) | M10 (QA) | **M01** (PO) |
| **SC-04** | Draft Editing | Part B | M03 | M07 | M05 (Reorder UI), M09 (State Invariants, D-OQ-05/06/08) | M08 (AI copy), M10 (QA) | **M01** (PO) |
| **SC-05** | Review & Confirmation | Part B | M03 | M07 | M08 (Conflict copy), M05 (ReviewPanel), M09 (Commit, OQ-03) | M10 (QA) | **M01** (PO) |
| **SC-06** | Save & Reopen | Part A | M03 | M06 | M09 (Local Storage, OQ-04), M05 (Dialog/Card) | M10 (QA) | **M01** (PO) |

---

## 6. Screen States Matrix — Ma trận 7 trạng thái UI

> [!NOTE]
> Skill nguồn: `mobile-uiux-pro-max`. Ma trận ghi rõ **applicable / N/A / pending** cho từng ô. **Offline state:** D07 hoãn offline cho sinh/chỉnh lịch bằng AI. Đọc lịch đã lưu trên thiết bị khi mất mạng: Pending PO Decision — OQ-04 (không tự mở rộng).

### 6.1. Bảng 7 trạng thái trên 6 màn hình

| Mã MH | 1. Empty State | 2. Loading / Busy | 3. Ideal / Active | 4. Error State | 5. Success State | 6. Conflict / Warning | 7. Permission State |
|---|---|---|---|---|---|---|---|
| **SC-01** | Form mở ban đầu, ô nhập trống, nút Submit khóa (`disabled`). | N/A — Validation chạy đồng bộ tại client, không có tác vụ mạng async. | Đủ 5 trường bắt buộc hợp lệ, nút Submit mở (`enabled`). | Báo lỗi validation đỏ dưới trường sai; focus tự động về trường lỗi đầu tiên (accessibility). | Submit hợp lệ → form khóa nhẹ, chuyển SC-02. | Cảnh báo ngân sách thấp: `Pending D-OQ-07` (ngưỡng và loại cảnh báo là đề xuất, chưa chốt). | N/A — D04 không ép login (không cấm tài khoản); D10 map hoãn Tuần 2. Không xin quyền hệ thống. |
| **SC-02** | N/A — Màn hình chỉ xuất hiện khi đã nhận snapshot hợp lệ từ SC-01. | Spinner xoay + thông điệp mock AI; thời gian ước lượng giả lập (1–2s), không phải SLA. | Đồng nhất với Loading State (màn hình chuyển tiếp tiến trình). | Banner lỗi đỏ rõ ràng; nút Thử lại / Quay lại (hành vi chi tiết TBD). Hủy khi loading: đề xuất về form giữ data (chờ PO duyệt). | Đã tạo lịch trình mẫu thành công (Mock Engine) → tự chuyển sang SC-03. Kết quả trễ không tự điều hướng/ghi đè. | Cảnh báo trễ (timeout) nếu vượt ngưỡng ước lượng giả lập. Trạng thái `unknown` (R2-02): banner thông báo không xác định trạng thái + 2 nút Thử lại / Quay lại SC-01 (đề xuất chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm, không auto-redirect). | N/A — Chạy mock nội bộ, không quyền thiết bị. |
| **SC-03** | Ngày có fixture trống (chưa có hoạt động nào trong ngày). | Skeleton loading khi nạp lịch từ storage SC-06. | $I_C$ hiển thị đầy đủ thẻ theo ngày; nhãn "Lịch trình mẫu ($I_C$)" (không dùng từ ngữ mang hàm ý đã kiểm chứng/thẩm định tính khả thi). Dữ liệu thiếu giữ unknown, không tự đánh dấu verified. | Banner báo tệp lịch hỏng / không đọc được (lỗi từ SC-06). | Toast xanh khi $I_C$ vừa cập nhật sau Batch Confirmation. | **N/A với lý do đúng: SC-03 hiển thị $I_C$ nhưng xác nhận của người dùng không chứng minh lịch khả thi và SC-03 không có ngữ cảnh constraint check.** | N/A — Không GPS (D10 map hoãn Tuần 2 theo kế hoạch). |
| **SC-04** | Clean Draft mới mở (`0 thay đổi`), nút Xem lại khóa. | Busy ngắn khi thả thẻ/đổi POI (ước lượng giả lập, không phải ngưỡng duyệt; delay 100ms không chứng minh giải quyết race condition). | Dirty Draft, badge đếm mục sửa, nút Xem lại mở. Bản nháp đang được chỉnh sửa (chưa qua Constraint Check). Phạm vi sửa proposed TBD D-OQ-08. | Chặn xóa hết hoạt động trong một ngày: `Pending D-OQ-06` (đề xuất, chưa duyệt). | Bản nháp đang được chỉnh sửa; nút Xem lại sẵn sàng bấm (dữ liệu hiển thị bình thường không đồng nghĩa đã vượt qua Constraint Check). | Thẻ hoạt động có cảnh báo giờ sơ bộ (soft warning đề xuất; policy TBD). | N/A — Thao tác hoàn toàn in-memory. |
| **SC-05** | N/A — Chỉ vào khi có $\ge 1$ thay đổi từ SC-04. | Đang kiểm tra lịch trình... (Busy/Checking, spinner/shimmer ước lượng giả lập 500ms–1s, không phải SLA). | Before/After hiển thị kết quả Constraint Check (Result State); **nút xác nhận không mặc định luôn bật, `canConfirm` phụ thuộc OQ-03**. | Banner đỏ khi engine check lỗi; trạng thái nút xác nhận TBD OQ-03. | Toast xanh xác nhận thành công → chuyển về SC-03. | Soft Warning (vàng) / Hard Conflict (đỏ); cơ chế chặn hay cảnh báo phụ thuộc OQ-03. Áp dụng R3-05 Navigation Guard khi người dùng rời màn hình chưa xác nhận (đề xuất chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm). | N/A — Xử lý dữ liệu thuật toán thuần túy. |
| **SC-06** | Chưa lưu chuyến đi nào (hình minh họa trống + nút Tạo chuyến mới). | Đọc/ghi storage (ước lượng giả lập); Đọc lịch đã lưu trên thiết bị khi mất mạng: Pending PO Decision — OQ-04; không bao gồm sinh/chỉnh lịch bằng AI offline (Pending PO Decision — OQ-04). | Danh sách chuyến đi hiển thị; trigger lưu, đặt tên, ghi đè, xóa là proposed `Pending OQ-04`. | Banner đỏ báo bộ nhớ đầy / tệp hỏng. | Toast xanh xác nhận lưu thành công. | Cảnh báo ghi đè khi trùng tên chuyến đi: proposed `Pending OQ-04`. | N/A — Sandbox app storage, không quyền ngoài. |

### 6.2. Giải thích N/A, Pending và Offline State
- **Permission State = N/A** (cả 6 màn hình): Tuần 2 không dùng GPS, Camera, Danh bạ, Push Notification. D04 không ép login (không đồng nghĩa cấm tài khoản). D10 map hoãn Tuần 2.
- **Offline State:** D07 hoãn offline sau MVP (không tự mở rộng chức năng offline cho sinh/chỉnh lịch bằng AI). Đọc lịch đã lưu trên thiết bị khi mất mạng: Pending PO Decision — OQ-04; phân biệt với draft persistence (D-OQ-05).
- **SC-03 Conflict/Warning = N/A:** SC-03 hiển thị $I_C$; người dùng xác nhận không chứng minh lịch khả thi và SC-03 không có ngữ cảnh constraint check. Cảnh báo xung đột thuộc về SC-05.
- **Các ô ghi Pending:** Không tự ý triển khai hành vi pending làm mặc định; chờ M01 phê duyệt.

### 6.3. Quy tắc chi tiết bổ sung: R2-02 và R3-05 (Đề xuất chờ PO duyệt)

> [!IMPORTANT]
> **Nguyên tắc thẩm quyền:** Quy tắc R2-02 và R3-05 là các đề xuất hành vi UX mới từ M03 nhằm tăng độ an toàn cho luồng ứng dụng và đang **chờ PO (M01) phê duyệt chính thức**. Việc M09 review tính khả thi kỹ thuật (routing, interceptor, timeout) chỉ phục vụ đánh giá thực thi kỹ thuật, **không thay thế quyết định phê duyệt hành vi sản phẩm của PO**.

#### 6.3.1. Quy tắc R2-02 — Xử lý trạng thái Unknown tại SC-02 (Mock Generation)
- **Mục đích & Ngữ cảnh:** SC-02 phụ trách hiển thị tiến trình sinh lịch trình mẫu từ Mock Engine. Khi Mock Engine trả về trạng thái không xác định (`unknown`) do lỗi nội bộ fixture, timeout không phản hồi hoặc phản hồi bất thường, cần có quy chuẩn UX rõ ràng để người dùng không bị kẹt hay ngộ nhận.
- **Phân biệt 3 trạng thái tại SC-02:**
  - *Success State:* Sinh lịch trình mẫu thành công từ fixture hợp lệ → Thông báo: "Đã tạo lịch trình mẫu thành công (Mock Engine)" → Tự động điều hướng sang SC-03.
  - *Error State:* Lỗi xác định rõ ràng (ví dụ: fixture snapshot bị thiếu dữ liệu bắt buộc hoặc mã lỗi cụ thể) → Banner lỗi màu đỏ + nút "Thử lại".
  - *Unknown State (R2-02):* Không thể xác định trạng thái xử lý (không rõ thành công hay thất bại cụ thể).
- **Thông báo hiển thị (Copy chuẩn):**
  > *"Không thể xác định trạng thái sinh lịch trình mẫu. Vui lòng thử lại hoặc quay lại kiểm tra thông tin đầu vào."*
- **Hành vi tương tác (CTA Buttons):**
  - **Nút 1 (Primary CTA — "Thử lại"):** Kích hoạt lại Mock Generation với fixture/snapshot hiện tại.
  - **Nút 2 (Secondary CTA — "Quay lại"):** Điều hướng quay về SC-01 (Trip Input) và **giữ nguyên toàn bộ dữ liệu form đã nhập**, cho phép người dùng điều chỉnh thông tin nếu muốn.
- **Ràng buộc bất biến cốt lõi:**
  - Tuyệt đối **KHÔNG tự động coi `unknown` là thành công**.
  - Tuyệt đối **KHÔNG tự động điều hướng sang SC-03** khi ở trạng thái `unknown`.
- **Trạng thái phê duyệt:** Đề xuất hành vi UX mới — chờ PO (M01) duyệt. M09 review khả thi kỹ thuật không thay thế quyết định duyệt sản phẩm.
- **Yêu cầu kỹ thuật cần M09 review:** Cơ chế timeout threshold (ngưỡng xác định unknown), chiến lược retry policy, và dọn dẹp tác vụ in-memory đang treo (đánh giá kỹ thuật, không thay thế duyệt sản phẩm).

#### 6.3.2. Quy tắc R3-05 — Navigation Guard tại SC-05 (Review & Confirmation)
- **Mục đích & Ngữ cảnh:** Tại SC-05, người dùng đang ở bước đối soát Before/After giữa bản nháp ($I_D$) và lịch hiện tại ($I_C$). Nếu người dùng tìm cách rời khỏi SC-05 (bấm nút Back trên header, bấm nút Back vật lý / gesture vuốt cạnh trên Android/iOS, hoặc chuyển sang tab khác) mà **CHƯA bấm "Xác nhận áp dụng tất cả"**, hệ thống phải kích hoạt Navigation Guard để bảo vệ tính toàn vẹn của dữ liệu.
- **Hành vi UX — Hộp thoại cảnh báo (Navigation Guard Prompt):**
  - Hệ thống chặn hành vi điều hướng mặc định và hiển thị Modal/Dialog cảnh báo:
    - **Tiêu đề:** *"Thay đổi chưa được áp dụng"*
    - **Nội dung (Copy):** *"Các thay đổi trong bản nháp chưa được xác nhận áp dụng vào lịch trình. Bạn có chắc muốn rời màn hình?"*
    - **Lựa chọn 1 — "Ở lại" (Stay):** Đóng hộp thoại cảnh báo. Người dùng tiếp tục ở lại SC-05 để xem xét kết quả đối soát và đưa ra quyết định.
    - **Lựa chọn 2 — "Rời màn hình" (Leave):** Cho phép thoát khỏi SC-05 và điều hướng theo ý muốn của người dùng (quay lại SC-04 để sửa tiếp hoặc quay về SC-03).
- **Ràng buộc bất biến cốt lõi:**
  - **Bất biến nguyên tử (Atomic Invariant):** Dù người dùng chọn "Ở lại" hay "Rời màn hình", bản nháp $I_D$ **KHÔNG BAO GIỜ được tự động áp dụng** vào lịch hiện tại $I_C$.
  - Lịch trình $I_C$ **CHỈ ĐƯỢC PHÉP CẬP NHẬT** khi người dùng chủ động bấm "Xác nhận áp dụng tất cả" (Batch Confirmation theo D09/D13) tại SC-05 và đáp ứng đầy đủ điều kiện theo policy đã duyệt (phụ thuộc OQ-03).
- **Chính sách lưu trữ/giải phóng bản nháp ($I_D$):**
  - M03 **không tự ý quyết định** bản nháp $I_D$ sẽ được giữ lại trong bộ nhớ tạm hay bị hủy bỏ khi người dùng rời màn hình SC-05.
  - Chính sách này tiếp tục liên kết chặt chẽ với **D-OQ-05** và giữ trạng thái `Pending PO Decision` cho đến khi M01 phê duyệt chính thức.
- **Trạng thái phê duyệt:** Đề xuất hành vi UX mới — chờ PO (M01) duyệt. M09 review khả thi kỹ thuật không thay thế quyết định duyệt sản phẩm.
- **Yêu cầu kỹ thuật cần M09 review:** Phương án triển khai Navigation Guard trong Expo Router / React Navigation (ví dụ: `beforeRemove` event listener hoặc navigation interceptor), xử lý tương thích với gesture back trên cả iOS và Android, và quản lý state lifecycle của $I_D$ (đánh giá kỹ thuật, không thay thế duyệt sản phẩm).

---

## 7. Ghi chú UX bổ sung — Accessibility

> [!IMPORTANT]
> Các yêu cầu accessibility dưới đây là **đề xuất từ M03** căn cứ trên skill `mobile-uiux-pro-max` và WCAG 2.2, đồng bộ với Component Contracts trong `design-system.md`. Chưa có implementation, chưa chạy validator. Cần M09 (kỹ thuật) và M10 (kiểm thử) xác nhận khi triển khai code.

| Yêu cầu Accessibility | Màn hình áp dụng | Trạng thái kỹ thuật |
|---|---|---|
| Phân biệt trạng thái bằng **text/icon bổ sung ngoài màu sắc** (không chỉ dựa màu đỏ/vàng/xanh). | SC-01 (lỗi), SC-04 (warning), SC-05 (conflict) | Đề xuất M03 — M05/M09 thực thi trong components. |
| Mỗi control có `accessibilityLabel` và `role` phù hợp. | Tất cả màn hình | Đề xuất M03 — M05 (Component Contracts) thực thi. |
| Khi báo lỗi validation, **focus tự động về trường lỗi đầu tiên** và thông báo lỗi. | SC-01 | Đề xuất M03 — M06/M09 thực thi trong form handler. |
| Thông báo thay đổi trạng thái qua `accessibilityLiveRegion` (loading, success toast, error). | SC-02, SC-03, SC-05, SC-06 | Đề xuất M03 — M09/M06/M07 thực thi. |
| **Text scaling:** Hỗ trợ cỡ chữ lớn hệ thống, layout không vỡ, không cắt cụt text quan trọng. | Tất cả màn hình | Đề xuất M03 — M10 kiểm thử khi có UI. |
| **Touch target:** Tối thiểu 44pt/48dp cho tất cả các nút và vùng tương tác theo skill. | Tất cả màn hình | Đề xuất từ skill — M09/M10 xác nhận. |

---

## 8. Nguyên tắc Draft vs Committed & Batch Confirmation (D09/D13)

1. **Phân tách 2 vùng trạng thái (đã duyệt D09/D13):**
   - **Committed Itinerary ($I_C$):** Lịch trình mẫu hiển thị tại SC-03 (tránh dùng "Lịch chính thức" để không gây ngộ nhận tính khả thi). **Bất biến** trong suốt quá trình người dùng chỉnh sửa nháp.
   - **Draft Itinerary ($I_D$):** Bản sao độc lập ($I_D = \text{Clone}(I_C)$) tại SC-04 và SC-05. Mọi thao tác chỉnh sửa chỉ tác động trên $I_D$.
2. **Cơ chế Batch Confirmation (đã duyệt D09/D13):**
   - Chỉ cập nhật committed itinerary khi người dùng chủ động bấm "Xác nhận áp dụng tất cả" tại SC-05 và thỏa mãn điều kiện theo policy đã duyệt:
     $$I_C := \text{Commit}(I_D), \quad \text{Giải phóng } I_D, \quad \text{Render lại } SC-03$$
   - Tuyệt đối không có transition tự động áp dụng $I_D$ khi Constraint Check thành công.
   - Áp dụng quy tắc **R3-05 (Navigation Guard)**: Người dùng rời khỏi SC-05 khi chưa xác nhận sẽ nhận cảnh báo; $I_D$ tuyệt đối không tự động commit vào $I_C$.
3. **Hành vi chưa duyệt (giữ nguyên TBD):**
   - **Hành vi với Draft sau Discard / Reject:** Discard tại SC-04 và Reject tại SC-05 đều điều hướng về SC-03; việc giữ hay xóa bản nháp dở dang thuộc D-OQ-05 (Pending PO Decision), không tự suy diễn thành xóa Draft.
   - **Chặn xóa hết hoạt động trong ngày:** Thuộc D-OQ-06 (Pending PO Decision).
   - **Phạm vi thao tác sửa Draft trong prototype:** Thuộc D-OQ-08 (Pending PO Decision), các thao tác thêm/xóa/đổi POI/đổi thứ tự là đề xuất kỹ thuật.

---

## 9. Trạng thái Open Questions & Handoff

### 9.1. Tổng hợp OQ cần M01 quyết định trước khi code

| Mã OQ | Nội dung câu hỏi mở | Chờ thẩm quyền | Tác động nếu thiếu quyết định |
|---|---|---|---|
| **OQ-01** | Currency, coverage và thành phần ngân sách | M01 (PO) | M06 không thể code validation ngân sách và currency format. |
| **OQ-02** | Defaults trường tùy chọn, boundaries, valid-date policy | M01 (PO) | M06 không thể code biên form SC-01 và giá trị fallback. |
| **OQ-03** | Hard/soft conflict và điều kiện `canConfirm` tại SC-05 | M01 (PO) | M07 không thể code logic mở/khóa nút xác nhận tại SC-05. |
| **OQ-04** | Save trigger (thủ công/autosave), đặt tên, ghi đè, xóa | M01 (PO) + M09 | M06 không thể code trigger lưu, quản lý tệp tại SC-06. |
| **D-OQ-05** | Draft handling sau cả Discard (SC-04) và Reject (SC-05) | M01 (PO) | M07 không thể code vòng đời state của $I_D$ khi thoát luồng sửa. |
| **D-OQ-06** | Chặn xóa toàn bộ activity trong một ngày tại SC-04 | M01 (PO) | M07 không thể code guard validation xóa item tại SC-04. |
| **D-OQ-07** | Ngưỡng và hành vi cảnh báo ngân sách thấp tại SC-01 | M01 (PO) | M06 không thể code warning banner tại form SC-01. |
| **D-OQ-08** | Phạm vi thao tác sửa Draft trong prototype (thêm, xóa, đổi POI, đổi thứ tự) | M01 (PO) | M07 không thể chốt phạm vi tương tác UI cho SC-04. |

### 9.2. Handoff Matrix giữa các nhiệm vụ

| Nhận bàn giao | Thành phần từ M03 | Căn cứ phụ thuộc |
|---|---|---|
| **M06 (Part A)** | Screen Map (SC-01, SC-02, SC-06), Navigation Flow, States Matrix. Screen Contracts nguồn chính tại [design-system.md#screens](design-system.md#screens). | Chờ chốt OQ-01, OQ-02, OQ-04, D-OQ-07. |
| **M07 (Part B)** | Screen Map (SC-03, SC-04, SC-05), Navigation Flow, States Matrix. Screen Contracts nguồn chính tại [design-system.md#screens](design-system.md#screens). | Chờ chốt OQ-03, D-OQ-05, D-OQ-06, D-OQ-08. |
| **M08** | Vị trí và tông nhãn mock AI (SC-02), copy cảnh báo xung đột (SC-05). | Chờ M08 review copy. |
| **M09** | Navigation Flow, State Lifecycle ($I_C, I_D$), Route đề xuất (cần review), R2-02 (Unknown handling & retry/timeout), R3-05 (Navigation Guard interceptor), Accessibility notes. | Chờ M09 review routing, state lifecycle, interceptor và orchestration kỹ thuật (M09 review kỹ thuật không thay thế quyết định phê duyệt sản phẩm của PO). |
| **M10** | States Matrix, Acceptance Criteria từ [design-system.md#screens](design-system.md#screens), Accessibility checklist. | Chưa có implementation để kiểm thử. |

---

## 10. Checklist nghiệm thu M03

> [!NOTE]
> Checklist phân biệt rõ 4 cấp độ trạng thái:
> - **[Drafted]**: Đã được M03 biên soạn trong tài liệu.
> - **[Reviewed / Pending]**: Đang chờ review kỹ thuật hoặc chờ quyết định PO.
> - **[PO Approved]**: Đã được M01 phê duyệt chính thức.
> - **[Tested]**: Đã được M10 kiểm thử thực tế trên code triển khai (hiện chưa có code nên chưa kiểm thử).

| # | Hạng mục kiểm tra | Trạng thái | Ghi chú & Thẩm quyền |
|---|---|---|---|
| 1 | Sơ đồ Navigation Flow (ASCII + PNG) thể hiện đúng 6 màn hình và các nhánh quay lại (`Back`, `Retry`, `Discard`, `Reject`). | [Drafted] | Đã cập nhật đồng bộ PNG và ASCII. |
| 2 | Sơ đồ User Flow (ASCII + PNG) thể hiện đúng 10 bước nghiệp vụ và các nhánh ngoại lệ. | [Drafted] | Đã cập nhật đồng bộ PNG và ASCII. |
| 3 | Screen Map có route đề xuất ghi rõ cần M09 review; SC-01–06 là nhóm màn hình/trạng thái. | [Drafted] | Chờ M09 review route mapping. |
| 4 | Nguồn chính Screen Contracts trỏ về `design-system.md#screens`; file M03 không duplicate hợp đồng. | [Drafted] | Đã loại bỏ phần trùng lặp, dùng link dẫn chiếu. |
| 5 | D04, D05, D10 được diễn giải đúng phạm vi (không ép login ≠ cấm tài khoản; mock là Tuần 2; map hoãn Tuần 2 ≠ cấm MVP). | [Drafted] | Chờ M01 xác nhận diễn giải. |
| 6 | Toàn bộ OQ-01–OQ-04 và D-OQ-05–D-OQ-08 ghi Pending/TBD/Proposed nhất quán ở cả hai file; không thành AC bắt buộc. | [Drafted] | Chờ M01 quyết định các OQ. |
| 7 | SC-05: `canConfirm` phụ thuộc OQ-03; nút không mặc định luôn bật; không tự quyết định hard/soft. | [Drafted] | Chờ M01 chốt OQ-03. |
| 8 | SC-03: Conflict/Warning N/A với lý do đúng (xác nhận không chứng minh khả thi; không có ngữ cảnh check). | [Drafted] | Đã sửa đúng lý do trong States Matrix. |
| 9 | Nhánh Discard và Reject đều điều hướng về SC-03; việc giữ hay xóa draft theo D-OQ-05 (TBD). | [Drafted] | Không tự suy diễn thành xóa Draft. |
| 10 | Các mốc thời gian (1–2s, 100ms, 500ms–1s, storage <100ms) ghi rõ là ước lượng giả lập, không phải SLA duyệt. | [Drafted] | Delay 100ms không chứng minh giải quyết race condition. |
| 11 | Đề xuất Hủy khi SC-02 đang loading: quay về SC-01 giữ form; kết quả trễ không tự điều hướng/ghi đè. | [Drafted] | Đề xuất chờ PO duyệt và M09 review kỹ thuật. |
| 12 | Yêu cầu Accessibility (text/icon ngoài màu, label/role, focus lỗi, live region, text scaling, touch target) đã bổ sung. | [Drafted] | Chờ M09 và M10 xác nhận áp dụng. |
| 13 | States Matrix SC-06: sinh/chỉnh lịch AI offline Hoãn D07; đọc lịch đã lưu khi mất mạng Pending OQ-04; không tự mở rộng. | [Drafted] | Phân biệt D07 (AI offline) và OQ-04 (đọc local). |
| 14 | RACI ghi chú rõ ràng không thay đổi trách nhiệm đã được M01 xác nhận trong Decision Log. | [Drafted] | M01 là Approver duy nhất cho sản phẩm. |
| 15 | Save & Reopen chức năng thực tế chưa đánh dấu đáp ứng (chưa có implementation). | [Tested: Chưa] | Chờ M10 kiểm thử sau khi M06 triển khai code. |
| 17 | SC-03: Nhãn chuẩn hóa "Lịch trình mẫu ($I_C$)" thay cho "Lịch chính thức" (tránh ngộ nhận khả thi). | [Drafted] | Đã rà soát và đồng bộ toàn bộ tài liệu. |
| 18 | SC-02: Thông báo "Đã tạo lịch trình mẫu thành công (Mock Engine)" và quy tắc R2-02 Unknown State (đề xuất chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm). | [Drafted] | Bổ sung copy, 2 nút Thử lại/Quay lại, không auto-redirect. |
| 19 | SC-04: Ideal State "Bản nháp đang được chỉnh sửa" (làm rõ chưa chạy Constraint Check). | [Drafted] | Đã cập nhật ma trận trạng thái và luồng 10 bước. |
| 20 | SC-05: Tách biệt Loading State ("Đang kiểm tra lịch trình...") và Result State, cùng quy tắc R3-05 Navigation Guard (đề xuất chờ PO duyệt, M09 review kỹ thuật không thay thế duyệt sản phẩm). | [Drafted] | Cảnh báo rời màn hình unconfirmed, không auto-apply Id vào Ic. |
| 21 | **M09 review kỹ thuật:** R2-02 (timeout/retry), R3-05 (navigation interceptor) và Expo route mapping (M09 review kỹ thuật không thay thế quyết định phê duyệt sản phẩm của PO). | [Reviewed / Pending] | Chờ M09 review kỹ thuật & M01 duyệt hành vi. |
| 22 | **M01 phê duyệt chính thức tài liệu M03 v0.3 và Screen Contracts v0.3.** | [PO Approved: Chưa] | **Chờ M01 xem xét phê duyệt.** |
