# Pre-push review — 12/12/2026

## So sánh Git

Remote main:9054cd5. PR#57 vẫn OPEN, chưa merged; head6d7e7d48ee5d1026322f7db45c11495c00620c51. Nhánh Map phát triển từ head này, nên PR lấy base `review/ac-001-poi71-mvp-20261211` để chỉ review Map. Merge#57 trước rồi retarget Map vềmain. Không sửa/push lên nhánhAC-001.

## Kiểm tra cuối

- `pnpm install --frozen-lockfile --ignore-scripts`:PASS; không đổi lock ngoài dependency map/WebView/location đã nêu. Khôi phục link dependency monorepo trước kiểm tra.
- `pnpm typecheck` root:4/4 tasks PASS, gồmAPI/mobile/domain. Không gọi AI hoặc DB trong typecheck.
- `pnpm --filter @ai-travel/mobile test:week4`:299/299PASS. Không có lint script thật nên không ghi lintPASS.
- Smoke web390×844 mới nhất:Explore71,Tiệních186,lược đồ49y tế/21côngan/116nhàthuốc,search/empty,directions đúngGPS,đổi lại71POI;0Planner/routingrequests trongtiệních/0pageerrors. Baicon kiểm bytekhớp ảnhgốc.
- Luồng tạo lịch thực qua API→Map→đổi ngày→Detail/directions→quay lại giữ tìm kiếm/ngày; đường car live và từngchặng được hiểnthị;0pageerrors.
- Định vị browser dùng GPS mô phỏng:trước bấm0reads,sau1read,1marker+1vòngsaisố,xóa0marker,rờiMapkhônggiữfix,deniedvẫntìmđược;khôngrequestPlanner/routing.
- Lỗi chặng/giới hạnretry:299tests có các bài kiểm riêng và evidence browser/native ở các đợt [ba kiểm tra](final-three-checks/README.md), [location](current-location/README.md), [utilities](utilities/README.md). Không gọi lại AIhàngloạt để lặp lỗi.
- Kiểm tra diff và staged secret/artifact scan trướccommit; không.env/key/cache/node_modules/build/APK/logtạm. Giữ PNGnguồn và ảnhreview (khoảng6,2MB),GeoJSON/ODbL/reportvàsource/tests cần thiết.

## Giới hạn PR

Chưa Android/iPhonevật lý,iOS/standalone hoặc fullTalkBack. Android đã kiểm trênPixel_8a_QA/ExpoGo ở evidence cũ, không dùng GPSmôphỏng thaythếGPSthật. Routingchỉdevopt-inFOSSGIScar/foot,productiontắt,khôngxemáy/SLA; không tự thayvalidator hoặc làmtrònmissingthành0. Tiệních chưa xácminh độmới/quyềntiếpnhậncấpcứu;source189giữnguyên,3quarantine,56thiếutên,55tọađộcenter,78cặpứngviênràsoátkhôngtựmerge. Quyền artwork phát hành rộng rãi chưa tựverified.

Provider trong smoke mới nhất: **Gemini** (`Lịch trình đề xuất`, có nhãn Đề xuất bởi Gemini). Kiểm thử này không chứng minh Gemini luôn ổn định.

![Route trong smoke pre-push](pre-push-route.png)
