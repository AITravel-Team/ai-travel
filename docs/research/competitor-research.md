---
status: reference
note: "nội dung đề xuất không phải yêu cầu đã duyệt; khi mâu thuẫn ưu tiên decision-log.md"
---

# Nghiên cứu đối thủ

Trạng thái: nghiên cứu và đề xuất, chưa mặc định được phê duyệt.

Nguồn chuyển đổi: bản biên tập ngày 14/11/2026; chuyển sang Markdown ngày 17/11/2026.

[Chỉ mục nghiên cứu](README.md)

## 03 - COMPETITOR RESEARCH

### 1. Mục tiêu và phạm vi nghiên cứu

Mục tiêu: xác định các giải pháp đang phục vụ từng giai đoạn của hành trình du lịch, so sánh năng lực sản phẩm và tìm khoảng trống để định vị ứng dụng AI Travel của nhóm. Phạm vi gồm 7 nền tảng được liệt kê (Booking.com, Agoda, Traveloka, Tripadvisor, Google Maps, Klook, Wanderlog) và 2 AI travel tool bổ sung (Mindtrip, Layla). Đánh giá dựa trên thông tin công khai từ website/trang sản phẩm; tính năng và phạm vi triển khai có thể khác nhau theo quốc gia, ngôn ngữ, thiết bị và thời điểm.

Cách đọc bảng: “Có” = nền tảng hỗ trợ tính năng; “Hỗ trợ một phần” = có hỗ trợ nhưng chưa phải trọng tâm hoặc phụ thuộc thị trường/đối tác; “Không phải tính năng chính” = không phải năng lực trọng tâm hoặc không thấy công bố rõ.

### 2. Competitor matrix — Tổng quan đối thủ

| Đối thủ | Nhóm | Phạm vi chính | Thế mạnh nổi bật | Hạn chế / lưu ý |
| --- | --- | --- | --- | --- |
| Booking.com | OTA / đặt dịch vụ | Khách sạn, căn hộ, chuyến bay, xe thuê, hoạt động | Kho lưu trú lớn; lọc tìm kiếm; đánh giá; AI Smart Filter, Property Q&A, review summary thử nghiệm | Tập trung chuyển đổi đặt phòng; kế hoạch đa dịch vụ chưa liền mạch hoàn toàn. |
| Agoda | OTA / đặt dịch vụ | Lưu trú, chuyến bay, hoạt động | Giá/ưu đãi lưu trú; inventory lớn; AI Assistant beta kết nối ý tưởng với lựa chọn có thể đặt | AI Assistant mới ở giai đoạn beta/triển khai giới hạn; mạnh về giao dịch hơn quản trị lịch trình. |
| Traveloka | OTA khu vực Đông Nam Á | Vé máy bay, khách sạn, xe đưa đón/di chuyển, hoạt động và dịch vụ du lịch | Phù hợp nhu cầu đặt dịch vụ tại Đông Nam Á; hệ sinh thái giao dịch một ứng dụng | Không nổi bật ở lập lịch trình cá nhân hóa sâu và điều phối toàn bộ chuyến đi bằng AI. |
| Tripadvisor | Review & discovery | Khách sạn, nhà hàng, điểm tham quan, hoạt động | Cộng đồng review lớn; so sánh; AI assistant tạo itinerary và gợi ý dựa trên review | Chất lượng nội dung phụ thuộc review; đặt dịch vụ có thể chuyển sang nhà cung cấp. |
| Google Maps | Bản đồ & local discovery | Tìm địa điểm, chỉ đường, phương tiện, địa điểm lân cận | Dữ liệu địa điểm, tuyến đường, thời gian di chuyển, đánh giá và bản đồ offline | Không phải công cụ đặt tour/khách sạn hay quản trị ngân sách/lịch trình du lịch chuyên biệt. |
| Klook | Activities / experiences OTA | Vé tham quan, tour, trải nghiệm, phương tiện/thuê xe và một số lưu trú | Danh mục hoạt động, vé điện tử, xác nhận nhanh, ưu đãi và trải nghiệm địa phương | Phủ tốt hoạt động nhưng không phải trung tâm điều phối toàn bộ chuyến đi. |
| Wanderlog | Trip organizer | Lịch trình, bản đồ, đặt chỗ đã có, lưu trú, ngân sách | Lịch trình theo ngày; bản đồ; tối ưu tuyến; cộng tác; budget; offline; AI assistant | Người dùng vẫn cần chọn/lọc nhiều nội dung; khả năng đặt dịch vụ trực tiếp không phải trọng tâm. |
| Mindtrip | AI travel planner | Khám phá, itinerary, lưu trú, chuyến bay, nhà hàng và trải nghiệm | AI hiểu sở thích; gợi ý cá nhân hóa; bản đồ; hỗ trợ đặt và theo dõi chuyến đi | Độ phủ tính năng/ngôn ngữ và khả năng đặt thực tế phụ thuộc thị trường, đối tác. |
| Layla | AI planner + travel advisor | Lập kế hoạch, so sánh giá, chuyến bay, khách sạn, tàu/xe, hoạt động | Chat theo ngân sách/phong cách; lịch trình thay đổi; bản đồ; advisor hỗ trợ đặt và hỗ trợ chuyến đi | Một phần quy trình có advisor/hệ thống đối tác; cần kiểm tra tính sẵn có theo thị trường. |

### 3. Feature comparison — So sánh theo tiêu chí

| Tiêu chí | Dữ liệu so sánh và mô tả |
| --- | --- |
| Search / discovery | Booking: Có<br>Agoda: Có<br>Traveloka: Có<br>Tripadvisor: Có<br>Google Maps: Có<br>Klook: Có<br>Wanderlog: Hỗ trợ một phần<br>Mindtrip: Có<br>Layla: Có |
| Hotel booking | Booking: Có<br>Agoda: Có<br>Traveloka: Có<br>Tripadvisor: Hỗ trợ một phần<br>Google Maps: Không phải tính năng chính<br>Klook: Hỗ trợ một phần<br>Wanderlog: Hỗ trợ một phần<br>Mindtrip: Hỗ trợ một phần<br>Layla: Hỗ trợ một phần |
| Transport booking / routing | Booking: Hỗ trợ một phần<br>Agoda: Hỗ trợ một phần<br>Traveloka: Có<br>Tripadvisor: Hỗ trợ một phần<br>Google Maps: Có<br>Klook: Hỗ trợ một phần<br>Wanderlog: Hỗ trợ một phần<br>Mindtrip: Hỗ trợ một phần<br>Layla: Hỗ trợ một phần |
| Itinerary theo ngày | Booking: Hỗ trợ một phần<br>Agoda: Hỗ trợ một phần<br>Traveloka: Hỗ trợ một phần<br>Tripadvisor: Có<br>Google Maps: Hỗ trợ một phần<br>Klook: Hỗ trợ một phần<br>Wanderlog: Có<br>Mindtrip: Có<br>Layla: Có |
| Budget / expense planning | Booking: Hỗ trợ một phần<br>Agoda: Hỗ trợ một phần<br>Traveloka: Hỗ trợ một phần<br>Tripadvisor: Hỗ trợ một phần<br>Google Maps: Không phải tính năng chính<br>Klook: Hỗ trợ một phần<br>Wanderlog: Có<br>Mindtrip: Hỗ trợ một phần<br>Layla: Có |
| Review / trust signals | Booking: Có<br>Agoda: Có<br>Traveloka: Hỗ trợ một phần<br>Tripadvisor: Có<br>Google Maps: Có<br>Klook: Có<br>Wanderlog: Hỗ trợ một phần<br>Mindtrip: Hỗ trợ một phần<br>Layla: Hỗ trợ một phần |
| Personalized recommendation | Booking: Hỗ trợ một phần<br>Agoda: Hỗ trợ một phần<br>Traveloka: Hỗ trợ một phần<br>Tripadvisor: Có<br>Google Maps: Hỗ trợ một phần<br>Klook: Hỗ trợ một phần<br>Wanderlog: Hỗ trợ một phần<br>Mindtrip: Có<br>Layla: Có |
| AI conversation / planning | Booking: Hỗ trợ một phần<br>Agoda: Hỗ trợ một phần<br>Traveloka: Hỗ trợ một phần<br>Tripadvisor: Có<br>Google Maps: Hỗ trợ một phần<br>Klook: Không phải tính năng chính<br>Wanderlog: Hỗ trợ một phần<br>Mindtrip: Có<br>Layla: Có |
| Multilingual / localization | Booking: Có<br>Agoda: Có<br>Traveloka: Có<br>Tripadvisor: Có<br>Google Maps: Có<br>Klook: Có<br>Wanderlog: Hỗ trợ một phần<br>Mindtrip: Hỗ trợ một phần<br>Layla: Có |

Diễn giải: Search/discovery = tìm điểm đến/dịch vụ; transport = đặt phương tiện hoặc điều hướng; itinerary = lập và chỉnh lịch trình; budget = dự toán/theo dõi chi phí; review = đánh giá người dùng; recommendation = gợi ý theo sở thích/ngữ cảnh; AI = hội thoại/tạo kế hoạch bằng AI. Không nên hiểu ● là mọi tính năng đều có ở tất cả quốc gia.

### 4. Điểm mạnh và điểm yếu theo nhóm đối thủ

| Nhóm đối thủ | Điểm mạnh | Điểm yếu / cơ hội cho sản phẩm mới |
| --- | --- | --- |
| OTA: Booking.com, Agoda, Traveloka | Nguồn cung đặt phòng/vé lớn; giá và tình trạng đặt; quy trình thanh toán, hỗ trợ giao dịch; độ tin cậy thương hiệu. | Thường tối ưu tìm kiếm và đặt từng dịch vụ. Người dùng vẫn phải tự kết nối khách sạn, điểm đến, phương tiện, lịch trình và tổng ngân sách. |
| Review & local discovery: Tripadvisor, Google Maps | Dữ liệu địa điểm, review, ảnh, chỉ đường và tín hiệu thực tế phong phú. | Khó biến hàng loạt lựa chọn thành một kế hoạch hoàn chỉnh có thời gian, ngân sách, thứ tự tuyến và phương án dự phòng. |
| Activities OTA: Klook | Mạnh về vé, tour, hoạt động và trải nghiệm địa phương; thuận tiện đặt trước. | Không bao quát tốt toàn bộ hành trình từ ý tưởng đến di chuyển, lưu trú, ăn uống và quản lý chi tiêu. |
| Trip organizer: Wanderlog | Quản lý lịch trình, bản đồ, cộng tác nhóm, ngân sách, đặt chỗ và offline trong một không gian. | Khả năng tự động tạo kế hoạch và kiểm chứng tính khả thi của dữ liệu vẫn là điểm cần chú ý; nhiều thao tác do người dùng tự làm. |
| AI planners: Mindtrip, Layla | Hội thoại tự nhiên; chuyển sở thích/ngân sách thành itinerary; gợi ý và chỉnh sửa linh hoạt. | Phụ thuộc dữ liệu đối tác và độ chính xác dữ liệu thực tế; phạm vi ngôn ngữ, đặt chỗ và hỗ trợ tại điểm đến chưa đồng đều. |

### 5. Top 5 competitor gaps — Khoảng trống quan trọng nhất

| Gap | Vấn đề thị trường | Cơ hội / hướng giải quyết |
| --- | --- | --- |
| 1. Kế hoạch thực sự khả thi, đồng bộ dữ liệu | AI có thể tạo lịch trình hấp dẫn nhưng giờ mở cửa, giá, thời gian di chuyển, tình trạng hoạt động và availability có thể thay đổi. | Kết hợp dữ liệu có nguồn + thời điểm cập nhật; cảnh báo mục chưa xác minh; kiểm tra giờ mở cửa, khoảng cách, thời gian đệm và xung đột lịch trước khi chốt. |
| 2. Một ngân sách tổng thể xuyên suốt chuyến đi | Chi phí thường nằm rải rác ở vé, khách sạn, di chuyển, ăn uống và hoạt động; công cụ đặt dịch vụ thường không giúp người dùng nhìn tổng chi phí. | Cho nhập ngân sách/người hoặc nhóm; dự toán theo hạng mục/ngày; theo dõi thực chi; cảnh báo vượt ngân sách và đề xuất phương án thay thế. |
| 3. Điều phối đa dịch vụ thay vì chỉ gợi ý hoặc chỉ đặt một dịch vụ | OTA mạnh ở giao dịch từng dịch vụ; map mạnh ở điều hướng; itinerary tool mạnh ở tổ chức. Người dùng phải chuyển ứng dụng và nhập lại thông tin. | Tạo một trip workspace kết nối itinerary, khách sạn, phương tiện, hoạt động, bản đồ và link đặt dịch vụ; đồng bộ thay đổi vào lịch trình. |
| 4. Cá nhân hóa có giải thích và học từ phản hồi | Gợi ý thường dựa trên phổ biến/đánh giá hoặc prompt ban đầu; chưa phải lúc nào cũng giải thích vì sao phù hợp và thích nghi với phản hồi trong chuyến đi. | Lưu sở thích có kiểm soát (ẩm thực, nhịp độ, trẻ em, accessibility, tránh đông); nêu lý do gợi ý; cho người dùng feedback để điều chỉnh các ngày tiếp theo. |
| 5. Hỗ trợ tại điểm đến, đa ngôn ngữ và phương án dự phòng | Nhu cầu thực tế phát sinh khi đi: đổi lịch do mưa, trễ chuyến, đóng cửa, rào cản ngôn ngữ hoặc thay đổi ngân sách. | Trợ lý trong chuyến đi: hỏi đáp theo ngữ cảnh, dịch menu/biển báo, đề xuất phương án thay thế gần đó và cập nhật tuyến/lịch/budget khi có thay đổi. |

### 6. Positioning insight — Định vị đề xuất

Định vị đề xuất: “AI Travel Companion — trợ lý du lịch cá nhân hóa, biến mong muốn và ngân sách thành một chuyến đi khả thi, có thể chỉnh sửa và quản lý xuyên suốt trước – trong – sau hành trình.”

Khác biệt nên tập trung vào 4 trụ cột:

·        Plan with constraints: tạo lịch trình theo ngày dựa trên ngày đi, ngân sách, nhóm khách, sở thích, nhịp độ và phương tiện.

·        Grounded & explainable: gợi ý có lý do, nguồn tham chiếu và trạng thái xác minh; không trình bày giá/giờ mở cửa chưa kiểm chứng như dữ liệu chắc chắn.

·        One trip workspace: gom lịch trình, bản đồ, link đặt dịch vụ, thông tin booking và ngân sách vào cùng một chuyến đi.

·        Adaptive in-trip assistant: cho phép đổi kế hoạch theo thời tiết, giờ mở cửa, thời gian thực tế và phản hồi của người dùng.

Khách hàng mục tiêu ban đầu nên ưu tiên: (1) người trẻ tự túc/nhóm bạn cần lên lịch nhanh; (2) gia đình cần kiểm soát ngân sách và lịch trình phù hợp nhiều độ tuổi; (3) khách du lịch đến Việt Nam/Đông Nam Á cần thông tin địa phương và hỗ trợ đa ngôn ngữ. Đây là giả thuyết định vị cần kiểm chứng bằng phỏng vấn và thử nghiệm MVP.

### 7. Hàm ý ưu tiên cho MVP

| Ưu tiên | Tính năng đề xuất | Lý do |
| --- | --- | --- |
| P0 — Core | Chat nhập nhu cầu; tạo itinerary theo ngày; chỉnh sửa kéo/thêm/xóa điểm; map + thời gian di chuyển; ngân sách dự kiến. | Giải quyết trực tiếp bài toán lập kế hoạch, kết hợp điểm mạnh của AI planner và trip organizer. |
| P1 — Trust | Review/rating; nguồn dữ liệu; giờ mở cửa/giá có timestamp; cảnh báo dữ liệu chưa xác minh; phương án thay thế. | Tạo độ tin cậy và giảm rủi ro lịch trình “đẹp nhưng không đi được”. |
| P1 — Trip workspace | Lưu khách sạn/vé/booking link; chia sẻ itinerary; cộng tác nhóm; theo dõi thực chi. | Giảm chuyển đổi giữa nhiều ứng dụng và tăng khả năng sử dụng trong chuyến đi. |
| P2 — In-trip AI | Dịch nhanh; hỏi đáp theo địa điểm; thay đổi lịch theo thời tiết/sự cố; gợi ý gần vị trí hiện tại. | Tạo lợi thế sau giai đoạn lập kế hoạch; có thể triển khai sau khi dữ liệu nền đủ tốt. |

### 8. Kết luận

Thị trường không thiếu công cụ tìm khách sạn, vé, địa điểm hay tạo itinerary. Khoảng trống đáng khai thác nằm ở khả năng kết nối các mảnh ghép thành một kế hoạch có thể thực hiện, phù hợp ngân sách, minh bạch về độ tin cậy và thích nghi khi chuyến đi thay đổi. Vì vậy, nhóm không nên cạnh tranh trực diện với OTA về số lượng inventory; nên định vị là lớp “planning & orchestration” thông minh, tích hợp dữ liệu và liên kết đặt dịch vụ từ các đối tác.

### 9. Nguồn tham khảo

·        Booking.com — AI Trip Planner launch (2023): https://news.booking.com/bookingcom-launches-new-ai-trip-planner-to-enhance-travel-planning-experience/

·        Booking.com — AI Smart Filter, Property Q&A, Review Summaries (2024): https://news.booking.com/bookingcom-enhances-travel-planning-with-new-ai-powered-features--for-easier-smarter-decisions/

·        Agoda — AI Assistant beta announcement (15 Sep 2026): https://www.agoda.com/press/agoda-begins-limited-public-beta-of-new-ai-assistant-that-turns-travel-ideas-into-bookable-trips/

·        Tripadvisor — AI travel assistant: https://www.tripadvisor.com/AIAssistant

·        Google Maps Help — Explore, saved places, reviews and offline maps: https://support.google.com/maps/answer/144349

·        Klook — Travel & Activities app listing: https://play.google.com/store/apps/details?id=com.klook

·        Wanderlog — Official product features: https://wanderlog.com/

·        Mindtrip — Official AI travel assistant: https://mindtrip.ai/

·        Mindtrip — App Store feature/version information: https://apps.apple.com/vn/app/mindtrip-ai-travel-companion/id6503107567

·        Layla — Official AI travel planner: https://layla.ai/about

·        Booking.com — Global AI Sentiment Report 2025 (travel AI usage): https://news.booking.com/download/d3843947-7908-42d3-aef5-0fb96a4ccfa7/booking.com-theglobalaisentimentreport2025-final24.07.pdf

