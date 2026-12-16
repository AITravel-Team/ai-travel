# Embedded Map — kiểm thử 11/12/2026

Nhánh `feat/map-discovery-itinerary`, dựa trên PR #57, không sửa PR đó. Source tại worktree map-experience; bản chạy thử riêng `D:/ai-travel-map-preview` vì Metro/Windows không resolve đúng virtual store pnpm qua hai ổ. Không commit/push. API đang dùng bản build hiện có tại D:/ai-travel-main, không đổi endpoint/schema/database.

## Kết quả

- Mobile TypeScript: PASS. `pnpm test:week4`: **265/265 PASS**, gồm 7 test mới trong `tests/components/mapModel.test.mjs`.
- Map model: ID/GPS hợp lệ, lọc không dấu, không mutate catalog/lịch, giữ tên/thứ tự/giờ, không nối xuyên ngày/qua GPS thiếu, serialization chống script injection, HTTPS tile config và attribution.
- Web Edge thực ở **390 × 844** với API thật: **71/71 POI có ghim**. Tìm “linh ung” còn đúng một POI; chọn danh sách đồng bộ marker; mở Detail đúng `catalog150-001` và quay lại; thu/mở danh sách; gom ghim khi zoom nhỏ.
- Tạo một lịch thực qua luồng ứng dụng, 2 ngày, 1 người, 5 triệu, xe máy. Kết quả **thuật toán dự phòng**, không phải Gemini; map giữ đúng nguồn đề xuất, 3 điểm ngày 1 và 3 điểm ngày 2; đổi ngày cập nhật, nét đứt riêng ngày. Chuyển danh sách loại iframe. Không bấm nhận/lưu lịch.
- Lỗi CDN có kiểm thử chủ động chặn unpkg: hiện lỗi, danh sách và Detail vẫn dùng được. Empty proposal có thông báo; không lấy nhầm lịch hiện tại. Đây là browser test, không phải kiểm chứng offline APK.
- Android Expo Go trên Pixel_8a_QA / Android 16: bundle thành công, API thật tải71 POI, WebView tải tile/attribution, chọn Phố cổ Hội An trong danh sách zoom tới đúng khu vực, ảnh hiện được. TalkBack đã bật lại sau smoke bằng thao tác thường. **Không suy ra TalkBack audit hoặc standalone release PASS** từ bước này.
- Skill UI validators: **0 error, 5 warning, 2 suggestion** (83/100). Cảnh báo state scan theo từ khóa không nhận diện thông báo tiếng Việt; empty/error được kiểm thử ở MapScreen, canvas không mount khi không có GPS. Cảnh báo fixed height100 là map viewport100%, không phải dòng text. Hai spacing2 là đường gạch lựa chọn2px. Không có lint script ESLint riêng; không báo lint PASS giả.

## Ảnh thực tế

![Explore 390 × 844](explore-mobile.png)
![Lịch trình 390 × 844](itinerary-mobile.png)
![Android chọn địa điểm](android-selected.png)
![Nền bản đồ lỗi](tile-error-mobile.png)

[Log luồng web](checks.md), [UI validator](checks.md).

## Còn giới hạn

Không phải road routing/ETA/khoảng cách, không có vệ tinh hay định vị. Map online phụ thuộc CDN và OSM community tile, không tải offline hàng loạt. Chưa nghiệm thu standalone iOS/Android, TalkBack đầy đủ, font scale lớn hoặc mạng yếu trên thiết bị thật. Chưa đổi trạng thái AC Must cũ, chưa tự đánh dấu releaseAccepted. Native chỉ smoke Explore; itinerary tương tác được kiểm trên web và model tests.

## Chạy review

API hiện có tại cổng3000; bản preview tại http://localhost:8085/map?mode=places. CORS thêm origin8085 bằng biến môi trường process, không đổi .env có key. Preview mobile .env chỉ có EXPO_PUBLIC_API_URL, bị Git ignore. Không đưa key/cache/node_modules/build vào thay đổi.

Source chính: `apps/mobile/src/features/map/`, `src/app/map.tsx`; các entrypoint Explore/Detail/Proposal/Timeline và BottomNavigation; dependency WebView/lockfile; test host bổ sung hook router; metro config hỗ trợ virtual store rời. Documents: PRD, User Stories, AC, RTM, Decision Log và [spec map](../../../../docs/product/initiatives/embedded-map/README.md).
