# Map 1–5 — triển khai local và kiểm thử 11/12/2026

Nhánh `feat/map-discovery-itinerary`, chưa commit/push/merge. Source ở worktree map-experience, bản chạy riêng D:/ai-travel-map-preview; API/catalog hiện có, không thêm endpoint/schema/database hoặc sửa catalog. [Yêu cầu](../../../../../docs/product/initiatives/embedded-map/upgrade-1-5.md), [AC](../../../../../docs/product/initiatives/embedded-map/acceptance-criteria.md).

## Thay đổi

1. Ngày/số thứ tự/màu thống nhất giữa ghim, tuyến, legend và danh sách; không dùng màu làm tín hiệu duy nhất.
2. Thẻ đúng ID có ảnh, tên, khu vực, giờ lịch tách giờ hoạt động/khung giờ đề xuất, giá/đơn vị/ghi chú và Chi tiết. Thiếu giá không coi miễn phí; estimated giữ nhãn. Không thay dataset.
3. Bảng kéo ba mức, nút tương đương và chế độ danh sách; chọn ghim/hàng đồng bộ. Inset cập nhật qua bridge thay vì tải lại HTML khi thu/mở; chữ lớn có header riêng và mặc định danh sách.
4. Adapter FOSSGIS/OSRM: geometry bám đường, từng chặng và tổng ngày, car/foot riêng, tối đa một retry lỗi tạm thời, timeout15giây mỗi attempt, hàng đợi tối thiểu1100ms/request trong một app. Chặn ferry, snap quá500m, geometry sai, phản hồi hủy; giữ null cho chặng thiếu. Không cache lâu dài, không sửa thời gian/validation/chi phí Planner.
5. Chỉ đường: URL cố định/encode GPS; Android/iOS thử native khi có profile phù hợp rồi universal Maps URL. Không có GPS thì không mở; không cần quyền vị trí AI Travel. Lỗi có thông báo và retry qua nút.

Catalog hook có trần chờ25giây ngay cả khi native fetch không settle khi abort; request nền vẫn bị hủy. Retry giữ nguyên lịch. Bổ sung thông tin chia sẻ tọa độ trong Privacy.

## Kiểm chứng

| Hạng mục | Kết quả / phạm vi |
| --- | --- |
| TypeScript mobile | PASS |
| `pnpm test:week4` | **277/277 PASS**, gồm12 test mới Map nâng cấp và7 test nền; [log](checks.md) |
| Unit adapter | Success,503→success,429khôngretry, fetch không phản hồi→timeout2attempts, cancellation, gap/day separation, ferry/snap/geometry rejection, request spacing, directions native→web/failure, known-zero/unknown price, detents |
| Web Edge390×844 | API thật71 POI; tìm/chọn thẻ, mở đúng Detail, quay lại giữ “linh ung”; popup chỉ đường đúng GPS; không có pageerror |
| Routing live car | Đề xuất2ngày dùng thuật toán dự phòng, không phải Gemini. Ngày1 khoảng27km/30phút; ngày2 khoảng1,1km/3phút. Hai geometry đường liền ngày1, từng chặng có số liệu. Đây là kết quả provider lúc test, không cam kết thời lượng thực tế. [log](checks.md) |
| Routing live foot | Một probe2điểm Đà Nẵng HTTP200/Ok,1719,5m, step modewalking. Car cùng2điểm2133,3m/78tọađộ geometry. Không dùng API trả phí/key |
| Bảng kéo web | Kéo lên đổi vị trí220,5px; token trong iframe vẫn giữ khi thu/mở, chứng minh không tạo lại document; không pageerror |
| Catalog lỗi/retry | Giữ request mạng để kiểm tra: xuất hiện retry sau khoảng20,9giây (timeout transport20giây); gỡ chặn và thử lại phục hồi71POI. [log](checks.md) |
| Android Expo Go / Pixel_8a_QA, Android16 | Sau khởi động đã tải71POI; chọn Phố cổ Hội An, mở rộng thẻ và Chỉ đường mở thật `com.google.android.apps.maps/...MapsActivity`. [log](checks.md) |
| Android font200% | Đã render Map ở chế độ danh sách, header/nút/ngày/POI đọc được, nav wrap; [ảnh](android-font200.png). Đã trả font1.0 và TalkBack như trước |
| Skill validators | 0error,10warning,3suggestion. [Log](checks.md). Heuristic tính service routing như UI thiếu state; trạng thái nằm ở MapScreen. Fixed height144 là ảnh;100%là canvas;2pxlà border. Không có ESLint task riêng; không gọi đó là lint PASS |

## Ảnh quan sát

![Thẻ POI web](web-poi-card.png)
![Tuyến đường thực tế web](web-road-route.png)
![Bảng kéo mở rộng](web-sheet-drag.png)
![POI Android](android-poi-card.png)

## Provider và giới hạn phát hành

Nguồn chính thức đã đọc: [FOSSGIS service/about](https://routing.openstreetmap.de/about.html), [OSRM API](https://project-osrm.org/docs/v5.24.0/api/), [Google Maps URLs](https://developers.google.com/maps/documentation/urls/get-started). About công bố profile car/bike/foot toàn cầu, giới hạn1request/giây, attribution/fix map và không tải nặng; request được ghi log. Full terms trên FOSSGIS gặp Anubis và không vượt bảo vệ.

Do giới hạn dịch vụ cộng đồng và chưa xác minh điều kiện thương mại/deployment-wide rate limit, routing **chỉ bật khi `__DEV__` và `EXPO_PUBLIC_MAP_ROUTING_ENABLED=true`**, flag đã bật trong preview local. Bản production không tự gọi public server; cần chọn/self-host/provider và review điều khoản/quota trước phát hành. Không có API key/billing hoặc đăng ký dịch vụ. Xe máy chưa được provider này hỗ trợ; UI yêu cầu chọn Ô tô/Đi bộ để xem tuyến, không đổi phương tiện trong chuyến.

Postman CLI/plugin công cụ không có trong môi trường; Orbit discovery thử đọc công khai trả403. Không đăng nhập/đăng ký/cài bổ sung. Đã dùng tài liệu gốc, adapter tests với response mô phỏng có kiểm soát và browser/native live ở trên; không gắn nhãn Postman collection run.

Chưa nghiệm thu routing E2E trên native, iOS/standalone, TalkBack nghe đọc toàn luồng, font150% hoặc production. Font200%là visual smoke, không chứng minh AC-MAP-028 đầy đủ. Native cold start có độ trễ khởi động; deadline/retry đã bổ sung nhưng chưa có nhiều vòng đo ổn định. Không tự đánh dấu cả20AC PASS/releaseAccepted. Các guard/draft/confirm/storage không được sửa trong nhiệm vụ này.

## File thay đổi của đợt nâng cấp

`apps/mobile/src/features/map/{MapScreen,MapCanvas,MapCanvas.web,mapDocument,mapModel,mapPresentation,directions,routing}`; `src/prototype/useDiscoveryCatalog.ts`; `src/app/privacy.tsx`; `.env.example`; `tests/components/mapUpgrade.test.mjs`; tài liệu trạng thái/decision/spec và evidence này. Không thay API/domain contracts, không thêm dependency ở đợt nâng cấp.

Chạy review: http://localhost:8085/map?mode=places. API3000, Metro8085. Preview `.env` chỉ có API URL công khai và cờ routing, không phải file cần commit.
