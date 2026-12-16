# AC-001 — review dữ liệu 71 POI và tích hợp MVP

**Trạng thái: chờ team/PO review, không tự chốt AC-001 hoặc toàn bộ Must PASS.** Nhánh được tách từ main `9054cd5`; main mới có phần nền Week4, nên PR kèm domain/API/mobile integration cần để chạy catalog và Detail, không chỉ thay JSON.

## Thứ tự review

1. [Tiêu chí AC-001](../../../../docs/product/acceptance-criteria.md#ac-001--catalog-và-detail-đúng-id-trình-bày-nội-dung-gọn): đúng ID, giá/giờ, giới thiệu đầy đủ và đề mục động; nội dung draft/source vẫn giữ trong dữ liệu.
2. [Release đang chọn](../../../../data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json):71ID gốc; [nguồn xác minh](../../../../data/poi/verification-20261211/source-evidence.json). Bản07/12 giữ để test/đối chiếu, không là default mới.
3. [Giới thiệu](../../../../apps/mobile/src/features/discovery/poi71Editorial.json), [câu chuyện](../../../../apps/mobile/src/features/discovery/poi71DestinationStories.json):71ID, render động; bài dài không gửi Gemini.
4. [Ảnh và manifest](../../../../apps/mobile/src/assets/poi-covers/manifest.json):71cover theoID; user cho phép sử dụng trong app, chưa có kiểm chứng giấy phép độc lập. Không coi UNKNOWN là public-release approval hoặc tự xác minh ảnh đúng nơi chỉ vì ID khớp.
5. [Test dữ liệu v2](../../../../apps/api/test/travel/catalog71-release.test.ts), [test ảnh](../../../../apps/mobile/tests/components/poiCoverImages.test.mjs), [test bài viết](../../../../apps/mobile/tests/components/destinationStories.test.mjs).
6. [Screenshot Detail trên APK](evidence/museum-detail.png), [kết quả8HTTP checks](evidence/live-api-results.json), [pilot trên release cũ](evidence/previous-release-pilot-summary.json).

## Các trường đã sửa

- Bảo tàng Di sản Vô giá: giáFree và giờ08:00–20:00 hằng ngày theo website đơn vị vận hành; chỉ giá/giờ verified. Duration và broader costCoverage vẫnestimated.
- Sơn Trà: khung tham quan đề xuất18:00–22:00; Nguyễn Hoàng17:00–23:00. Sửa heuristic ban ngày sai nhưng vẫnestimated; không giả định lịch vận hành/ngoại lệ đã được chứng minh.
-67→69eligible trong input đã kiểm, không phải69POIverified. Tọa độ, ID, duration và provenance không thay bởi đợt sửa dữ liệu này.

## Checklist để mọi người xác nhận

- [ ] Catalog/Detail ghép đúng71ID và tên; không tạo POI trùng.
- [ ] Ảnh đúng địa điểm, crop dùng được; kiểm nguồn/quyền sử dụng đúng phạm vi dự kiến.
- [ ] Giới thiệu và các section đúng từng POI; không nâng bài draft thành đã xác minh toàn bộ.
- [ ] Giá/đơn vị/phạm vi miễn phí và giờ/ngoại lệ có căn cứ; các ước lượng vẫn nhận diện được.
- [ ] Review UI/API/version và xác nhận nội dung có thể dùng cho MVP.
- [ ] Ghi người review, ngày review, quyết định và commit SHA cụ thể trước khi chốt AC-001. Không tick PASS chỉ vì PR đã mở hoặc merge.

## Chạy và kiểm tra

Xem [API README](../../../../apps/api/README.md). Copy `.env.example` thành `.env` trên máy; không commit khóa. Example dùng catalogv2, AI mặc định tắt để review Explore không phát sinh gọi dịch vụ. `pnpm install --frozen-lockfile`, rồi domain/API build, APIdev và mobileweb ở hai terminal. Bộ typecheck/unit/service tests không gọi AI thật.

Bằng chứng lịch sử local: API106/106, domain16/16, mobile258/258; typechecksPASS. PR thêm3test dữ liệu và loại4test của adapterGroq không còn dùng; kết quả nhánh này ghi bên dưới. Chỉ có1smokeGemini thật với69candidate/full trênv2; pilot36lượt/30positive/6unknown thuộc bản cũ67candidate, không chuyển thành pilot36củav2. Không importMySQL hoặc coi kiểm thử mock là AI thật.

## Giới hạn và file không đưa lên

- File repository pin một release. Lịch cũ vẫn đọc local; kiểm lại versioncũ có thể trả409 thay vì đổi ngầm dữ liệu/snapshot. Team cần review hành vi này, không báo version history đã được triển khai.
- PR không tự ký nghiệm thu, không nâng giáestimated thànhverified hàng loạt hoặc cấp giấy phép ảnh.
- Không đưa `.env`, API key, dữ liệu DB, node_modules, native generated project, APK/AAB, dist/build/cache, file lock máy, trace, log, UI XML dump, hàng trăm screenshot QA, raw pilot responses và các thử nghiệm catalog50/TEST50 server cũ lên PR.
- Chỉ giữ source/tests cần build, manifest/lockfile, catalog71 cũ làm baseline +v2 đang dùng, sidecar ảnh/nội dung và bộ bằng chứng gọn ở thư mục này. Các file local bị loại không bị xóa khỏi máy.
## Kết quả kiểm tra nhánh PR — 11/12/2026

- Domain16/16; API105/105 (thêm3testv2, loại4test của adapterGroq cũ không còn dùng); mobile258/258: **379/379PASS**,0fail/skip. TypecheckAPI/mobilePASS.
- Compiler/testrunner được chạy trực tiếp trên source worktree với dependencies có sẵn liên kết từ máy; domain source khớp byte với dependency dùng lại. pnpm từ chối scheduler trên junction nên không tắt safety hoặc xóa node_modules gốc. Không coi đây là clean-install toàn bộ dependency.
- Frozen lockfile được kiểm riêng bằng manifests-only offline, pnpm install --lockfile-only --frozen-lockfile --ignore-scripts --offline:PASS. Không gọi thêmAI hoặc chạy migration.
- Quét file thay đổi: không thấy mẫu key/token/private key phổ biến; không có.env thật, APK/AAB, build/dist/cache/log trong danh sách commit. Chỉ.env.example với key trống vàAI mặc định tắt.
- Không chạy lại native/36pilot cho PR; screenshot và evidence live là kết quả local đã nêu đúng release/scope bên trên.
