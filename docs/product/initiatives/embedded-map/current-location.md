# Mục6 — Vị trí hiện tại

Ngày11/12/2026. Người dùng giao cập nhật tài liệu và triển khai mục6: vị trí hiện tại, xin quyền khi người dùng bấm. Trace FR-033.6 / US-029. Phần này bổ sung phạm vi đã loại GPS live ở Map1–5; không cấp quyền theo dõi liên tục hoặc nền.

## Hành vi

- Có nút Vị trí của tôi, giải thích trước khi bấm rằng chỉ dùng vị trí khi yêu cầu, vị trí gần đúng đủ dùng. Không tự hỏi quyền hoặc đọc GPS khi mở Map/Explore/Planner.
- Native chỉ xin quyền foreground When In Use. Android chấp nhận vị trí gần đúng; iOS mặc định reduced accuracy. Không xin Always, background, motion hoặc foreground tracking service.
- Web dùng geolocation của trang trong secure context HTTPS/localhost; không xin quyền trong iframe/WebView. Native dùng expo-location theo Expo SDK58, WebView geolocation vẫn tắt.
- Mỗi lần bấm đọc một fix: native ưu tiên bản ghi hệ điều hành không quá30giây, sai số không quá5km nếu có, nếu không thì yêu cầu fix mới; luôn hiển thị thời điểm/sai số. Không watch hoặc timer cập nhật liên tục. Hiển thị dấu riêng của người dùng, vòng sai số nếu có, thời điểm và sai số được hệ điều hành cung cấp. Không dựng tọa độ/sai số khi thiếu.
- Lấy vị trí thành công đưa map tới vị trí đó; sau khi pan/zoom không tự kéo về. Bấm lại để lấy mới. Không đổi bộ lọc, tự thêm POI, tối ưu/chỉnh lịch hoặc dùng vị trí làm điểm xuất phát routing.
- Có trạng thái kiểm tra quyền, lấy GPS, từ chối, dịch vụ vị trí tắt, timeout và không hỗ trợ. Chờ GPS tối đa15giây ở controller (web tối đa12giây); không áp trần15giây lên thời gian người dùng quyết định hộp quyền.
- Từ chối quyền vẫn dùng map/danh sách. Nếu được hỏi lại thì bấm lại; blocked native có Mở cài đặt vị trí; web hướng dẫn kiểm tra quyền trang. Android GPS tắt mở Location Source Settings; không tự bật GPS hoặc tự gọi lại khi quay về.
- Có Hủy khi đang chờ và Xóa vị trí sau khi lấy. Kết quả đến sau hủy, rời Map hoặc app chuyển nền bị bỏ. Vị trí tạm bị xóa khi rời Map/chuyển nền, không tự lấy lại khi trở về.

## Quyền riêng tư và giới hạn

Không ghi tọa độ vào POI, lịch, database, storage, analytics/log hoặc gửi lên AI/Planner/routing. Giữ RAM trong phiên Map. Khi map chuyển đến vùng vị trí, máy chủ tile có thể suy ra vùng đang xem từ các ô bản đồ; đã thêm disclosure trong Privacy. Hệ điều hành/trình duyệt quản lý dịch vụ định vị riêng theo quyền của người dùng.

Ngoài Đà Nẵng–Hội An vẫn hiển thị đúng vị trí trả về, không ép về vùng catalog. Fix không hợp lệ, quá cũ hoặc ngoài khả năng vẽ Web Mercator thì báo lỗi, không tạo vị trí giả. Đây là ảnh chụp vị trí theo thời điểm, không phải theo dõi di chuyển hay turn-by-turn. Không thay routing1–5 hoặc xử lý chặng thiếu thành0.

## Acceptance Criteria — Given/When/Then

| ID | Given | When | Then |
| --- | --- | --- | --- |
| AC-MAP-032 | Map vừa mở | Chưa bấm Vị trí của tôi | Không xin quyền, không đọc GPS; có giải thích và nút có tên/vùng chạm48dp. |
| AC-MAP-033 | Có quyền và fix hợp lệ | Bấm lấy vị trí | Hiển thị dấu người dùng, vòng sai số khi có, thời điểm/sai số đúng dữ liệu; map tới vị trí. |
| AC-MAP-034 | Quyền bị từ chối | Bấm lấy vị trí | Thông báo từ chối, không tạo marker giả; tìm/lọc/chi tiết vẫn dùng được. |
| AC-MAP-035 | Quyền bị chặn không hỏi lại | Người dùng muốn cấp lại | Native mở Settings, web có hướng dẫn quyền trang; quay về không tự đọc GPS, chỉ thử lại sau lần bấm mới. |
| AC-MAP-036 | Dịch vụ vị trí thiết bị tắt | Bấm lấy vị trí | Có lý do và đường đến cài đặt, không tự bật hoặc mặc định tọa độ. |
| AC-MAP-037 | GPS không phản hồi hoặc lỗi | Chờ quá giới hạn | Kết thúc loading, có thông báo thử lại; không ảnh hưởng lịch hoặc danh sách. |
| AC-MAP-038 | Đang chờ quyền/GPS | Hủy, rời Map hoặc app sang nền | Không nhận fix đến muộn; xóa vị trí tạm, không tự đọc lại khi quay về. |
| AC-MAP-039 | Định vị đã được dùng | Kiểm tra cấu hình và dữ liệu gửi/lưu | Chỉ quyền foreground; không Always/background/motion; không ghi/gửi fix sang POI/storage/AI/routing. Tile viewport được giải thích trong Privacy. |
| AC-MAP-040 | Web insecure hoặc không hỗ trợ geolocation | Bấm lấy vị trí | Thông báo phù hợp, không crash; map/danh sách vẫn hoạt động. |
| AC-MAP-041 | Đã hiện vị trí | Pan map, bấm lấy lại hoặc Xóa vị trí | Không tự recenter/cập nhật sau pan; lấy lại chỉ một fix theo chính sách freshness trên; Xóa gỡ dấu/vòng sai số. |

Nguồn kỹ thuật: [Expo Location SDK58](https://docs.expo.dev/versions/latest/sdk/location/). Cấu hình plugin cần native build mới để áp dụng vào APK/iOS; Expo Go dùng quyền/container của Expo Go. Không tự coi Expo Go PASS là standalone/iOS PASS.

[Kết quả triển khai](../../../../tests/qa/week4/map-experience/current-location/README.md); không tự nghiệm thu release hoặc nâng dữ liệu estimated thành verified.
