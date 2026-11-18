---
status: draft
updated: 2026-11-18
---

# Evidence Register — AI Travel

## Phạm vi và cách đọc

Sổ này truy vết các nhận định dùng cho đợt Product Requirements đầu tiên. “Bằng chứng báo cáo” nghĩa là số liệu xuất hiện trong tài liệu, chưa đối soát với dữ liệu khảo sát gốc. Mã INS là định danh nhận định, không phải chứng nhận đã kiểm chứng. Nguồn lặp lại trong summary và archive không được tính là nghiên cứu độc lập.

Quyết định của PO được ghi riêng trong [decision-log](../product/decision-log.md), không dùng làm bằng chứng về nhu cầu người dùng. Thiếu phương pháp khảo sát được ghi tại [survey-methodology](survey-methodology.md).

## Danh mục insight

| Mã | Nhận định và loại | Nguồn trực tiếp | Giới hạn / điều cần kiểm chứng |
| --- | --- | --- | --- |
| INS-01 | Bằng chứng báo cáo: 40/64 người gặp khó khăn khi tìm địa điểm phù hợp. | [User Research](user-research.md), mục khó khăn tìm địa điểm | Chưa có câu hỏi nguyên văn, định nghĩa “phù hợp”, phân tổ hay dữ liệu gốc; không suy rộng ra thị trường. |
| INS-02 | Bằng chứng báo cáo: 34/64 người gặp khó khăn sắp xếp lịch trình. | [User Research](user-research.md), mục sắp xếp lịch trình | Chưa biết tần suất, mức độ nghiêm trọng hoặc giao với INS-01. |
| INS-03 | Bằng chứng báo cáo: 34/64 người gặp khó khăn tính toán chi phí. | [User Research](user-research.md), mục chi phí | Không chứng minh nhu cầu chatbot ngân sách hoặc quản lý thực chi. |
| INS-04 | Bằng chứng báo cáo: 28/64 người chuẩn bị trong nhiều ngày; nguồn còn tổng hợp 37/64 mất từ 5 giờ hoặc nhiều ngày. | [User Research](user-research.md), thời gian chuẩn bị và mục 2.2 | Hai con số chồng lấp, không cộng; thời gian lịch không phải thời gian thao tác chủ động, chưa có baseline tác vụ. |
| INS-05 | Bằng chứng báo cáo: 46/64 coi trọng ảnh/video thực tế và 46/64 coi trọng đánh giá. | [User Research](user-research.md), tiêu chí thông tin/review | Không được cộng hai nhóm hoặc kết luận người dùng không tin AI; cần truy xuất biểu mẫu nhiều lựa chọn. |
| INS-06 | Bằng chứng báo cáo: 43/64 người thuộc nhóm 18–22 tuổi. | [User Research](user-research.md), mục 1.1 | Mô tả mẫu hiện có; chưa chứng minh đây là persona thương mại tốt nhất (D01). |
| INS-07 | Diễn giải: các kênh tìm thông tin và cách lập lịch thủ công cho thấy cơ hội giảm công sức tổng hợp. | [User Research](user-research.md), kênh tìm thông tin và cách lập lịch; [User Journey](user-journey.md) | Chưa quan sát trực tiếp hành vi chuyển ứng dụng; journey là tổng hợp, không phải một nghiên cứu độc lập. |
| INS-08 | Đề xuất dựa trên phân tích: lịch trình cần được kiểm tra giờ mở cửa, thời lượng và di chuyển, kể cả sau chỉnh sửa. | [Itinerary Research](itinerary-research.md), luồng lập lịch và FR; [Summary](summary.md), business rules và T01–T05 | Chưa có thử nghiệm chứng minh thuật toán tạo lịch khả thi; ràng buộc chi tiết còn phải duyệt. |
| INS-09 | Kết luận về hồ sơ hiện có: có danh mục dữ liệu/nhà cung cấp và ví dụ địa điểm, chưa có dataset thí điểm đã xác minh. | [Data Research](data-research.md); [Destination Preferences](destination-preferences.md); [Hotel & Transport](hotel-transport-research.md) | Không đồng nhất ví dụ, taxonomy, số lượng dự kiến với dữ liệu vận hành có nguồn/giấy phép. |
| INS-10 | Bằng chứng thứ cấp được trích lại: Market Research đề cập ý định sử dụng AI trong du lịch. | [Market Research](market-research.md), nghiên cứu Agoda | Chưa kiểm tra lại nguồn ngoài; ý định không phải sử dụng thực hay sẵn sàng trả tiền; không trộn mẫu này với 64 người khảo sát. |
| INS-11 | Diễn giải desk research: các đối thủ bao phủ nhiều phần của lập kế hoạch; chưa chứng minh AI Travel có khác biệt hiệu quả. | [Competitor Research](competitor-research.md), bảng so sánh và cơ hội | Chưa có benchmark cùng tác vụ, ngày kiểm tra, thiết bị và gói dịch vụ. |
| INS-12 | Bằng chứng báo cáo: 28/64 đi với gia đình, 19/64 với bạn bè, 3 người không trả lời; nhu cầu của người đứng ra lập kế hoạch là giả thuyết. | [User Research](user-research.md), mục 1.2; [Personas](personas.md) | Đi cùng nhóm không đồng nghĩa cần cộng tác trong app. Persona là mô hình tổng hợp, không phải hồ sơ phỏng vấn. |

## Truy vết sử dụng

| Đầu ra | Insight chính | Quyết định liên quan |
| --- | --- | --- |
| [Problem Statement](../product/problem-statement.md) | INS-01–07, INS-12 | D01, D02, D03 |
| [Validation Plan](validation-plan.md) | INS-01–09, INS-11–12 | D01, D05, D06, D09, D10 |
| [Data Feasibility](data-feasibility.md) | INS-08–09 | D02, D05, D09, D10 |
| [Research Synthesis](research-synthesis.md) | INS-01–12 | D01–D10 |

Mã E01–E06 trong [summary](summary.md) là mã lịch sử riêng: E01 → INS-01, E02 → INS-02, E03 → INS-03, E04 → INS-04, E05 → INS-05, E06 → INS-11. Không đổi mã trong tài liệu nguồn.

## Khoảng trống bằng chứng ưu tiên

Xin biểu mẫu, dữ liệu ẩn danh và thông tin thu thập để đối soát số đếm; xác minh người thực sự lập kế hoạch; đo tác vụ hiện tại; kiểm tra dữ liệu cho cùng một chuyến Đà Nẵng–Hội An. Phân công kiểm tra/duyệt đã chốt tại D08: M01/PO sản phẩm, M08 AI, M09 kỹ thuật/dữ liệu, M10 kiểm thử. Người thực hiện từng hoạt động, thời hạn và quyền truy cập vẫn chưa xác nhận; xem [validation-plan](validation-plan.md).
