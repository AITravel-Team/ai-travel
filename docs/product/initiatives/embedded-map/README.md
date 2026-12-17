# Bản đồ Explore và lịch trình

Ngày: 11/12/2026. Yêu cầu trực tiếp: “cập nhập tài liệu và triển khai chức năng map như ảnh và chức năng xem như ảnh”. Đây là phần mở rộng được duyệt để triển khai, không tự thay đổi ưu tiên hoặc trạng thái nghiệm thu của 111 AC cũ.

## Phạm vi bản nền — trước nâng cấp 1–5

FR-033 / US-029: người dùng xem địa điểm Explore hoặc lịch trình đề xuất/hiện tại trên bản đồ, chọn điểm để đọc chi tiết và xem thứ tự tham quan theo ngày. Tham khảo bố cục map + danh sách nổi của ảnh HanoiGo, giữ Ivory/Deep Teal và typography của AI Travel.

- Explore: tìm tên không dấu, lọc khu vực/danh mục, ghim từ GPS catalog, chọn ghim đồng bộ danh sách, mở POI Detail và quay lại.
- Lịch trình: mở từ đề xuất hoặc Timeline; giữ nguyên POI ID, thứ tự, ngày, giờ; chọn từng ngày hoặc tất cả ngày; đánh số điểm dừng và nối nét đứt riêng từng ngày.
- Danh sách nổi có nút thu gọn/mở rộng, chế độ danh sách thay thế, nút xem toàn tuyến. Không yêu cầu thao tác kéo hoặc quyền vị trí.
- Không tạo POI mới; không chỉnh lịch, draft, validation, confirm hoặc chuyến đã lưu. Bản nháp chưa áp dụng không bị dùng thay lịch hiện tại.
- Điểm thiếu GPS vẫn nằm trong danh sách, không đặt ghim giả hoặc nối qua điểm thiếu. Catalog lỗi có retry; không có chuyến có hướng dẫn mở/tạo chuyến. Nền bản đồ lỗi không làm mất danh sách.
- Bản nền chỉ nối minh họa; chưa có routing/ETA. Yêu cầu nâng cấp bên dưới bổ sung tuyến thực tế và mở chỉ đường ngoài. Không thêm Metro, vệ tinh, định vị hoặc dẫn đường từng chặng trong app.

## Tiêu chí nghiệm thu bổ sung

| ID | Given / When / Then |
| --- | --- |
| AC-MAP-001 | Có catalog / mở Explore map / chỉ đặt ghim GPS hợp lệ đúng ID; không sửa dữ liệu gốc. |
| AC-MAP-002 | Có POI / lọc tên, khu vực, danh mục / ghim và danh sách cùng tập; rỗng có xóa bộ lọc. |
| AC-MAP-003 | Có ghim và danh sách / chọn một điểm / điểm được chọn đồng bộ, mở đúng POI Detail và quay lại được. |
| AC-MAP-004 | Có đề xuất hoặc lịch hiện tại / mở map / đúng nguồn lịch, ngày, thứ tự và giờ; không tự nhận hoặc lưu lịch. |
| AC-MAP-005 | Có nhiều ngày / chọn ngày hoặc tất cả / ghim và đường nối cập nhật, không nối xuyên ngày. |
| AC-MAP-006 | Một điểm thiếu/sai GPS / xem map / giữ trong danh sách, không có ghim giả, không nối qua điểm thiếu. |
| AC-MAP-007 | Không có chuyến hoặc catalog lỗi / mở map / thông báo và CTA phù hợp, retry không xóa chuyến. |
| AC-MAP-008 | CDN hoặc tile lỗi / xem map / thông báo lỗi và retry, danh sách vẫn dùng được. |
| AC-MAP-009 | Màn hình mobile hoặc dùng trợ năng / mở/thu danh sách / có nút có tên, vùng chạm tối thiểu 48, danh sách thay map; kiểm chứng native riêng. |
| AC-MAP-010 | Có draft hoặc lịch đã lưu / chỉ xem map / không mutate generation, validation, draft, confirm hoặc storage. |
| AC-MAP-011 | Bản đồ hiển thị / pan, zoom, mở danh sách / copyright OpenStreetMap luôn hiển thị, không download offline hàng loạt. |

## Kiến trúc và nhà cung cấp của bản nền

Expo Router `/map`; `mapModel.ts` chuyển catalog/lịch thành view model chỉ đọc; `MapScreen.tsx` dùng component/theme hiện có. Leaflet 1.9.4 (BSD-2-Clause) trong iframe web và react-native-webview 14.0.1 trên native. Chưa thay API hoặc database/schema.

Tile HTTPS OpenStreetMap chuẩn, attribution ở góc trên, HTTP cache mặc định; không prefetch/offline tải hàng loạt. Native gửi User-Agent AITravel cùng URL dự án, web gửi Referer. Dịch vụ cộng đồng best-effort, không SLA. Khi phát hành lớn cần đánh giá nhà cung cấp phù hợp, không tự kích hoạt trả phí.

Mở map làm trình duyệt/WebView gửi yêu cầu mạng tới unpkg (Leaflet) và máy chủ tile OSM, bao gồm địa chỉ IP và vùng bản đồ đang xem. Không yêu cầu vị trí thiết bị, không gửi ngân sách, câu chuyện hay lịch trình tới API routing. Ảnh dùng registry hiện có, không nâng trạng thái bản quyền.

Nguồn kỹ thuật: [Expo WebView](https://docs.expo.dev/versions/latest/sdk/webview/), [OSM Tile Usage Policy](https://operations.osmfoundation.org/policies/tiles/), [Leaflet](https://leafletjs.com/).

Kiểm thử và trạng thái thực tế: [báo cáo map](../../../../tests/qa/week4/map-experience/README.md). Chưa coi implementation là release acceptance.

## Yêu cầu nâng cấp 1–5 — 11/12/2026

Người dùng giao “cập nhập tài liệu hoàn thiện 1-5”. [Đặc tả 1–5](upgrade-1-5.md) và [AC-MAP-012–031](acceptance-criteria.md) là hướng yêu cầu hiện hành, thay phần loại routing khỏi phạm vi ở bản nền. Cho phép hoàn thiện specification không tương đương implementation hoặc nghiệm thu release. AC nền001–011 và evidence cũ vẫn giữ lịch sử; không tự nâng Must hoặc đổi guard Planner.

## Mục6 — vị trí hiện tại

Người dùng đã giao bổ sung [FR-033.6 / AC-MAP-032–041](current-location.md): định vị foreground chỉ khi bấm, không theo dõi nền. Phạm vi này thay phần không định vị của bản nền; giữ các giới hạn Planner/routing còn lại.

## Lớp tiện ích hỗ trợ

[FR-033.7](utilities.md) nhậpGeoJSON người dùng: cơ sở y tế,công an,nhà thuốc riêng,không đưavào Planner.
