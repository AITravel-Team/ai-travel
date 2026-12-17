---
artifact: feature-specification
version: "0.2"
updated: 2026-12-11
status: user_authorized_scope
---

# Map — hoàn thiện trải nghiệm 1–5

Nguồn: yêu cầu trực tiếp “cập nhập tài liệu hoàn thiện 1-5”, sau đề xuất bản đồ hành trình tương tác. Trace: FR-033 / US-029, mục5 dùng FR-029 / US-024. [Decision](../../decision-log.md#user-2026-12-11-map-02). Đây là specification; không ghi triển khai mới hoặc QA PASS.

## 1. Xem lịch trình theo ngày — FR-033.1

- Mở từ đề xuất phải dùng đúng đề xuất; Timeline/chuyến đã lưu dùng đúng lịch đang xem. Không tự chuyển sang lịch khác khi nguồn mất.
- Mặc định ngày đầu trong lịch; có từng ngày và Tất cả ngày. Số thứ tự bắt đầu1 mỗi ngày theo thứ tự lịch hiện có, giữ ngày và giờ.
- Mỗi ngày có màu đồng nhất giữa ghim, đường nối, ký hiệu danh sách và chú giải. Luôn có nhãn ngày/số thứ tự; không chỉ dựa vào màu.
- Tất cả ngày hiển thị các tuyến riêng, không nối ngày này sang ngày khác. Không sắp xếp lại hoặc sửa giờ khi đổi ngày, zoom hoặc fit toàn tuyến.

## 2. Thẻ thông tin POI — FR-033.2

- Chọn ghim/hàng danh sách mở cùng thẻ có ảnh đúng ID, tên, khu vực, ngày/số thứ tự khi có, giờ tham quan dự kiến theo lịch, giá vé và Chi tiết.
- Phân biệt Giờ tham quan dự kiến của lịch với Giờ mở cửa của POI. Explore không có lịch thì không dựng khung giờ tham quan. Khung giờ đề xuất trong dataset không được gọi là giờ mở cửa thực tế.
- Giá giữ khoảng, đơn vị tính, đối tượng và điều kiện quan trọng nếu có. Chỉ ghi Miễn phí khi dữ liệu xác định vé bằng0; thiếu giá ghi Chưa có thông tin giá vé. Không tự tính lại ngân sách trong thẻ.
- Giá/giờ estimated giữ nhãn ước lượng; không nâng verified. Thiếu ảnh dùng placeholder hiện có; thiếu giờ ghi chưa có thông tin. Không mượn ảnh/giá của POI gần tên.
- Chi tiết mở đúng ID; quay lại giữ ngày, bộ lọc và điểm được chọn khi màn còn trong phiên điều hướng.

## 3. Bảng danh sách tương tác — FR-033.3

- Mobile có bảng kéo dọc ba mức: thu gọn, một phần, mở rộng. Thu gọn vẫn thấy ngày/tên hành trình và điểm đang chọn; mở rộng cuộn được toàn bộ danh sách.
- Chiều cao thích ứng safe area và chữ lớn, không che navigation/copyright. Có nút Thu gọn/Mở rộng và chế độ Danh sách độc lập tương đương; TalkBack không bắt buộc kéo.
- Kéo bảng không pan bản đồ; cuộn danh sách không đổi ngày/chọn điểm ngoài ý muốn. Chọn ghim nổi và cuộn tới đúng hàng; chọn hàng đưa ghim vào vùng nhìn được phía trên bảng. Thu gọn không mất lựa chọn.
- Điểm thiếu GPS vẫn giữ trong danh sách và mở Detail theo ID nếu có, không dựng ghim giả. Explore tìm/lọc đồng bộ danh sách và ghim.

## 4. Tuyến đường thực tế — FR-033.4

- Geometry, khoảng cách đường đi và thời lượng từng chặng lấy từ routing provider được phép dùng, theo phương tiện và thứ tự điểm trong ngày. Không dùng Gemini hoặc đường chim bay để gắn nhãn tuyến đường thực tế.
- Chỉ dùng profile phù hợp được provider hỗ trợ. Không âm thầm đổi Xe máy thành Ô tô. Chưa quyết định/không hỗ trợ thì cho chọn phương tiện để xem route hoặc giữ minh họa có nhãn. Chọn phương tiện trên map không sửa form, lịch hoặc chi phí đã lưu.
- Hiển thị khoảng cách/thời lượng mỗi chặng có kết quả. Tổng ngày chỉ đầy đủ khi mọi chặng có kết quả; chặng thiếu không tính0. Một điểm không gọi routing và không cần tuyến nối.
- Chặng không có đường/đảo/đường biển/hạn chế tiếp cận phải ghi chưa có tuyến; không vẽ đường bộ xuyên biển. Nguồn có thể trả không có route dù hai POI đều hợp lệ.
- Thời lượng chỉ là ước tính, không cam kết giờ tới hoặc giao thông trực tiếp. Thông tin tuyến có phương tiện, nguồn và thời điểm lấy; provider không hỗ trợ departure time thì không gắn nhãn dự báo ngày đi.
- Có loading, timeout, lỗi/rate limit và retry. Tự retry tối đa1 lần với lỗi tạm thời; sau đó cho thử lại chủ động. Đổi ngày/phương tiện/lịch phải bỏ phản hồi cũ, không gắn route ngày trước cho ngày mới.
- Lỗi có thể trở lại nét đứt minh họa có nhãn, không tạo khoảng cách/ETA giả. Cache chỉ khi điều khoản cho phép, phân biệt thứ tự/tọa độ, phương tiện và các tham số liên quan; thay đầu vào phải làm mất hiệu lực kết quả cũ.
- Routing chỉ phục vụ xem map. Không tự cập nhật validator, thời gian lịch, conflict, ack, confirm hoặc storage. Route thành công không giải quyết unknown trong Planner; tích hợp validator là nhiệm vụ riêng.
- Provider chưa chọn. Trước khi bật cần kiểm tra quyền sử dụng, coverage Đà Nẵng–Hội An, profile, quota miễn phí, chi phí, attribution và cache/retention. Không gọi API trả phí hoặc dùng demo server chưa được phép. OSM tile không phải routing API.

## 5. Chỉ đường ngoài — FR-029 / US-024

- Thẻ có GPS hợp lệ có nút Chỉ đường, mở app bản đồ ngoài theo platform; không có app thì fallback trang web bản đồ hợp lệ.
- Chỉ cam kết mở chỉ đường đến một POI đã chọn, không cam kết xuất toàn bộ chuyến nhiều điểm sang mọi provider.
- Đích dùng GPS đúng POI, tên chỉ bổ trợ; encode URL và giới hạn scheme/host được phép. Chỉ đường từ một chặng có thể dùng điểm trước làm gốc; điểm đầu không tự nhận vị trí thiết bị là đã biết.
- Không cần quyền vị trí của AI Travel. App bản đồ ngoài có thể hỏi quyền theo chính sách riêng. Không truyền ngân sách/bài viết/thông tin người dùng/toàn bộ chuyến.
- Thiếu/sai GPS thì disabled kèm lý do; không tạo link0,0 hoặc đoán địa chỉ. App lẫn web không mở được thì báo lỗi, cho Thử lại; không xóa hay thay lịch.
- Quay lại AI Travel giữ lịch/ngày/điểm đã chọn; không tự nhận, xác nhận hoặc lưu chuyến.

## Phạm vi, bảo mật và dữ liệu

Không thêm GPS live (mục6), vệ tinh, Metro, turn-by-turn trong app, POI mới hoặc auto-optimize lịch. Giữ Ivory/Deep Teal và component hiện có. Không nâng estimated thành verified, không thay dataset gốc.

Routing chỉ nhận tọa độ cần thiết cho ngày/chặng, thứ tự, profile và thông số thời gian được hỗ trợ; không gửi toàn bộ71 POI, ngân sách hoặc bài viết. Link ngoài chia sẻ tọa độ đích với dịch vụ đó. Khi triển khai phải cập nhật thông tin quyền riêng tư. Key nếu cần chỉ ở server, không trong mobile/URL log. Tài liệu này không tự chốt API contract hoặc chọn provider.

## Hiện trạng và bàn giao

| Mục | Có ở bản nền | Còn phải thực hiện/kiểm chứng |
| --- | --- | --- |
| 1 | Chọn ngày, đánh số, đường nối riêng ngày | Màu/chú giải đồng bộ và regression Android |
| 2 | Ảnh/tên/giờ lịch/Chi tiết | Thẻ giá, đơn vị, giờ mở cửa và trạng thái thiếu dữ liệu |
| 3 | Nút thu/mở, danh sách đồng bộ | Kéo ba mức, chữ lớn và TalkBack |
| 4 | Nét đứt minh họa | Chọn provider hợp lệ, routing và các trạng thái lỗi |
| 5 | Chưa chứng minh luồng từ map | Nối app/web, GPS guard, quay lại và kiểm thử platform |

[AC-MAP-012–031](acceptance-criteria.md) là bộ nghiệm thu nâng cấp; chưa chạy. [Evidence bản nền](../../../../tests/qa/week4/map-experience/README.md) không chứng minh các mục mới. Lần restart Android gần nhất còn tải catalog, chưa xác nhận phục hồi; phải xử lý trước khi nghiệm thu ổn định.

Thứ tự triển khai: sửa tải catalog Android → mục1–3 → mục5 → nghiên cứu/bật routing miễn phí hợp lệ cho mục4 → kiểm thử web390×844 và Android cho Explore/đề xuất/chuyến lưu, success/partial/error/offline, chữ lớn/TalkBack và quay lại. Chưa đủ điều kiện routing thì báo blocker riêng, tiếp tục các mục độc lập; không tự tuyên bố hoàn tất cả1–5.

## Tiến độ triển khai — USER-MAP-03

Người dùng đã giao triển khai. [Báo cáo mới](../../../../tests/qa/week4/map-experience/upgrade-1-5/README.md) thay phần hiện trạng trước triển khai ở trên: source1–5 đã bổ sung; routing FOSSGIS car/foot chỉ dev opt-in, production tắt. Có unit/web live và Android smoke; chưa fullAC/native routing/iOS/TalkBack release acceptance. Các yêu cầu nghiệp vụ không được hạ để báo hoàn tất.

## Sửa và kiểm tra ba mục — 11/12/2026

Chặng lỗi có tên điểm đi–đến, lý do và retry riêng giữ chặng tốt. [Evidence](../../../../tests/qa/week4/map-experience/final-three-checks/README.md):292tests/typecheckPASS, AndroidExpoGo tạo–Map–ngày 2–Detail/GoogleMaps–quay lại giữ trạng thái; walking live1,1km/14phút. Không cóAndroidthật (người dùng chỉ có iPhone), nên GPS vật lý/iPhone chưa kiểm chứng. Giữ các giới hạn release/provider.
