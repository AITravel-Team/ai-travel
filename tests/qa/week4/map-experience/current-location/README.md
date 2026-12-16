# Map6 — vị trí hiện tại, kiểm thử11/12/2026

Nhánh `feat/map-discovery-itinerary`, local chưa commit/push. [Yêu cầu/AC-MAP-032–041](../../../../../docs/product/initiatives/embedded-map/current-location.md). Không thay dataset, API/domain contract hoặc luồng Planner/draft/confirm/storage.

## Đã triển khai

- Nút Vị trí của tôi chỉ kiểm tra/xin quyền và đọc vị trí sau lần bấm. Chấp nhận gần đúng, chỉ foreground. Có trạng thái xin quyền, lấy GPS, denied, settings, services-off, timeout/không hỗ trợ.
- Một snapshot, dấu người dùng nằm trên cụm POI, vòng sai số đúng dữ liệu, thời điểm lấy; không watch/background. Native ưu tiên OS fix <=30giây/sai số<=5km, nếu không có thì yêu cầu mới; web maximumAge0. Mọi kết quả đều qua kiểm tra tọa độ/tuổi/sai số.
- Hủy khi đang chờ, Xóa vị trí, bỏ kết quả đến muộn khi rời Map/nền. Khi xóa đưa camera về tập POI để không giữ camera ở điểm định vị. Hộp quyền native có thể tạm đổi AppState: chờ foreground khi đóng hộp, không đọc GPS nếu app thực sự ở nền.
- Không ghi GPS vào POI/chuyến/storage/log/AI/routing. WebView geolocation tắt; app lấy fix rồi gửi qua bridge local để vẽ. Tiles có thể tiết lộ vùng viewport, đã thêm Privacy.
- `expo-location58.0.22` theo bundledNativeModules của Expo58.0.26. Plugin foreground, không Always/background/motion/foreground service; iOS reduced accuracy. Xem [config đã introspect](permission-config.json).

## Kết quả

| Kiểm tra | Kết quả |
| --- | --- |
| Mobile typecheck | PASS |
| `pnpm test:week4` | **288/288 PASS**,11 test mới cho location/foreground; [log](checks.md) |
| Unit | Chỉ explicit request; denied/canAskAgain; GPS tắt; timeout; hủy/lỗi/late fix; dữ liệu sai/cũ; không đọc khi background; permission modal trở lại active |
| Web Edge390×844 | API71POI. GPS calls trước bấm=0, sau bấm=1; marker=1, accuracy circle=1. Xóa marker=0, rời/quay Map không còn fix; từ chối vẫn tìm được; không pageerror. [log](checks.md) |
| Privacy network web | Trong lần bấm định vị không có request Planner hoặc `/route/v1/`; chỉ bản đồ/ảnh/tiles theo viewport. Không dùng vị trí thật: browser test cung cấp geolocation mô phỏng16.07/108.22,accuracy120m |
| Native Android16 / Pixel_8a_QA / Expo Go | Đã quan sát hộp quyền Expo Go, chọn Approximate + Only this time; lần cuối nhận fix và hiện sai số khoảng2000m. GPS do `adb emu geo fix108.22 16.07` mô phỏng, không phải bằng chứng GPS thiết bị thật. [log](checks.md) |
| Cấu hình quyền | Introspection chỉ có Android COARSE/FINE, không BACKGROUND/foreground-location-service; iOS WhenInUse có chuỗiVI, không Always/UIBackgroundModes; reduced accuracy=true |
| Skill validators | 0error, còn cảnh báo heuristic/polish, [log](checks.md); không có lint script ESLint riêng |

![Vị trí trên web](web-location.png)
![Từ chối quyền trên web](web-denied.png)
![Vị trí gần đúng Android, GPS mô phỏng](android-location.png)

## Giới hạn

Không xác nhận GPS vật lý/iOS/standalone hoặc đầy đủ TalkBack/large-font. Expo Go dùng quyền và tên container Expo Go; plugin strings/module mới cần native build mới cho APK/iOS. TalkBack emulator đã được khôi phục sau thử nghiệm. Không coi288tests hay emulatorfix là nghiệm thu release của toàn bộ Map.

Native có thể không lấy được GPS trong15giây; giữ lỗi/thử lại, không tạo dữ liệu giả. Kết quả vị trí cũ không được tự cập nhật liên tục. Mục6 không sửa lỗi từng chặng đi bộ thiếu tuyến ở routing1–5 và không biến chặng thiếu thành0.

## File thay đổi

MapScreen; location.ts controller/foreground helper; locationProvider.ts và locationProvider.web.ts; MapCanvas native/web/types, mapDocument; Privacy; package/lockfile/app.json; mapLocation.test.mjs; tài liệu PRD/Stories/AC/RTM/Decision/Context và spec này. Không thêm API key hoặc dịch vụ trả phí, không commit/push/merge.

Vào thử: http://localhost:8085/map?mode=places → Vị trí của tôi. [Expo Location SDK58](https://docs.expo.dev/versions/latest/sdk/location/) là nguồn kỹ thuật; phiên bản lấy từ SDK đang cài, không tự nâng Expo.
