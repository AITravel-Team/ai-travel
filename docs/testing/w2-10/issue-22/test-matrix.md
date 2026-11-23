---
status: draft
updated: 2026-11-21
task: W2-10 / Issue #22
---

# Test matrix — W2-10 / #22

Baseline nguồn: `281632c0e8c8761fba6146c3ca3460734340f2b3`. Phạm vi: input → sinh mock → Timeline; sửa giờ/tên trên nháp → check/review/confirm; Save/Reopen mobile data0.2, từ chối data0.1; busy, accessibility và usability. Nguồn nhiệm vụ: [bản chụp issue10](evidence/I22-20261121-001/issue-22-source.md), D02/D04/D06/D07/D09–D13 trong [Decision Log][D].

Có **40 case / 99 biến thể**: giữ 22 case / 45 biến thể cũ, bổ sung 18 case / 54 biến thể. Mẫu số không bao gồm test Node, kiểm tra tài liệu, validator, người thử hoặc lượt retest. Tất cả case/biến thể bên dưới hiện **NOT RUN**; dependency runtime **BLOCKED**. Danh sách này không chứng minh tính năng đã chạy.

Mỗi case có Given/When/Then; bảng biến thể làm rõ expected riêng. Phần expected còn pending giữ NOT RUN cho đúng nhánh. Không dùng PASS cho case gồm cả phần chưa kiểm chứng. Nếu UI không cho nhập giá trị âm/ngoài vùng, thu evidence giới hạn lựa chọn và ghi đúng phần đã thử; không tự đánh N/A. N/A chỉ khi có lý do không áp dụng và nguồn xác nhận.

## Truy vết nguồn

- [D]: các mục Dxx approved; status draft của file không phủ định từng quyết định.
- [PO20-01]: ngày, 1–3 ngày, người nguyên 1–10, năm trường bắt buộc, lưu/reopen offline và điều kiện layout.
- [PO20-02]: coverage, VND nguyên dương, hard/soft, sửa tiếp/bỏ nháp, generation error/late, record mới/cập nhật.
- [PO21]: Activity.name, Conflict/status/identity/revision/gate, ActionButton busy, precision tổng nhóm, schema0.2.
- [Contracts] và [Types] là baseline kỹ thuật; không tự phê duyệt các dòng proposed.
- [SC] là Screen Contract draft để rà UI/copy; hành vi chỉ thành expected bắt buộc trong phần có D/PO tương ứng.
- [Storage] là source storage hiện có, không phải bằng chứng chạy trên Android.
- [A11Y] là tiêu chí audit theo skill; phần visual/token chưa duyệt giữ riêng.

## Mapping hồ sơ trước

Nguồn: [16 case / 30 biến thể](../w2-10-qa-readiness-review.md), [6 case / 15 biến thể](../w2-10-screen-contract-v03-tests.md). Giữ nguyên ID và tên biến thể để nối lịch sử; không sửa các bản cũ. “Cập nhật” nghĩa sửa expected/dependency theo PO mới, chưa có kết quả app.

| ID cũ → ID hiện tại | Xử lý | Số biến thể | Điều chỉnh |
| --- | --- | --- | --- |
| QA-W2-01.1 → [QA-W2-01.1](#qa-w2-01-1) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-01.2 → [QA-W2-01.2](#qa-w2-01-2) | Giữ ID, cập nhật | 5 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-01.3 → [QA-W2-01.3](#qa-w2-01-3) | Giữ ID, cập nhật | 4 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-01.4 → [QA-W2-01.4](#qa-w2-01-4) | Giữ ID, cập nhật | 4 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-01.5 → [QA-W2-01.5](#qa-w2-01-5) | Giữ ID, cập nhật | 2 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-02.1 → [QA-W2-02.1](#qa-w2-02-1) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-02.2 → [QA-W2-02.2](#qa-w2-02-2) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-02.3 → [QA-W2-02.3](#qa-w2-02-3) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-03.1 → [QA-W2-03.1](#qa-w2-03-1) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-03.2 → [QA-W2-03.2](#qa-w2-03-2) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-04.1 → [QA-W2-04.1](#qa-w2-04-1) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-04.2 → [QA-W2-04.2](#qa-w2-04-2) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-04.3 → [QA-W2-04.3](#qa-w2-04-3) | Giữ ID, cập nhật | 4 | Hard/soft theo PO; missing-data gate vẫn chờ phân loại. |
| QA-W2-05.1 → [QA-W2-05.1](#qa-w2-05-1) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-05.2 → [QA-W2-05.2](#qa-w2-05-2) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-05.3 → [QA-W2-05.3](#qa-w2-05-3) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-S01 → [QA-W2-S01](#qa-w2-s01) | Giữ ID, cập nhật | 3 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-S02 → [QA-W2-S02](#qa-w2-s02) | Giữ ID, cập nhật | 3 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-S03 → [QA-W2-S03](#qa-w2-s03) | Giữ ID, cập nhật | 2 | Enum unknown đã có; recovery vẫn chờ PO. |
| QA-W2-S04 → [QA-W2-S04](#qa-w2-s04) | Giữ ID, cập nhật | 2 | Expected hiện hành tại thẻ case bên dưới. |
| QA-W2-S05 → [QA-W2-S05](#qa-w2-s05) | Giữ ID, cập nhật | 4 | Invariant giữ nguyên; full navigation vẫn chờ R3-05. |
| QA-W2-S06 → [QA-W2-S06](#qa-w2-s06) | Giữ ID, cập nhật | 1 | Expected hiện hành tại thẻ case bên dưới. |

Không thay thế hay xóa case cũ. CAND-STALE-CHECK (ngoài mẫu số cũ) → QA22-007/008; CAND-REGION → QA22-018. Các case có giao nhau được chạy theo biến thể riêng: 01.5 kiểm tra cơ sở nhập, QA22-005 kiểm precision; S04/QA22-012 tách nhánh cancel pending và late/error đã duyệt; S06/03.2 kiểm luồng chính, QA22-011 kiểm cả hai lựa chọn dialog.

## Danh sách chạy

| Case | Nhóm | Biến thể | Kết quả |
| --- | --- | --- | --- |
| [QA-W2-01.1](#qa-w2-01-1) | input | 1 | NOT RUN |
| [QA-W2-01.2](#qa-w2-01-2) | input | 5 | NOT RUN |
| [QA-W2-01.3](#qa-w2-01-3) | input | 4 | NOT RUN |
| [QA-W2-01.4](#qa-w2-01-4) | input | 4 | NOT RUN |
| [QA-W2-01.5](#qa-w2-01-5) | input | 2 | NOT RUN |
| [QA-W2-02.1](#qa-w2-02-1) | gate | 1 | NOT RUN |
| [QA-W2-02.2](#qa-w2-02-2) | gate | 1 | NOT RUN |
| [QA-W2-02.3](#qa-w2-02-3) | gate | 1 | NOT RUN |
| [QA-W2-03.1](#qa-w2-03-1) | gate | 1 | NOT RUN |
| [QA-W2-03.2](#qa-w2-03-2) | gate | 1 | NOT RUN |
| [QA-W2-04.1](#qa-w2-04-1) | generation | 1 | NOT RUN |
| [QA-W2-04.2](#qa-w2-04-2) | gate | 1 | NOT RUN |
| [QA-W2-04.3](#qa-w2-04-3) | gate | 4 | NOT RUN |
| [QA-W2-05.1](#qa-w2-05-1) | storage | 1 | NOT RUN |
| [QA-W2-05.2](#qa-w2-05-2) | storage | 1 | NOT RUN |
| [QA-W2-05.3](#qa-w2-05-3) | storage | 1 | NOT RUN |
| [QA-W2-S01](#qa-w2-s01) | copy | 3 | NOT RUN |
| [QA-W2-S02](#qa-w2-s02) | gate | 3 | NOT RUN |
| [QA-W2-S03](#qa-w2-s03) | generation | 2 | NOT RUN |
| [QA-W2-S04](#qa-w2-s04) | generation | 2 | NOT RUN |
| [QA-W2-S05](#qa-w2-s05) | gate | 4 | NOT RUN |
| [QA-W2-S06](#qa-w2-s06) | gate | 1 | NOT RUN |
| [QA22-001](#qa22-001) | input | 5 | NOT RUN |
| [QA22-002](#qa22-002) | input | 4 | NOT RUN |
| [QA22-003](#qa22-003) | input | 3 | NOT RUN |
| [QA22-004](#qa22-004) | input | 2 | NOT RUN |
| [QA22-005](#qa22-005) | input | 3 | NOT RUN |
| [QA22-006](#qa22-006) | gate | 1 | NOT RUN |
| [QA22-007](#qa22-007) | gate | 2 | NOT RUN |
| [QA22-008](#qa22-008) | gate | 2 | NOT RUN |
| [QA22-009](#qa22-009) | gate | 7 | NOT RUN |
| [QA22-010](#qa22-010) | busy | 4 | NOT RUN |
| [QA22-011](#qa22-011) | gate | 4 | NOT RUN |
| [QA22-012](#qa22-012) | generation | 3 | NOT RUN |
| [QA22-013](#qa22-013) | storage | 2 | NOT RUN |
| [QA22-014](#qa22-014) | storage | 1 | NOT RUN |
| [QA22-015](#qa22-015) | storage | 2 | NOT RUN |
| [QA22-016](#qa22-016) | a11y | 3 | NOT RUN |
| [QA22-017](#qa22-017) | a11y | 5 | NOT RUN |
| [QA22-018](#qa22-018) | input | 1 | NOT RUN |

## Điều kiện và evidence dùng chung

Các thẻ case bên dưới dẫn về nhóm tương ứng. Fixture và expected vẫn được ghi riêng cho từng case/biến thể.

<a id="group-input"></a>

### Nhóm input

- **Điều kiện:** SC-01/02/03 chạy được; input/expected và cách reset do M02/M09 xác nhận.
- **Evidence:** Ảnh form/lỗi/coverage, input snapshot, groupTotalVnd khi cần, video chuyển màn hình.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, xem [baseline](README.md#dependencies).

<a id="group-gate"></a>

### Nhóm gate

- **Điều kiện:** W2-07 UI và W2-07-GATE cùng build; harness quan sát identity/current/nháp, expected nhánh rõ.
- **Evidence:** Snapshot current/nháp/check trước và sau, ID/revision, video review/dialog/confirm.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, xem [baseline](README.md#dependencies).

<a id="group-storage"></a>

### Nhóm storage

- **Điều kiện:** SC-03/06 tích hợp storage native; emulator QA, schema/record ID/trigger/reset được bàn giao.
- **Evidence:** ID/count/nội dung hoặc bytes/checksum trước/sau, log lỗi, video đóng/mở và mạng khi áp dụng.
- **Dependency:** DEP-UI-A, DEP-STORAGE, DEP-FX, DEP-ENV; hiện BLOCKED, xem [baseline](README.md#dependencies).

<a id="group-copy"></a>

### Nhóm copy

- **Điều kiện:** SC-02/03/04 cùng build, nội dung mock được M08 review.
- **Evidence:** Ảnh nhãn theo màn hình và dữ liệu fixture tương ứng.
- **Dependency:** DEP-UI-A, DEP-UI-B, DEP-FX, DEP-ENV; hiện BLOCKED, xem [baseline](README.md#dependencies).

<a id="group-generation"></a>

### Nhóm generation

- **Điều kiện:** SC-02 có trigger error/unknown/late tương ứng; expected riêng đã approved.
- **Evidence:** Log request/result identity và thời điểm, form trước/sau, video màn hình ở lại/chuyển.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, xem [baseline](README.md#dependencies).

<a id="group-busy"></a>

### Nhóm busy

- **Điều kiện:** Action thuộc phần bàn giao có busy và log đếm callback/request.
- **Evidence:** Video bấm lặp kèm log số action và dữ liệu trước/sau.
- **Dependency:** DEP-UI-A, DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, xem [baseline](README.md#dependencies).

<a id="group-a11y"></a>

### Nhóm a11y

- **Điều kiện:** Màn hình nghiệp vụ render thật trên emulator; setting và phương pháp đo rõ.
- **Evidence:** Ảnh/video, font scale, bounds/density, cặp màu/ratio, lời TalkBack và thứ tự focus.
- **Dependency:** DEP-UI-A, DEP-UI-B, DEP-ENV; hiện BLOCKED, xem [baseline](README.md#dependencies).

## Happy path

<a id="qa-w2-01-1"></a>

### QA-W2-01.1 — Input → Generation → Timeline

**Nguồn:** D02/D03/D04/D10/D11; [PO20-01].

**Given:** Input hợp lệ, lịch mock đã bàn giao và không có phiên đăng nhập.

**When:** Nhập năm trường, tạo lịch rồi mở Timeline.

**Then:** Hiện lịch theo ngày từ đúng input, có nhãn dữ liệu mẫu; không yêu cầu đăng nhập.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| HAPPY_PATH | Hoàn tất SC-01 → SC-02 → SC-03 với input và timeline khớp fixture. | NOT RUN |

- **Fixture cần nhận:** FX-01; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa-w2-01-5"></a>

### QA-W2-01.5 — Cơ sở ngân sách

**Nguồn:** D12; [PO20-02]; [PO21].

**Given:** Số người 3 và giá trị VND nguyên dương đã bàn giao.

**When:** Nhập giá trị mới lần lượt theo person và group.

**Then:** Tổng nhóm đúng cơ sở nhập và hiển thị rõ cơ sở.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| BASIS_PERSON | Ví dụ QA: nhập mới 100000/người, 3 người → groupTotalVnd=300000. | NOT RUN |
| BASIS_GROUP | Ví dụ QA: nhập mới 300000/nhóm → groupTotalVnd=300000. | NOT RUN |

- **Fixture cần nhận:** FX-06; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Số tiền minh họa để tính toán, không phải min/max hay fixture chính thức.

<a id="qa-w2-02-1"></a>

### QA-W2-02.1 — Sửa nhiều mục trên nháp

**Nguồn:** D09/D13; [PO20-02]; [PO21].

**Given:** Có current và ít nhất hai hoạt động.

**When:** Sửa giờ và tên của hai hoạt động trên nháp.

**Then:** Nháp chứa đủ thay đổi; current không đổi.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| EDIT_TWO_ITEMS | So sánh current trước/sau từng sửa, proposedDays và pendingChanges có đúng hai mục được sửa. | NOT RUN |

- **Fixture cần nhận:** FX-07; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa-w2-02-2"></a>

### QA-W2-02.2 — Review thay đổi

**Nguồn:** D06/D13; [PO20-02]; [PO21].

**Given:** Nháp có nhiều thay đổi và kết quả check đúng ID/revision.

**When:** Kiểm tra rồi mở review.

**Then:** Hiện toàn bộ thay đổi và hệ quả/xung đột có trong fixture; chưa cập nhật current.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| REVIEW_CHANGES | Không bỏ sót mục diff; status và activityIds đúng fixture. | NOT RUN |

- **Fixture cần nhận:** FX-07/17; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Taxonomy/code/threshold chưa chốt không được suy ra từ ví dụ.

<a id="qa-w2-02-3"></a>

### QA-W2-02.3 — Xác nhận cả nhóm

**Nguồn:** D09/D13; [PO21].

**Given:** Đã review kết quả cho đúng nháp/revision, không có blocker.

**When:** Xác nhận một lần.

**Then:** Áp dụng cả nhóm thay đổi vào current sau thao tác xác nhận rõ ràng.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| CONFIRM_BATCH | Đối chiếu đầy đủ current trước, nháp, current sau; không chỉ dựa toast. | NOT RUN |

- **Fixture cần nhận:** FX-07; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa-w2-05-1"></a>

### QA-W2-05.1 — Lưu và mở lại current

**Nguồn:** D04/D07; [PO20-01] / [PO20-02]; [PO21].

**Given:** Current data0.2, thiết bị QA và record ID quan sát được.

**When:** Lưu thủ công, đóng tiến trình rồi mở app và chọn record.

**Then:** Mở đúng dữ liệu đã lưu từ thiết bị, không yêu cầu đăng nhập.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| REOPEN_SAVED_CURRENT | So sánh nội dung và ID qua lần đóng/mở; không chỉ đọc lại cache trong phiên. | NOT RUN |

- **Fixture cần nhận:** FX-13; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm storage](#group-storage).
- **Evidence:** [Yêu cầu nhóm storage](#group-storage), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-STORAGE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa-w2-s01"></a>

### QA-W2-S01 — Nhãn lịch mẫu/current/nháp

**Nguồn:** D06/D09/D13; [SC].

**Given:** Có kết quả mock, current và nháp khác nhau.

**When:** Quan sát SC-02/03/04 theo từng biến thể.

**Then:** Nhãn phân biệt dữ liệu mẫu, current và nháp; không hàm ý lịch đã được xác minh khả thi.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| SC02_SUCCESS_LABEL | Kết quả sinh mẫu không được gọi là đã kiểm chứng. | NOT RUN |
| SC03_CURRENT_LABEL | Current vẫn là dữ liệu mẫu; xác nhận không biến thành verified. | NOT RUN |
| SC04_DRAFT_LABEL | Nháp phân biệt rõ với current, chưa áp dụng. | NOT RUN |

- **Fixture cần nhận:** FX-16; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm copy](#group-copy).
- **Evidence:** [Yêu cầu nhóm copy](#group-copy), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-UI-B, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** M08 review copy/mock; exact wording của Screen Contract draft là tham chiếu.

<a id="qa22-004"></a>

### QA22-004 — Thông tin coverage ngân sách

**Nguồn:** D12; [PO20-02].

**Given:** Form có phần thông tin ngân sách.

**When:** Đọc các khoản được tính/không gồm.

**Then:** Nêu đủ coverage đã duyệt, không tính nhầm ngân sách cả chuyến ngoài phạm vi.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| COVERAGE_INCLUDED | Ăn uống, di chuyển nội vùng, vé tham quan. | NOT RUN |
| COVERAGE_EXCLUDED | Lưu trú, đi/đến khu vực, chi tiêu cá nhân. | NOT RUN |

- **Fixture cần nhận:** RQ-INPUT; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa22-006"></a>

### QA22-006 — Tên hoạt động độc lập POI

**Nguồn:** D03/D13; [PO21].

**Given:** Có activity liên kết POI, snapshot POI gốc và current.

**When:** Sửa Activity.name rồi review/confirm đủ điều kiện.

**Then:** Chỉ nhãn hoạt động đổi; poiId và tên POI gốc giữ nguyên; current chỉ đổi sau confirm.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| RENAME_WITHOUT_POI_CHANGE | So sánh Activity.name, poiId, POI.name và current trước/nháp/sau. | NOT RUN |

- **Fixture cần nhận:** RQ-GATE; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Q22-04: độ dài/trim/empty name chưa chốt, không tự thêm boundary.

<a id="qa22-013"></a>

### QA22-013 — Lưu mới và cập nhật đúng record

**Nguồn:** D04; [PO20-02]; [PO21].

**Given:** Kho QA data0.2 có snapshot ID và record không liên quan.

**When:** Lưu chuyến mới hoặc lưu lại chuyến đã mở.

**Then:** Chuyến mới có record mới; chuyến đã mở cập nhật đúng ID, record khác không đổi.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| NEW_RECORD | ID mới, count tăng một, dữ liệu đúng current. | NOT RUN |
| UPDATE_OPENED_RECORD | ID đã mở giữ nguyên, count không tăng, dữ liệu đúng bản mới. | NOT RUN |

- **Fixture cần nhận:** RQ-STORAGE02; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm storage](#group-storage).
- **Evidence:** [Yêu cầu nhóm storage](#group-storage), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-STORAGE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

## Biên và luồng thay thế

<a id="qa-w2-01-3"></a>

### QA-W2-01.3 — Bỏ trống trường tùy chọn

**Nguồn:** D11; [PO20-01] / [PO20-02].

**Given:** Năm trường bắt buộc hợp lệ.

**When:** Bỏ trống từng trường tùy chọn hoặc toàn bộ.

**Then:** Không biến tùy chọn thành bắt buộc; không tự gán sở thích/phương tiện.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| NO_PREFERENCES | Không tự chọn sở thích. | NOT RUN |
| NO_TRANSPORT | Không tự chọn phương tiện. | NOT RUN |
| NO_START_ANCHOR | Không yêu cầu nhập điểm xuất phát; default cụ thể chờ PO. | NOT RUN |
| ALL_OPTIONAL_EMPTY | Không chặn chỉ vì thiếu tùy chọn; default điểm xuất phát vẫn chờ làm rõ. | NOT RUN |

- **Fixture cần nhận:** FX-04; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** OQ-02: default startAnchor chưa duyệt; chỉ chạy phần không bắt buộc, phần default giữ NOT RUN.

<a id="qa-w2-01-4"></a>

### QA-W2-01.4 — Biên số ngày

**Nguồn:** D02/D11; [PO20-01].

**Given:** Input khác hợp lệ.

**When:** Chọn hoặc thử nhập số ngày theo biến thể.

**Then:** Chỉ 1/2/3 là hợp lệ; không sinh lịch ngoài phạm vi.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| DAYS_1 | 1 ngày hợp lệ. | NOT RUN |
| DAYS_3 | 3 ngày hợp lệ. | NOT RUN |
| DAYS_0 | 0 không hợp lệ. | NOT RUN |
| DAYS_4 | 4 không hợp lệ. | NOT RUN |

- **Fixture cần nhận:** FX-01/02/05; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa-w2-03-1"></a>

### QA-W2-03.1 — Chưa xác nhận thì current giữ nguyên

**Nguồn:** D09/D13; [PO20-02].

**Given:** Nháp đã sửa và check xong.

**When:** Chưa bấm xác nhận, quan sát current bằng cách M09 bàn giao.

**Then:** Current bằng snapshot trước sửa.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| LEAVE_UNCONFIRMED | Không tự áp dụng khi check xong; không dùng biến thể này để kết luận mọi exit path. | NOT RUN |

- **Fixture cần nhận:** FX-07; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Full Back/header/lifecycle vẫn chờ R3-05; chuyển các nhánh đó sang S05.

<a id="qa-w2-03-2"></a>

### QA-W2-03.2 — Từ chối nhóm thay đổi

**Nguồn:** D09/D13; [PO20-02].

**Given:** Review đang có nháp khác current.

**When:** Từ chối rồi xác nhận bỏ thay đổi.

**Then:** Current không đổi; chỉ bỏ nháp sau xác nhận.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| REJECT_BATCH | Lưu bằng chứng dialog, nháp trước khi đồng ý và current sau. | NOT RUN |

- **Fixture cần nhận:** FX-07/20; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa-w2-s04"></a>

### QA-W2-S04 — Hủy generation và kết quả trễ

**Nguồn:** D03/D09; [PO20-02]; [SC].

**Given:** Tác vụ có kết quả trễ và cách trigger an toàn đã bàn giao.

**When:** Hủy khi loading hoặc nhận kết quả sau khi rời màn hình theo hành vi đã duyệt.

**Then:** Kết quả trễ không tự điều hướng; hành vi Hủy riêng còn chờ PO.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| SC02_CANCEL | NOT RUN: Hủy khi loading chưa có expected hoàn chỉnh. | NOT RUN |
| SC02_LATE_RESULT | Kết quả trễ sau khi rời theo Back đã duyệt không tự chuyển màn hình. | NOT RUN |

- **Fixture cần nhận:** FX-19; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm generation](#group-generation).
- **Evidence:** [Yêu cầu nhóm generation](#group-generation), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Q22-01: trigger cancel/request identity do M09 bàn giao; không tạo cancel behavior mới.

<a id="qa-w2-s05"></a>

### QA-W2-S05 — Back/header khi chưa confirm

**Nguồn:** D09/D13; [PO20-02]; [SC].

**Given:** Review có nháp chưa xác nhận.

**When:** Dùng header hoặc Android Back, chọn ở lại/rời đi theo biến thể.

**Then:** Invariant current không đổi; dialog/route/lifecycle cho bốn nhánh chờ R3-05.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| SC05_HEADER_STAY | NOT RUN cho full navigation: chờ expected R3-05; không suy từ Hủy/Từ chối. | NOT RUN |
| SC05_HEADER_LEAVE | NOT RUN cho full navigation: chờ expected R3-05; không suy từ Hủy/Từ chối. | NOT RUN |
| SC05_ANDROID_BACK_STAY | NOT RUN cho full navigation: chờ expected R3-05; không suy từ Hủy/Từ chối. | NOT RUN |
| SC05_ANDROID_BACK_LEAVE | NOT RUN cho full navigation: chờ expected R3-05; không suy từ Hủy/Từ chối. | NOT RUN |

- **Fixture cần nhận:** FX-20; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Q22-02: navigation guard chưa duyệt toàn bộ.

<a id="qa-w2-s06"></a>

### QA-W2-S06 — Bỏ nháp từ SC-04

**Nguồn:** D09/D13; [PO20-02]; [SC].

**Given:** SC-04 có thay đổi chưa xác nhận.

**When:** Chọn Hủy/Bỏ thay đổi và xác nhận bỏ.

**Then:** Hỏi xác nhận trước khi bỏ; current không đổi.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| SC04_DISCARD | Chỉ bỏ nháp sau đồng ý; không kết luận route đích/copy chưa duyệt. | NOT RUN |

- **Fixture cần nhận:** FX-21; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Route/copy và lifecycle khác chờ PO/M03; chỉ kiểm phần Hủy đã duyệt.

<a id="qa22-001"></a>

### QA22-001 — Biên số người

**Nguồn:** D11; [PO20-01].

**Given:** Input khác hợp lệ.

**When:** Nhập số người theo biến thể.

**Then:** Chỉ số nguyên từ 1 đến 10 hợp lệ.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| TRAVELERS_0 | 0: không Ready. | NOT RUN |
| TRAVELERS_1 | 1: hợp lệ. | NOT RUN |
| TRAVELERS_10 | 10: hợp lệ. | NOT RUN |
| TRAVELERS_11 | 11: không Ready. | NOT RUN |
| TRAVELERS_FRACTION | 1.5: không Ready. | NOT RUN |

- **Fixture cần nhận:** RQ-INPUT; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa22-002"></a>

### QA22-002 — VND nguyên dương

**Nguồn:** D12; [PO20-02]; [PO21].

**Given:** Input khác hợp lệ.

**When:** Nhập VND theo biến thể.

**Then:** Chỉ VND nguyên >0 hợp lệ; không tự thêm trần kinh tế.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| VND_ZERO | 0: không Ready. | NOT RUN |
| VND_NEGATIVE | -1: không Ready. | NOT RUN |
| VND_ONE | 1: đúng policy nguyên dương, không chặn vì ngưỡng tối thiểu tự đặt. | NOT RUN |
| VND_FRACTION | 1.5 VND: không Ready. | NOT RUN |

- **Fixture cần nhận:** RQ-INPUT; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Number safe integer là giới hạn kỹ thuật; không biến thành trần ngân sách PO.

<a id="qa22-003"></a>

### QA22-003 — Ngày lịch và ngày hiện tại điểm đến

**Nguồn:** D02/D11; [PO20-01].

**Given:** Ghi ngày/giờ thiết bị và ngày hiện tại tại điểm đến.

**When:** Chọn ngày theo biến thể.

**Then:** Chỉ ngày lịch hợp lệ, không trước hôm nay tại điểm đến là hợp lệ.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| TODAY_DEST | Ngày hiện tại điểm đến: hợp lệ. | NOT RUN |
| PAST_DEST | Ngày trước hôm nay tại điểm đến: không Ready. | NOT RUN |
| INVALID_CALENDAR | Ngày không tồn tại (ví dụ 31/02): không Ready hoặc không thể chọn, ghi đúng cách kiểm. | NOT RUN |

- **Fixture cần nhận:** RQ-INPUT; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Timezone/representation do M09 xác nhận; không đổi đồng hồ hệ thống để ép nhánh.

<a id="qa22-005"></a>

### QA22-005 — Giữ chính xác tổng nhóm khi đổi basis

**Nguồn:** D12; [PO21].

**Given:** Có nhóm 3 người; giá trị minh họa QA 1000001 VND/nhóm.

**When:** Đổi basis rồi nhập giá trị mới theo biến thể.

**Then:** Đổi basis giữ groupTotalVnd; chia lẻ hiện xấp xỉ, chỉ input mới tính lại tổng.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| GROUP_TO_PERSON_TO_GROUP | 1000001/nhóm → person → group: tổng vẫn 1000001, không tính ngược từ hiển thị. | NOT RUN |
| PERSON_INPUT_TIMES_TRAVELERS | Nhập mới 100001/người với 3 người: tổng 300003. | NOT RUN |
| NEW_INPUT_RECALC | Nhập mới 1000002/nhóm: tổng đổi đúng 1000002. | NOT RUN |

- **Fixture cần nhận:** RQ-INPUT; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Q22-03: không chấm số chữ số/rounding cụ thể; đổi travelerCount khi chưa nhập mới vẫn pending.

<a id="qa22-007"></a>

### QA22-007 — Check sai draft hoặc revision

**Nguồn:** D09/D13; [PO21].

**Given:** Hai draft ID hoặc hai revision khác nhau, có harness nhận result.

**When:** Đưa kết quả sai identity vào lượt check đang review.

**Then:** Không dùng kết quả sai draft/revision để cho confirm; current không đổi.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| WRONG_DRAFT | draftId khác nháp đang review: không cấp quyền confirm. | NOT RUN |
| OLD_REVISION | draftRevision cũ: không cấp quyền confirm. | NOT RUN |

- **Fixture cần nhận:** RQ-GATE; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa22-008"></a>

### QA22-008 — Sửa mới vô hiệu kết quả cũ

**Nguồn:** D09/D13; [PO21].

**Given:** Có check ready cho nháp hoặc check đang chờ.

**When:** Sửa tiếp rồi nhận kết quả cũ theo biến thể.

**Then:** Revision thay đổi khi có sửa thực tế; check cũ không còn hợp lệ cho confirm.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| EDIT_AFTER_READY | Sửa sau ready: kết quả trước không được tiếp tục cấp quyền confirm. | NOT RUN |
| RESULT_ARRIVES_AFTER_EDIT | Result revision trước về trễ sau sửa mới: không áp dụng hoặc mở gate. | NOT RUN |

- **Fixture cần nhận:** RQ-GATE; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa22-011"></a>

### QA22-011 — Xác nhận bỏ thay đổi

**Nguồn:** D09/D13; [PO20-02].

**Given:** Nháp đã thay đổi, current snapshot giữ nguyên.

**When:** Hủy hoặc Từ chối, chọn hủy dialog/đồng ý bỏ.

**Then:** Chỉ bỏ sau đồng ý; hủy dialog giữ nháp; current không đổi ở cả hai.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| DISCARD_CANCEL_DIALOG | Hủy dialog bỏ thay đổi: nháp còn nguyên. | NOT RUN |
| DISCARD_CONFIRM_DIALOG | Đồng ý bỏ qua thao tác Hủy: bỏ nháp sau xác nhận. | NOT RUN |
| REJECT_CANCEL_DIALOG | Hủy dialog từ chối: nháp còn nguyên. | NOT RUN |
| REJECT_CONFIRM_DIALOG | Đồng ý từ chối: bỏ nháp sau xác nhận. | NOT RUN |

- **Fixture cần nhận:** FX-20/21; RQ-GATE; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Không chấm route đích hay lifecycle background/kill app.

<a id="qa22-018"></a>

### QA22-018 — Giới hạn khu vực thí điểm

**Nguồn:** D02; [PO20-01].

**Given:** Input khác hợp lệ, UI danh sách khu vực được bàn giao.

**When:** Thử chọn khu vực ngoài Đà Nẵng–Hội An nếu UI cho phép.

**Then:** Không coi khu vực ngoài phạm vi là yêu cầu hợp lệ; nếu UI chỉ cho chọn vùng hợp lệ thì lưu bằng chứng danh sách.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| OUT_OF_SCOPE_REGION | Ghi cách UI giới hạn; không tự đặt copy hoặc mở rộng vùng. | NOT RUN |

- **Fixture cần nhận:** RQ-INPUT; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Chuyển CAND-REGION thành kiểm tra phạm vi D02; không yêu cầu thêm ô nhập tự do.

## Lỗi và trạng thái chặn

<a id="qa-w2-01-2"></a>

### QA-W2-01.2 — Năm trường bắt buộc

**Nguồn:** D11; [PO20-01].

**Given:** Các trường còn lại hợp lệ.

**When:** Để trống riêng từng trường rồi yêu cầu tạo lịch.

**Then:** Không coi input thiếu là Ready; chỉ rõ trường cần bổ sung bằng chữ.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| MISSING_REGION | Thiếu khu vực → không tạo lịch từ input này. | NOT RUN |
| MISSING_DATE | Thiếu ngày đi → không tạo lịch từ input này. | NOT RUN |
| MISSING_DAYS | Thiếu số ngày → không tạo lịch từ input này. | NOT RUN |
| MISSING_TRAVELERS | Thiếu số người → không tạo lịch từ input này. | NOT RUN |
| MISSING_BUDGET | Thiếu ngân sách → không tạo lịch từ input này. | NOT RUN |

- **Fixture cần nhận:** FX-03; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm input](#group-input).
- **Evidence:** [Yêu cầu nhóm input](#group-input), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Exact copy/focus lỗi cần build và review M08; không tự viết lời báo lỗi bắt buộc.

<a id="qa-w2-04-1"></a>

### QA-W2-04.1 — Sinh mock lỗi

**Nguồn:** D03/D06; [PO20-02].

**Given:** Input hợp lệ và trigger generation error đã bàn giao.

**When:** Tạo lịch với trigger lỗi.

**Then:** Hiện lỗi; cho thử lại hoặc về form giữ input; không hiển thị thành công.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| GENERATION_ERROR | Không có timeline thành công từ request lỗi; không khẳng định provider thật. | NOT RUN |

- **Fixture cần nhận:** FX-08; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm generation](#group-generation).
- **Evidence:** [Yêu cầu nhóm generation](#group-generation), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa-w2-04-2"></a>

### QA-W2-04.2 — Kiểm tra nháp lỗi

**Nguồn:** D06/D09/D13; [PO20-01]; [PO21].

**Given:** Đã lưu snapshot current, nháp và có trigger check error.

**When:** Chạy check lỗi rồi thử xác nhận.

**Then:** Giữ nháp/current; chặn confirm.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| CHECK_ERROR | Check status error không có quyền áp dụng dù trước đó từng ready. | NOT RUN |

- **Fixture cần nhận:** FX-09/17; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Recovery/copy của check chưa duyệt đầy đủ; không dùng recovery generation thay thế.

<a id="qa-w2-04-3"></a>

### QA-W2-04.3 — Xung đột và dữ liệu chưa biết

**Nguồn:** D06/D13; [PO20-02]; [PO21].

**Given:** Nhận fixture phân loại và metadata nguồn.

**When:** Chạy từng fixture rồi review.

**Then:** Thể hiện đúng mức độ/unknown; không biến thiếu dữ liệu thành verified.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| HARD_CONFLICT | Thời gian không hợp lệ/chồng giờ đã xác định hard → chặn confirm. | NOT RUN |
| SOFT_CONFLICT | Soft-only theo fixture đã review → cho confirm sau review nếu không có blocker. | NOT RUN |
| MISSING_HOURS | Giờ mở cửa thiếu giữ unknown; tác động tới check/gate chờ required-for-check. | NOT RUN |
| MISSING_PRICE | Giá thiếu không hiểu là miễn phí/verified; tác động tới check/gate chờ required-for-check. | NOT RUN |

- **Fixture cần nhận:** FX-10/11/12; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** OQ-03: biên hard, taxonomy soft, required-for-check. Block nhánh chưa có expected được duyệt, không tự phân loại.

<a id="qa-w2-05-2"></a>

### QA-W2-05.2 — Lỗi ghi local

**Nguồn:** D04; [PO20-02].

**Given:** Current/data lưu trước đó đã ghi nhận và trigger write error.

**When:** Lưu, nhận lỗi rồi thử lại theo cơ chế bàn giao.

**Then:** Báo lỗi, giữ dữ liệu hiện tại và cho thử lại.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| LOCAL_WRITE_ERROR | Kiểm tra dữ liệu/record trước và sau lỗi, sau retry; không clear data. | NOT RUN |

- **Fixture cần nhận:** FX-14; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm storage](#group-storage).
- **Evidence:** [Yêu cầu nhóm storage](#group-storage), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-STORAGE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa-w2-05-3"></a>

### QA-W2-05.3 — Lỗi đọc local

**Nguồn:** D04; [PO21]; [Storage].

**Given:** Có fixture lỗi đọc do M02/M09 bàn giao.

**When:** Mở danh sách/record lỗi.

**Then:** Báo lỗi thay vì hiển thị thành công; không tự xóa/ghi đè dữ liệu gốc.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| LOCAL_READ_ERROR | Ghi lỗi thực tế, đối chiếu bản gốc; exact recovery/copy giữ pending. | NOT RUN |

- **Fixture cần nhận:** FX-15; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm storage](#group-storage).
- **Evidence:** [Yêu cầu nhóm storage](#group-storage), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-STORAGE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** OQ-04: phân loại lỗi đọc và đường phục hồi cụ thể chưa duyệt; full recovery NOT RUN.

<a id="qa-w2-s02"></a>

### QA-W2-S02 — Trạng thái check riêng biệt

**Nguồn:** D06/D13; [PO21]; [SC].

**Given:** Nhận trigger checking, result và error đúng nháp.

**When:** Check và review từng trạng thái.

**Then:** Phân biệt đang kiểm tra/kết quả/lỗi, gate đúng từng trạng thái, current chưa đổi.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| SC05_CHECKING | Có trạng thái đang kiểm tra; không confirm. | NOT RUN |
| SC05_RESULT | Hiện result đúng ID/revision, conflicts/consequences; không tự áp dụng. | NOT RUN |
| SC05_CHECK_ERROR | Hiện lỗi riêng; không gọi là check thành công; chặn confirm. | NOT RUN |

- **Fixture cần nhận:** FX-17; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).

<a id="qa-w2-s03"></a>

### QA-W2-S03 — Recovery của generation unknown

**Nguồn:** D03/D06; [PO21]; [SC].

**Given:** Generation status unknown và fixture có trigger.

**When:** Thử Retry/Back sau khi PO duyệt recovery riêng.

**Then:** Expected cho Retry/Back hiện chưa được duyệt đầy đủ; không dùng recovery error để chấm.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| SC02_UNKNOWN_RETRY | NOT RUN: chờ quyết định hành vi retry của unknown. | NOT RUN |
| SC02_UNKNOWN_BACK | NOT RUN: chờ quyết định hành vi back của unknown. | NOT RUN |

- **Fixture cần nhận:** FX-18; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm generation](#group-generation).
- **Evidence:** [Yêu cầu nhóm generation](#group-generation), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Q22-01 / R2-02: enum unknown đã có; chưa duyệt toàn bộ recovery.

<a id="qa22-009"></a>

### QA22-009 — Ma trận W2-07-GATE

**Nguồn:** D09/D13; [PO21].

**Given:** Check có identity đúng, current snapshot và trạng thái fixture đã bàn giao.

**When:** Review rồi thử xác nhận theo từng trạng thái.

**Then:** Chặn mọi blocker; chỉ cho confirm khi đủ check/review và không blocker.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| NOT_CHECKED | Chặn. | NOT RUN |
| CHECKING | Chặn. | NOT RUN |
| HARD | Có hard conflict: chặn. | NOT RUN |
| ERROR | Chặn, giữ nháp. | NOT RUN |
| UNKNOWN | Chặn, giữ nháp. | NOT RUN |
| SOFT_ONLY_REVIEWED | Chỉ soft và đã review, đúng identity, không blocker: được confirm. | NOT RUN |
| READY_REVIEWED | Ready và đã review đúng identity, không blocker: được confirm. | NOT RUN |

- **Fixture cần nhận:** RQ-GATE; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm gate](#group-gate).
- **Evidence:** [Yêu cầu nhóm gate](#group-gate), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Q22-05: fixture soft phải có phân loại được review, không tự đặt taxonomy; thêm nhánh trước review trong lượt đối chứng của hai biến thể cho phép.

<a id="qa22-012"></a>

### QA22-012 — Recovery lỗi sinh lịch và late result

**Nguồn:** D03/D11; [PO20-02].

**Given:** Input snapshot và trigger error/late đã bàn giao.

**When:** Thử lại hoặc Back sau lỗi; cho kết quả cũ về sau Back.

**Then:** Có retry hoặc Back giữ form; late result không tự điều hướng.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| ERROR_RETRY | Thử lại bằng hành động rõ ràng; input đúng snapshot. | NOT RUN |
| ERROR_BACK_PRESERVES_FORM | Về form sau lỗi: năm trường và optional đã nhập còn nguyên. | NOT RUN |
| LATE_RESULT_AFTER_BACK | Sau Back hợp lệ, kết quả cũ về không tự chuyển màn hình. | NOT RUN |

- **Fixture cần nhận:** FX-08/19; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm generation](#group-generation).
- **Evidence:** [Yêu cầu nhóm generation](#group-generation), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Không khẳng định timeout/số lần retry/unknown recovery chưa duyệt.

<a id="qa22-015"></a>

### QA22-015 — Bảo toàn dữ liệu schema0.1

**Nguồn:** D04; [PO21]; issue #22.

**Given:** Bản gốc0.1 và checksum/bytes do M02/M09 bàn giao trong sandbox QA riêng.

**When:** Đọc hoặc thử lưu khi kho chứa0.1.

**Then:** Báo không tương thích; dữ liệu gốc không migrate/xóa/ghi đè.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| READ_LEGACY | Sau đọc lỗi, bytes/checksum gốc không đổi. | NOT RUN |
| ATTEMPT_SAVE_WITH_LEGACY | Sau thử lưu, bản gốc vẫn nguyên; không báo lưu thành công lên kho không tương thích. | NOT RUN |

- **Fixture cần nhận:** RQ-LEGACY01; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm storage](#group-storage).
- **Evidence:** [Yêu cầu nhóm storage](#group-storage), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-STORAGE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Chưa có fixture/injection/reset chính thức. Không gỡ app, clear data hay tự thêm injection.

## Phi chức năng

<a id="qa22-010"></a>

### QA22-010 — Chống bấm lặp khi busy

**Nguồn:** D03/D09/D13; [PO21]; issue #22.

**Given:** Action tương ứng có busy=true và cách đếm callback/request do M09 bàn giao.

**When:** Bấm lặp khi đang xử lý.

**Then:** Spinner hiện; không phát thêm hành động trong lúc busy kể cả disabled chưa bật.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| GENERATE_BUSY | Một lượt generation cho lượt bấm đang xử lý. | NOT RUN |
| CHECK_BUSY | Không tạo check lặp. | NOT RUN |
| CONFIRM_BUSY | Không áp dụng cả nhóm lặp. | NOT RUN |
| SAVE_BUSY | Không tạo/cập nhật record lặp do bấm khi busy. | NOT RUN |

- **Fixture cần nhận:** RQ-BUSY; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm busy](#group-busy).
- **Evidence:** [Yêu cầu nhóm busy](#group-busy), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-UI-B, DEP-GATE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Chỉ test action có trong phần bàn giao; không tự đặt debounce time.

<a id="qa22-014"></a>

### QA22-014 — Đọc data0.2 offline sau đóng tiến trình

**Nguồn:** D04/D07; [PO20-01] / [PO20-02]; [PO21].

**Given:** Đã lưu data0.2 trên emulator, có ID và nội dung trước đóng.

**When:** Đóng tiến trình; ngắt mạng emulator bằng thao tác bàn giao; mở lại và chọn record.

**Then:** Đọc đúng dữ liệu đã lưu khi không mạng, không yêu cầu AI/map offline.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| OFFLINE_PROCESS_REOPEN | Ghi trạng thái mạng, thao tác đóng tiến trình và ID/nội dung trước/sau. | NOT RUN |

- **Fixture cần nhận:** RQ-STORAGE02; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm storage](#group-storage).
- **Evidence:** [Yêu cầu nhóm storage](#group-storage), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-STORAGE, DEP-FX, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Chỉ dữ liệu QA; không xóa cache/data để tạo kết quả.

<a id="qa22-016"></a>

### QA22-016 — Cỡ chữ và tên dài trên màn hình thật

**Nguồn:** D03/D10; [PO20-01] (T-04); issue #22; [A11Y].

**Given:** Màn hình nghiệp vụ đã bàn giao, biết font scale và kích thước emulator.

**When:** Kiểm tra chữ mặc định, tới 200% nếu runtime hỗ trợ và tên dài.

**Then:** Nội dung/action vẫn đọc và thao tác được, không mất thông tin do cắt/chồng chữ.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| FONT_DEFAULT | Chụp đủ màn hình và action ở font scale mặc định. | NOT RUN |
| FONT_200_PERCENT | Ghi giá trị scale thực và ảnh/reflow; không chỉ chọn một preset không đo. | NOT RUN |
| LONG_PLACE_NAME | Dữ liệu tên dài có nguồn QA; đọc đủ thông tin, action vẫn tới được. | NOT RUN |

- **Fixture cần nhận:** RQ-A11Y; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm a11y](#group-a11y).
- **Evidence:** [Yêu cầu nhóm a11y](#group-a11y), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-UI-B, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Tên dài là dữ liệu QA đề xuất, không thêm giới hạn tên sản phẩm.

<a id="qa22-017"></a>

### QA22-017 — Accessibility trên Android

**Nguồn:** D03/D09/D13; [PO21]; issue #22; [A11Y].

**Given:** Màn hình nghiệp vụ, TalkBack và công cụ đo đã sẵn sàng.

**When:** Duyệt focus, kích lỗi/busy và đo target/contrast thật.

**Then:** Có label/role/state đúng, focus hợp lý, tín hiệu lỗi ngoài màu; đáp ứng tiêu chí audit mobile.

| Biến thể | Expected riêng | Kết quả |
| --- | --- | --- |
| TALKBACK_LABEL_ROLE_STATE | Ghi lời TalkBack, thứ tự focus, label/role/state; action không bị bỏ qua. | NOT RUN |
| ERROR_NON_COLOR | Có chữ/icon mô tả lỗi ngoài màu; liên hệ đúng trường. | NOT RUN |
| BUSY_ANNOUNCEMENT | Người dùng TalkBack nhận biết busy và action không kích lặp. | NOT RUN |
| TOUCH_TARGET | Đo bounds/touch area, đối chiếu khuyến nghị audit Android ≥48dp; chưa coi token target là được PO duyệt. | NOT RUN |
| ACTUAL_CONTRAST | Đo cặp màu rendered thực: chữ thường ≥4.5:1, chữ lớn/UI cần thiết ≥3:1 theo skill; ghi công cụ/điểm đo. | NOT RUN |

- **Fixture cần nhận:** RQ-A11Y; xem [handoff](handoff.md).
- **Điều kiện chạy:** [Nhóm a11y](#group-a11y).
- **Evidence:** [Yêu cầu nhóm a11y](#group-a11y), kèm dữ liệu chứng minh expected của biến thể.
- **Dependency:** DEP-UI-A, DEP-UI-B, DEP-ENV; hiện BLOCKED, chi tiết tại [baseline](README.md#dependencies).
- **Còn mở/giới hạn:** Ngưỡng accessibility là tiêu chí audit của skill, không phê duyệt toàn bộ visual/token. Không mở rộng dark mode/permission.

## Danh mục trường hợp biên và phục hồi

Đây là phần edge-case catalog kèm matrix; độ ưu tiên bên dưới là đề xuất thứ tự chạy theo rủi ro, chưa phải priority được owner nhận.

| Loại | Rủi ro / tác động | Thứ tự đề xuất | Case |
| --- | --- | --- | --- |
| Input validation | Thiếu/bẩn input gây lịch sai phạm vi | Sau smoke hợp lệ | 01.2/01.3, QA22-001/002/003/018 |
| Boundary | Số ngày/người, VND và phép chia lẻ | Sau smoke; precision trước demo budget | 01.4/01.5, QA22-001/002/003/005 |
| Error | Lỗi generation/check/storage, dữ liệu thiếu | Trước kết luận từng mốc | 04.1–04.3, 05.2/05.3, S02/S03, QA22-009/012/015 |
| Concurrency | Bấm lặp, sửa khi check về trễ, dùng sai revision | Ưu tiên trước demo confirm/save vì có thể áp dụng sai dữ liệu | QA22-007/008/010 |
| Integration | UI–gate–storage, process death/offline, schema cũ | Ưu tiên trước demo tích hợp; legacy có nguy cơ mất dữ liệu | 05.1, QA22-013/014/015 |
| Mobile | Lỗi chỉ bằng màu, focus/text scaling và action khó chạm | Trên từng màn hình được bàn giao | QA22-016/017 |

Không có backend/AI thật, quyền vị trí hoặc đăng nhập trong luồng mock được giao; không thêm các nhánh đó vào lượt này. Chưa có căn cứ đánh giá xác suất xảy ra bằng số.

### Thông báo lỗi

| Trạng thái | Nội dung cần truyền đạt | Hành động / giới hạn |
| --- | --- | --- |
| Input thiếu/không hợp lệ | Chỉ đúng trường và vấn đề, không chỉ viền màu | Bổ sung/sửa input; exact copy chờ M08/build |
| Generation error | Sinh lịch chưa thành công | Retry hoặc về form giữ input theo PO20-02 |
| Generation unknown | Không biết trạng thái, không gọi là thành công | Recovery R2-02 còn pending, S03 NOT RUN |
| Check error/unknown/hard | Chưa đủ điều kiện confirm | Giữ draft/current, không apply; recovery chi tiết chờ PO |
| Write error | Chưa lưu được | Giữ dữ liệu, cho thử lại theo PO20-02 |
| Version0.1 | Dữ liệu không tương thích với schema hiện hành | Không migrate/xóa/ghi đè; hướng phục hồi/copy cụ thể còn pending |
| Read error khác | Không đọc được dữ liệu | Không giả thành danh sách rỗng/thành công; recovery chi tiết pending |

### Đường phục hồi

- Generation error: retry hoặc Back giữ form; kiểm snapshot năm trường và optional. Unknown không tự dùng đường này.
- Sửa tiếp: giữ nháp; sửa mới làm check cũ stale, phải có kết quả đúng identity trước confirm.
- Hủy/Từ chối: hỏi xác nhận bỏ thay đổi; hủy dialog giữ nháp, đồng ý mới bỏ; current giữ nguyên.
- Write error: dữ liệu trước lỗi giữ nguyên, người dùng thử lại rõ ràng. Theo dõi ID/count sau retry.
- Version0.1/read error: giữ bản gốc; không clear/migrate để vượt lỗi; chờ hướng phục hồi được bàn giao.

### Checklist trước khi test

- [ ] Smoke 01.1, 02.1–02.3 và 05.1 trên build tích hợp.
- [ ] Ưu tiên stale/wrong identity, hard/error/unknown gate, busy và bảo toàn0.1.
- [ ] Chạy input/budget boundaries, soft-only với fixture đã review, lỗi và phục hồi đã duyệt.
- [ ] Chạy accessibility; usability chỉ sau khi M02 bàn giao người thử và đồng ý tham gia.
- [ ] Không chạy các phần pending Q22-01–05 bằng expected tự suy diễn.

[D]: ../../../product/decision-log.md
[PO20-01]: ../../../product/decision-log.md#po-2026-11-20-01
[PO20-02]: ../../../product/decision-log.md#po-2026-11-20-02
[PO21]: ../../../product/decision-log.md#po-2026-11-21-01
[Contracts]: ../../../design/design-system.md
[Types]: ../../../../apps/mobile/src/contracts/types.ts
[SC]: ../../../design/m03-ux-flow-screen-specification.md
[Storage]: ../../../../apps/mobile/src/services/storage/tripStorageCore.ts
[A11Y]: ../../../../.agents/skills/mobile-uiux-pro-max/rules/system/accessibility.md
