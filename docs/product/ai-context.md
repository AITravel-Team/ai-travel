---
status: draft
updated: 2026-12-12
---

# AI Travel — AI Context

## Hướng mở rộng tài khoản và trợ lý

Đề xuất sau MVP, chờ duyệt chi tiết. [Phạm vi và trạng thái](./decision-log.md#account-chat-scope).

D03/D04 áp dụng cho MVP gốc. Khi làm FR-034–037, đọc [quyết định phạm vi](./decision-log.md#account-chat-scope). Giữ chế độ khách, không tự tải lịch lên máy chủ và không cho AI sửa trực tiếp lịch đã lưu.

Triển khai local hiện hành: [USER-2026-12-18-AUTH-CHAT](./decision-log.md#user-2026-12-18-auth-chat) — đăng ký/đăng nhập cơ bản và trợ lý hỏi đáp POI (Gemini free tier), bắt buộc đăng nhập, không lưu chat trên máy chủ.

## Map utilities — GeoJSON người dùng

[FR-033.7](initiatives/embedded-map/utilities.md):189 điểm nguồn,186 hiển thị(49ytế/21 công an/116 nhà thuốc),3review. Map only/không Planner,unverified/ODbL,56thiếu tên,55center. [Evidence](../../tests/qa/week4/map-experience/utilities/README.md):299tests/typecheckPASS,webfilter/card/directions;chưa native/release.


## Map — kiểm tra ba mục11/12/2026

[Evidence](../../tests/qa/week4/map-experience/final-three-checks/README.md):lỗi từng chặng có lý do/retry riêng giữ tuyến tốt;292tests/typecheckPASS. Native Expo Go đã tạo đề xuất→Map→ngày 2→Detail/GoogleMaps→trở lại giữ ngày/POI; walking live1,1km/14phút. Người dùng chỉ cóiPhone, không Android thật:GPS vật lý/iPhone chưa kiểm chứng. Không đổi Planner/dataset/release guards.


## Map6 — vị trí theo yêu cầu11/12/2026

[FR-033.6 / AC032–041](initiatives/embedded-map/current-location.md) được người dùng giao triển khai. Chỉ xin quyền khi bấm, một fix foreground, vòng sai số, từ chối/Settings/timeout/cancel; không lưu/gửi fix vào Planner. [Evidence](../../tests/qa/week4/map-experience/current-location/README.md):288tests/typecheckPASS, web và Android Expo Go với GPS mô phỏng; chưa GPS vật lý/iOS/standalone/fullTalkBack. Mục này bổ sung giới hạn không định vị của spec cũ, không cho background tracking hoặc release acceptance.


## Map1–5 — triển khai local11/12/2026

[USER-MAP-03](decision-log.md#user-2026-12-11-map-03--triển-khai-map-15): đã bổ sung ngày/màu, thẻ, bảng kéo, routing car/foot dev opt-in, chỉ đường và deadline catalog. [Evidence/giới hạn](../../tests/qa/week4/map-experience/upgrade-1-5/README.md).277tests/typecheckPASS; không đồng nghĩa release/20AC PASS. Public routing production vẫn tắt, không hỗ trợ xe máy; không đổi Planner guards hoặc dữ liệu. Phần “chỉ sửa docs” bên dưới mô tả tác vụ trước.


## Yêu cầu Map 1–5 — 11/12/2026

[USER-MAP-02](decision-log.md#user-2026-12-11-map-02) cập nhật [đặc tả1–5](initiatives/embedded-map/upgrade-1-5.md): theo ngày, thẻ POI, danh sách kéo, routing thực tế và mở chỉ đường ngoài. [AC-MAP-012–031](initiatives/embedded-map/acceptance-criteria.md) SPECIFIED/NOT RUN. Runtime map nền vẫn dùng minh họa; chưa chọn provider routing/quota/quyền sử dụng. Lần restart Android còn tải catalog chưa xác minh xong; không suy ổn định từ smoke trước. Không đổi Must baseline hay guard Planner; tác vụ cập nhật này chỉ sửa docs.


## Cập nhật Must — 10/12/2026

[Evidence mới](../testing/week4/must-closure/must-progress-2026-12-10.md): APK QA Android độc lập đã tạo Gemini/ack/save và cold-process reopen khi tắt mạng/không API mapping/không Metro. AC084 có native scenarioPASS trên emulator, không coi toàn bộrelease đạt. Test355/355;5caseAI chẩn đoán có mode/unknown đúng guard. Dữ liệu/pilot12x3/TalkBack đầy đủ/iOS/owner review vẫn mở; các đoạn ExpoGo-only phía dưới là lịch sử.


## Expected Must đã chốt — 08/12/2026

[PO-2026-12-08-01](decision-log.md#po-2026-12-08-01) chốt AC018/022/065/083: ngày địa phương/hôm nay–tương lai/1–3ngày; tổng nhóm nguyên VND trong giới hạn biểu diễn chính xác; biên giờ inclusive/ngoại lệ ngày ưu tiên; đọc phục hồi bản hợp lệ, giữ dữ liệu lỗi và chặn ghi đè. [AC](acceptance-criteria.md) là nguồn Given/When/Then duy nhất. Mô tả pending cũ về bốn nhánh này là lịch sử; còn5AC incomplete conditional và các phần PD/gates ngoài phạm vi vẫn mở. Không suy release PASS.


## Đối chiếu Must và QA local — 08/12/2026

Theo yêu cầu PO tiếp tục hoàn thiện và đối chiếu nghiệm thu: đã sửa lưu snapshot/dự toán khi lỗi ghi, chọn đúng record sau save, hiển thị chi phí từng ngày, lý do review hard rõ ràng và giữ guard/ack; calculator full cost đã bật policy estimated; đã kiểm native save/reopen, còn review dữ liệu vận hành. [Ma trận 67 AC Must, source/evidence và blockers](../testing/week4/must-closure/README.md). Quyết định PO-2026-12-08-01 mới chốt bốn expected Must; không tự đóng các AC conditional hoặc release gates.

Native Android16/API36 trên AVD QA đã kiểm tạo Gemini → nhận/lưu → reopen → draft hard block → ack/confirm/update → force-stop/radio/API off đọc local → offline check error → discard. Metro vẫn phục vụ dev bundle qua ADB; không coi là standalone offline/iOS/a11y PASS. Full release vẫn NOT READY vì dữ liệu chi phí/POI, expected pending và device/pilot gates.

## Snapshot kỹ thuật Planner — 08/12/2026

Theo task PO trực tiếp “Gemini-first Full Candidate Planning”, Generation không còn giới hạn 8.000 ký tự/top-K. Runtime gửi toàn bộ POI đủ điều kiện (67/71 trong pilot hiện tại) cho Gemini với native countTokens và budget riêng model/provider. DTO không gửi ảnh/stories; dữ liệu gốc và public contract giữ nguyên. Validation/ack tiếp tục chặn hard/unknown; có bounded time repair được revalidate và hash lại. Đây là local implementation, không nâng dữ liệu estimated thành verified hay nghiệm thu sản phẩm.

[Evidence và giới hạn](../../data/poi/experiments/planner-full-candidates-final/report.md): 4/4 ca cuối nhận Gemini proposal, 1 HTTP503 retry; Luồng hiện hành đã giản lược theo yêu cầu PO: Gemini (tối đa hai attempts) → thuật toán dự phòng khi bật; không khởi tạo provider khác. Routing chỉ là estimate từ tọa độ, không xác minh đường thực tế. Các snapshot 07/12 bên dưới vẫn giữ làm lịch sử.

## Hướng yêu cầu đã đồng bộ — 07/12/2026

[PO-2026-12-07-01](decision-log.md#po-2026-12-07-01): ngân sách chỉ nhập tổng nhóm; ẩn các khối warning/nguồn dự toán trên Proposal/Timeline; POI Detail chỉ giữ giá/giờ, giới thiệu và câu chuyện, không có nhãn draft/địa chỉ riêng/mục lục/nguồn cuối bài/nút về đầu/thông tin bổ sung. Trạng thái dữ liệu, provenance, guard và ack xem lại vẫn giữ nội bộ. PRD/FR/US/AC/Story Map/RTM đã có amendment cùng ID; không đánh giá thiếu các UI cũ đã bỏ, không suy thành nghiệm thu release.

## Snapshot local hiện tại — 07/12/2026

Yêu cầu hiện tại: cập nhật app và tài liệu theo [Figma R2 484:107](../design/heritage-editorial-r2.md). Quyền triển khai giao diện này đến từ yêu cầu trực tiếp của người dùng; không tự thay đổi phạm vi nghiệp vụ hoặc trạng thái nghiệm thu DS chính thức. Các snapshot 04/12 và cũ hơn bên dưới là lịch sử, không mô tả đầy đủ runtime hiện tại.

- Mobile đã có API mode và luồng tạo → kiểm tra độc lập → xem cảnh báo → nhận lịch → chỉnh draft → kiểm tra/xác nhận → lưu local. Không tự thay lịch đã lưu khi AI trả kết quả.
- Catalog lập lịch local: `data/poi/releases/catalog150-planner71/release.json`, 71 POI gốc có dữ liệu ước lượng được gắn trạng thái. Không suy thành Planner Verified hoặc đã import MySQL. Explore đọc chung catalog API; nội dung biên tập là sidecar riêng. 71 bài destination stories giữ draft, liên kết ID gốc; không gửi bài dài vào Planner. Xem [báo cáo](../testing/week4/r2/destination-stories.md).
- Chuỗi provider local đã được triển khai trước đợt R2: Gemini → thuật toán dự phòng khi được bật (đã giản lược ngày 08/12/2026). Mỗi provider tối đa hai lần với lỗi có thể phục hồi; lỗi cấu hình/auth/quota không bị lặp vô hạn. Kết quả dự phòng ghi rõ nguồn, không gắn nhãn AI.
- Người dùng xác nhận Free plan; key chỉ ở server. Cấu hình model/quota phải xem cấu hình server hiện hành, không chép key vào tài liệu hay app. Xem [API runtime notes](../../apps/api/README.md#planner-recovery-local).
- UI: Ivory/Deep Teal, Cormorant Garamond + Plus Jakarta Sans; ba bước Planner giữ validation cũ và không mặc định trường bắt buộc. Xem [handoff R2](../design/heritage-editorial-r2.md) và [QA R2](../testing/week4/r2/README.md).
- Chưa suy native/accessibility/offline release readiness từ kiểm tra web, test hoặc các lần provider trả JSON hợp lệ.


<a id="week4-current-authorization"></a>
## Cập nhật cấu hình local — 04/12/2026

MySQL8.0.46 local3307 đã kết nối và migration cài; runtime read-only. Người dùng xác nhận Gemini Free tier, model gemini-3.1-flash-lite/key được cấu hình server-only;1smoke request HTTP200/JSON PASS, chưa có itinerary/pilot thật. Dataset vẫn BLOCKED: worksheet4records cần field/rights/ID review, không dùng fixture làm seed. Không suy release readiness từ kết nối. Xem apps/api/README và tests/qa/week4/README; các audit cấu hình thiếu bên dưới là snapshot trước setup.

## Bổ sung 04/12/2026 — implementation phase và cấu hình còn thiếu

[PO-2026-12-04-02](decision-log.md#po-2026-12-04-02): tiếp tục source local, chưa commit/push. Shared contracts ở packages/domain; unknown/error là required-check state, Conflict chỉhard/soft. Audit máy: MySQL9.2.0 hiện có, chưa MySQL8 local xác nhận, chưa Gemini key/model, không Android device kết nối. Dataset4candidates/3fixtures chưa đủ rights/facts/coverage. Xem [setup/commands](../../apps/api/README.md) và [phase QA](../../tests/qa/week4/README.md#week4-phase-execution-20261204). Không coi synthetic E2E là live/native acceptance.

## Bổ sung 04/12/2026 — triển khai kỹ thuật local

[PO-2026-12-04-01](decision-log.md#po-2026-12-04-01) duyệt phương án kỹ thuật M09 và tiếp tục Week4 local VI1→VI2. Không push/merge; data/account/native evidence vẫn là dependencies, không tự nâng PASS. Xem [M09 specification](../architecture/m09-technical-proposal.md#week4-local-completion-proposal).

## Hiện hành — Week4 execution authorized, 02/12/2026

[PO-2026-12-02-01](decision-log.md#po-2026-12-02-01) **GRANTED WITH DEPENDENCIES** cho toàn bộ10Issue [#35–#44](https://github.com/AITravel-Team/ai-travel/issues?q=is%3Aissue%20is%3Aopen%20label%3Aweek4). Làm source đúng scope/allowlist khi phần việc đủ đầu vào; không xin lại quyền code đã được duyệt. Chặn riêng schema/provider/contracts/data/AC chưa chốt, không chặn cả Issue. Không tự coi READY là đang làm hoặc DONE.

PR34 đã merge main47372ad; DS3/Impeccable/ArtDirection/MobileUIUX cùng Shared KB hiện hành. M04/M05 chuẩn bị foundations/components; M02/M03/M08/M09 data/domain/AI/API; M01/M06/M07 tích hợp màn theo dependency; M10 QA xuyên suốt4VI. Không redesign, tự approve contracts/schema/provider, paidservice hoặc mở scope mới.

Week3 vẫn ACCEPTED WITH CONDITIONS; interaction PARTIAL, DS3-P01 OPEN ở#44;9AC incomplete/QR02/03/G1–G8 giữ nguyên. Release NOT READY. Các dòng NOT GRANTED trong snapshot Week3 dưới đây chỉ là lịch sử, không phủ định quyền mới này.


<a id="current-state-week3"></a>

## Historical — trạng thái nghiệm thu Week3 ngày01/12/2026

## Final acceptance — PO-2026-12-01-05

Week3 Documentation: **ACCEPTED WITH CONDITIONS**. DS3.0 và Visual Design: **ACCEPTED**; Electric Getaway/43 màn là official. Prototype Interaction QA/Task07C: **PARTIAL**. DS3-P01: **OPEN**, chuyển backlog QA Week4, không chặn nghiệm thu tài liệu theo quyết định PO này. Không tiếp tục sửa prototype nếu không có bằng chứng mới. Week4 Readiness: **CONDITIONAL**; Implementation Authorization: **NOT GRANTED**; Release Readiness: **NOT READY**. Giữ29Features/32 FR/28US/111AC/4VI;9AC incomplete,technical/data dependencies,QR02/03,G1–G8 không đổi. [Quyết định](decision-log.md#po-2026-12-01-05).


- Visual hiện hành: [PO-2026-12-01-03](decision-log.md#po-2026-12-01-03) duyệt DS3 Electric Getaway/full43 screens. [DS3](../design/design-system.md#design-system-v30), [official Home](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=306-284), [handoff](task07-design-handoff.md#ds3-current-handoff). DS2.1/prototype cũ là archive; các mô tả DS2.1 bên dưới giữ lịch sử. Present luồng chính đã bấm, không native/persistence/AI PASS; pending requirements/technical giữ nguyên, Week3 đã nghiệm thu có điều kiện, chưa cấp quyền Week4.


- Main đã xác minh `d7bc5c8` gồm #29/#30/#32; mobile là frontend mock, backend/database/realAI và release dataset chưa triển khai. Đây là snapshot nguồn, không GitHub live.
- [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01) nghiệm thu Task03 Balanced MVP:12 Must/10 Should/5 Could/2 Won't; ưu tiên Should07/13/19. [M03 Final Feature List](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed) duy nhất; [Approved Scope/BR/VI/gates](week-03-mvp-scope.md).
- Policy approved: catalog nhóm xác minh, realAI qua NestJS/whitelist/independent checks; ledger range/coverage/unknown; budget soft khi đủ required data; explicit ack đúng check/draft/revision; openinghours ngoài giờ xác minh hard/requiredmissing unknown. Travel-time bắt buộc cho fullfeasibility claim, không implicit mode/ETA.
- Gemini DeveloperAPI/model là ứng viên thử nghiệm ưu tiên nếu khả dụng, không provider/model cuối đã xác nhận. Retry tự động tối đa1 có kiểm soát, không billing/paid, không silent mock. Pilot12×3 được duyệt khi quota cho phép, **chưa chạy**.
- [Q04–Q08](decision-log.md#week3-decision-queue) đã duyệt từng phần; data thực/freshness/coverage, taxonomy/contract/representation, model/quota/latency/cost/retention, BAauthor/reviewer/capacity và thresholds tiếp tục PENDING. Không yêu cầu chốt lại policy đã duyệt, không đóng toàn queue.
- Native/runtime/a11y/offline cold-start chưa nghiệm thu đầy đủ; [evidence frontend](../../tests/qa/w2-10/frontend-v21/README.md) giữ đúng commit/phạm vi. Không có PASS mới từ đồng bộ tài liệu.
- [PO-2026-11-30-02](decision-log.md#po-2026-11-30-02) chấp thuận có điều kiện Task04, chọn Timeline review/ack riêng cho initial budget-soft proposal. Ack đúng proposal/validation hiện hành, đổi data/check thì invalidate; không Save-as-ack, không draft giả, không tự overwrite current/record. Hard/error/unknown required vẫn chặn; no-soft giữ manual Save. Lifecycle/identity/contract/state còn M03/M09 review.
- Pilot manifest/expected results phải khóa trước evaluation;12×3 giữ nguyên, held-out allocation chờ M08/M10. Quota/metrics/capacity và G1–G8 chưa có PASS mới.
- [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03) chính thức nghiệm thu [PRD v0.2](prd.md)/[32 FR](prd-functional-requirements.md) nghiệp vụ và chấp thuận QR dispositions; không approve technical contract/implementation/release.
- Task05 documentation trên `docs/week3-shared-knowledge-base` HEAD3c89134: [Stories](user-stories.md)/[AC](acceptance-criteria.md), [Story Map/VI/TE/Design Impact](story-map-and-value-flow.md), [RTM](requirements-traceability.md), [Review](task05-quality-review.md) đã được PO-04 nghiệm thu nghiệp vụ có điều kiện; execution NOT RUN, pending technical/data/metrics/heldout/capacity giữ nguyên.
- Task07B/C: DS3.0/43 màn được PO nghiệm thu định hướng thẩm mỹ; [closure](week-03-final-summary.md#week3-final-closure) ghi kiểm chứng và giới hạn. DS3-P01 còn OPEN/NEEDS VERIFICATION; graph không thay actual Present. Technical/data/9 AC/QR02–03/G1–G8 giữ pending; chưa mở Week4.

Entry point: AI Context này → [Decision Log](decision-log.md) → [Knowledge Base index](../design/README.md#knowledge-base-week3) → nguồn/skill phù hợp. Quy tắc nguồn và bốn trục trạng thái đặt tại [AGENTS — Shared Context Rules](../../AGENTS.md#shared-context-rules), không duy trì một KB thứ hai.

BA Toolset: deliver-prd, deliver-user-stories, deliver-acceptance-criteria, deliver-edge-cases, define-prioritization-framework, utility-pm-critic. PO/Research/Design Skills bổ trợ theo task; không cài BA library, tạo BA Agent hoặc sửa vendor. User Story Mapping/Traceability dùng Markdown/ASCII/ID/link.

Survey/raw chưa đủ đối soát; giữ các giới hạn tại [Survey Methodology](../research/survey-methodology.md) và [Evidence Register](../research/evidence-register.md). Không sửa/bù số liệu. P10 đã duyệt hướng trách nhiệm M02/M08 dataset/AI validation; người đối soát raw survey, BA author/reviewer cụ thể và availability còn Q07 PENDING.

<details>
<summary>Historical — bối cảnh các tác vụ design/local 25–26/11; không là chỉ dẫn hiện hành</summary>

### Historical — triển khai local 26/11/2026

[PO-2026-11-26-01](decision-log.md#po-2026-11-26-01) đã cho tiếp tục frontend local theo DS v2.1, gồm năm tab và các luồng SC-01–06. Không tự dời sang Week 4. [Báo cáo kiểm thử/Issue/Figma-to-Code](https://github.com/AITravel-Team/ai-travel/blob/feat/week2-frontend-v21/docs/testing/w2-10/frontend-v21/README.md) ghi actual và phần chưa xác minh. Bảo toàn local; chưa commit/push/merge/đóng Issues. PO review code/UI trước đồng bộ GitHub.

### Lịch sử đợt thiết kế — 25/11/2026

[PO-2026-11-25-02](decision-log.md#po-2026-11-25-02) phê duyệt DS v2.1/sáu màn, promote và rollout 35 màn. [Prototype v2.1 chính thức](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626), trang 09; trang 03/04/06 Archive, trang 08 Reference. [Kết quả bàn giao](../design/design-system.md#prototype-v21-final) chờ PO nghiệm thu cuối. Không tiếp tục code hoặc thay GitHub trong tác vụ này.

[PO-2026-11-24-01](decision-log.md#po-2026-11-24-01) duyệt cấu trúc **Trang chủ / Khám phá / AI Planner / Chuyến đi / Cá nhân** cho high-fidelity prototype. Home/Explore/Personal là đại diện; Planner/Trips tái dùng SC-01–06. Guest, không authentication; Explore không thêm/thay POI. Nav ẩn trong Generation/Draft/Review và các trạng thái tập trung, Back/Cancel bảo toàn dữ liệu.

Đây là phạm vi **thiết kế**, không tự mở rộng MVP hoặc cấp quyền code mới. Hiện tạm dừng chỉnh source giao diện, giữ toàn bộ local; không reset/stash/xóa, push/merge/đóng Issues. Tài liệu và Figma xong phải chờ PO review trước khi đồng bộ code. Visual teal/cyan/vàng, font hệ thống và schema giữ nguyên.

Nguồn IA/Feature/Flow duy nhất: [M03 §0](../design/m03-ux-flow-screen-specification.md#product-architecture-v2). Nguồn visual: [Design System v2.1](../design/design-system.md#ds-refinement-v21). [Figma v2.1](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626), các bản trước giữ lịch sử. Research vẫn là bằng chứng tham khảo; thiết kế không chứng minh nhu cầu thị trường, AI thật, QA hoặc runtime. BA Week 3 phân biệt nghiệp vụ approved / design-only approved / pending.


</details>

Bản đọc nhanh; chỉ tóm tắt kết quả đã duyệt tại [Decision Log](decision-log.md). Status draft của bản tóm tắt không thay đổi status approved của từng quyết định nguồn; không bổ sung phê duyệt hay cấp quyền triển khai. Sổ quyết định là nguồn ưu tiên khi có khác biệt.

## Sản phẩm và persona

Ứng dụng mobile hỗ trợ lập và chỉnh sửa lịch trình du lịch tự túc. Persona ưu tiên: **sinh viên và người trẻ 18–25 tuổi** (D01); thí điểm **Đà Nẵng–Hội An, 1–3 ngày** (D02). Ví dụ 4 ngày trong nghiên cứu ngân sách chỉ minh họa. Phạm vi tuổi là lựa chọn của PO, không phải tuyên bố khảo sát đại diện toàn bộ nhóm này.

## Mã persona

**PER-01:** sinh viên và người trẻ 18–25 tuổi đi du lịch tự túc — persona ưu tiên theo D01. Các persona tổng hợp khác trong research chưa cần gán PER-02/PER-03; không tự coi là persona ưu tiên đã duyệt.

## MVP hiện hành — đọc scope theo điều kiện

[Balanced MVP Scope](week-03-mvp-scope.md) và [FEAT-01..29](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed) theo PO-2026-11-30-01:12 Must core realAI/data/cost/check/draft/local;10 Should theo dữ liệu/capacity/QA (ưu tiên07/13/19),5 Could chỉ sau core/POconfirm,2 Won't. Không triển khai toàn29.

Structural add/delete, AIrepair, mapnhúng/cloudsync/booking/payment/auth bắt buộc không thuộc release. Externalmap/replacePOI Could; rename/deleteShould cần schema/backcompat review. Năm nhóm điều hướng giữ nguyên trong DS3.0. MockWeek2 không thay realAI target; code hiện có không chứng minh đã đạt scope mới.

## Kết quả quyết định approved by PO

| Mã | Kết quả đã chốt |
| --- | --- |
| D01 | Persona sinh viên/người trẻ 18–25 đi tự túc. |
| D02 | Đà Nẵng–Hội An, 1–3 ngày; ví dụ 4 ngày không mở rộng phạm vi. |
| D03 | MVP nhập có cấu trúc → sinh → sửa; chatbot ngân sách/cộng tác/thực chi để sau. |
| D04 | Không bắt buộc đăng nhập; lưu lịch trên thiết bị và mở lại được. |
| D05 | Nhóm xác minh POI; AI gọi qua backend; ưu tiên gói miễn phí có giới hạn. |
| D06 | Ưu tiên khả thi → phù hợp → tốc độ. |
| D07 | Offline để sau; PO-2026-11-20-01 làm rõ đọc lịch đã lưu trên thiết bị khi mất mạng là yêu cầu Tuần 2. |
| D08 | M01/PO duyệt sản phẩm; M08 kiểm tra AI; M09 kiểm tra kỹ thuật/dữ liệu; M10 kiểm thử. Đây là hệ mã mới, không ánh xạ Member xx trong research. |
| D09 | Hệ thống chỉ đề xuất thay đổi, người dùng xác nhận mới áp dụng. |
| D10 | Timeline bắt buộc; bản đồ không bắt buộc. |
| D11 | Bắt buộc: điểm đến/khu vực, ngày đi, số ngày, số người, ngân sách. Các trường khác (sở thích, phương tiện, điểm xuất phát...) tùy chọn. |
| D12 | Nhập tổng ngân sách chuyến đi; chọn cơ sở theo người hoặc cả nhóm. |
| D13 | Sửa nhiều mục trên bản nháp → kiểm tra ràng buộc, hiện hệ quả/xung đột → xác nhận cả nhóm một lần; chưa xác nhận không áp dụng. |

Nguồn và phạm vi từng phê duyệt: [Decision Log](decision-log.md), PO-2026-11-18-01/02/03. D05 chưa duyệt provider/hạn mức chi; D06 chưa duyệt ngưỡng số hay lịch review.

## Thuật ngữ

**PO:** Product Owner; **MVP:** phạm vi sản phẩm tối thiểu đã chốt; **POI:** địa điểm quan tâm; **timeline:** lịch hoạt động theo thứ tự và thời gian; **bản nháp:** nơi chỉnh sửa trước xác nhận, khác lịch hiện hành; **khả thi:** đáp ứng ràng buộc được thống nhất, ngưỡng chi tiết còn mở. **Dxx:** quyết định; **INS-xx:** insight có nguồn; **FR:** yêu cầu chức năng; **US:** user story. Chưa có PRD/US approved; FR trong research vẫn là đề xuất nếu chưa được duyệt riêng.

## Câu hỏi còn mở — đọc cùng Decision Queue Week 3

Nguồn hiện hành của Q04–Q08 là [Decision Queue](decision-log.md#week3-decision-queue). Danh sách OQ bên dưới tóm tắt phạm vi còn lại; các phần đã được PO giải quyết không phải câu hỏi cần quyết định lại. Không thay đổi Research/Open Questions gốc trong đợt này.

- OQ-01/02: nguyên tắc precision đã duyệt tại PO-2026-11-21-01; format/rounding hiển thị, bounds và trần tiền chưa chốt; coverage, VND nguyên > 0, giữ tổng nhóm và không gán sở thích/phương tiện đã approved.
- OQ-03: corehard time/overlap được bổ sung closedverified openinghours hard; requiredhours/costunknown chặn; budgetover/risk soft khi đủ requiredcosts; explicit ack bind check/draft/revision đã duyệt PO-2026-11-30-01. Taxonomycode/contract/representation còn pending, không phải policy pending toàn bộ.
- OQ-04/D-OQ-05: schema/storage, tên/xóa/lỗi đọc, lifecycle ngoài hành vi Sửa tiếp/Hủy/Từ chối đã chốt; R2-02/R3-05 chỉ được duyệt từng phần.
- OQ-05/06: provider/model, quota/trần chi/fallback và tiêu chuẩn xác minh POI.
- OQ-07: baseline, ngưỡng MVP, tập kiểm thử và ngày review.
- OQ-08/09/10: bổ sung bằng chứng, đối soát khảo sát và chia sẻ chỉ đọc.

Trạng thái từng chủ đề lấy từ D/PO tương ứng, gồm các bản bổ sung sau 20/11; [Decision Queue Week 3](decision-log.md#week3-decision-queue) quản lý Q04–Q08. [Open Questions](../research/open-questions.md) giữ lịch sử; không tự đóng cả mã OQ hoặc yêu cầu chốt lại phần đã approved.

## Tài liệu chính

[Mục lục](../README.md) · [Decision Log](decision-log.md) · [Problem Statement](problem-statement.md) · [Evidence Register](../research/evidence-register.md) · [Research Index](../research/README.md) · [Synthesis](../research/research-synthesis.md) · [Validation Plan](../research/validation-plan.md) · [Data Feasibility](../research/data-feasibility.md).

## Quyết định bổ sung Tuần 2 của M01

Nguồn: [PO-2026-11-20-01](decision-log.md#po-2026-11-20-01), làm rõ bằng [PO-2026-11-20-02](decision-log.md#po-2026-11-20-02). D01–D13 giữ nguyên; file vẫn draft vì còn chi tiết pending.

- Visual hiện hành: Electric Getaway DS3.0, Navy/Cobalt/Lime, Outfit/Plus Jakarta Sans; [DS3](../design/design-system.md#design-system-v30). DS2.1/teal-cyan-vàng chỉ historical. Figma không thay contracts/Decision Log về hành vi.
- Budget/input: VND nguyên > 0; người 1–10; theo người/nhóm, chuyển basis giữ tổng nhóm. Tính ăn uống/di chuyển nội vùng/vé; loại trừ lưu trú/đi-đến khu vực/chi cá nhân. Tổng nhóm nguyên VND là chuẩn; hiển thị/người xấp xỉ khi chia lẻ, không tính ngược tổng từ số làm tròn (PO-2026-11-21-01). Không tự gán sở thích/phương tiện.
- Conflict: thời gian không hợp lệ/chồng giờ là hard và chặn; check error/unknown giữ draft, không apply; soft-only được xác nhận nếu không hard/error/unknown. Taxonomy/biên chi tiết vẫn pending.
- Save: thủ công từ Timeline; reopen cả không mạng; chuyến mới tạo record, chuyến đã mở cập nhật đúng record. Lỗi lưu giữ dữ liệu và cho thử lại. Prototype dùng schema 0.2 theo phê duyệt phạm vi; migration không được tự thực hiện, recovery/lifecycle chưa duyệt giữ pending và native reopen còn cần evidence.
- Draft: chỉ sửa giờ/tên nhiều mục; review tổng hợp rồi xác nhận. Sửa tiếp giữ draft; Hủy/Từ chối phải xác nhận bỏ thay đổi, không đổi current. Lifecycle khác chưa chốt; không yêu cầu draft lâu dài.
- Sinh lịch lỗi: Thử lại hoặc về form giữ dữ liệu; kết quả trễ không tự chuyển màn hình. Timeout/retry/unknown/Hủy đang loading và navigation chi tiết chưa được duyệt toàn bộ.

[Kế hoạch bàn giao Week 2](../planning/week-02-plan.md#m01-handoff) giữ nguồn lịch sử/phạm vi đã giao. Snapshot hiện tại đã có SC-01–06 prototype trên main nhưng chưa nghiệm thu native đầy đủ. Task code tiếp theo vẫn cần scope/allowlist và quyền tương ứng; KB sync không cấp lệnh code mới.

## Baseline kỹ thuật hiện hành

[PO-2026-11-21-01](decision-log.md#po-2026-11-21-01) duyệt Activity.name độc lập POI; Conflict object và Generation/Check status riêng; check gắn draft ID/revision, sửa mới làm stale; chặn notChecked/checking/hard/error/unknown, soft-only sau review. ActionButton dùng label/busy/disabled/variant/onPress/accessibilityLabel, giữ variants hiện có. Tổng nhóm nguyên VND là chuẩn; chỉ input mới tính lại tổng, đổi basis chỉ đổi hiển thị. Taxonomy/rounding hiển thị chưa chốt giữ pending.

Historical — phạm vi đợt baseline 21/11 chỉ contract/validator/fixture test/tài liệu, không tự mở toàn bộ Day 3. Frontend prototype về sau đã tích hợp theo snapshot ở đầu file; quyền hiện tại là docs-only KB sync. Storage schema "0.2" không tự migrate dữ liệu "0.1"; lỗi version phải được báo, không xóa dữ liệu.
