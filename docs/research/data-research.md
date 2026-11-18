---
status: reference
note: "nội dung đề xuất không phải yêu cầu đã duyệt; khi mâu thuẫn ưu tiên decision-log.md"
---

# Nghiên cứu dữ liệu

Trạng thái: nghiên cứu và đề xuất, chưa mặc định được phê duyệt.

Nguồn chuyển đổi: bản biên tập ngày 14/11/2026; chuyển sang Markdown ngày 17/11/2026.

[Chỉ mục nghiên cứu](README.md)

## 09 – DATA RESEARCH – AI TRAVEL

Vai trò: Nghiên cứu, tìm kiếm, đánh giá và thiết kế dữ liệu đầu vào cho AI Travel.

### 1. Xác định dữ liệu cần sử dụng

| Nhóm | Thông tin | Mục đích |
| --- | --- | --- |
| Destination | Tên, mô tả, địa chỉ, tọa độ, loại | Tìm kiếm/gợi ý |
| Hotel | Tên, giá, vị trí, tiện nghi, đánh giá | Gợi ý lưu trú |
| Restaurant | Tên, món, giá, địa chỉ, giờ mở | Gợi ý ăn uống |
| Transport | Phương tiện, tuyến, thời gian, chi phí | Tính di chuyển |
| Review | Điểm, nội dung, số lượt | Đánh giá chất lượng |
| Price | Vé, phòng, dịch vụ, ăn uống | Ngân sách |
| Opening hours | Giờ, ngày hoạt động/nghỉ | Lập lịch |
| Map | Tọa độ, khoảng cách, tuyến | Tối ưu tuyến |
| Weather | Nhiệt độ, mưa, độ ẩm, dự báo | Điều chỉnh lịch |
| User preference | Sở thích, ngân sách, phong cách | Cá nhân hóa |

### 2. Nguồn dữ liệu/API cần nghiên cứu

| Nguồn | Dữ liệu | Cần kiểm tra |
| --- | --- | --- |
| Google Maps Platform | POI, tọa độ, giờ, chỉ đường | Pricing, quota, điều khoản lưu trữ |
| OpenStreetMap | POI, tọa độ, đường đi | ODbL, attribution, Overpass |
| Foursquare Places | POI, danh mục, địa chỉ, ăn uống | Pricing, quyền sử dụng |
| Amadeus for Developers | Flight, hotel, travel offers | API access, giá, booking |
| OpenWeather | Thời tiết, dự báo | Free tier theo API, quota |
| WeatherAPI | Current weather, forecast | Free tier, quota |
| Wikidata | Mô tả, tọa độ, thuộc tính | CC0, độ đầy đủ |
| Wikimedia Commons | Hình ảnh | Giấy phép từng ảnh |
| Tripadvisor | Review, rating, thông tin | API access, quyền sử dụng |

Lưu ý: Google Places có giới hạn caching/lưu trữ; không mặc định được lưu vĩnh viễn. Wikidata CC0. Cần chỉ rõ gói OpenWeather. Phân biệt giá tham khảo với khả năng đặt thực tế.

### 3. Thiết kế Data Schema

Ví dụ: Đà Nẵng 3 ngày 2 đêm, ngân sách 5 triệu đồng.

DESTINATIONS: điểm tham quan, vị trí, chi phí, giờ mở cửa. HOTELS: lưu trú theo ngân sách/vị trí. RESTAURANTS: ăn uống theo sở thích/giá. TRANSPORTATION: khoảng cách, thời gian, chi phí. WEATHER: phương án trong nhà/ngoài trời. REVIEWS: đánh giá cho xếp hạng. DATA_SOURCES: nguồn gốc, thời điểm cập nhật.

### 4. Data Quality Assessment

| Tiêu chí | Câu hỏi | Ví dụ lỗi |
| --- | --- | --- |
| Completeness | Đầy đủ không? | Thiếu giá, giờ |
| Accuracy | Chính xác không? | Sai tọa độ |
| Freshness | Cập nhật không? | Khách sạn đóng cửa |
| Consistency | Nguồn thống nhất không? | Khác địa chỉ |
| Availability | Truy cập ổn định không? | API lỗi/hết quota |

Thang 1–5: 1 rất kém; 2 kém; 3 trung bình; 4 tốt; 5 rất tốt.

| Nguồn | Completeness | Accuracy | Freshness | Consistency | Availability |
| --- | --- | --- | --- | --- | --- |
| OpenStreetMap | 3 | 4 | 3 | 4 | 4 |
| Google Places | 4 | 4 | 4 | 4 | 4 |
| Wikidata | 3 | 4 | 3 | 4 | 4 |
| OpenWeather | 4 | 4 | 5 | 4 | 4 |

Lưu ý: Điểm trên chỉ minh họa, không phải kiểm định thực tế. Khi nộp cần bằng chứng/giải thích. Công thức điểm trung bình: DQ = (C + A + F + S + V) / 5.

