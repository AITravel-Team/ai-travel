# Ba kiểm tra Map — 11/12/2026

Nhánh `feat/map-discovery-itinerary`, local chưa commit/push. Source worktree map-experience, preview D:/ai-travel-map-preview. Người dùng yêu cầu: sửa chặng đi bộ thiếu tuyến, định vị điện thoại thật, trọn luồng Android. Không sửa POI/API/domain contracts hoặc generation/validation/draft/confirm/storage.

## 1 — Chặng lỗi và thử lại: đã sửa/kiểm thử

- Hiện tên hai POI, ngày, số chặng đã có/tổng chặng và lý do: không có tuyến, không tìm được đường gần GPS, đường snap quá500m, phà, thiếuGPS, timeout,429giới hạn, upstream5xx/4xx, response sai hoặc lỗi kết nối.
- Trước đây HTTP400 bị gộp UPSTREAM_REJECTED, mất mã NoRoute/NoSegment. Nay đọc mã provider ở response400 và phân loại đúng. Không khẳng định đây là nguyên nhân của chính request22:46:42 trước đó: không có response/log request đó để kết luận.
- Mỗi chặng lỗi có nút thử lại riêng; thiếuGPS có lý do cần bổ sung dữ liệu thay vì gọi vô ích. Giữ geometry và số liệu chặng đã thành công, chỉ gọi cặp lỗi; kiểm tra requestKey để không merge response khác ngày/profile/thứ tự. Giới hạn rate/retry cũ giữ nguyên, không coi missing là0.
- Đã kiểm đơn vị và browser. Bộ mobile là **292/292 PASS**, typecheckPASS. Bốn test mới: HTTP400 giữ nghĩa, retry một chặng giữ chặng tốt, từ chối stale profile/order, lý do phân biệt. Không có ESLint task riêng.
- Browser Edge390×844 tạo proposal thật rồi thay dependency routing bằng response có kiểm soát: một NoRoute400, các chặng khác dùng captured OSRM response trong test. Hiện lỗi đúng, `RETRY_REQUESTS=1`, `REMAINING_FAILURES=0`, pageerrors[]. Đây là **kiểm thử mô phỏng lỗi**, không phải bằng chứng mọi chặng live có đường. [log](checks.md), [ảnh](web-leg-error.png).

## 2 — Điện thoại thật: chưa thể kiểm chứng

ADB chỉ có emulator-5554. Người dùng xác nhận “tôi chỉ có iphone mấy ko có android”. Không có Android vật lý để thử GPS/cấp-từchối/tắtGPS/càiđặt. Không ghi PASS giả, không dùng fix emulator thay GPS thật.

Vẫn có evidence local trước: browser/adapter granted-denied-servicesOff-timeout/cancel, ExpoGo hộp quyền gần đúng một lần và fix mô phỏng. [Location QA](../current-location/README.md). iPhone có thể dùng Safari HTTPS trong một phiên kiểm thử riêng sau khi có URLHTTPS hoặc build iOS phù hợp; hiện chưa có kết quả iPhone, chưa công bố tunnel hoặc cài thêm dịch vụ.

## 3 — Luồng Android: đã chạy trên emulator

Thiết bị Pixel_8a_QA, Android16, ExpoGo, API thật3000, Metro8085, catalog71. Không xóa app/storage, không bấm nhận/lưu hoặc thay chuyến đã lưu.

- Nhập bằng UI: Đà Nẵng–Hội An,20/12/2026,2ngày,1người,5triệu,Ôtô → tạo đề xuất. Kết quả lần native này **thuật toán dự phòng**, không Gemini. [Ảnh](android-proposal.png), [UI snapshot](checks.md).
- Đề xuất → Xem lịch trình trên bản đồ → Ngày2, đúng các POI HộiAn. Chọn Hội quán Quảng Đông và Chi tiết, mở đúng POI rồi quay lại bằng nút Quay lại: **vẫn Hành trình ngày2 và POI chọn**. [Ảnh](android-detail-return.png), [snapshot](checks.md).
- Chỉ đường mở thật Google Maps `com.google.android.apps.maps/...MapsActivity`. Google Maps hiện onboarding Terms lần đầu; không tự chấp nhận điều khoản. Đưa task ExpoGo đang có trở lại foreground (không dùng deep link mở màn mới): **vẫn ngày2, Hội quán Quảng Đông, card và nút Chỉ đường**. [Ảnh](android-external-return.png), [snapshot](checks.md). Vì dialog provider nên không coi đây là kiểm chứng nút Back xuyên mọi màn Google Maps.
- Có phát hiện nút mở rộng bị cuộn khuất: đã đưa nút ra ngoài ScrollView; kiểm lại được mở rộng/thu ngay cả khi danh sách đã cuộn.
- Routing đi bộ live trên ngày2 trả đầy đủ **khoảng1,1km/14phút**, nguồn FOSSGIS/OSRM, không có chặng thiếu trong lần chạy này. [Ảnh](android-walking.png), [snapshot](checks.md). Thời gian là estimate provider lúc chạy, không xác minh thời gian đi thực tế.
- Đã khôi phục TalkBack sau thao tác thường. Không coi test này là TalkBack audit đầy đủ hoặc standalone/iOS PASS.

Skill UI validators:0error,9warning,3suggestion; [log](checks.md). Heuristic không thay native/manual accessibility verification.

## Giới hạn còn lại

Mục2 còn chờ thiết bị phù hợp; iPhoneSafari/native là phạm vi kiểm thử platform khác. Routing public vẫn chỉ dev opt-in, không production/SLA/xe máy, không nâng địa điểm hay estimated thànhverified. Sửa chẩn đoán không bảo đảm provider luôn trả đường. Không tự chốt toàn bộ AC/release.

Files mới sửa trong đợt này: `features/map/routing.ts` (phân loại/retrymộtchặng), `mapModel.ts` (pathkeys), `MapScreen.tsx` (diagnostics/CTA/expandcontrol), `tests/components/mapUpgrade.test.mjs`, tài liệu/evidence này. Không thay flow nghiệp vụ Planner.
