---
status: draft
updated: 2026-11-18
---

# Data Feasibility — bản gọn

## Kết luận hiện tại

Chưa đủ bằng chứng để kết luận khả thi về dữ liệu. [Data Research](data-research.md) liệt kê nhóm dữ liệu/nhà cung cấp; [Destination Preferences](destination-preferences.md) có taxonomy và ví dụ; [Hotel & Transport](hotel-transport-research.md) có đề xuất thu thập. Chúng không phải dataset thí điểm đã xác minh (INS-09 trong [Evidence Register](evidence-register.md)). Chưa gọi API, đo quota/giá hay kiểm tra giấy phép ở đợt soạn này.

## Dữ liệu cần kiểm tra cho luồng đã chốt

| Nhóm / mục đích | Hiện có trong nghiên cứu | Thiếu / cách kiểm chứng đề xuất |
| --- | --- | --- |
| POI Đà Nẵng–Hội An: lọc địa điểm | Ví dụ và phân loại sở thích | Phân biệt vùng/điểm/hoạt động; ID, tọa độ, nguồn, ngày xác minh, điều kiện sử dụng |
| Giờ mở cửa, thời lượng: ghép timeline | Đề xuất trường/ràng buộc | Dữ liệu thực theo ngày, giờ nghỉ, ngoại lệ và mức chắc chắn; kiểm tra trực tiếp nguồn |
| Thời gian di chuyển: kiểm tra khả thi | Ứng viên nguồn tuyến và mô hình lập lịch | Chế độ đi lại, chặng thực, thời điểm và sai số; đối soát một hành trình có nguồn |
| Giá nếu sử dụng ràng buộc ngân sách | Công thức và bảng giá minh họa | Đơn vị người/nhóm/phòng/xe, loại tiền, khoản bao gồm, khoảng giá và ngày kiểm tra; thiếu giá không được coi là miễn phí |
| Nhu cầu đầu vào | Trường đề xuất trong nghiên cứu lập lịch | PO chốt trường bắt buộc/tùy chọn, ngày/giờ, điểm xuất phát/kết thúc, nhóm và ràng buộc; chưa phải schema |
| AI sinh lời giải / giải thích | Phương án vai trò AI và backend | Model/provider, grounding, kiểm tra sai lệch, độ trễ và chi phí chưa thử; không để model bịa giờ/giá |

Nguồn: [Itinerary Research](itinerary-research.md), FR và luồng lập lịch; [Budget Research](budget-research.md), đơn vị chi phí/ví dụ; [AI Technology](ai-technology.md), vai trò AI; [Data Research](data-research.md), nhóm dữ liệu và nguồn ứng viên. Đây là phân tích phụ thuộc đề xuất, không phê duyệt toàn bộ trường hay nhà cung cấp.

## Phụ thuộc và giới hạn

D02 giới hạn Đà Nẵng–Hội An 1–3 ngày. D10 không bắt buộc hiển thị bản đồ, nhưng không loại nhu cầu ước lượng di chuyển để lập timeline. D09 yêu cầu đề xuất thay đổi rồi xác nhận; chính sách dữ liệu thiếu cần làm rõ trước khi thay lịch. D03 không cho phép kéo thêm chatbot ngân sách, cộng tác hoặc thực chi vào phạm vi. Nguồn quyết định: [Decision Log](../product/decision-log.md).

Chưa chọn provider, gói trả phí, quyền cache/lưu/hiển thị lại, giới hạn gọi, nguồn dự phòng hay mức chi; D05 đã approved về POI do nhóm xác minh, AI qua backend và ưu tiên gói miễn phí có giới hạn; các lựa chọn/chi tiết vừa nêu vẫn chưa được duyệt. Chưa có căn cứ để đưa ra tổng ngân sách API hoặc khẳng định nguồn ứng viên cho phép dùng thương mại.

## Bước kiểm chứng đề xuất

Chọn một tình huống điển hình trong phạm vi → lập mẫu dữ liệu nhỏ có nguồn và ngày kiểm tra → đối soát từng chặng/giờ → ghi trường thiếu và quyền sử dụng → ước lượng chi phí từ điều khoản thực → PO quyết định tiếp tục hoặc thu hẹp. Quy mô mẫu, chủ sở hữu và thời hạn chưa chốt. Nếu thiếu dữ liệu cho kiểm tra bắt buộc, ghi chưa xác minh/không đủ điều kiện thay vì khẳng định lịch khả thi; cách chặn/cảnh báo cuối cùng cần PO duyệt. Xem V02 và H02 trong [Validation Plan](validation-plan.md).
