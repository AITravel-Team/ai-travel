---
status: reference
note: "nội dung đề xuất không phải yêu cầu đã duyệt; khi mâu thuẫn ưu tiên decision-log.md"
---

# Nghiên cứu lưu trú và di chuyển

Trạng thái: nghiên cứu và đề xuất, chưa mặc định được phê duyệt.

Nguồn chuyển đổi: bản biên tập ngày 14/11/2026; chuyển sang Markdown ngày 17/11/2026.

[Chỉ mục nghiên cứu](README.md)

## Hotel & Transportation Research – AI Travel 

Người thực hiện: Trúc Ly 

### 1. Tóm tắt 

•        Lưu trú và di chuyển là hai "xương sống" của itinerary: chiếm phần lớn ngân sách và quyết định điểm neo (anchor) về không gian và thời gian của cả chuyến đi.

•        Người dùng hiện phải dùng 4–6 ứng dụng khác nhau (OTA, hãng bay/đường sắt/nhà xe, Grab/Be/Xanh SM, Google Maps, mạng xã hội) và tự ghép thủ công. Đây là khoảng trống lớn cho AI.

•        Tiêu chí chọn dịch vụ thay đổi theo segment (gia đình, nhóm bạn trẻ, cặp đôi, công tác kết hợp du lịch), nên recommendation phải dựa trên trọng số cá nhân hóa, không chỉ xếp hạng giá/sao.

•        Khuyến nghị MVP: tập trung một khu vực thí điểm (gợi ý Đà Nẵng – Hội An – Huế), dùng dữ liệu tự thu thập/curated cho lưu trú và di chuyển, kết hợp deep-link/affiliate sang OTA thay vì tích hợp đặt chỗ trực tiếp.

### 2. Service Ecosystem

#### 2.1 Các bên liên quan

| Nhóm | Ví dụ | Vai trò |
| --- | --- | --- |
| Người dùng | Khách nội địa, quốc tế, nhóm/gia đình | Đặt nhu cầu, ràng buộc, ngân sách |
| Nhà cung cấp lưu trú | Khách sạn, resort, homestay, villa, hostel | Phòng, giá, chính sách |
| Nhà cung cấp di chuyển | Hãng bay, Đường sắt VN, nhà xe, taxi/ride-hailing, cho thuê xe | Chuyến/chặng, giá, lịch |
| Nền tảng trung gian (OTA/Marketplace) | Booking.com, Agoda, Traveloka, Klook, Grab | Tổng hợp, đặt chỗ, thanh toán |
| Nguồn bản đồ & đánh giá | Google Maps, Tripadvisor | Vị trí, review, khoảng cách |
| Điểm tham quan & trải nghiệm | Bảo tàng, bãi biển, tour | Giờ mở cửa, vé, vị trí |
| Dữ liệu ngoại cảnh | Thời tiết, sự kiện, lễ hội | Tác động đến lựa chọn và thời gian |

#### 2.2 Các lớp dịch vụ

1.      Lớp đến/đi liên tỉnh: máy bay, tàu hỏa, xe khách/limousine, ô tô tự lái.

2.      Lớp lưu trú (anchor): nơi ở tại điểm đến, quyết định bán kính di chuyển hằng ngày.

3.      Lớp di chuyển nội vùng: sân bay/ga ↔ khách sạn, khách sạn ↔ điểm tham quan (taxi, ride-hailing, xe máy, xe buýt, thuê xe).

4.      Lớp trải nghiệm: điểm tham quan, ăn uống, hoạt động.

#### 2.3 Luồng liên kết trong một chuyến đi

Điểm xuất phát → (liên tỉnh) → Sân bay/Ga/Bến xe → (transfer) → Lưu trú → (nội vùng) → Điểm tham quan/Ăn uống → quay lại Lưu trú → … → Check-out → (transfer) → Chặng về.

Mỗi mũi tên là một ràng buộc thời gian + chi phí + rủi ro; AI cần xử lý đồng thời chứ không từng bước riêng lẻ.

### 3. Decision Criteria

#### 3.1 Lưu trú (Hotel / Homestay / Resort)

| Nhóm tiêu chí | Chi tiết | Đo lường |
| --- | --- | --- |
| Giá | Giá/đêm, thuế phí, giá theo mùa, chính sách hủy | VND, % chênh so với trung bình khu vực |
| Vị trí | Khoảng cách tới điểm tham quan chính, trung tâm, biển, sân bay/ga | km, phút di chuyển |
| Chất lượng | Hạng sao, điểm review, số lượng review, độ mới | Điểm chuẩn hóa 0–1 |
| Tiện nghi | Hồ bơi, bữa sáng, đưa đón, bếp, Wi-Fi, chỗ đỗ xe | Tag/boolean |
| Phù hợp nhóm | Số khách, phòng gia đình, thân thiện trẻ em/thú cưng, accessibility | Sức chứa, tag |
| Phong cách | Resort nghỉ dưỡng, boutique, homestay bản địa, hostel | Category |
| Tin cậy | Nguồn đánh giá, tỷ lệ phàn nàn (vệ sinh, ồn, sai mô tả) | Sentiment theo khía cạnh |
| Linh hoạt | Hủy miễn phí, thanh toán sau, check-in/out muộn | Boolean + điều kiện |

Trọng số gợi ý theo segment (minh họa, cần kiểm chứng qua User Research – Member 02):

| Tiêu chí | Backpacker/sinh viên | Cặp đôi | Gia đình có trẻ nhỏ | Nhóm bạn |
| --- | --- | --- | --- | --- |
| Giá | Cao | Trung bình | Trung bình | Cao |
| Vị trí | Cao | Cao | Cao | Cao |
| Tiện nghi/Hồ bơi | Thấp | Cao | Rất cao | Trung bình |
| Review/Tin cậy | Cao | Cao | Rất cao | Cao |
| Linh hoạt hủy | Trung bình | Trung bình | Cao | Trung bình |

#### 3.2 Phương tiện di chuyển

| Phương tiện | Tiêu chí chính | Điểm mạnh | Hạn chế |
| --- | --- | --- | --- |
| Máy bay | Giá, giờ bay, thời gian ra/vào sân bay, hành lý, độ trễ chuyến | Nhanh cho chặng dài | Chi phí ẩn (hành lý, transfer), sân bay xa trung tâm |
| Tàu hỏa | Giá, thời gian, loại ghế/giường, ga đến–điểm đến | Trải nghiệm, ga gần trung tâm | Chậm, ít chuyến, đặt vé phụ thuộc kênh chính thức |
| Xe khách/limousine | Giá, giờ chạy, điểm đón/trả, đánh giá nhà xe | Linh hoạt, điểm đón gần nội thành | Chất lượng không đồng đều, khó đối chiếu dữ liệu |
| Taxi/Ride-hailing | Giá ước tính, thời gian chờ, độ sẵn có, thanh toán | Tiện cho transfer ngắn | Giá biến động (surge), khác nhau giữa app |
| Thuê xe (máy/ô tô) | Giá/ngày, đặt cọc, bảo hiểm, giấy phép lái xe, chính sách nhiên liệu | Tự do lịch trình | Rủi ro an toàn, yêu cầu giấy phép, uy tín đơn vị |

#### 3.3 Tiêu chí tổng hợp ở cấp chuyến đi

•        Tổng thời gian di chuyển / thời gian hữu ích (tỷ lệ "đi" so với "chơi").

•        Tổng chi phí door-to-door (gồm transfer, hành lý, phí ẩn).

•        Độ tin cậy lịch trình (trễ chuyến, kẹt xe, thời tiết).

•        Mức độ thoải mái (số lần đổi phương tiện, đi đêm, mang hành lý).

### 4. Required Data Fields

#### 4.1 Lưu trú (lodging)

| Field | Kiểu | Bắt buộc | Ghi chú |
| --- | --- | --- | --- |
| lodging_id | string | ✔ | ID nội bộ, map với ID nguồn ngoài |
| name, type | string/enum | ✔ | hotel, resort, homestay, villa, hostel |
| lat, lng, address, district, city | number/string | ✔ | Geocode chuẩn hóa |
| star_rating | number | – | Chính thức, nếu có |
| review_score, review_count, review_source | number/string | ✔ | Ghi rõ nguồn và ngày thu thập |
| price_min/max_per_night, currency | number/string | ✔ | Kèm ngày áp dụng |
| price_includes_tax_fee | boolean | ✔ | Tránh sai lệch giá |
| amenities[] | tag | ✔ | pool, breakfast, kitchen, parking, shuttle… |
| room_types[] (capacity, bed_type, size) | object | ✔ | Cho nhóm/gia đình |
| policies (cancel, check_in/out, pet, child) | object | ✔ |  |
| nearby_attractions[] (id, distance_km, travel_min) | array | ✔ | Tính sẵn để recommendation nhanh |
| distance_to_airport/station/center | number | ✔ |  |
| photos[], url, booking_deeplink | string | – | Tuân thủ điều khoản sử dụng |
| last_updated | datetime | ✔ | Đo độ tươi dữ liệu |

#### 4.2 Di chuyển (transport_option)

| Field | Kiểu | Ghi chú |
| --- | --- | --- |
| option_id, mode | string/enum | flight, train, coach, taxi, ride_hailing, rental |
| provider | string | Hãng/nhà xe/app |
| origin, destination (hub_id + tọa độ) | object | Sân bay, ga, bến xe, điểm đón thực tế |
| departure_time, arrival_time, duration_min | datetime/number |  |
| frequency / schedule | object | Chuyến/ngày, ngày chạy |
| price (min, max, currency), price_basis | object | Ghi rõ phụ phí, hành lý |
| class/seat_type, luggage_policy | string |  |
| reliability_signal | number | Tỷ lệ đúng giờ, review |
| booking_channel, deeplink | string |  |
| restrictions (giấy tờ, độ tuổi, giấy phép lái xe) | array |  |
| last_updated | datetime |  |

#### 4.3 Điểm nút giao thông (hub) và đoạn nối (transfer_leg)

•        hub: hub_id, type (airport/station/bus_terminal), tọa độ, giờ hoạt động, khoảng cách tới trung tâm.

•        transfer_leg: from, to, mode, thời gian trung bình theo khung giờ (sáng/chiều/cao điểm), chi phí ước tính, khoảng tin cậy.

#### 4.4 Ngữ cảnh người dùng (trip_constraints)

Ngày đi/về, số người (người lớn/trẻ em), ngân sách tổng và theo hạng mục, segment, phong cách (nghỉ dưỡng/khám phá), mức chịu di chuyển (giờ/ngày), ưu tiên (rẻ nhất/nhanh nhất/thoải mái), hạn chế (say xe, không lái xe, xe lăn), ngôn ngữ.

#### 4.5 Ngữ cảnh ngoại cảnh

Thời tiết dự báo, mùa cao/thấp điểm, ngày lễ, sự kiện lớn, đóng cửa/bảo trì (chuyến bay, tuyến đường).

### 5. Cách Hotel + Transport + Attraction liên kết trong Itinerary

#### 5.1 Nguyên tắc

1.      Chọn lưu trú làm anchor theo cụm điểm tham quan chính, không chỉ theo giá.

2.      Tính thời gian di chuyển thực giữa các nút (hub → hotel → attraction), cộng buffer (check-in/out, hành lý, xếp hàng).

3.      Tôn trọng khung giờ cứng: giờ chuyến bay/tàu, check-in/out, giờ mở cửa điểm tham quan.

4.      Giảm đổi chỗ ở: ưu tiên 1–2 lưu trú cho chuyến ngắn; chỉ đổi khi tiết kiệm đáng kể thời gian di chuyển.

5.      Cân bằng chi phí tổng: khách sạn rẻ nhưng xa có thể đắt hơn khi cộng chi phí đi lại.

#### 5.2 Ví dụ minh họa (Đà Nẵng – Hội An, 3 ngày 2 đêm)

| Phương án | Lưu trú | Ưu điểm | Đánh đổi |
| --- | --- | --- | --- |
| A | Ven biển Mỹ Khê | Gần biển, gần sân bay | Tốn thời gian đi phố cổ Hội An |
| B | Gần phố cổ Hội An | Trải nghiệm văn hóa buổi tối | Xa sân bay, ít hoạt động biển buổi sáng |
| C | Chia 1 đêm mỗi nơi | Cân bằng trải nghiệm | Phát sinh đổi phòng, hành lý |

AI cần so sánh các phương án theo tổng thời gian di chuyển, tổng chi phí, mức phù hợp sở thích và giải thích lý do bằng ngôn ngữ tự nhiên.

#### 5.3 Quy tắc ràng buộc mẫu

•        Chuyến bay đến sau 20:00 → không xếp hoạt động ngày 1.

•        Check-out 12:00, chuyến về 20:00 → có "khoảng trống" cần gửi hành lý/hoạt động nhẹ.

•        Thời gian transfer > 90 phút/ngày với gia đình trẻ nhỏ → cảnh báo.

•        Trời mưa lớn → ưu tiên hoạt động trong nhà, cân nhắc đổi phương tiện.

### 6. Integration Requirements

#### 6.1 Yêu cầu chức năng

| Mã | Yêu cầu | Ưu tiên |
| --- | --- | --- |
| F1 | Gợi ý lưu trú theo ràng buộc + trọng số cá nhân hóa, kèm giải thích | Must |
| F2 | Gợi ý phương tiện liên tỉnh và transfer, tính chi phí/thời gian door-to-door | Must |
| F3 | Tự động chèn lưu trú/transfer vào itinerary theo ngày, kiểm tra xung đột thời gian | Must |
| F4 | Tính ngân sách lưu trú + di chuyển, đồng bộ với module Budget (Member 05) | Must |
| F5 | So sánh phương án (rẻ nhất/nhanh nhất/cân bằng) | Should |
| F6 | Cảnh báo (trễ chuyến, thời tiết, mùa cao điểm, thiếu giấy tờ) | Should |
| F7 | Deep-link sang kênh đặt chỗ, theo dõi chuyển đổi (affiliate) | Should |
| F8 | Hỗ trợ đa ngôn ngữ cho tên địa điểm, chính sách | Could |

#### 6.2 Yêu cầu dữ liệu và API

| Dữ liệu | Nguồn tiềm năng | Hình thức | Rủi ro chính |
| --- | --- | --- | --- |
| Bản đồ, khoảng cách, thời gian | Google Maps Platform, OpenStreetMap + OSRM/Valhalla | API / self-host | Chi phí theo lượt gọi; giấy phép dữ liệu |
| Lưu trú | Booking.com/Agoda/Expedia affiliate, dữ liệu tự thu thập có kiểm soát | Affiliate API / curated | Điều khoản sử dụng, cần đối tác; không nên scraping trái phép |
| Chuyến bay | Amadeus, Skyscanner/Kiwi-type aggregator, hãng bay | API | Giá nhanh lỗi thời, yêu cầu đối tác |
| Tàu hỏa, xe khách | Kênh chính thức, nền tảng bán vé | Curated + deep-link | Thiếu API công khai, dữ liệu không đồng nhất |
| Ride-hailing | Ước tính nội bộ từ công thức giá + dữ liệu khảo sát | Mô hình ước lượng | Giá thực tế biến động |
| Review | Nguồn có cấp phép hoặc tự thu thập khảo sát | Licensed / own | Bản quyền nội dung review |
| Thời tiết | OpenWeather, Open-Meteo | API | Độ chính xác dài hạn |

Bắt buộc kiểm tra trước khi dùng: điều khoản sử dụng (ToS), giới hạn tần suất, quyền lưu trữ/hiển thị dữ liệu, yêu cầu ghi nguồn, quy định bảo vệ dữ liệu cá nhân.

#### 6.3 Yêu cầu phi chức năng

•        Độ tươi: giá/tình trạng phòng cache tối đa vài phút–giờ; dữ liệu tĩnh (vị trí, tiện nghi) cập nhật hằng tuần/tháng.

•        Độ trễ: phản hồi gợi ý trong vài giây; dùng pre-compute khoảng cách cho cụm khu vực thí điểm.

•        Minh bạch: luôn hiển thị nguồn, thời điểm cập nhật và nhãn "giá tham khảo".

•        Fallback: khi API lỗi, dùng dữ liệu cache/curated và cảnh báo người dùng.

•        Bảo mật & riêng tư: không lưu dữ liệu thanh toán ở MVP; tối thiểu hóa dữ liệu cá nhân.

•        Khả năng mở rộng: schema thống nhất (mục 4) để thêm khu vực/nhà cung cấp mới.

#### 6.4 Đề xuất lộ trình tích hợp

| Giai đoạn | Phạm vi | Cách tích hợp |
| --- | --- | --- |
| MVP | 1 khu vực (Đà Nẵng – Hội An – Huế), 30–50 lưu trú, các tuyến liên tỉnh chính | Dataset curated + bản đồ/khoảng cách qua API; deep-link đặt chỗ |
| V2 | Mở rộng thêm 2–3 khu vực, giá gần thời gian thực | Affiliate API lưu trú, API chuyến bay |
| V3 | Đặt chỗ trong ứng dụng, thanh toán, quản lý thay đổi | Đối tác OTA/hãng, tuân thủ thanh toán |

#### 6.5 Product Backlog theo Scrum

| ID | User story | Acceptance criteria | MoSCoW | Story point | Sprint |
| --- | --- | --- | --- | --- | --- |
| TE-01 | Là nhóm phát triển, chúng tôi muốn có dataset lưu trú/di chuyển cho khu vực thí điểm, để AI có dữ liệu gợi ý | 30–50 lưu trú đúng schema mục 4; mỗi bản ghi có nguồn và last_updated | Must | 8 | 1 |
| TE-02 | Là nhóm phát triển, chúng tôi muốn tính được khoảng cách và thời gian di chuyển, để kiểm tra khả thi lịch trình | Trả về km và phút giữa hub, lưu trú, điểm tham quan cho khu vực thí điểm | Must | 5 | 1 |
| US-01 | Là du khách, tôi muốn nhận gợi ý lưu trú theo ngân sách, vị trí và nhóm đi, để không phải so sánh trên nhiều app | Với ngân sách và số người đã nhập, hiển thị 3–5 lựa chọn kèm giá, khoảng cách tới điểm chính và lý do gợi ý | Must | 8 | 1 |
| US-02 | Là du khách, tôi muốn biết phương án di chuyển liên tỉnh và transfer, để biết tổng thời gian và chi phí door-to-door | Hiển thị ít nhất 2 phương án với tổng thời gian, tổng chi phí; giá gắn nhãn "tham khảo" | Must | 8 | 1 |
| US-03 | Là du khách, tôi muốn lịch trình tự chèn check-in/out và transfer, để tránh xung đột giờ giấc | Không xếp hoạt động trước giờ hạ cánh cộng buffer; cảnh báo khi transfer vượt ngưỡng đã đặt | Must | 13 | 2 |
| US-04 | Là du khách, tôi muốn chi phí lưu trú và di chuyển cập nhật vào ngân sách, để kiểm soát chi tiêu | Đổi phương án thì tổng ngân sách cập nhật ngay, đồng bộ với module Budget | Must | 5 | 2 |
| US-05 | Là du khách, tôi muốn so sánh phương án rẻ nhất, nhanh nhất và cân bằng, để chọn theo ưu tiên | Hiển thị 3 phương án cạnh nhau, mỗi phương án có giải thích đánh đổi | Should | 5 | 3 |
| US-06 | Là du khách, tôi muốn được cảnh báo về mùa cao điểm và thời tiết xấu, để đổi kế hoạch kịp thời | Cảnh báo hiển thị khi ngày đi trùng mùa cao điểm hoặc dự báo mưa lớn | Should | 5 | 3 |
| US-07 | Là du khách, tôi muốn mở nhanh trang đặt chỗ của phương án đã chọn, để hoàn tất đặt dịch vụ | Mỗi gợi ý có deep-link tới kênh đặt chỗ; ghi nhận lượt chuyển đổi | Should | 3 | 3 |
| US-08 | Là du khách nước ngoài, tôi muốn xem chính sách và tên địa điểm bằng ngôn ngữ của mình, để hiểu điều kiện đặt chỗ | Hỗ trợ tối thiểu tiếng Anh cho tên địa điểm và chính sách hủy | Could | 5 | Backlog |

Thứ tự ưu tiên do Product Owner quyết định sau khi tổng hợp với các nhóm khác (Member 10); các hạng mục Must tạo thành Increment đầu tiên.

### 7. Pain Points và Cơ hội cho AI

| Pain point | Hệ quả | Cơ hội AI |
| --- | --- | --- |
| Phải so sánh trên nhiều nền tảng | Tốn thời gian, bỏ sót lựa chọn | Tổng hợp và xếp hạng theo ràng buộc cá nhân |
| Chọn khách sạn rẻ nhưng xa điểm chính | Tốn thời gian/chi phí đi lại | Tối ưu theo tổng chi phí door-to-door |
| Review khó tin cậy, nhiều và mâu thuẫn | Quyết định thiếu tự tin | Tóm tắt review theo khía cạnh, phát hiện bất thường |
| Không biết chọn phương tiện phù hợp | Chọn sai (mất thời gian/tiền) | So sánh đa phương tiện kèm giải thích |
| Lịch trình xung đột giờ giấc (check-in, chuyến bay) | Mất hoạt động, căng thẳng | Kiểm tra ràng buộc tự động, đề xuất buffer |
| Giá biến động theo mùa/sự kiện | Đặt sai thời điểm | Gợi ý ngày linh hoạt, cảnh báo mùa cao điểm |
| Rào cản ngôn ngữ, thông tin chính sách | Hiểu sai điều kiện hủy/đón | Dịch và tóm tắt chính sách |

### 8. Rủi ro và Hạn chế

•        Dữ liệu: thiếu API công khai cho tàu, xe khách; dữ liệu phân mảnh, thiếu chuẩn hóa tên địa danh.

•        Pháp lý: scraping/lưu trữ review vi phạm ToS hoặc bản quyền; cần cấp phép hoặc dùng nguồn mở.

•        Chất lượng gợi ý: giá/tình trạng phòng lỗi thời → mất niềm tin; cần nhãn thời điểm cập nhật.

•        Thiên lệch: ưu tiên nhà cung cấp trả hoa hồng cao; cần nguyên tắc minh bạch.

•        An toàn: thuê xe máy, di chuyển đêm, thời tiết xấu – cần cảnh báo rõ ràng.

