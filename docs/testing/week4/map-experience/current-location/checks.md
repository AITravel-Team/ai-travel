# Bản ghi kiểm chứng chọn lọc

Bản ghi này thay các liên kết tới raw log cục bộ bị `.gitignore` loại bỏ. Không chứa `.env`, key, output model đầy đủ hoặc dữ liệu vị trí thật. Phạm vi, kết quả và giới hạn từng đợt được ghi tại [README](README.md); screenshots được giữ để review.

| Đợt | Kết quả ghi nhận |
| --- | --- |
| Map nền | Mobile265/265; web71POI, map/list, empty/error; Android Explore smoke |
| Nâng cấp1–5 | Mobile277/277; web live car/foot, panel drag; Android chỉ đường và font200% smoke |
| Vị trí | Mobile288/288; browser mock GPS0lần trước bấm/1lần sau bấm,marker1/circle1,clear0; Android approximate GPS mô phỏng sai số2000m |
| Lỗi chặng/Android E2E | Mobile292/292; browser lỗi mô phỏng NoRoute/retry chỉ1request; native tạo proposal dự phòng→Map/ngày2→Detail/GoogleMaps→trở lại giữ ngày/POI; walkinglive1,1km/14phút |
| Tiện ích | Mobile299/299; GeoJSON189→186visible/3review; 49y tế/21côngan/116nhàthuốc; browser71tourismgiữnguyên,0Planner/routingcalls,0pageerrors |
| Icon | Typecheck/14test liên quan;3markerdataURI khớp bytePNG128px người dùng cung cấp |

Không coi kết quả cũ là lần chạy mới của toàn bộ release. Raw log vẫn nằm local, không đưa vào PR. Kiểm tra cuối được ghi ở báo cáo pre-push cấp Map.
