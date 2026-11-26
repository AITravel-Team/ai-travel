# Nghiệm thu frontend Week 2 — DS v2.1 local

Ngày: 26/11/2026. Branch `feat/week2-complete-local`, HEAD `b83d2d8` + working tree chưa commit. Nguồn ủy quyền: [PO-2026-11-26-01](https://github.com/AITravel-Team/ai-travel/blob/docs/week2-design-system-v21/docs/product/decision-log.md#po-2026-11-26-01). Đây là bằng chứng local trước lần xuất bản PR; PO sau đó cho phép commit/push lên nhánh riêng và tạo PR, không merge/đóng Issues hoặc đổi người được giao.

## A. Issue Acceptance Matrix

Đã đọc trực tiếp bằng GitHub CLI: 11 Issues đều OPEN, 17 PR trước xuất bản (16 merged, #28 OPEN/chưa review), 23 branches; main `5fa740a`. DONE dưới đây là **đề xuất theo bằng chứng local trong phạm vi nêu**, không là trạng thái GitHub/PO acceptance hoặc bằng chứng owner đã bàn giao phần Agent làm bổ sung. AC gốc lưu tại [snapshot](issue-ac-source.json).

| Issue | Thành viên | Acceptance Criteria | Công việc hoàn thiện | Bằng chứng / giới hạn | Test Result | Trạng thái đề xuất |
| --- | --- | --- | --- | --- | --- | --- |
| [#12](https://github.com/AITravel-Team/ai-travel/issues/12) | M01 | Owner/reviewer/allowlist/AC/dependency; PO pending; demo/evidence; [AC gốc](issue-ac-source.json) | 11 task có owner/reviewer/AC; quyết định mới và báo cáo đã chuẩn bị | Còn PO nghiệm thu, xác nhận bàn giao; không tự đánh dấu owner đã review; [tests](#tests) | PO/reviewer PENDING | PARTIAL |
| [#13](https://github.com/AITravel-Team/ai-travel/issues/13) | M02 | 1–3 ngày, IDs/POI/name/VND; success/error/unknown/hard/save; tái hiện; consumer dùng chung; [AC gốc](issue-ac-source.json) | Tái sử dụng mock POI/fixture; bổ sung 5 scenario tái hiện, 1–3 ngày, FX-04 hard/multi-edit, FX-05 storage | 60 tests; soft taxonomy giữ BLOCKED riêng, không phát sinh rule; [tests](#tests) | 60 unit/integration PASS | DONE — local phạm vi đã duyệt |
| [#14](https://github.com/AITravel-Team/ai-travel/issues/14) | M03 | Routes/flow, save Timeline, edit name/time, stale/discard/batch; pending rõ; [AC gốc](issue-ac-source.json) | Giữ flow/contracts chung, stale/discard; cập nhật mapping năm tab theo PO mới | Cần publish tài liệu và owner/consumer review thay đổi IA mới; [tests](#tests) | Links/docs PASS; consumer review PENDING | DONE — local tài liệu |
| [#15](https://github.com/AITravel-Team/ai-travel/issues/15) | M04 | Một theme approved, không Proposed/dark; foundation exports; typecheck và QA rõ; [AC gốc](issue-ac-source.json) | Theme teal DS v2.1 đã map vào code; giữ foundation exports | AC chàm cũ cần cập nhật theo quyết định mới; native text scaling chưa chạy; [tests](#tests) | Typecheck PASS; native NOT RUN | PARTIAL / AC cũ SUPERSEDED |
| [#16](https://github.com/AITravel-Team/ai-travel/issues/16) | M05 | ActionButton controlled, busy/disabled/variants; errors ngoài màu; dùng chung; accessibility; [AC gốc](issue-ac-source.json) | Shared buttons/fields/cards/banner/tabs/diff/header/nav; busy/disabled, ARIA web, focus; consumers dùng chung | Native screen reader, focus/safe area/text scaling chưa xác minh; [tests](#tests) | Typecheck/web E2E PASS; native NOT RUN | PARTIAL |
| [#17](https://github.com/AITravel-Team/ai-travel/issues/17) | M06 | 5 input/precision/optional; generation retry/late; save/new-update/offline; schema0.2; [AC gốc](issue-ac-source.json) | Form/validation/budget, generation/retry/late/unknown, list/empty/read/save/reopen; optional không gán | E2E web đạt; AC mở offline sau đóng/mở app trên thiết bị còn BLOCKED; [tests](#tests) | Web E2E PASS; native offline BLOCKED | PARTIAL |
| [#18](https://github.com/AITravel-Team/ai-travel/issues/18) | M07 | Timeline/edit nhiều name/time; current/draft/discard; diff/gate; build/QA; [AC gốc](issue-ac-source.json) | Timeline nhiều ngày, edit name/time, diff, current/draft, discard từ hai nơi và shared gate | Implementation/E2E web đạt; cần review owner/M09 và nghiệm thu thiết bị; [tests](#tests) | Web E2E PASS; native NOT RUN | PARTIAL |
| [#19](https://github.com/AITravel-Team/ai-travel/issues/19) | M07 | Draft ID/revision, stale/wrong result; reducer guard; batch/cancel; tests/commit; [AC gốc](issue-ac-source.json) | Tái sử dụng reducer/validation/gate M07; stale/wrong draft/unknown/error/hard/soft-only, batch/cancel tests | 24 tests gate/reducer nằm trong 60 tests; soft chỉ fixture unit, không production taxonomy; M09 review chưa xác nhận; [tests](#tests) | 24 gate/reducer PASS; 60 tổng tests PASS | DONE — local logic/gate |
| [#20](https://github.com/AITravel-Team/ai-travel/issues/20) | M08 | Mock/unknown/copy rõ; findings có file/commit; không runtime PASS từ docs; [AC gốc](issue-ac-source.json) | PR26 đã merge, giữ lịch sử; UI mock/giá/giờ/unknown, không mã SC trong sản phẩm | Không gán thêm review runtime mới cho M08; cần review copy của diff mới khi publish; [tests](#tests) | Review docs merged; runtime review mới NOT RUN | DONE — review tài liệu đã merge |
| [#21](https://github.com/AITravel-Team/ai-travel/issues/21) | M09 | Contract review, state ownership/routes/storage; schema0.2/new-update; tích hợp/evidence; [AC gốc](issue-ac-source.json) | Provider/current/draft singleton, route wrappers, local storage schema0.2, ID mới/cũ, tích hợp web | Typecheck/tests/export đạt; native môi trường/offline nghiệm thu còn thiếu; [tests](#tests) | Typecheck/storage/E2E/export PASS; native BLOCKED | PARTIAL |
| [#22](https://github.com/AITravel-Team/ai-travel/issues/22) | M10 | Expected/build/steps/actual; các luồng; native reopen/offline; busy/text scaling; retest; [AC gốc](issue-ac-source.json) | Hồ sơ QA cũ giữ nguyên; bổ sung 22 E2E web + evidence và test fixture | Native iOS/Android, offline cold reopen, screen reader/text scaling thiết bị NOT RUN; PO chốt; [tests](#tests) | 60 tests + 22 web E2E PASS; heuristic FAIL; native BLOCKED | PARTIAL / native BLOCKED |

Đề xuất sau PO review: #13/#14/#19/#20 có thể đề nghị đóng đúng phạm vi khi handoff/reviewer tương ứng xác nhận; giữ #12/#15/#16/#17/#18/#21/#22 cho các phần còn thiếu. Cập nhật AC #15 từ palette chàm cũ sang DS v2.1; cập nhật #14/#16/#17/#18/#21 với năm tab/code baseline mới. Không tự chuyển sang Week 4. BLOCKED chỉ áp dụng phần native hoặc taxonomy chưa chốt, không chặn phần frontend độc lập.

## B. Figma-to-Code Matrix

[Figma official](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626). 35 frames là màn và state dùng chung, không 35 screen source. Đối chiếu get_design_context, ảnh Figma và render web; không tuyên bố pixel-identical hoặc native PASS.

| Frame / state | Component/Screen | Mức độ khớp Figma | Chức năng | Kết quả QA |
| --- | --- | --- | --- | --- |
| home | `app/index.tsx; TravelMedia/DestinationCard` | Bố cục/ảnh/CTA/tokens theo Figma; font hệ thống và vùng cuộn responsive | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E |
| explore | `app/explore.tsx` | Hai card địa điểm, ảnh đúng nguồn, thông tin tham khảo | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + điều hướng |
| detail | `app/destination.tsx?id=hoi-an` | Detail Hội An, vào Planner không tự thêm POI | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E |
| detailSea | `app/destination.tsx?id=my-khe` | Detail Mỹ Khê và attribution | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E |
| personal | `app/personal.tsx` | Guest, Help/Privacy/Credits; không auth | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E |
| help | `app/help.tsx` | Ba bước và Back | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E |
| privacy | `app/privacy.tsx` | Dữ liệu local, không cloud/migrate | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E |
| credits | `app/credits.tsx` | Hai ảnh CC/attribution/link nguồn | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E |
| input | `TripInputScreen` | Năm trường, optional, budget exact, CTA disabled khi invalid; dữ liệu nhập động | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E + validation tests |
| inputPerson | `TripInputScreen` | Đổi basis giữ tổng, có nhãn xấp xỉ khi chia lẻ | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + E2E + unit |
| inputError | `TripInputScreen/TextField` | Error chữ ngoài màu, không cho generate invalid | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + E2E |
| generation | `GenerationScreen` | Loading/busy, ảnh, mock rõ ràng; nav ẩn | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + E2E |
| generationError | `GenerationScreen` | Retry/new request/back giữ input | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + E2E |
| generationUnknown | `GenerationScreen` | Unknown riêng, không success; giữ recovery đã có | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + E2E |
| timeline | `SC03_TimelineView` | Ngày/giờ/budget, save từ Timeline; shared nav | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E |
| draft | `SC04_DraftEditingView` | Name/time nhiều activity, day tabs; chỉ hiện ngày đang chọn thay vì toàn bộ form dài của Figma | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E; khác biệt trình bày đã nêu |
| checking | `SC05/ReviewConfirmationActions` | Spinner/busy/confirm blocked, nav ẩn | Trạng thái dùng chung, không tạo screen riêng | E2E + gate unit; state ngắn |
| review | `SC05/ReviewConfirmationPanel/DiffRow` | Banner, diff tên/giờ riêng; links trong body, confirm footer | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + E2E |
| hard | `ReviewConfirmationPanel` | Hiện activity xung đột và message; block apply | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + E2E + unit |
| unknown | `ReviewConfirmationPanel` | Neutral/dashed; confirm blocked | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + dev-only fault injection + unit |
| stale | `confirmationGate/ReviewConfirmationPanel` | Kết quả sai revision không confirm | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + dev-only fault injection + unit |
| checkError | `ReviewConfirmationPanel` | Error không apply, draft được giữ; sửa tiếp/kiểm tra lại | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + dev-only fault injection + unit |
| soft | `ReviewConfirmationPanel` | Warning renderer và gate soft-only đã có; không thêm rule sinh soft chưa duyệt | Trạng thái dùng chung, không tạo screen riêng | Gate unit PASS; taxonomy/runtime scenario BLOCKED riêng |
| updated | `SC03/currentItinerary` | Batch apply, nhiều thay đổi cùng lần; chỉ sau confirm | Trạng thái dùng chung, không tạo screen riêng | E2E + reducer/integration |
| discardDraft | `ItineraryModule Modal` | Hiển thị modal trên app thay vì frame độc lập; tiếp tục/bỏ đúng current | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + E2E |
| discardReview | `ItineraryModule Modal` | Giữ origin Review, chưa confirm bỏ không mất draft | Trạng thái dùng chung, không tạo screen riêng | E2E + reducer; dùng chung modal |
| saving | `Provider/SC03/ActionButton` | Busy/lock, không bấm lưu lặp | Trạng thái dùng chung, không tạo screen riêng | E2E duplicate + storage queue |
| saved | `SavedItineraryScreen` | Success banner, record chọn/mở; không ghi success trước ghi xong | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + E2E |
| trips | `SavedItineraryScreen` | Danh sách có lựa chọn khi nhiều record | Màn/luồng tương tác theo phạm vi được duyệt | Web screenshot + storage tests |
| reading | `SavedItineraryScreen` | Loading và busy, không giả sẵn dữ liệu | Trạng thái dùng chung, không tạo screen riêng | Component branch + build; trạng thái rất ngắn |
| reopened | `SC03 + Provider` | Mở record giữ ID, update đúng record, tab Trips | Trạng thái dùng chung, không tạo screen riêng | Web screenshot + E2E |
| offline | `SavedItineraryScreen/useOfflineStatus` | Đọc local không phụ thuộc mạng; banner connectivity chỉ web, native status chưa có module | Trạng thái dùng chung, không tạo screen riêng | Loaded-web offline E2E PASS; native/cold reopen NOT RUN |
| empty | `SavedItineraryScreen` | Ảnh/empty message/Planner CTA | Trạng thái dùng chung, không tạo screen riêng | Component branch + web smoke |
| readError | `SavedItineraryScreen` | Generic/cũ 0.1 rõ lỗi, giữ raw data, retry | Trạng thái dùng chung, không tạo screen riêng | Legacy UI E2E + malformed JSON/storage unit |
| saveError | `Provider/SC03` | Error giữ current, cho retry; nav ẩn | Trạng thái dùng chung, không tạo screen riêng | Quota-injection web E2E + screenshot |

## C. Kết quả kỹ thuật

[Danh sách toàn bộ file chưa commit](changed-files.md). Nguồn screens chính ở `apps/mobile/src/app/`, `features/trip-input/`, `features/generation/`, `features/itinerary/`, `features/saved-itinerary/`; shared components ở `components/ui/`, theme ở `theme/index.ts`, provider ở `prototype/`. Tên ngắn trong ma trận trỏ về các thư mục này.


<a id="tests"></a>

| Kiểm tra | Kết quả | Phạm vi |
| --- | --- | --- |
| Typecheck (`pnpm typecheck` / mobile tsc) | PASS | Expo/React Native TypeScript |
| Unit/validation/storage/reducer/integration | PASS — 60 tests | Bao gồm 24 gate/reducer và 3 scenario fixture mới |
| E2E web baseline | PASS — 13 kịch bản | [JSON](evidence/refined-browser-results.json) |
| E2E DS v2.1/navigation/faults | PASS — 9 kịch bản | [JSON](evidence/v21-browser-results.json) |
| Expo export web/iOS/Android | PASS | Bundles compile, không là native runtime |
| Web visual | Đã review ảnh thực tế | 320/390, CTA/ảnh/nav/diff; text CSS 200% riêng |
| Mobile UI/UX heuristic validators | FAIL — raw 0/100, 50 errors | [Raw log](evidence/skill-validators.txt); 48 COL-TOK tại canonical theme definitions, 2 target findings là icon Back 24 trong Pressable 48; không gọi là PASS hoặc native proof |
| Lint | NOT CONFIGURED | `pnpm lint` chạy 0 task; không báo PASS |
| Strict unused diagnostics bổ sung | FAIL — tồn tại trước | Helper private isPoi không được dùng trong tripStorageCore; không thay schema/storage chỉ để dọn lint |
| Android runtime | BLOCKED | ADB Cannot mkdir \.android: Permission denied; chưa kiểm thử thiết bị |
| iOS runtime / native screen reader / Dynamic Type / safe area | NOT RUN | Windows chưa có thiết bị kiểm thử tương ứng |
| Native offline cold reopen | NOT RUN | Web/offline và unit không thay thế native evidence |

Khác biệt visual còn công khai: font hệ thống thay Roboto cụ thể của Figma; kích thước responsive/dữ liệu nhập thay snapshot cố định; Draft chọn ngày bằng tab, discard là modal thực; Save/Reading là state của màn dùng chung. Chưa tự biến khác biệt này thành PO nghiệm thu pixel-perfect. Native nhận biết connectivity chưa có module; đọc local không bị chặn vì thế.

Các lỗi đã sửa: ảnh travel giữ aspect ratio đúng (tránh intrinsic height trên web); active tab theo ngữ cảnh Trips/Planner và ARIA selected; form giữ optional/canonical total qua tab/retry; disable generate khi invalid; header co/wrap ở web text 200%; Back Review về Draft; diff tách tên/giờ và banner trước diff; busy/disabled không click và lock save; ready không mô tả khả thi thực địa.

Components tái sử dụng: ActionButton, TextField, DayTabs/DayHeader, TimelineCard, ChoiceControl, FeedbackBanner, ReviewConfirmationPanel/Actions, PrototypeLayout, TextAction; thêm BottomNavigation, TravelMedia/DestinationCard/SectionHeading và DiffRow. Không thêm dependency app hoặc đổi lockfile/schema; CLI portable dùng đọc GitHub nằm ngoài app.

### Đóng góp và tình trạng tích hợp

main remote 5fa740a. PR28 của M06 vẫn OPEN, không review; bản local đã tái sử dụng các commit M06 qua d711d99/94f2e90. M07 gate/UI giữ các commit local d9d8f8a/dbc3e78 (nguồn branches feat/w2-07-gate và feat/m07-itinerary-ui). M01 tích hợp local 4ccb0ef/b83d2d8; thay đổi v2.1 hiện chưa commit. M02/M03/M04/M05/M08/M09/M10 docs/source đã có được tái sử dụng; Agent không tự nhận là các owner đã review công việc mới. Branch experimental M07 không được merge nguyên khối.

### Chạy kiểm tra

```powershell
cd C:\Users\ADMIN\Documents\Codex\ai-travel-week2-local
pnpm typecheck
pnpm --filter @ai-travel/mobile test:week2
pnpm --filter @ai-travel/mobile exec expo start --web --port 8085
# E2E: đặt PLAYWRIGHT_MODULE tới Playwright đã cài, rồi chạy:
node apps/mobile/tests/e2e/week2.cjs
node apps/mobile/tests/e2e/v21.cjs
```

Dùng Expo Go trên thiết bị cùng mạng để PO thử native riêng; kết quả chưa được Agent gán PASS. App vẫn không có backend/AI thật/auth/booking/cloud.

## D. Đồng bộ GitHub và Week 2 Readiness

1. PO review giao diện local và các khác biệt Figma nêu trên; M09 review integration/gate, owners kiểm tra phạm vi source đã tái sử dụng.
2. Chốt cách tích hợp PR28 và M07 branches trước PR tổng hợp để không commit/cherry-pick trùng. Chưa merge các PR/branches này trong task.
3. Tách PR tài liệu/PO baseline và PR frontend/integration/tests khi PO cho commit; không stage các build output, node_modules, cache, temporary Figma URLs hay snapshot GitHub thô.
4. Cập nhật AC Issue #15 (palette), #14 (routes/IA), #16/#17/#18/#21 (DS/Figma v2.1) sau khi PO duyệt; đề nghị đóng theo phần evidence, giữ native checklist trong #22. Không thực hiện các thay đổi GitHub này tự động.
5. Chưa thể nghiệm thu **toàn bộ** Week 2 vì native/offline cold reopen/accessibility và PO/reviewer còn thiếu. Frontend local có thể demo xuyên suốt và BA Week 3 có thể viết PRD/US draft từ KB; không mặc định dời code sang Week 4 hoặc đóng taxonomy/migration pending.

Screenshot thật: [Home](evidence/v21-home.png), [Explore](evidence/v21-explore.png), [Planner](evidence/v21-input.png), [Timeline](evidence/v21-timeline.png), [Draft](evidence/v21-draft.png), [Review](evidence/v21-review.png), [Save error](evidence/v21-save-error.png), [Trips](evidence/v21-trips.png), [Reopened](evidence/v21-reopened.png), [Unknown check](evidence/v21-check-unknown.png).


### Triage validator — không thay thế raw result

- Color definitions được tập trung ở theme/index.ts theo palette DS đã duyệt. COL-TOK ở chính file định nghĩa token là giới hạn heuristic; các màn dùng semantic theme. Không đổi màu hoặc sửa Skill để làm điểm số đẹp hơn.
- Hai A11Y-TGT và warning Dynamic Type cùng trỏ vào Image Back 24×24; Pressable cha minWidth/minHeight 48, được kiểm tra bounding box trong E2E. Không phóng icon lên 48 để che cảnh báo. Card minWidth đã chuyển về controlMinTarget.
- STATE-COV quét từng file, kể cả theme/provider và component tĩnh, không hiểu state nằm ở screen wrapper/provider khác. Ma trận frame và E2E là bằng chứng bổ sung; raw tool vẫn FAIL.
- RTL chưa là phạm vi prototype tiếng Việt; native accessibility, safe area và Dynamic Type vẫn NOT RUN. Không suy điểm contrast static hoặc CSS simulation thành nghiệm thu thiết bị.


[Ảnh tổng quan giao diện code thực tế](evidence/v21-overview.png) · [Log unit](evidence/unit-final.txt) · [Log export web/iOS/Android](evidence/export-final.txt).


22 kịch bản E2E web bổ sung không đồng nghĩa toàn bộ 22 case/45 biến thể trong hồ sơ M10 đã PASS. Các kết quả native hoặc case chưa thực thi trong hồ sơ cũ giữ nguyên NOT RUN; không sửa bằng chứng cũ để hợp thức nghiệm thu.

## Xuất bản để review — 26/11/2026

- Branch gửi review: `feat/week2-frontend-v21`, base main `5fa740a`; Draft, chưa nghiệm thu native.
- Đã tái sử dụng đóng góp M06 từ PR #28 (`d63e2a2`, `a25d4af`) và M07 từ các nhánh itinerary/gate; bản tích hợp local giữ nguồn gốc tại các commit `d711d99`, `94f2e90`, `d9d8f8a`, `dbc3e78`. PR này có phần giao nhau với #28; reviewer phải chọn cách tích hợp, không merge cả hai một cách máy móc. Không có PR/Issue nào tự đóng.
- Bản source gửi review bao gồm sửa render text ngoài Text; typecheck và 60 tests đạt sau sửa. iOS runtime chưa nghiệm thu; cần kiểm thử lại trên thiết bị.
- Lint chưa có task thực thi; heuristic mobile validator vẫn FAIL (xem triage); strict unused diagnostic còn cảnh báo helper isPoi hiện có. Native accessibility và cold-start offline chưa được xác minh.
- Tài liệu DS/PO được xuất bản riêng ở branch `docs/week2-design-system-v21`; frontend không thay đổi schema hoặc nghiệp vụ để vượt kiểm thử.

Kiểm tra lại trên worktree xuất bản từ main: typecheck PASS; 60 unit/integration tests PASS; 13 + 9 E2E web PASS; export web/iOS/Android PASS. [Log tests](evidence/unit-publication.txt), [log export](evidence/export-publication.txt). Native runtime chưa nghiệm thu; cần kiểm thử lại trên thiết bị. Quyền xuất bản: [PO-2026-11-26-02](https://github.com/AITravel-Team/ai-travel/blob/docs/week2-design-system-v21/docs/product/decision-log.md#po-2026-11-26-02).
