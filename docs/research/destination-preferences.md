---
status: reference
note: "nội dung đề xuất không phải yêu cầu đã duyệt; khi mâu thuẫn ưu tiên decision-log.md"
---

# Điểm đến và sở thích

Trạng thái: nghiên cứu và đề xuất, chưa mặc định được phê duyệt.

Nguồn chuyển đổi: bản biên tập ngày 14/11/2026; chuyển sang Markdown ngày 17/11/2026.

[Chỉ mục nghiên cứu](README.md)

## 07  DESTINATION & PREFERENCE RESEARCH

### 7.1. Destination Taxonomy

#### 7.1.1. Tổng quan

Destination Taxonomy là hệ thống phân loại địa điểm du lịch dựa trên đặc điểm, cảnh quan và hoạt động trải nghiệm. Việc xây dựng taxonomy giúp chuẩn hóa dữ liệu địa điểm, hỗ trợ người dùng tìm kiếm và giúp AI xác định những điểm đến phù hợp với sở thích cá nhân.

Trong phạm vi dự án, địa điểm du lịch được chia thành 10 nhóm chính.

#### 7.1.2. Các nhóm phân loại địa điểm

| Category | Mô tả | Ví dụ tại Việt Nam |
| --- | --- | --- |
| Nature | Địa điểm thiên nhiên, rừng, hồ, thác. | Tràng An, Cúc Phương |
| Beach | Bãi biển, đảo và hoạt động ven biển. | Mỹ Khê, Phú Quốc |
| Mountain | Núi, cao nguyên và vùng đồi. | Sa Pa, Đà Lạt |
| Culture | Di tích lịch sử, kiến trúc và văn hóa. | Hội An, Cố đô Huế |
| Food | Địa điểm nổi bật về ẩm thực. | Chợ Cồn, Chợ Bến Thành |
| Nightlife | Khu vui chơi và giải trí về đêm. | Phố Bùi Viện |
| Shopping | Chợ và trung tâm mua sắm. | Chợ Đồng Xuân |
| Photography | Địa điểm phù hợp chụp ảnh, check-in. | Cầu Vàng |
| Family | Địa điểm phù hợp cho gia đình. | VinWonders Phú Quốc |
| Adventure | Hoạt động khám phá và mạo hiểm. | Fansipan, Sơn Đoòng |

Một địa điểm có thể thuộc nhiều category khác nhau. Ví dụ, Đà Lạt có thể thuộc Nature, Mountain và Photography vì sở hữu cảnh quan thiên nhiên, địa hình cao nguyên và nhiều địa điểm chụp ảnh.

### 7.2. Preference Framework

#### 7.2.1. Khái niệm

Preference Framework là mô hình biểu diễn sở thích và nhu cầu du lịch của người dùng thông qua Tags và Attributes. Mô hình này giúp hệ thống hiểu người dùng muốn đi đâu, thích hoạt động gì và có những giới hạn nào về ngân sách hoặc thời gian.

#### 7.2.2. Cách biểu diễn sở thích

Sở thích người dùng được chia thành hai thành phần chính:

- Tags: Các nhãn thể hiện sở thích, loại địa điểm hoặc hoạt động mà người dùng quan tâm.

- Attributes: Các thuộc tính có cấu trúc dùng để lưu thông tin cụ thể về nhu cầu du lịch.

| Nhóm thuộc tính | Ví dụ |
| --- | --- |
| Destination Type | Beach, Mountain, Nature |
| Activities | Swimming, Trekking, Camping |
| Budget | Low, Medium, High |
| Travel Style | Relaxing, Adventure, Exploring |
| Travel Group | Solo, Couple, Friends, Family |
| Duration | 1 day, 2–3 days, 4–7 days |
| Transportation | Motorbike, Car, Bus, Airplane |

#### 7.2.3. Ví dụ biểu diễn sở thích người dùng

Một người dùng thích du lịch biển, có ngân sách trung bình và thường đi cùng bạn bè có thể được biểu diễn như sau:

| Attribute | Value |
| --- | --- |
| Destination Type | Beach, Nature |
| Activities | Swimming, Photography |
| Budget | Medium |
| Travel Style | Relaxing, Exploring |
| Travel Group | Friends |
| Duration | 2–3 days |
| Transportation | Motorbike |

Hệ thống có thể thu thập những thông tin này từ lựa chọn trực tiếp của người dùng, lịch sử tìm kiếm và các địa điểm đã lưu. Qua đó, AI có cơ sở để cá nhân hóa kết quả đề xuất.

### 7.3. Recommendation Criteria

#### 7.3.1. Các tiêu chí đánh giá

Recommendation Criteria là tập hợp các tiêu chí được sử dụng để đánh giá mức độ phù hợp giữa địa điểm du lịch và nhu cầu của người dùng.

| Criteria | Nội dung đánh giá | Mục đích |
| --- | --- | --- |
| Budget | Chi phí dự kiến của chuyến đi. | Đề xuất địa điểm phù hợp khả năng chi trả. |
| Distance | Khoảng cách từ vị trí xuất phát. | Ưu tiên địa điểm thuận tiện di chuyển. |
| Crowd | Mức độ đông đúc của địa điểm. | Phù hợp với người thích yên tĩnh hoặc sôi động. |
| Weather | Thời tiết và mùa du lịch. | Lựa chọn thời điểm tham quan phù hợp. |
| Age | Độ tuổi của người tham gia. | Đề xuất hoạt động phù hợp từng nhóm tuổi. |
| Travel Style | Phong cách du lịch mong muốn. | Phù hợp với nhu cầu nghỉ dưỡng, khám phá hoặc mạo hiểm. |

#### 7.3.2. Phương pháp đánh giá đề xuất

Hệ thống có thể sử dụng phương pháp tính điểm để xếp hạng các địa điểm dựa trên mức độ phù hợp của từng tiêu chí.

Score = tổng các tích wi × Ci, với i từ 1 đến n.

Trong đó, Ci là điểm phù hợp của từng tiêu chí và wi là trọng số tương ứng. Các trọng số có thể thay đổi tùy theo mức độ ưu tiên của người dùng.

Ví dụ, người có ngân sách hạn chế sẽ ưu tiên Budget, trong khi người muốn du lịch cuối tuần có thể quan tâm nhiều hơn đến Distance.

### 7.4. Sample Destination Dataset

#### 7.4.1. Cấu trúc metadata

Metadata là tập hợp thông tin mô tả đặc điểm của từng địa điểm. Mỗi địa điểm cần được lưu trữ theo cấu trúc thống nhất để hỗ trợ tìm kiếm, lọc và đề xuất.

| Field | Mô tả |
| --- | --- |
| destination_id | Mã định danh địa điểm. |
| name | Tên địa điểm. |
| location | Tỉnh/thành phố. |
| category | Nhóm phân loại địa điểm. |
| tags | Các tag mô tả đặc điểm và hoạt động. |
| budget_level | Mức ngân sách tham khảo. |
| suitable_season | Mùa hoặc thời điểm phù hợp. |
| travel_style | Phong cách du lịch phù hợp. |

#### 7.4.2. Sample Dataset – 15 địa điểm Việt Nam

| ID | Địa điểm | Location | Category | Tags | Budget |
| --- | --- | --- | --- | --- | --- |
| POI-01 | Bà Nà Hills | Đà Nẵng | Nature, Family | Mountain, Cable Car, Sightseeing | High |
| POI-02 | Biển Mỹ Khê | Đà Nẵng | Beach, Photography | Swimming, Relaxing, Seafood | Medium |
| POI-03 | Phố cổ Hội An | Quảng Nam | Culture, Food | Ancient Town, Lantern, Local Food | Medium |
| POI-04 | Cố đô Huế | Huế | Culture | History, Heritage, Architecture | Medium |
| POI-05 | Sa Pa | Lào Cai | Mountain, Nature | Trekking, Cloud Hunting, Landscape | Medium |
| POI-06 | Vịnh Hạ Long | Quảng Ninh | Nature, Adventure | Island, Kayaking, Cruise | High |
| POI-07 | Tràng An | Ninh Bình | Nature, Culture | Boat Trip, Cave, Landscape | Medium |
| POI-08 | Đà Lạt | Lâm Đồng | Mountain, Photography | Flower, Pine Forest, Camping | Medium |
| POI-09 | Phú Quốc | Kiên Giang | Beach, Family | Island, Snorkeling, Resort | High |
| POI-10 | Nha Trang | Khánh Hòa | Beach, Food | Swimming, Diving, Seafood | Medium |
| POI-11 | Fansipan | Lào Cai | Mountain, Adventure | Hiking, Climbing, Cloud Hunting | High |
| POI-12 | Chợ Bến Thành | TP. HCM | Shopping, Food | Local Market, Souvenir, Street Food | Low |
| POI-13 | Chợ Cồn | Đà Nẵng | Food, Shopping | Local Food, Street Food, Shopping | Low |
| POI-14 | Phố Bùi Viện | TP. HCM | Nightlife, Food | Nightlife, Entertainment, Street Food | Medium |
| POI-15 | Vườn quốc gia Cúc Phương | Ninh Bình | Nature, Adventure | Forest, Wildlife, Trekking | Medium |

#### 7.4.3. Metadata bổ sung

Để dữ liệu có thể sử dụng cho hệ thống recommendation, mỗi địa điểm cần có thêm thông tin về mùa phù hợp và phong cách du lịch.

| ID | Suitable Season | Travel Style |
| --- | --- | --- |
| POI-01 | All year | Exploring, Family |
| POI-02 | March – September | Relaxing, Photography |
| POI-03 | February – April | Culture, Exploring |
| POI-04 | February – April | Culture, Exploring |
| POI-05 | March – May, September – November | Adventure, Exploring |
| POI-06 | October – April | Relaxing, Exploring |
| POI-07 | January – March | Nature, Culture |
| POI-08 | November – March | Relaxing, Photography |
| POI-09 | November – April | Relaxing, Adventure |
| POI-10 | January – August | Relaxing, Adventure |
| POI-11 | October – April | Adventure, Exploring |
| POI-12 | All year | Shopping, Food |
| POI-13 | All year | Food, Exploring |
| POI-14 | All year | Nightlife, Entertainment |
| POI-15 | November – April | Nature, Adventure |

### 7.5. Application to AI Recommendation

#### 7.5.1. Quy trình đề xuất

Hệ thống sử dụng dữ liệu sở thích và metadata địa điểm để tạo danh sách đề xuất theo các bước:

- Collect Preferences: Thu thập sở thích, ngân sách, thời gian và phong cách du lịch.

- Preference Analysis: Chuyển thông tin thành Tags và Attributes.

- Destination Filtering: Lọc địa điểm theo category và tags.

- Criteria Evaluation: Đánh giá ngân sách, khoảng cách, thời tiết, mật độ khách và độ tuổi.

- Recommendation: Xếp hạng và hiển thị những địa điểm phù hợp nhất.

#### 7.5.2. Ví dụ minh họa

Người dùng lựa chọn du lịch biển, thích chụp ảnh, có ngân sách trung bình và đi cùng bạn bè. Hệ thống sẽ tìm những địa điểm có các tag tương ứng như:  Beach, Photography và Medium Budget.

Các địa điểm như Mỹ Khê hoặc Nha Trang có thể được đưa vào danh sách đề xuất. Sau đó, hệ thống tiếp tục đánh giá khoảng cách và thời tiết để xác định kết quả phù hợp hơn.

### 7.6. Conclusion and References

Destination & Preference Research xây dựng cơ sở dữ liệu địa điểm và mô hình sở thích người dùng cho hệ thống AI Travel Recommendation.

Thông qua Destination Taxonomy, Preference Framework và Recommendation Criteria, hệ thống có thể phân loại địa điểm, hiểu nhu cầu cá nhân và đánh giá mức độ phù hợp của từng điểm đến.

Bộ Sample Dataset gồm 15 địa điểm tại Việt Nam cung cấp dữ liệu mẫu để phát triển chức năng tìm kiếm và đề xuất du lịch cá nhân hóa.

