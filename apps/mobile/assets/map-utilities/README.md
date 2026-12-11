# Map utility icons

Ba PNG do người dùng cung cấp và yêu cầu gắn vào Map ngày12/12/2026:
- hospital.png: ghim đỏ, dấu thập trắng → cơ sở y tế.
- police.png: ghim đỏ, khiên/ngôi sao → công an.
- pharmacy.png: ghim xanh, viên thuốc → nhà thuốc.

Giữ nguyên byte ảnh gốc. RN dùng require local; utilityIconData.ts là data URI của cùng byte PNG để WebView native không phụ thuộc file:// hoặc mạng. Khi thay ảnh cần cập nhật cả PNG và module data URI tương ứng. Không thay đổi classification, GPS, licensing/verification của dữ liệu POI. Ủy quyền dùng trong tác vụ đến từ người dùng; chưa tự xác minh quyền phát hành rộng rãi của artwork.
