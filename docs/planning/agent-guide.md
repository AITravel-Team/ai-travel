---
status: draft
version: "0.1"
updated: 2026-11-19
architecture_status: proposed
execution_authorized: false
---

# Tuần 2 — Agent Guide

Đọc [AI Context](../product/ai-context.md), [Decision Log](../product/decision-log.md), root/mobile AGENTS, rồi [kế hoạch/task/gate](week-02-plan.md) và [contract liên quan](../design/design-system.md). Đây là hướng dẫn dùng nhiều AI Agent, không tạo Agent hoặc Skill mới. Phương pháp Prompt + Codex + mobile-uiux-pro-max được chấp thuận có điều kiện; đề xuất kỹ thuật dưới đây vẫn **proposed**, chưa cho phép code/install/Git.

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

W2-06-D2, owner M06, docs-only/read-only review; nguồn D11/D12; input Component/Screen/Mock contracts v0.1. Output: danh sách props/fields thiếu và AC form đề nghị. File edit allowlist: none; gửi nhận xét cho M03/M05/M02 tích hợp. Không viết TripInputScreen hoặc tự chọn currency/default.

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

Expo + React Native + TypeScript và mock-only là định hướng đã được người dùng chấp thuận có điều kiện. Router, version SDK/RN, UI/storage package, platform đầu tiên và state implementation chưa được chọn. Không sao chép version cũ từ framework pack của skill hoặc chạy generator vào apps/mobile đang có README/AGENTS.

M09 cần kiểm tra version tương thích ở thời điểm được phép triển khai, trình package delta cụ thể; chưa có lệnh cài dependency. Không thay đổi pnpm/Turbo hoặc tạo shared package nếu chưa có nhu cầu và quyền phù hợp.

### 2. Navigation để lựa chọn

| Phương án | Lợi ích và đánh đổi | Review |
| --- | --- | --- |
| A: Expo Router, file-based, route mỏng trong src/app | Dễ kiểm kê route và giao owner; cần giữ presentation/module ngoài app để không tạo route ngoài ý muốn | Đề xuất ưu tiên để M01/M09 xem xét; chưa selected |
| B: navigation stack khai báo tập trung với thư viện được review riêng | Route/state orchestration tập trung; cần chốt dependency và cấu hình thêm | Phương án thay thế, chưa selected |

Không cài cả hai giải pháp cạnh tranh để giữ lựa chọn mở. Không tự thêm bottom tabs, login, map hay deep-link sharing như tính năng MVP.

Nguồn chính thức đã đọc ngày 19/11/2026: [Expo Router introduction](https://docs.expo.dev/router/introduction/) mô tả file-based routing; [Router notation](https://docs.expo.dev/router/basics/notation/) mô tả src/app và _layout. Đây là căn cứ cơ chế, không xác nhận code dự án đã chạy.

### 3. Cây cấu trúc đề xuất cho phương án A

Đây là sơ đồ tài liệu, không có file source nào dưới đây được tạo. Paths cuối phải được M01/M09 duyệt và đưa vào allowlist task.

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
| prototype state/mock gateway/storage | M09 | M06/M07 consumers, M10 cases | Không gọi real Gemini/AI/NestJS/MySQL; local persistence là quyết định riêng |

State proposal: một owner current itinerary, một draft tách biệt, một review/check result gắn draft; UI phát events qua contracts. Cách dùng Context/reducer hay state library chưa selected; không thêm state dependency nếu chưa có review. Component không làm side effects apply/save/navigation.

### 5. Monorepo và môi trường

Giữ apps/*, packages/*, package TypeScript hiện có và .agents vendor. Tài liệu [Expo monorepos](https://docs.expo.dev/guides/monorepos/) xác nhận hỗ trợ workspace và cấu hình Metro tự động với expo/metro-config; không thêm cấu hình Metro thủ công trước khi có bằng chứng cần thiết. Phải kiểm tra phiên bản được chọn và pnpm hiện tại trước khi khởi tạo; không suy ra cấu hình đã chạy chỉ từ tài liệu.

Dùng mock adapter nội bộ, không API keys/real endpoints/DB connection. Các env/feature flags có thể cần sau này phải có mục đích và được review; không tự tạo .env. Android/iOS/web là lựa chọn môi trường đánh giá, phải ghi rõ nền tảng thực đã thử, không suy ra web PASS là mobile PASS.

### 6. Đề nghị M01/M09 duyệt

[ ] A hoặc B cho navigation; [ ] route/state mapping; [ ] cây source và ownership; [ ] local storage policy theo OQ-04; [ ] mock shape/state boundaries; [ ] target device/platform; [ ] version/SDK/package delta khi được phép; [ ] task nền Expo riêng và file allowlist. Tất cả pending.

Day 3 foundation task đề nghị chỉ khởi tạo app/presentation shell sau lệnh rõ ràng; không tự triển khai business behavior còn TBD. Hiện chưa khởi tạo, cài đặt hoặc chạy bất kỳ source nào.

## Ownership tài liệu sau tinh gọn

M01 điều phối `week-02-plan.md` (M10 sở hữu nội dung QA); owner bốn section `design-system.md` theo [quy tắc đồng bộ](../design/design-system.md#sync); M09 điều phối `agent-guide.md`, các owner review phần liên quan. Một lượt ghi một file; dùng patch/nhận xét để tổng hợp, không để hai Agent sửa cùng file kể cả khác section. Ownership code chỉ là đề xuất ở trên, chưa có source.

Trạng thái và gate có một nguồn chính tại [kế hoạch](week-02-plan.md#day3); không sao chép thành một gate riêng ở Agent Guide. Chỉ tiến Day 3 khi có bằng chứng và lệnh triển khai rõ ràng.
