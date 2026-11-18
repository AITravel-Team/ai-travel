---
status: draft
updated: 2026-11-18
method: define-problem-statement
---

# Problem Statement — chuẩn bị lịch trình ngắn ngày

## Problem Summary

Người tự chuẩn bị chuyến đi cần chọn địa điểm phù hợp và ghép chúng thành một lịch trình có thể thực hiện trong thời gian cho phép. Hồ sơ khảo sát báo cáo khó khăn ở chọn địa điểm, sắp xếp lịch và tính chi phí, nhưng chưa đo mức cải thiện có thể đạt được bằng một công cụ mới (INS-01–04 trong [Evidence Register](../research/evidence-register.md)).

## User Impact

**Persona ưu tiên PER-01 — approved by PO:** sinh viên và người trẻ 18–25 tuổi đi du lịch tự túc (D01, PO-2026-11-18-02; mã persona tại [AI Context](ai-context.md)). Lý do PO: phù hợp nhất với mẫu nghiên cứu hiện tại. Tình huống MVP vẫn là Đà Nẵng–Hội An 1–3 ngày theo D02 trong [Decision Log](decision-log.md). Đây là lựa chọn phạm vi của PO, không chứng minh khảo sát đại diện toàn bộ nhóm 18–25.

**Ảnh hưởng được báo cáo:** 40/64 gặp khó khăn tìm địa điểm, 34/64 sắp xếp lịch, 34/64 tính chi phí; 28/64 chuẩn bị trong nhiều ngày ([User Research](../research/user-research.md), các mục khó khăn/thời gian; INS-01–04). Không cộng những nhóm có thể giao nhau và không xem đây là tần suất cho toàn thị trường. Quy mô phân khúc mục tiêu và thời gian thao tác hiện tại chưa biết.

**Giới hạn:** persona và journey là mô hình tổng hợp; tuổi 18–22 chiếm đa số mẫu không tự quyết định khách hàng ưu tiên (INS-06, INS-12; [Personas](../research/personas.md), [Survey Methodology](../research/survey-methodology.md)).

## Business Context

**Liên kết mục tiêu:** tập trung giải quyết một tác vụ chuẩn bị chuyến đi, phù hợp ba bước MVP đã chốt tại D03. **Tác động kinh doanh:** chưa có bằng chứng về willingness-to-pay, retention, doanh thu hoặc chi phí phục vụ; không đặt mục tiêu thương mại giả định. **Lý do làm bước này:** [Summary](../research/summary.md), mục kế hoạch bàn giao PO, chỉ ra khoảng trống về persona, phạm vi và dữ liệu; [Competitor Research](../research/competitor-research.md) chưa chứng minh ưu thế bằng tác vụ so sánh (INS-11).

## Success Criteria

Đây là đề xuất cách đo, chưa phải tiêu chí nghiệm thu sản phẩm. Thứ tự ưu tiên đã được PO chốt tại D06: khả thi → phù hợp → tốc độ. Baseline, ngưỡng và thời hạn còn mở; không diễn giải thời gian khảo sát thành baseline thao tác.

| Chỉ số đề xuất | Cách đo | Baseline / target / thời hạn |
| --- | --- | --- |
| Thời gian hoàn thành tác vụ | Từ bắt đầu nhập đến khi chấp nhận một lịch dùng được; ghi thời gian chủ động và thời gian chờ riêng | Chưa đo / chưa duyệt / chưa chốt |
| Hoàn thành không cần trợ giúp | Số người hoàn thành / số người thử; ghi riêng thất bại và có trợ giúp | Chưa đo / chưa duyệt / chưa chốt |
| Khả thi của lịch | Kiểm tra giờ, thời lượng, di chuyển và các ràng buộc được thống nhất; tách lỗi theo loại | Chưa có bộ kiểm tra / chưa duyệt / chưa chốt |
| Phù hợp và độ tin cậy | Mức đáp ứng nhu cầu khai báo, lý do từ chối, trường dữ liệu thiếu nguồn/độ mới | Chưa đo / chưa duyệt / chưa chốt |
| Chi phí và độ trễ | Chi phí một lịch được chấp nhận, độ trễ sinh/chỉnh sửa, lỗi nhà cung cấp | Chưa thử kỹ thuật / chưa duyệt / chưa chốt |

Nguồn cách đo: [Summary](../research/summary.md), giả thuyết sản phẩm và chỉ số; thiết kế kiểm chứng tại [Validation Plan](../research/validation-plan.md). D04 đã chốt lưu trên thiết bị và mở lại; D07 hoãn offline. Định nghĩa tác vụ đánh giá có bao gồm lưu/mở lại hay không vẫn cần thống nhất, không tự đổi ngưỡng đo.

## Constraints & Considerations

- D02: Đà Nẵng–Hội An, 1–3 ngày; ví dụ 4 ngày trong budget research chỉ minh họa.
- D03: nhập nhu cầu có cấu trúc → sinh lịch trình → chỉnh sửa; chatbot ngân sách, cộng tác, thực chi để sau.
- D09: chỉ đề xuất thay đổi; người dùng xác nhận mới áp dụng.
- D10: timeline bắt buộc; bản đồ không bắt buộc.
- D05 đã chốt POI do nhóm xác minh, AI qua backend, ưu tiên gói miễn phí có giới hạn; provider, quota và trần chi phí còn mở. Việc có danh sách địa điểm minh họa không chứng minh có dữ liệu đủ dùng (INS-09; [Data Feasibility](../research/data-feasibility.md)).

D11 chốt năm trường bắt buộc: điểm đến/khu vực, ngày đi, số ngày, số người, ngân sách; các trường khác tùy chọn. D12 cho phép chọn ngân sách theo người/cả nhóm. D13 chốt sửa nhiều mục trên bản nháp, kiểm tra và hiển thị hệ quả/xung đột rồi xác nhận cả nhóm một lần. D08 phân công theo hệ mã mới: M01/PO duyệt sản phẩm, M08 kiểm tra AI, M09 kiểm tra kỹ thuật/dữ liệu, M10 kiểm thử. Tất cả truy về [Decision Log](decision-log.md). Tiêu chuẩn dữ liệu và cách xử lý xung đột chi tiết còn mở; chưa có PRD hay quyền triển khai trong tài liệu này.

## Open Questions

Persona, các trường bắt buộc, cơ sở tính ngân sách, lưu local/không bắt buộc đăng nhập, hoãn offline, định hướng API, thứ tự đánh giá, xác nhận theo nhóm và phân công mã mới đã được PO chốt. Còn mở: khoản ngân sách bao gồm/tiền tệ; mặc định cho trường tùy chọn; quy tắc xung đột; chi tiết lưu và mở lịch local khi mất mạng; provider/quota/chi phí; ngưỡng đánh giá/baseline; lịch review. Theo dõi điều kiện đóng tại [Open Questions](../research/open-questions.md). Toàn bộ file vẫn là draft, không coi phê duyệt persona là phê duyệt cả problem statement.
