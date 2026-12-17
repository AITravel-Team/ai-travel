# GeoJSON tiện ích — kiểm chứng local

[Phạm vi và AC-MAP-042–047](../../../../../docs/product/initiatives/embedded-map/utilities.md). Nhánh `feat/map-discovery-itinerary`, bản chạy riêng `D:/ai-travel-map-preview`; chưa commit/push.

## Dữ liệu

| Nhóm | Trong file nguồn | Hiển thị trên Map |
| --- | ---: | ---: |
| Cơ sở y tế (tag hospital) | 51 | 49 |
| Công an | 22 | 21 |
| Nhà thuốc | 116 | 116 |
| Tổng | 189 | 186 |

Ba bản ghi tạm không hiển thị: Bãi Đậu Xe bị gắn hospital và hai bản ghi tên Lang Co. Chúng vẫn có trong raw source và báo cáo review. Có56 điểm thiếu tên và55 tọa độ tâm khuôn viên. Không có OSM ID trùng;78 cặp cùng tên chuẩn hóa hoặc gần dưới30m chỉ là ứng viên rà soát, chưa kết luận trùng thực địa.

[Source và import report](../../../../../data/map-utilities/import-report.json) giữ timestamp, SHA256 và ODbL. File Downloads gốc không đổi. Import nhiều lần cho cùng output, không tăng ID.

## Kiểm thử

- Mobile TypeScript: PASS. Bộ `test:week4`: **299/299 PASS**, gồm7 bài mới kiểm count/ID/GPS/source, unknown, quarantine, lặp import, dữ liệu sai và lọc. [Log](checks.md).
- Edge390×844: Tiện ích186, Nhà thuốc116, Cơ sở y tế49; tìm “quan y17” ra Bệnh viện Quân y17, mở thẻ/nguồn và chỉ đường đến đúng16.0542165,108.2073008.
- Không có kết quả tìm kiếm có nút xóa bộ lọc. Quay về Địa điểm vẫn71 POI. Không có request Planner hoặc routing trong thao tác tiện ích; không pageerror. [Log](checks.md).
- Không thay API/domain/catalog/eligible Planner, không import database. Dataset bundled chỉ được Map đọc.

![Bản đồ nhà thuốc](pharmacy-map.png)
![Thông tin cơ sở y tế](hospital-card.png)

UI skill validators:0error,9warning,3suggestion; [log](checks.md). Không thay thế kiểm thử trợ năng thực tế.

## Giới hạn

Chưa kiểm riêng native/TalkBack/standalone cho lớp tiện ích. Tag hospital không bảo đảm là bệnh viện có cấp cứu24h: có trạm y tế/phòng khám, nên UI dùng Cơ sở y tế. Điện thoại, giờ và địa chỉ chưa được xác minh độ mới. Không tự mặc định24/7, miễn phí, cấp cứu hoặc cổng vào. Ngoài ba bản ghi quarantine, phạm vi thực địa từng điểm chưa được xác minh; không tự merge cơ sở cùng tên.

Không gọi Google Maps API hay scrape; chỉ mở URL chỉ đường ngoài. Không coi unit/web PASS là release acceptance.

Chạy lại: `node apps/mobile/scripts/import-map-utilities.mjs "C:/Users/ADMIN/Downloads/export (1).geojson"`.

## Icon người dùng cung cấp — 12/12/2026

Đã dùng nguyên ba PNG: dấu thập→cơ sở y tế, khiên→công an, viên thuốc→nhà thuốc. Marker và icon danh sách dùng cùng asset; WebView dùng data URI của đúng byte PNG, không phụ thuộc file hoặc URL mạng. Ghim neo ở đầu mũi dưới, vùng chạm48px; gom cụm số lượng vẫn giữ ở mức zoom nhỏ. Không đổi dataset/Planner.

Typecheck PASS,14 test liên quan Map/utility PASS. Browser390×844 kiểm ba marker: cả ba ảnh tải128px và data URI khớp byte ảnh gốc; không pageerror. Chưa kiểm lại native cho riêng đổi icon.

![Icon trên Map](custom-icons.png)
