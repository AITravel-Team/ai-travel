---
status: draft
updated: 2026-11-21
---

# AI Travel — AI Context

Bản đọc nhanh; chỉ tóm tắt kết quả đã duyệt tại [Decision Log](decision-log.md). Status draft của bản tóm tắt không thay đổi status approved của từng quyết định nguồn; không bổ sung phê duyệt hay cấp quyền triển khai. Sổ quyết định là nguồn ưu tiên khi có khác biệt.

## Sản phẩm và persona

Ứng dụng mobile hỗ trợ lập và chỉnh sửa lịch trình du lịch tự túc. Persona ưu tiên: **sinh viên và người trẻ 18–25 tuổi** (D01); thí điểm **Đà Nẵng–Hội An, 1–3 ngày** (D02). Ví dụ 4 ngày trong nghiên cứu ngân sách chỉ minh họa. Phạm vi tuổi là lựa chọn của PO, không phải tuyên bố khảo sát đại diện toàn bộ nhóm này.

## Mã persona

**PER-01:** sinh viên và người trẻ 18–25 tuổi đi du lịch tự túc — persona ưu tiên theo D01. Các persona tổng hợp khác trong research chưa cần gán PER-02/PER-03; không tự coi là persona ưu tiên đã duyệt.

## MVP: in / out / deferred

- **In:** nhập nhu cầu có cấu trúc → sinh lịch trình → chỉnh sửa (D03); timeline (D10); lưu trên thiết bị và mở lại, không bắt buộc đăng nhập (D04); sửa bản nháp, kiểm tra hệ quả/xung đột và xác nhận cả nhóm thay đổi (D09, D13).
- **Out của phạm vi đã duyệt:** ngoài Đà Nẵng–Hội An hoặc quá 3 ngày (D02); tự áp dụng thay đổi chưa xác nhận (D09, D13). Booking/thanh toán, đồng bộ cloud và chia sẻ chưa được phê duyệt, không tự đưa vào MVP (D03, D04).
- **Deferred:** chatbot ngân sách, cộng tác, thực chi (D03); offline đầy đủ/AI offline (D07); đọc lịch đã lưu khi mất mạng đã được duyệt bổ sung (PO-2026-11-20-01). Bản đồ **không bắt buộc**, chưa cam kết mốc triển khai (D10).

## Kết quả quyết định approved by PO

| Mã | Kết quả đã chốt |
| --- | --- |
| D01 | Persona sinh viên/người trẻ 18–25 đi tự túc. |
| D02 | Đà Nẵng–Hội An, 1–3 ngày; ví dụ 4 ngày không mở rộng phạm vi. |
| D03 | MVP nhập có cấu trúc → sinh → sửa; chatbot ngân sách/cộng tác/thực chi để sau. |
| D04 | Không bắt buộc đăng nhập; lưu lịch trên thiết bị và mở lại được. |
| D05 | Nhóm xác minh POI; AI gọi qua backend; ưu tiên gói miễn phí có giới hạn. |
| D06 | Ưu tiên khả thi → phù hợp → tốc độ. |
| D07 | Offline để sau; PO-2026-11-20-01 làm rõ đọc lịch đã lưu trên thiết bị khi mất mạng là yêu cầu Tuần 2. |
| D08 | M01/PO duyệt sản phẩm; M08 kiểm tra AI; M09 kiểm tra kỹ thuật/dữ liệu; M10 kiểm thử. Đây là hệ mã mới, không ánh xạ Member xx trong research. |
| D09 | Hệ thống chỉ đề xuất thay đổi, người dùng xác nhận mới áp dụng. |
| D10 | Timeline bắt buộc; bản đồ không bắt buộc. |
| D11 | Bắt buộc: điểm đến/khu vực, ngày đi, số ngày, số người, ngân sách. Các trường khác (sở thích, phương tiện, điểm xuất phát...) tùy chọn. |
| D12 | Nhập tổng ngân sách chuyến đi; chọn cơ sở theo người hoặc cả nhóm. |
| D13 | Sửa nhiều mục trên bản nháp → kiểm tra ràng buộc, hiện hệ quả/xung đột → xác nhận cả nhóm một lần; chưa xác nhận không áp dụng. |

Nguồn và phạm vi từng phê duyệt: [Decision Log](decision-log.md), PO-2026-11-18-01/02/03. D05 chưa duyệt provider/hạn mức chi; D06 chưa duyệt ngưỡng số hay lịch review.

## Thuật ngữ

**PO:** Product Owner; **MVP:** phạm vi sản phẩm tối thiểu đã chốt; **POI:** địa điểm quan tâm; **timeline:** lịch hoạt động theo thứ tự và thời gian; **bản nháp:** nơi chỉnh sửa trước xác nhận, khác lịch hiện hành; **khả thi:** đáp ứng ràng buộc được thống nhất, ngưỡng chi tiết còn mở. **Dxx:** quyết định; **INS-xx:** insight có nguồn; **FR:** yêu cầu chức năng; **US:** user story. Chưa có PRD/US approved; FR trong research vẫn là đề xuất nếu chưa được duyệt riêng.

## Câu hỏi còn mở quan trọng

- OQ-01/02: nguyên tắc precision đã duyệt tại PO-2026-11-21-01; format/rounding hiển thị, bounds và trần tiền chưa chốt; coverage, VND nguyên > 0, giữ tổng nhóm và không gán sở thích/phương tiện đã approved.
- OQ-03: hard gồm thời gian không hợp lệ/chồng giờ; soft-only được xác nhận nếu không hard/error/unknown. Biên kiểm tra, danh mục soft và dữ liệu required-for-check vẫn pending.
- OQ-04/D-OQ-05: schema/storage, tên/xóa/lỗi đọc, lifecycle ngoài hành vi Sửa tiếp/Hủy/Từ chối đã chốt; R2-02/R3-05 chỉ được duyệt từng phần.
- OQ-05/06: provider/model, quota/trần chi/fallback và tiêu chuẩn xác minh POI.
- OQ-07: baseline, ngưỡng MVP, tập kiểm thử và ngày review.
- OQ-08/09/10: bổ sung bằng chứng, đối soát khảo sát và chia sẻ chỉ đọc.

Trạng thái hiện hành ưu tiên [PO-2026-11-20-02](decision-log.md#po-2026-11-20-02); [Open Questions](../research/open-questions.md) giữ lịch sử, không tự đóng cả mã OQ.

## Tài liệu chính

[Mục lục](../README.md) · [Decision Log](decision-log.md) · [Problem Statement](problem-statement.md) · [Evidence Register](../research/evidence-register.md) · [Research Index](../research/README.md) · [Synthesis](../research/research-synthesis.md) · [Validation Plan](../research/validation-plan.md) · [Data Feasibility](../research/data-feasibility.md).

## Quyết định bổ sung Tuần 2 của M01

Nguồn: [PO-2026-11-20-01](decision-log.md#po-2026-11-20-01), làm rõ bằng [PO-2026-11-20-02](decision-log.md#po-2026-11-20-02). D01–D13 giữ nguyên; file vẫn draft vì còn chi tiết pending.

- Visual: Visual Baseline v1.0 theo [PO-2026-11-23-01](decision-log.md#po-2026-11-23-01) thay riêng hướng chàm bằng teal đậm, cyan/vàng nhấn và nền trắng. Palette, typography, layout và trạng thái visual theo [Design Tokens v0.3](../design/design-system.md#tokens); mapping code/platform, overlay và QA còn pending. Figma tham chiếu giao diện, contracts quyết định hành vi; không thêm menu dưới.
- Budget/input: VND nguyên > 0; người 1–10; theo người/nhóm, chuyển basis giữ tổng nhóm. Tính ăn uống/di chuyển nội vùng/vé; loại trừ lưu trú/đi-đến khu vực/chi cá nhân. Tổng nhóm nguyên VND là chuẩn; hiển thị/người xấp xỉ khi chia lẻ, không tính ngược tổng từ số làm tròn (PO-2026-11-21-01). Không tự gán sở thích/phương tiện.
- Conflict: thời gian không hợp lệ/chồng giờ là hard và chặn; check error/unknown giữ draft, không apply; soft-only được xác nhận nếu không hard/error/unknown. Taxonomy/biên chi tiết vẫn pending.
- Save: thủ công từ Timeline; reopen cả không mạng; chuyến mới tạo record, chuyến đã mở cập nhật đúng record. Lỗi lưu giữ dữ liệu và cho thử lại; storage/schema/recovery chi tiết chờ review.
- Draft: chỉ sửa giờ/tên nhiều mục; review tổng hợp rồi xác nhận. Sửa tiếp giữ draft; Hủy/Từ chối phải xác nhận bỏ thay đổi, không đổi current. Lifecycle khác chưa chốt; không yêu cầu draft lâu dài.
- Sinh lịch lỗi: Thử lại hoặc về form giữ dữ liệu; kết quả trễ không tự chuyển màn hình. Timeout/retry/unknown/Hủy đang loading và navigation chi tiết chưa được duyệt toàn bộ.

[Kế hoạch bàn giao](../planning/week-02-plan.md#m01-handoff) cần technical review/allowlist và **lệnh code riêng**; shell Expo đã tồn tại, chưa có SC-01–06 nghiệp vụ được nghiệm thu.

## Baseline kỹ thuật hiện hành

[PO-2026-11-21-01](decision-log.md#po-2026-11-21-01) duyệt Activity.name độc lập POI; Conflict object và Generation/Check status riêng; check gắn draft ID/revision, sửa mới làm stale; chặn notChecked/checking/hard/error/unknown, soft-only sau review. ActionButton dùng label/busy/disabled/variant/onPress/accessibilityLabel, giữ variants hiện có. Tổng nhóm nguyên VND là chuẩn; chỉ input mới tính lại tổng, đổi basis chỉ đổi hiển thị. Taxonomy/rounding hiển thị chưa chốt giữ pending.

Phạm vi thực thi lần này chỉ contract/validator/fixture test/tài liệu; chưa mở toàn bộ Day 3 hoặc UI nghiệp vụ. Storage schema "0.2" không tự migrate dữ liệu "0.1"; lỗi version phải được báo, không xóa dữ liệu.
