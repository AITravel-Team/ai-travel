---
status: draft
version: "0.2"
updated: 2026-11-28
architecture_status: proposed
execution_authorized: docs_only_KB_sync
---

# Agent Guide — Shared Knowledge Base và Week 3

## Hiện hành — PO-2026-11-28-01

Đọc [root AGENTS](../../AGENTS.md#shared-context-rules) → [AI Context](../product/ai-context.md#current-state-week3) → [Decision Log](../product/decision-log.md) → [Knowledge Base index](../design/README.md#knowledge-base-week3). Quy tắc nguồn/status tập trung tại root AGENTS; không tạo KB, Agent hoặc Skill mới.

Snapshot 28/11/2026: main [3c89134](https://github.com/AITravel-Team/ai-travel/commit/3c89134349eccdd9fada480517b1e215e6416113) đã có frontend prototype; backend/database/AI thật chưa triển khai. Lịch [5 tuần](../product/roadmap.md#course-plan-five-weeks) là hiện hành. Mock Week 2 không quyết định giới hạn sản phẩm cuối.

BA Toolset: deliver-prd, deliver-user-stories, deliver-acceptance-criteria, deliver-edge-cases, define-prioritization-framework và utility-pm-critic. Dùng skill bổ trợ PO/Research/Design khi nhiệm vụ/dữ liệu phù hợp; đọc SKILL.md, không tự gọi mọi skill/workflow hoặc sửa vendor.

### Task contract dùng chung

```text
TASK / OWNER / REVIEWER: xác nhận người phụ trách; chưa có thì ghi pending
MỤC TIÊU / OUTPUT / PHASE: task KB không tự viết PRD hoặc code
BASELINE: branch/commit/ngày + nguồn main/PR/local đã kiểm tra
NGUỒN: INS/PER/D/PO/SC và link Feature/Flow/Figma liên quan
APPROVAL: approved/design-only/proposed/pending/deferred/historical, đúng scope
ACTUAL: artifact location / implementation / verification là các trục riêng
SKILL: chọn theo mục tiêu; references cần dùng
ALLOWLIST / PROTECTED: file được sửa và công việc local cần giữ
DEPENDENCY / DECISION QUEUE: phần độc lập tiếp tục; phần thiếu không tự suy
CHECKS / EVIDENCE: kiểm phù hợp, ghi actual và NOT RUN/BLOCKED nếu chưa kiểm
QUYỀN THAO TÁC: branch/worktree/docs/code/install/GitHub/commit/push tách riêng
DỪNG: báo diff/kết quả, chờ PO tại gate được yêu cầu
```

Phạm vi KB sync hiện tại: chỉ 10 file tài liệu được PO nêu, trên nhánh riêng từ main mới nhất; không viết PRD/Stories, code/Figma, cài skill hoặc commit/push/merge/thay Issues/PR. Sau báo cáo dừng để PO review trước Task 02. Việc chấp thuận phương pháp không cấp quyền tự chạy cả chuỗi sáu task.

[Decision Queue Q04–Q08](../product/decision-log.md#week3-decision-queue) là nguồn pending: MVP cuối, mức AI/backend thật, soft-review, BA/research ownership và dataset/provider/metrics/quality. Không lấy ví dụ dưới đây làm quyết định mới hoặc khởi tạo lại app đã có.

### Quy tắc bảo toàn và bàn giao

Kiểm tra Git/remote/HEAD và local changes trước khi sửa. Dùng worktree riêng khi cần, không reset/stash/xóa/ghi đè công việc có sẵn. Một owner cho shared file; thay đổi ngoài allowlist cần quyền tương ứng. Developer và QA tiếp nhận PRD/Stories/AC approved sau này, kèm source, dependency và cách verification; không nâng prototype/code/merge thành sản phẩm đã nghiệm thu.

<details>
<summary>Historical — hướng dẫn/ví dụ Day 1–2; quyền “chưa code/chưa Git” chỉ mô tả đợt cũ</summary>

## Historical — Agent Guide Tuần 2 (nguồn 20–21/11/2026)

Đọc [AI Context](../product/ai-context.md), [Decision Log](../product/decision-log.md), root/mobile AGENTS, rồi [kế hoạch/task/gate](week-02-plan.md) và [contract liên quan](../design/design-system.md). Đây là hướng dẫn dùng nhiều AI Agent, không tạo Agent hoặc Skill mới. Phương pháp Prompt + Codex + mobile-uiux-pro-max được chấp thuận có điều kiện; đề xuất kỹ thuật dưới đây vẫn **proposed**, phần sản phẩm mới approved theo PO-2026-11-20-01 không tự cho phép code/install/Git.

<a id="prompt"></a>

## Prompt-driven UI Development

Áp dụng cùng [AGENTS](../../AGENTS.md), [AI Context](../product/ai-context.md) và [baseline](week-02-plan.md#baseline). Không tạo skill mới. Task chuẩn bị hiện tại chỉ được sửa tài liệu; mẫu dưới không cấp quyền code/install/Git.

UI task phải chỉ rõ mục tiêu người dùng, platform/framework, hierarchy, states thực sự áp dụng, safe area/target/a11y và tokens theo Skill. Một theme là giới hạn Tuần 2; không tự thêm dark mode, GPS, login, map hoặc offline đầy đủ từ checklist upstream. Đọc SKILL.md rồi chỉ 1–3 references phù hợp; giữ nguyên Skills. Tác vụ tinh gọn tài liệu không sinh UI và không chạy validator ứng dụng.

## Mẫu prompt dùng chung

```text
TASK ID / PARENT W2:
OWNER / REVIEWER:
MODE: docs-only | code (chỉ khi có lệnh riêng)
MỤC TIÊU / OUTPUT:
NGUỒN: đường dẫn + mã Dxx; SC tạm; OQ còn mở
ĐÃ APPROVED: ghi đúng nội dung và phạm vi
PROPOSED / TBD: không tự điền quyết định thiếu
SKILL: mobile-uiux-pro-max cho UI/UX; none nếu kỹ thuật đơn giản
INPUT: contracts và version; fixture ID; review/approval evidence
ALLOWLIST: file cụ thể được sửa/tạo; nêu protected files
DEPENDENCIES: task/contract đã sẵn sàng và điểm còn bị chặn
HÀNH VI / STATES: input/output, controlled state, actions, lỗi, draft/committed
AC: tiêu chí có thể kiểm tra, dẫn Dxx
KIỂM TRA: lệnh đã được cho phép hoặc manual steps; evidence cần thu
QUYỀN THAO TÁC: install/start/branch/PR/commit/push có hay không
KHÔNG LÀM: real AI/API/MySQL, scope creep, sửa upstream, đổi shared files ngoài quyền
BÁO CÁO: files/diff, kết quả thực tế, lỗi/TBD/NOT VERIFIED, dependency mới
```

## Trình tự bắt buộc

1. Đọc root/mobile AGENTS, AI Context, quyết định và contract liên quan; kiểm tra Git status, thay đổi có sẵn và file owner.
2. Xác nhận task có D được duyệt và allowlist phù hợp. Screen ID/Task ID không thay quyền sản phẩm.
3. Với UI, đọc mobile-uiux-pro-max/SKILL.md và chỉ references cần thiết. Prompt không ép thêm map/login/offline/permissions chỉ để đủ checklist; đánh dấu N/A có lý do.
4. Thiếu OQ làm thay đổi hành vi thì hỏi, dừng nhánh phụ thuộc; có thể tiếp tục phần độc lập được phép. Không mặc định lỗi/unknown là success.
5. Không tự chọn package, sửa manifest/lockfile/router/shared component. Request thay đổi qua M09 hoặc M05/M04; owner cập nhật sau review.
6. Chỉ sửa allowlist. Review diff, chạy kiểm tra được phép và thực sự phù hợp; không chạy app/test trong docs-only.
7. Báo rõ mock-only, pending và phần chưa xác minh. Không viết PASS khi chưa chạy hoặc khi lỗi bị runner bỏ qua.

## Chống sửa chồng nhau

Một owner cho mỗi shared file; M06/M07 dùng contract của M05, không tự tạo duplicate. M09 điều phối tích hợp, không sửa thay mọi module. Hai Agent không đồng thời sửa cùng file. Branch/PR/review là phương án đã nêu trong baseline, phải có quyền thực thi trước khi thao tác; prompt hiện tại không cho phép commit/push.

## Ví dụ task review được phép ở Day 2

W2-06-D2, owner M06, docs-only/read-only review; nguồn D11/D12; input Component/Screen/Mock contracts v0.1. Output: danh sách props/fields thiếu và AC form đề nghị. File edit allowlist: none; gửi nhận xét cho M03/M05/M02 tích hợp. Không viết TripInputScreen; currency VND đã được PO duyệt ngày 20/11, default và chi tiết chưa chốt không tự chọn.

## Task và quyền trước khi giao Agent

Mỗi task dùng mẫu prompt duy nhất phía trên. Task cha/con và gate ở kế hoạch; trước code cần allowlist source cụ thể do M09 đề xuất và được duyệt. Không suy ra quyền sửa toàn bộ apps/mobile từ vai trò.

<a id="git"></a>

## Git branch/PR workflow và review code AI

Quy trình Git đề xuất sau khi được cho phép triển khai: mỗi thành viên/task làm trên branch riêng; gửi Pull Request; owner xem diff do AI tạo trước gửi; reviewer kiểm tra scope/contracts/evidence trước merge; M09 điều phối thứ tự tích hợp. Task phụ thuộc chỉ tích hợp sau contract/nền tương ứng. Không hai Agent đồng thời sửa cùng file, kể cả trên hai branch; chỉ định một owner cho shared file.

Chỉ M09 xử lý thay đổi dependency/config đã được cho phép, không tự thêm package hoặc đổi kiến trúc; M04/M05 không tự sửa manifest. Review phải trả về owner lỗi, không chuyển toàn bộ cho M09. Kế hoạch Git này không phải lệnh tạo branch/PR/commit/push ở tác vụ hiện tại.

Không sửa upstream, không chạy updater, không tự chạy workflow nhiều bước. UI task dùng mobile-uiux-pro-max khi phù hợp; task cấu hình đơn giản không cần tự gọi PO Skills. Prompt không được biến fixture thành nghiên cứu đã xác minh hoặc mở rộng MVP.

Checklist review đề xuất trước PR/merge (chưa thực thi):

- [ ] Owner đọc từng diff, xác minh D/task/allowlist và contract version; không merge vì AI nói đã xong.
- [ ] Reviewer đúng chuyên môn: M04 tokens, M05 component, M03 flow, M08 AI copy, M09 kỹ thuật/dữ liệu; M10 xác minh test evidence. M01 duyệt thay đổi hành vi/phạm vi.
- [ ] Không secret/real AI/API/DB; không thay package/lockfile/config ngoài quyền; mock và unknown có nhãn.
- [ ] Kiểm tra draft/committed, batch confirm, error paths và lưu local đúng policy; typecheck/lint/test chỉ khi có script thật và được phép chạy.
- [ ] Ghi actual checks, failures, NOT VERIFIED, issue owner và retest; static validator không thay runtime/a11y.
- [ ] M09 xếp thứ tự tích hợp nền/contracts trước consumers; lỗi trả module owner; nhánh phụ thuộc chưa duyệt không merge.

Tên branch có thể dùng `w2/<task>-<short-name>` sau khi nhóm thống nhất, không phải quy ước đã approved. Mọi thao tác branch/PR/merge/commit/push phải nằm trong quyền task; hiện không thực hiện thao tác nào.

<a id="expo"></a>

## Đề xuất Expo/React Native, navigation và file ownership

Owner M09; M01 duyệt phạm vi; M03/M04/M05/M06/M07 review consumers. **Proposed, chưa phải ADR accepted hoặc lệnh khởi tạo.** Nguồn sản phẩm: [D03/D04/D05/D09/D10/D13](../product/decision-log.md); [baseline](week-02-plan.md#baseline).

### 1. Những gì đã và chưa được chọn

Expo + React Native + TypeScript và mock-only là định hướng đã được người dùng chấp thuận có điều kiện. Shell hiện có từ fe24f9b dùng Expo Router, Expo 58.0.26, React Native 0.88.1, React 19.3.0 và TypeScript theo manifest. UI/storage package mới, platform chạy kiểm thử và state implementation cần task/review riêng; không khởi tạo lại shell. Không sao chép version cũ từ framework pack của skill hoặc chạy generator vào apps/mobile đang có README/AGENTS.

M09 cần kiểm tra version tương thích ở thời điểm được phép triển khai, trình package delta cụ thể; chưa có lệnh cài dependency. Không thay đổi pnpm/Turbo hoặc tạo shared package nếu chưa có nhu cầu và quyền phù hợp.

### 2. Navigation để lựa chọn

| Phương án | Lợi ích và đánh đổi | Review |
| --- | --- | --- |
| A: Expo Router, file-based, route mỏng trong src/app | Dễ kiểm kê route và giao owner; cần giữ presentation/module ngoài app để không tạo route ngoài ý muốn | Shell hiện có đã dùng Expo Router; route/state mapping nghiệp vụ chờ M01/M09 review |
| B: navigation stack khai báo tập trung với thư viện được review riêng | Route/state orchestration tập trung; cần chốt dependency và cấu hình thêm | Phương án thay thế, chưa selected |

Không cài cả hai giải pháp cạnh tranh để giữ lựa chọn mở. Không tự thêm bottom tabs, login, map hay deep-link sharing như tính năng MVP.

Nguồn chính thức đã đọc ngày 19/11/2026: [Expo Router introduction](https://docs.expo.dev/router/introduction/) mô tả file-based routing; [Router notation](https://docs.expo.dev/router/basics/notation/) mô tả src/app và _layout. Đây là căn cứ cơ chế, không xác nhận code dự án đã chạy.

### 3. Cây cấu trúc đề xuất cho phương án A

Đây là cây đề xuất cho module sản phẩm. package/app/tsconfig, src/app wrappers, Screen, theme tạm và FoundationScreen đã tồn tại; các routes/features nghiệp vụ còn đề xuất. Không ghi đè shell hoặc suy ra đã có SC-01–06. Paths cuối phải được M01/M09 duyệt và đưa vào allowlist task.

```text
apps/mobile/
  AGENTS.md, README.md                    giữ nội dung hiện tại
  package.json, app.json, tsconfig.json    M09, sau khi được phép
  src/
    app/
      _layout.tsx                        M09: providers/navigation
      index.tsx                          M09: wrapper Trip Input
      itinerary.tsx                      M09: wrapper Timeline/Draft/Review
      saved.tsx                          M09: chỉ nếu PO chọn surface riêng theo OQ-04
    theme/                               M04: semantic tokens/theme
    components/ui/                       M05: components/variants theo contract
    features/
      trip-input/                        M06: SC-01
      generation/                        M06: SC-02
      saved-itinerary/                   M06: SC-06 presentation, không tự chọn storage
      itinerary/                         M07: SC-03/04/05
    mocks/                               M02: fixture content; M08 review AI
    prototype/                           M09: mock orchestration, current/draft state
    storage/                             M09: chỉ sau policy và quyền dependency
```

SC-02 có thể là state của entry route; SC-04/05 có thể là mode/panel của itinerary. Số screen ID không ép số route. Không thêm API app/module, packages/contracts hay database code trong tuần 2.

### 4. Ownership và shared boundaries

| Phạm vi tương lai | Owner sửa | Consumer/reviewer | Ranh giới |
| --- | --- | --- | --- |
| Manifest, router wrappers, app config | M09 | M01 scope; M06/M07 navigation needs | Chỉ sau package/version review và quyền cài |
| theme | M04 | M05/M10 | Consumer không thêm raw styles để né token |
| components/ui | M05 | M04/M06/M07 | Props change qua contract review, không duplicate component |
| features Part A | M06 | M03/M08/M10 | Không sửa provider/config/shared components |
| features Part B | M07 | M03/M08/M10 | Không mutate committed trước confirm |
| mocks content | M02 | M08 nội dung, M09 shape | Một source fixture; không coi mock là POI verified |
| prototype state/mock gateway/storage | M09 | M06/M07 consumers, M10 cases | Không gọi real Gemini/AI/NestJS/MySQL; manual save/reopen local offline đã được PO duyệt; library/schema/record policy còn pending |

State proposal: một owner current itinerary, một draft tách biệt, một review/check result gắn draft; UI phát events qua contracts. Cách dùng Context/reducer hay state library chưa selected; không thêm state dependency nếu chưa có review. Component không làm side effects apply/save/navigation.

### 5. Monorepo và môi trường

Giữ apps/*, packages/*, package TypeScript hiện có và .agents vendor. Tài liệu [Expo monorepos](https://docs.expo.dev/guides/monorepos/) xác nhận hỗ trợ workspace và cấu hình Metro tự động với expo/metro-config; không thêm cấu hình Metro thủ công trước khi có bằng chứng cần thiết. Phải kiểm tra manifest/lockfile và pnpm hiện tại trước task trên shell đã có; không suy ra cấu hình đã chạy chỉ từ tài liệu.

Dùng mock adapter nội bộ, không API keys/real endpoints/DB connection. Các env/feature flags có thể cần sau này phải có mục đích và được review; không tự tạo .env. Android/iOS/web là lựa chọn môi trường đánh giá, phải ghi rõ nền tảng thực đã thử, không suy ra web PASS là mobile PASS.

### 6. Đề nghị M01/M09 duyệt

[ ] xác nhận route mapping trên Expo Router hiện có; thay router cần quyết định riêng; [ ] route/state mapping; [ ] cây source và ownership; [ ] cơ chế storage/record/recovery theo phần OQ-04 còn pending; [ ] mock shape/state boundaries; [ ] target device/platform; [ ] version/SDK/package delta khi được phép; [ ] task nền Expo riêng và file allowlist. Các mục kỹ thuật chưa review vẫn pending; sản phẩm đã approved đúng phần PO-2026-11-20-01, không mặc định đã hoàn thành các checkbox.

Day 3 task đề nghị chỉ bổ sung phần presentation/routing còn thiếu trên shell hiện có sau lệnh rõ ràng; không tự triển khai business behavior còn TBD. Shell đã được khởi tạo theo quyền riêng trước đó; tác vụ đồng bộ hiện tại không cài dependency, chạy app hoặc viết source mới.

## Ownership tài liệu sau tinh gọn

M01 điều phối `week-02-plan.md` (M10 sở hữu nội dung QA); owner bốn section `design-system.md` theo [quy tắc đồng bộ](../design/design-system.md#sync); M09 điều phối `agent-guide.md`, các owner review phần liên quan. Một lượt ghi một file; dùng patch/nhận xét để tổng hợp, không để hai Agent sửa cùng file kể cả khác section. Ownership nghiệp vụ vẫn là đề xuất; shell đã có source nhưng SC-01–06 chưa được triển khai/nghiệm thu.

Trạng thái và gate có một nguồn chính tại [kế hoạch](week-02-plan.md#day3); không sao chép thành một gate riêng ở Agent Guide. Chỉ tiến Day 3 khi có bằng chứng và lệnh triển khai rõ ràng.


<a id="po-week2-boundaries"></a>

## Áp dụng PO-2026-11-20-01 trong task Agent

Nguồn duy nhất: [bản ghi PO](../product/decision-log.md#po-2026-11-20-01). Ghi approved cụ thể vào prompt, kèm phần pending; không dùng thông điệp “PO đã duyệt” để triển khai mọi nhánh.

- M04/M05: hướng chàm–vàng nghệ/nền trắng, font hệ thống, scale spacing/radius được duyệt có điều kiện; chưa suy ra mọi HEX/alias/target/elevation hoặc props interface approved.
- M06: coverage ăn uống/di chuyển nội vùng/vé, loại trừ lưu trú/đi-đến khu vực/chi cá nhân; VND nguyên >0, người 1–10, giữ tổng nhóm khi đổi basis; precision giữ tổng nhóm đã approved; format display và đổi số người không có input mới còn pending. Không gán sở thích/phương tiện. Sinh lịch lỗi retry/về form giữ input, late result không tự chuyển. Lưu manual Timeline, record mới/cập nhật đúng record đã mở, lỗi lưu giữ dữ liệu/cho retry; library/schema/lỗi đọc vẫn pending.
- M07: chỉ sửa giờ/tên; hard thời gian không hợp lệ/chồng giờ chặn, error/unknown không apply; soft-only được confirm nếu không hard/error/unknown. Biên/taxonomy chi tiết còn pending. Sửa tiếp giữ draft; Hủy/Từ chối xác nhận bỏ thay đổi, không đổi current; navigation/background khác chưa duyệt.
- M09: review naming/enum/mapping, state ownership, storage/schema/record policy và file allowlist. Không tự chốt giá trị sản phẩm chưa có căn cứ; báo M01. Review này không cấp quyền install/code.
- M10: đối chiếu quyết định mới để chuẩn bị expected; không sửa hoặc coi evidence baseline cũ thành kết quả kiểm tra mới. Điều kiện a11y/readability cần kiểm tra thực tế, không gán PASS từ phê duyệt sản phẩm.

Status file/kiến trúc vẫn draft/proposed, execution_authorized false. Cần lệnh riêng trước khi code; không commit/push/tạo PR trong lượt đồng bộ hiện tại.

### Áp dụng làm rõ PO-2026-11-20-02

[Bản ghi mới](../product/decision-log.md#po-2026-11-20-02) ưu tiên tại phần được làm rõ; không dùng pending cũ để phủ nhận quyết định mới hoặc tự duyệt toàn bộ R2-02/R3-05. Bản ghi 20/11 giữ lịch sử; precision và check revision đã được làm rõ tại PO-2026-11-21-01. M09 đồng bộ enum/shape, request identity, storage/new-update/recovery và file allowlist; owner rà soft taxonomy/biên hard. Không tự cài package, đổi router, code hoặc coi mock là kiểm chứng thực địa. Chưa task code nào được mở chỉ bởi phê duyệt sản phẩm.


### Baseline contract 21/11/2026

Đọc [PO-2026-11-21-01](../product/decision-log.md#po-2026-11-21-01), [contracts chung](../design/design-system.md), sau đó types.ts. Không định nghĩa Activity/Conflict/Budget hay ActionButton props riêng trong feature. Activity.name không rename POI. Check identity gồm draft ID/revision; thay đổi mới invalidates check, notChecked/checking/hard/error/unknown chặn, soft-only chỉ sau review. Generation lifecycle riêng, unknown không success. Không tự thêm taxonomy soft.

Canonical groupTotalVnd nguyên VND phải được giữ khi đổi basis; số/người chia lẻ chỉ hiển thị xấp xỉ và không là input mới. Storage schema "0.2" từ chối version cũ, không clear/migrate ngầm; migration pending. Runtime UI/reducer/budget/check helpers chưa được triển khai hoặc cấp quyền trong lần đồng bộ này. Chỉ validator/fixture tests và types hiện có được cập nhật; typecheck và storage tests phải chạy lại trước commit/push.


</details>
