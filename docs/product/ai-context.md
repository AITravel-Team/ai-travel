---
status: draft
updated: 2026-11-18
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
- **Deferred:** chatbot ngân sách, cộng tác, thực chi (D03); offline (D07). Bản đồ **không bắt buộc**, chưa cam kết mốc triển khai (D10).

## Kết quả quyết định approved by PO

| Mã | Kết quả đã chốt |
| --- | --- |
| D01 | Persona sinh viên/người trẻ 18–25 đi tự túc. |
| D02 | Đà Nẵng–Hội An, 1–3 ngày; ví dụ 4 ngày không mở rộng phạm vi. |
| D03 | MVP nhập có cấu trúc → sinh → sửa; chatbot ngân sách/cộng tác/thực chi để sau. |
| D04 | Không bắt buộc đăng nhập; lưu lịch trên thiết bị và mở lại được. |
| D05 | Nhóm xác minh POI; AI gọi qua backend; ưu tiên gói miễn phí có giới hạn. |
| D06 | Ưu tiên khả thi → phù hợp → tốc độ. |
| D07 | Offline để sau. |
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

- OQ-01/02: ngân sách gồm khoản nào, tiền tệ/quy đổi; mặc định và kiểm tra đầu vào?
- OQ-03: ràng buộc cứng/mềm, xung đột nào chặn xác nhận, xử lý thiếu dữ liệu/lỗi kiểm tra?
- OQ-04: thời điểm lưu, lưu nháp và việc mở lịch local khi mất mạng có bắt buộc không?
- OQ-05/06: provider/model, quota/trần chi/fallback, quyền dùng và tiêu chuẩn/chu kỳ xác minh POI?
- OQ-07: baseline, ngưỡng khả thi/phù hợp/tốc độ, tập kiểm thử và ngày review?
- OQ-08/09/10: bằng chứng nghiên cứu còn thiếu; đối soát khảo sát; có cần chia sẻ chỉ đọc không?

Chi tiết/điều kiện đóng: [Open Questions](../research/open-questions.md). Không tự lấp khoảng trống bằng giả định.

## Tài liệu chính

[Mục lục](../README.md) · [Decision Log](decision-log.md) · [Problem Statement](problem-statement.md) · [Evidence Register](../research/evidence-register.md) · [Research Index](../research/README.md) · [Synthesis](../research/research-synthesis.md) · [Validation Plan](../research/validation-plan.md) · [Data Feasibility](../research/data-feasibility.md).
