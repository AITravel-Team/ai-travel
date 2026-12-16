# Map — lớp tiện ích từ GeoJSON người dùng

Nguồn ủy quyền: người dùng cung cấp `export (1).geojson` và yêu cầu đọc vị trí công an/bệnh viện/hiệu thuốc, cập nhật vào app. Trace FR-033.7 / US-029; lớp hỗ trợ độc lập, không đổi catalog du lịch hoặc Planner.

## Dữ liệu nhập

File Overpass Turbo, timestamp nguồn2026-12-11T16:34:58Z, copyright OpenStreetMap/ODbL.189 Point:51hospital,22police,116pharmacy. Giữ nguyên [source.geojson](../../../../data/map-utilities/source.geojson), OSMID, tọa độ, metadata nguồn và hash trong [import-report](../../../../data/map-utilities/import-report.json).

Hiển thị186 bản ghi:49 cơ sở y tế,21 công an,116 nhà thuốc. Giữ3 bản ghi trong source/review, không hiển thị: `way/565275132` tênBãiĐậuXe nhưng amenityhospital;2bản ghi tênLangCo(LăngCô) ngoài vùngĐàNẵng–HộiAn. Không đổi category hoặc tự tạo tên để hợp thức hóa.

56 điểm không có tên dùng nhãn mô tả “Cơ sở y tế/Công an/Nhà thuốc · chưa có tên”, không là tên riêng mới.55 tọa độ là center của way, ghi rõ chưa xác minh cổng vào. Không khẳng định các điểm còn lại đã được xác minh phạm vi/địa chỉ/thực địa. Một số hospital thực chất là trạm y tế/phòng khám, nên tab dùng nhãn rộng Cơ sở y tế và giữ tên gốc.

Không có OSMID trùng. Có78cặp ứng viên rà soát theo tên chuẩn hóa hoặc khoảng cách<30m; nhiều tên công an giống nhau có thể là cơ sở khác. Chưa kết luận trùng thực địa, không tự merge theo tên. Bản xuất không chứng minh thông tin đang còn hoạt động.

## Hiển thị

- Tab Tiện ích riêng trên Map, không bật chồng hàng trăm ghim lên itinerary. Lọc Tất cả/Cơ sở y tế/Công an/Nhà thuốc và tìm không dấu.
- Ghim/ký hiệuYT/CA/NT, gom cụm ở mức zoom nhỏ, danh sách tương đương có thể đọc không dùng map.
- Chọn điểm mở thẻ: tên, loại, địa chỉ, điện thoại và opening_hours nguyên văn nếu có. Không tự diễn giải chuỗiOSM thành đang mở/đóng khi chưa có parser/thông tin ngoại lệ.
- Thiếu địa chỉ/giờ/phone ghi thiếu, không mặc định24/7. Không coi mọi hospital có cấp cứu; emergencyyes/no chỉ ghi theo nguồn và vẫn cần liên hệ xác nhận. Không thêm giá/giờ/ảnh giả.
- Nút Chỉ đường tới tiện ích dùng GPS và nguồnOSM theoID. Không mở bài viết du lịch hoặc CTAthêm lịch. Nguồn/license giữ nguyên, mọi bản ghi là unverified.
- Dữ liệu tiện ích bundled local, dùng được khi catalogAPI lỗi; nền bản đồ/chỉ đường vẫn cần mạng. Không tính khoảng cách gần bạn khi chưa có vị trí hoặc chưa triển khai phép đo tương ứng.

## Import và giới hạn

`node apps/mobile/scripts/import-map-utilities.mjs "<source.geojson>"` xác minh cấu trúc, nhóm,ID,GPS, reject trùngID/geometry sai; xuất deterministically, chạy lại không tăng bản ghi. Artifact `utilityData.json` chỉ được Map đọc. Không thay71catalog/eligiblePlanner, không gửi tiện ích vào Gemini, không seedMySQL/API/schema hoặc sửa source tải xuống.

## Tiêu chí bổ sung

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-MAP-042 | File189features | Import | Toàn bộfeatures được đối chiếu,186 hiển thị/3review; giữsource/ODbL/ID/GPS, không tạoPOI tourism. |
| AC-MAP-043 | TabTiện ích | Tìm/lọc nhóm | Danh sách/ghim đồng bộ đúng tập; không kết quả có xóa bộ lọc. |
| AC-MAP-044 | Có điểm tiện ích | Chọn/mở chỉ đường | Thẻ đúng ID/GPS và nguồn; không mởnhầmarticle/Planner. |
| AC-MAP-045 | Điểm thiếu tên/phone/giờ hoặc nghi vấn | Import/hiển thị | Không bịa tên/24h/cấp cứu; phân biệtcenter, unverified, quarantine rõ. |
| AC-MAP-046 | Cùngsource | Chạyimport lần nữa | ID và output ổn định;không duplicate,không mutatefile gốc. |
| AC-MAP-047 | CatalogAPI lỗi | MởTiện ích | Datasetlocal vẫn lọc/chọn được; không biến thànhmocktourism hay sửa lịch. |

[Evidence](../../../../tests/qa/week4/map-experience/utilities/README.md). Không tự nghiệm thu GPSvật lý/native/TalkBack/release từ unit/webPASS.
