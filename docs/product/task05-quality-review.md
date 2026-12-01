---
artifact: task05-quality-review
version: "0.1"
created: 2026-11-30
status: conditionally_accepted_business_documentation
approval: accepted_by_PO_with_pending_dependencies
acceptance_record: PO-2026-11-30-04
baseline: PO-2026-11-30-03
review_mode: inline_execution_codex
---

# Task05 Quality Review

Artifacts: [Stories](user-stories.md), [AC](acceptance-criteria.md), [Story Map/Value Flow](story-map-and-value-flow.md), [RTM](requirements-traceability.md). Baseline: [PRD/FR nghiệp vụ đã nghiệm thu](decision-log.md#po-2026-11-30-03), [Scope/BR/VI](week-03-mvp-scope.md). Task05 được nghiệm thu có điều kiện theo [PO-04](decision-log.md#po-2026-11-30-04); không suy acceptance từ PRD hoặc execution evidence.

Method: `utility-pm-critic` inline trên Codex theo canonical `.agents/agents/pm-critic.md`; đọc SKILL/template/example của `deliver-user-stories`, `deliver-acceptance-criteria`, `deliver-edge-cases`. Không tạo sub-agent, không coi review inline là review độc lập hoặc runtime evidence. P0=Blocker, P1=Major, P2=Minor, P3=Suggestion.

## 1. Findings còn mở

### Major / P1 — T5-F01: Technical/data readiness và9expected còn thiếu

**Location:** các AC INCOMPLETE_EXPECTED/BLOCKED, TE-01..05/07, PD-01/03/04/05/08/09. **Issue:** có9 AC chưa có expected hoàn chỉnh tại biên ngày, people/numeric bounds, relevance rubric, opening boundary, mixed-record recovery, title limits, delete-active, retention và travel boundary. Các AC logical khác chưa có contract/data/fixture đủ để nghiệm thu integration. **Impact:** không thể giao code/QA như mọi expected/identity/schema đã khóa. **Fix:** giữ riêng102 AC có expected logical và9incomplete; M03/M09 cùng các vai trò dữ liệu/QA giải quyết dependency theo P10, M01 review nếu có businessrule mới. Không tự đặt ngưỡng/field hoặc đóng QR-02 vì đã có story map. **Disposition:** ACCEPTED_PENDING_TECHNICAL_DATA_REVIEW — PO-04; dependency vẫn mở, không là thay scope.

### Major / P1 — T5-F02: Evidence/capacity/metrics và pilot chưa đạt

**Location:** QR-03/G1–G8, TE-02/05/06/07, PD-02/06 và Q07. **Issue:** chưa có quota/cost/latency/retention thực, dataset release/native QA, baseline/targets và availability đủ để cam kết increment/sprint. Pilot12×3 và khóa manifest là kế hoạch approved; held-out allocation còn review. **Impact:** mapping coverage dễ bị nhầm với delivery/test PASS, không đủ cam kết mọi Should/Could. **Fix:** evidence theo task riêng được phép, expected khóa trước run, báo attempts/failures/NOT RUN thật; M01 nghiệm thu release riêng. Không chạy pilot hoặc phát sinh chi phí ở Task05. **Disposition:** ACCEPTED_PENDING_EVIDENCE — PO-04; không tự đóng QR-03/G1–G8.

### Suggestion / P3 — T5-F03: Refine size sau contract/capacity

**Location:** INVEST matrix, nhất là US-007/010/013/019. **Issue:** một user goal có thể có nhiều error/integration states, chưa đủ căn cứ khẳng định hoàn thành trong một sprint. **Fix:** sau contract/data/capacity review, xem xét tách slice theo scenario có giá trị, giữ trace/IDs không đổi khi nội dung không đổi; thay scope/behavior phải qua PO. Không tự tạo points/giờ hoặc split để có số lượng đẹp. **Disposition:** ACCEPTED_AS_FUTURE_REFINEMENT — PO-04; chưa đổi 28 story hoặc tự tách backlog triển khai.

Không có Blocker tài liệu mới buộc đổi policy đã duyệt. Hai Major là handoff/release dependencies được phơi bày, không yêu cầu PO chốt lại initial A/ack/budget/opening. Không tuyên bố mọi story INVEST PASS, mọi AC complete hoặc mọi requirement đã test.

## 2. Corrections trong lượt authoring

| Phát hiện | Sửa có căn cứ |
| --- | --- |
| EC-10/12 còn thiên về draft | Đính chính đủ initial proposal/validation acknowledgment theo PO-02, giữ21 EC IDs, không rule mới |
| AC pending dễ mô tả thao tác soạn test thay vì sản phẩm |9 AC dùng Given/When/Then cho input/behavior thực và chỉ rõ expected chưa chốt; không giả testable hoàn chỉnh |
| RTM dễ dùng functional AC để chứng minh latency/privacy/pilot target | NFR-001/003/008/009, AI-008, DR-004 có enabler mapping, không sinh target/AC giả |
| RTM cũ/mới có thể drift | PRD§10 chỉ dẫn RTM mở rộng duy nhất; story/AC có nguồn chi tiết riêng |
| Một-FR-một-story hoặc tầng kỹ thuật bị coi là increment | Story theo user goal, có nhóm/tách FR; technical enabler gắn story/VI, không “xong API=VI done” |
| Scope/invariant bị giảm khi Should chưa làm | Giữ12/10/5/2, ưu tiên07/13/19; core warning/ack/travel claim safeguards không optional |
| Draft và initial acknowledgment bị trộn | US-013/016 khác đối tượng/intent; Save không tạoack, data/check đổi invalidate; no-soft không ép ack/fake draft/batch |
| Orphan/duplicate | Rà liên kết hai chiều và cùng Given/When/Then;15/20 deferred có lý do không implementation story |

<a id="invest-review"></a>

## 3. INVEST từng story

I: một goal có entry/fixture/dependency riêng, không hứa xây mọi thứ theo thứ tự bất kỳ. N: representation có thể review, policy không tự đổi. V: So that nêu giá trị, uplift chưa đo. E: chưa estimate vì thiếu contract/capacity. S: goal-bounded nhưng sprint-fit chưa xác minh. T: expected logical khác actual test;9 AC thiếu expected chưa complete.

| Story | I / N / V | E / S | T / Readiness |
| --- | --- | --- | --- |
| [US-001](user-stories.md#us-001) — Hiểu địa điểm từ thông tin có nguồn | Goal: tôi cân nhắc lựa chọn mà không nhầm dữ liệu thiếu với dữ liệu đã xác minh; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Must; PD-01 |
| [US-002](user-stories.md#us-002) — Thu hẹp địa điểm bằng tìm kiếm và bộ lọc | Goal: tôi giảm công sàng lọc và biết cách bỏ bộ lọc khi không có kết quả; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Should; PD-01, PD-05 |
| [US-003](user-stories.md#us-003) — Hiểu vì sao địa điểm phù hợp sở thích | Goal: tôi biết căn cứ phù hợp thay vì nhận một danh sách chung; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Should; PD-01, PD-06 |
| [US-004](user-stories.md#us-004) — Lọc giá địa điểm mà không hiểu sai ngân sách | Goal: tôi không nhầm vé một điểm với tổng tiền chuyến đi; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Could; PD-01, PD-03, PD-07 |
| [US-005](user-stories.md#us-005) — Khai báo chuyến đi hợp lệ | Goal: tôi gửi đúng ràng buộc mà không mất dữ liệu đã điền; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected pending: [AC-018](acceptance-criteria.md#ac-018); Must; PD-05 |
| [US-006](user-stories.md#us-006) — Đổi cách xem ngân sách mà giữ nguyên tổng nhóm | Goal: tổng ngân sách không đổi chỉ vì thao tác xem; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected pending: [AC-022](acceptance-criteria.md#ac-022); Must; PD-03, PD-05 |
| [US-007](user-stories.md#us-007) — Nhận lịch AI thật đã được kiểm độc lập | Goal: tôi có điểm khởi đầu có căn cứ và không dùng lịch sai như lịch đạt; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Must; PD-01, PD-02, PD-03, PD-04, PD-05, PD-09 |
| [US-008](user-stories.md#us-008) — Phục hồi tạo lịch mà không mất nhu cầu | Goal: tôi tiếp tục tác vụ mà không bị kết quả cũ kéo sang màn khác; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Must; PD-02, PD-09 |
| [US-009](user-stories.md#us-009) — Nhận lịch phản ánh sở thích đã chọn | Goal: tôi nhận được lịch phù hợp hơn nhưng vẫn giữ ràng buộc an toàn; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected pending: [AC-036](acceptance-criteria.md#ac-036); Should; PD-01, PD-06 |
| [US-010](user-stories.md#us-010) — Hiểu dự toán khác ngân sách đầu vào | Goal: tôi biết tiền dự kiến chi thay vì tưởng tiền nhập là giá chuyến đi; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Must; PD-01, PD-03, PD-05 |
| [US-011](user-stories.md#us-011) — Xem ngày nào dự kiến chi nhiều | Goal: tôi cân nhắc điều chỉnh ngày tốn kém mà không bị tổng sai; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Should; PD-03 |
| [US-012](user-stories.md#us-012) — Cân nhắc cảnh báo ngân sách chi tiết | Goal: tôi quyết định vượt tiền có chủ đích thay vì bỏ qua cảnh báo; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Should; PD-03, PD-04, PD-09 |
| [US-013](user-stories.md#us-013) — Chấp nhận hoặc lưu proposal soft sau khi đã đọc | Goal: tôi chọn chấp nhận/lưu có chủ đích mà không bị ghi đè lịch cũ; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Must; PD-04, PD-08, PD-09 |
| [US-014](user-stories.md#us-014) — Sửa nhiều tên và giờ mà giữ lịch hiện hành | Goal: tôi thử thay đổi mà chưa làm mất lịch đang dùng; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Must; PD-04, PD-05 |
| [US-015](user-stories.md#us-015) — Biết bản sửa có đủ điều kiện xác nhận hay không | Goal: tôi không áp dụng bản sửa sai hoặc kết quả đã cũ; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected pending: [AC-065](acceptance-criteria.md#ac-065); Must; PD-01, PD-03, PD-04, PD-05 |
| [US-016](user-stories.md#us-016) — Review và xác nhận toàn bộ nhóm thay đổi | Goal: tôi quyết định đúng cả nhóm thay đổi chỉ sau khi đã review; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Must; PD-04, PD-05 |
| [US-017](user-stories.md#us-017) — Bỏ hoặc tiếp tục bản nháp một cách an toàn | Goal: tôi không mất lịch hiện hành vì bấm Hủy/Từ chối; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Must; PD-05 |
| [US-018](user-stories.md#us-018) — Thay một điểm dừng với kiểm tra lại | Goal: tôi có điểm phù hợp hơn mà không tự đổi cấu trúc lịch; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Could; PD-01, PD-05, PD-07, PD-08 |
| [US-019](user-stories.md#us-019) — Lưu rồi tìm lại đúng chuyến trên thiết bị | Goal: tôi giữ được chuyến đã chấp nhận mà không cập nhật nhầm bản; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected pending: [AC-083](acceptance-criteria.md#ac-083); Must; PD-04, PD-08, PD-09 |
| [US-020](user-stories.md#us-020) — Đọc chuyến đã lưu khi mất mạng | Goal: tôi vẫn dùng được lịch đã lưu trong chuyến đi; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Must; PD-08 |
| [US-021](user-stories.md#us-021) — Đặt tên để nhận ra chuyến đã lưu | Goal: tôi tìm đúng chuyến dễ hơn mà không đổi hoạt động; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected pending: [AC-089](acceptance-criteria.md#ac-089); Should; PD-08 |
| [US-022](user-stories.md#us-022) — Xóa một chuyến có chủ đích | Goal: tôi kiểm soát danh sách mà không mất chuyến khác; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected pending: [AC-092](acceptance-criteria.md#ac-092); Should; PD-08 |
| [US-023](user-stories.md#us-023) — Tìm điểm bắt đầu từ Trang chủ | Goal: tôi bắt đầu đúng tác vụ mà không tự tạo lịch ngoài ý muốn; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Could; PD-07 |
| [US-024](user-stories.md#us-024) — Mở công cụ bản đồ ngoài cho điểm dừng | Goal: tôi giảm công sao chép địa chỉ và vẫn giữ lịch khi link lỗi; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Could; PD-01, PD-07 |
| [US-025](user-stories.md#us-025) — Hiểu dữ liệu ở chế độ khách | Goal: tôi biết dữ liệu đi đâu mà không cần đăng nhập; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected pending: [AC-100](acceptance-criteria.md#ac-100); Could; PD-02, PD-07 |
| [US-026](user-stories.md#us-026) — Tìm hướng dẫn và giới hạn khi cần | Goal: tôi tự phục hồi và không hiểu nhầm AI là luôn đúng; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Should; PD-02, PD-06 |
| [US-027](user-stories.md#us-027) — Có lịch được sắp theo ràng buộc có thể giải thích | Goal: tôi không phải ghép một lịch đẹp nhưng sai giờ/tiền; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected logical có; execution NOT RUN; Should; PD-01, PD-05 |
| [US-028](user-stories.md#us-028) — Biết thời gian chuyển điểm đã được kiểm đến đâu | Goal: tôi không tưởng lịch đã đủ tính khả thi khi chưa có ETA căn cứ; I có điều kiện dependency, N trong policy, V là mục tiêu chưa đo | E PENDING contract/capacity; S một goal nhưng chưa chứng minh sprint-fit | Expected pending: [AC-109](acceptance-criteria.md#ac-109); Should; PD-01, PD-05 |

## 4. Pending expected register

Các AC dưới không được tính complete/PASS dù IDs và trace đã có. Criterion logical khác chỉ là ý định có thể kiểm sau dependency/fixture và task test được cấp quyền.

| AC / Story | Missing expected / dependency | Điều kiện hoàn thiện |
| --- | --- | --- |
| [AC-018](acceptance-criteria.md#ac-018) / [US-005](user-stories.md#us-005) | PD-05: cần rule/representation ngày và expected nhận/chặn cụ thể trước executable test. | Vai trò theo PD/P10 review dữ liệu/contract, PO review nếu có behavior mới; không tự điền expected |
| [AC-022](acceptance-criteria.md#ac-022) / [US-006](user-stories.md#us-006) | PD-03/05: behavior khi đổi people và numerical bounds/format còn chờ review, không tự chọn max. | Vai trò theo PD/P10 review dữ liệu/contract, PO review nếu có behavior mới; không tự điền expected |
| [AC-036](acceptance-criteria.md#ac-036) / [US-009](user-stories.md#us-009) | PD-06: rubric và target relevance chưa có baseline; policy grounded/tag đã kiểm ở AC khác, quality verdict còn blocked. | Vai trò theo PD/P10 review dữ liệu/contract, PO review nếu có behavior mới; không tự điền expected |
| [AC-065](acceptance-criteria.md#ac-065) / [US-015](user-stories.md#us-015) | PD-05: interval/date exceptions/timezone representation và expected cho biên cần review; không tự đặt rule. | Vai trò theo PD/P10 review dữ liệu/contract, PO review nếu có behavior mới; không tự điền expected |
| [AC-083](acceptance-criteria.md#ac-083) / [US-019](user-stories.md#us-019) | PD-08: mixed-record read/recovery policy/representation và expected toàn danh sách chưa chốt. | Vai trò theo PD/P10 review dữ liệu/contract, PO review nếu có behavior mới; không tự điền expected |
| [AC-089](acceptance-criteria.md#ac-089) / [US-021](user-stories.md#us-021) | PD-08 title policy/limits/active-record representation cần review trước executable AC. | Vai trò theo PD/P10 review dữ liệu/contract, PO review nếu có behavior mới; không tự điền expected |
| [AC-092](acceptance-criteria.md#ac-092) / [US-022](user-stories.md#us-022) | PD-08 delete-current/save-later semantics chưa duyệt; không có expected state cuối để báo pass. | Vai trò theo PD/P10 review dữ liệu/contract, PO review nếu có behavior mới; không tự điền expected |
| [AC-100](acceptance-criteria.md#ac-100) / [US-025](user-stories.md#us-025) | PD-02: project/provider retention/logging/data-flow review chưa có evidence, không tự đặt thời gian. | Vai trò theo PD/P10 review dữ liệu/contract, PO review nếu có behavior mới; không tự điền expected |
| [AC-109](acceptance-criteria.md#ac-109) / [US-028](user-stories.md#us-028) | PD-05 travel data/applicability/buffer-boundary/taxonomy chưa review; giữ safeguard không full claim ở AC khác. | Vai trò theo PD/P10 review dữ liệu/contract, PO review nếu có behavior mới; không tự điền expected |

## 5. Quality assessment

| Tiêu chí | Kết luận tài liệu | Giới hạn |
| --- | --- | --- |
| Scope compliance |29 FEAT/32 FR và12/10/5/2 giữ nguyên;15/20 không implementation stories | Priority không là delivery/QA |
| Story clarity / INVEST | Goal/activity/task/value và As a/I want/So that;28 stories, không ép một FR-mộtUS | E/S pending, story draft cần PO review |
| AC testability |111 AC stable Given/When/Then +US/FR/BR;102logical,9incomplete | Tất cả NOT RUN; chưa technical contract/targets |
| BR consistency | Initial Timeline proposal/ack riêng, draftrevision/atomic Confirm, budgetrange/unknown, closedhourshard, no implicit mode/ETA | Lifecycle/representation/biên PD còn pending |
| Edge cases |21 EC có AC mapping và recovery, không bịa auth/cloud cases | Không là runtime coverage |
| Traceability |32 FR→US→AC và reverse,29 FEAT gồm deferred;11 NFR/8 AI/11 DR/21 EC→story/AC/TE;3full chain examples | Enabler-only rõ, không tạo AC giả cho target TBD |
| Value flow | VI-1..4 có goal/pain/value/flow/FR/US/AC/TE/deps/entry/accept/demo/evidence/pending | Không VI DONE từ UI/API/DB riêng |
| Dependencies | Runtime sharing khác build prerequisite; graph FR giữ nguyên, story/AC có PD/TE | Không chốt architecture, assign hoặc sprint hours |
| Design alignment |35 frame đọc MCP,5categories,DS2.1 giữ nguyên; Task07 impact | Không Figma edit/VisualQA/nativePASS |
| Verification integrity | Documentation YAML/links/IDs/mapping/preservation checks | Không pilot/API/native/chi phí hoặc đóng QR-02/03/gates |

## Status Summary

Task05 đã được soạn đủ các deliverables để PO review. Authoring hoàn thành không có nghĩa mọi expected đã khóa hoặc code-ready:9 AC còn expected missing, QR-02/03 và gates vẫn pending. RTM giữ27feature eligible cho32 FR/28 story/111 AC, cộng2feature deferred có lý do. PO-04 đã nghiệm thu có điều kiện và giao Task06; xem [Final Requirements Review](final-requirements-review.md). Không tự sửa code/Figma/GitHub.

## Status

```yaml
artifact:
  path: docs/product/user-stories.md
  type: user-stories-and-acceptance-criteria
findings:
  total: 3
  p0: 0
  p1: 2
  p2: 0
  p3: 1
scope:
  epics: 7
  stories: 28
  criteria: 111
  criteria_logical_expected_specified: 102
  criteria_expected_incomplete: 9
  execution_status: NOT_RUN
refusal:
  triggered: false
  reason: null
recommended_action: Task05_conditionally_accepted_Task06_review_authorized_dependencies_remain_open
dispatch:
  mode: inline-execution
  client: codex-cli
```
