---
status: approved_product_policy_conditional_scope
version: "0.3"
date: 2026-11-30
task: W3-T03
approval_source: PO-2026-11-30-01
finalization_decision: PO-2026-11-30-02
artifact_location: local_uncommitted
implementation_baseline: d7bc5c8a70fd24d16bd21c1ec4a7728ebc0b29ba
knowledge_base_branch: docs/week3-shared-knowledge-base
execution_authorized: documents_only_sync
amended: 2026-12-07
amendment_record: PO-2026-12-07-01
---


# Task03 — Approved Balanced MVP Scope

## Hướng hiện hành — điều chỉnh theo người dùng 07/12/2026

Áp dụng [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01) cho các phần giao diện/ngân sách dưới đây. Quyết định mới thay phần mô tả cũ mâu thuẫn đúng phạm vi này; không biến toàn bộ tài liệu hoặc kết quả kiểm thử cũ thành đã nghiệm thu.

- **Ngân sách đầu vào:** chỉ nhập tổng tiền cả nhóm. Không chọn cơ sở hoặc nhập theo người; số người chỉ dùng tính bình quân tham khảo và quantity chi phí. Đổi số người không tự nhân lại tổng nhóm.
- **Proposal/Timeline:** giữ nguồn Gemini/thuật toán và khoảng chi phí dự kiến. Không yêu cầu các khối cảnh báo giải thích lặp lại, danh sách nguồn hoặc nút Xem phạm vi và nguồn dự toán. Hệ thống vẫn lưu ledger/coverage/evidence, kiểm tra hard/unknown/error/stale, và giữ xác nhận xem lại khi có soft result. Không mặc định giá thiếu là0 hoặc dữ liệu estimated là verified.
- **POI Detail:** giá → giờ tham quan → giới thiệu đầy đủ → các đề mục câu chuyện động. Không hiển thị nhãn bản nháp, khối địa chỉ riêng, mục lục, danh sách nguồn cuối bài, nút Về đầu trang hoặc Thông tin bổ sung và bản quyền ảnh. Dữ liệu draft/địa chỉ/nguồn/quyền ảnh vẫn được lưu; không coi ẩn nhãn là đã xác minh. Không yêu cầu xóa đoạn vị trí trong câu chuyện.
- Chỉ là thay đổi yêu cầu nêu trên; các pending/gates, dữ liệu cần xác minh và kiểm thử native còn mở giữ nguyên. Các đoạn mô tả cũ chưa được sửa ở phụ lục/lịch sử phải đọc theo phạm vi override này.



## 1. Thẩm quyền, nguồn và giới hạn

[PO-2026-11-30-02](decision-log.md#po-2026-11-30-02) làm rõ initial budget-soft proposal tại Timeline, không đổi scope/BR IDs/VI. Task04 chấp thuận có điều kiện, còn chờ PO nghiệm thu PRD chính thức; lifecycle/identity/contract và evidence chưa hoàn thành.

[PO-2026-11-30-01](decision-log.md#po-2026-11-30-01) nghiệm thu Task03, chọn B và duyệt cấu trúc12Must/10Should/5Could/2Won't. Must là mục tiêu core phải qua Release Gates; Should tùy dữ liệu/capacity/QA, ưu tiên **FEAT-07,13,19**; Could chỉ sau core và PO xác nhận. Không mặc định triển khai toàn bộ29.

Nguồn Feature Map duy nhất: [M03 §0.6 — FEAT-01..29](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed), giữ nguyên ID/thứ tự. File này chứa scope/BR/VI/gates/register liên kết, không là catalog thứ hai. [Task02](week-03-feature-review.md) giữ nguyên làm lịch sử đầu vào đã nghiệm thu; những đề xuất cũ không phủ định quyết định mới. Chưa có PRD/US chi tiết.

Nguồn Research: [Evidence Register](../research/evidence-register.md), [Personas](../research/personas.md), [Problem](problem-statement.md), [Journey](../research/user-journey.md), [Synthesis](../research/research-synthesis.md), [Data Feasibility](../research/data-feasibility.md), [AI Research](../research/ai-technology.md), [Budget Research](../research/budget-research.md). Không sửa dữ liệu gốc hoặc tạo Vision/Canvas để lấp tên file chưa có. [Shared Context Rules](../../AGENTS.md#shared-context-rules) và [KB index](../design/README.md#knowledge-base-week3) áp dụng chung.

**Bốn trục trạng thái:** Product policy approved/conditional; artifact local chưa commit; implementation đối chiếu main `d7bc5c8` (có #29/#30/#32), KB worktree HEAD `3c89134`; verification chưa có pilot AI/native mới. Main chỉ có frontend mock/ba fixture, chưa có backend/LLM/dataset verified. Không nâng implementation/verification theo approval.

Figma đã đọc cấu trúc/nội dung35frame qua MCP trong Task03 tại [official page](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626); không phải VisualQA/native test mới. Giữ [DS2.1](../design/design-system.md#prototype-v21-final), không chỉnh Figma. Đợt đồng bộ này không code/spike/commit/push hoặc GitHub writes; bảo toàn mọi local worktree.

Skills/method: MoSCoW theo PO, phân tích failure surface từ deliver-edge-cases, mobile UI states và utility-pm-critic inline theo Codex. Không cài/sửa vendor hoặc bịa ICE/RICE/capacity.

## 2. Product Scope và MoSCoW

MoSCoW chi tiết và bốn trạng thái từng feature ở M03; bảng này chỉ nhóm ID để quyết định release. **Phạm vi đã được PO duyệt theo mức ưu tiên, không đồng nghĩa mọi tính năng được cam kết code hoặc đã đạt gate.** Must vẫn phải qua gate; nếu không đạt thì trình PO điều chỉnh, không gọi là hoàn thành. FEAT-07/13/19 ưu tiên cao trong Should.

| Phân loại | Feature / phạm vi | Điều kiện và cách xử lý |
| --- | --- | --- |
| In Scope — Must | FEAT-01 đầu vào, 02 catalog kiểm soát, 06 AI thật, 09 minh bạch kiểm tra, 10 dự toán tổng, 12 ledger chi phí | Catalog read/detail tối thiểu phục vụ cùng luồng AI, không mở dịch vụ tìm kiếm live. Không lấy input budget làm dự toán. G1–G5 phải đạt. |
| In Scope — Must | FEAT-14 name/time draft, 17 gate, 18 kiểm giờ mở cửa, 21 lưu/mở, 22 nhiều record, 25 đọc offline | Giữ current và kiểm đúng revision; giờ mở cửa là required đã duyệt P05; ngoài giờ xác minh là hard, thiếu required là unknown. Không phát hành claim lịch khả thi nếu thiếu kiểm tra bắt buộc. G5/G6 phải đạt. |
| Conditional — Should | FEAT-03 search/filter, 04 gợi ý theo tag, 07 cá nhân hóa, 08 heuristic, 11 dự toán ngày, 13 budget warning, 19 travel-time, 23 rename, 24 delete, 29 help hoàn chỉnh | Chỉ cam kết sau dữ liệu/contract/capacity và contract/representation và điều kiện tương ứng. Hướng dẫn tối thiểu về giới hạn/phục hồi nằm ngay FEAT-09, không chờ trang Help nâng cấp. |
| Conditional — Could | FEAT-05 lọc giá, 16 replace một-một, 26 Home hỗ trợ, 27 external map, 28 Personal hỗ trợ | Giữ UI Home/Personal hợp lệ đã có; không yêu cầu viết lại hoặc xóa để giảm phạm vi. Chỉ nâng cấp khi không đe dọa core. |
| Deferred — Won't release này | FEAT-15 structural add/delete; FEAT-20 AI repair; map nhúng, cloud sync | Theo TASK03; chưa làm schema/flow để mở tính năng này. |
| Out of Scope | Booking, payment, quản lý thực chi, chatbot tự do, cộng tác realtime, auth bắt buộc, AI offline | Không tự đưa vào PRD/backlog Must. Booking/payment không thuộc coverage dự toán. |
| Pending Decision | Phần technical/data/capacity còn lại của P01–P10 tại §9, liên kết Q04–Q08 | Giữ nhãn PENDING, không biến điều kiện thành lời hứa release/code. |

### Đánh giá riêng các ứng viên dễ vượt phạm vi

| Ứng viên | Khuyến nghị | Đổi lại / giới hạn |
| --- | --- | --- |
| Search/filter | Should, tên/khu vực/loại trong dataset | Rẻ hơn search ngoài nhưng chỉ hữu ích khi catalog đủ đa dạng; không có dữ liệu thì chưa mở UI giả. |
| Preference | Optional input giữ nguyên; lựa chọn POI theo tag Should | Không suy sở thích rỗng thành “phổ biến”, không cam kết ML profile; cần tag coverage và test thay input. |
| Daily budget | Should dưới dạng **dự toán theo ngày**, không tự phân bổ giới hạn chi từng ngày | Dùng cùng ledger, không budget/numberOfDays; cơ chế daily spending cap chưa được duyệt. |
| Budget warning | Should; P03 range/soft override đã duyệt; contract/code taxonomy chờ review | Không tự đặt ngưỡng “ngân sách thấp”; budget soft phải đủ required costs và acknowledgment hợp lệ, code cụ thể chờ review. |
| Travel-time checks | Should có điều kiện dữ liệu/mode; **bắt buộc nếu claim full feasibility** | Nếu thiếu dữ liệu, thu hẹp claim không phải âm thầm bỏ check bắt buộc. P05 đã duyệt: không claim full feasibility nếu chưa đủ kiểm chặng; contract/representation tiếp tục review. |
| Replace POI | Could, một-một sau core; P07 | Không sửa tên để giả đã đổi POI; phải check lại giá/giờ/chặng và review diff. |
| Rename/delete chuyến | Should sau Save/Reopen; P08 | Rename là title chuyến, delete một record có xác nhận; không đổi activity hoặc clear-all. |
| External map link | Could, verified coordinates, P09 | Dẫn tới công cụ ngoài; không phải route validator hoặc offline map. |

## 3. Approved Business Rules

| ID | Policy đã duyệt | Phần chưa chốt / giới hạn |
| --- | --- | --- |
| BR-01 | Đà Nẵng–Hội An1–3ngày, người1–10; giữ5required input; optional không tự gán | Biên ngày/representation chi tiết chưa có quyết định vẫn pending; không bắt buộc mode toàn cục |
| BR-02 | VND nguyên dương; tổng nhóm canonical, basis switch không đổi tổng; chia lẻ xấp xỉ không tính ngược | Format/bounds chưa duyệt giữ pending, không sửa schema |
| BR-03 | Catalog nhóm xác minh có stableID/source/quyền dùng/checkedAt/version, coverage case phát hành; AI chỉ whitelist; known-zero/unknown/not-applicable riêng | POI count/nguồn cụ thể/freshness/coverage thực chưa xác minh; AI không là nguồn |
| BR-04 | Independent validator bắt buộc schema/whitelist, input constraints, ngày/giờ, overlap, openinghours và budgetcoverage/estimate P03; output lỗi không apply | Taxonomy/contract/representation/check version binding cụ thể cần review; không coi structuredJSON là đúng nghiệp vụ |
| BR-05 | Hard/error/unknown/notChecked/checking/stale chặn; đủ điều kiện mới confirm. Ngoài opening window đã xác minh là hard; required openinghours chưa biết là unknown | Travel check bắt buộc khi claim full feasibility; thiếu chặng/mode phải nêu chưa kiểm, không mặc định ETA/mode; không lách unknown required |
| BR-06 | Ledger[low,high]; inputbudget≠estimate; high<=budget trong dự toán, low>budget vượt, low<=budget<high nguy cơ vượt. Coverage ăn/nội vùng/vé, loại lưu trú/đi-đến vùng/chi cá nhân | Required cost unknown chặn. Khi đủ required costs, vượt/nguy cơ vượt là soft, có thể confirm sau review/ack nếu không blocker khác. Mã/fields cụ thể pending |
| BR-07 | Edit name/time nhiều mục trên draft; tăng revision khi data thực đổi; current không đổi trước confirm; tên hiển thị không đổi poiId | Replace vẫn Could, chỉ sau core và PO xác nhận; structural add/delete/AIrepair hoãn |
| BR-08 | Draft: review diff/hệ quả, atomic batch Confirm và xác nhận bỏ. Explicit ack trước Confirm soft gắn check/draft/revision. Initial budget-soft: review/ack riêng tại Timeline gắn đúng proposal/validation hiện hành, rồi explicit chấp nhận/lưu; Save không tự là ack, không draft giả, không tự overwrite current/record. Data/validation đổi invalidate ack; enforcement ngoài UI | Policy đã APPROVED PO-2026-11-30-02; lifecycle/identity/contract/state representation còn M03/M09 review; không-soft initial giữ Timeline → manual Save |
| BR-09 | Manual save current; new record/update đúng openedID; lỗi giữ dữ liệu/retry; đọc local/offline; không tự migrate/xóa dữ liệu cũ | Rename/delete Should cần schema/backcompat review; snapshot AI/cost version và behavior delete/current pending |
| BR-10 | Guest/không auth bắt buộc; realAI qua NestJS, key server, dữ liệu gửi tối thiểu; Gemini là ứng viên thử nghiệm, retry tự động<=1 cho lỗi tạm thời; không billing/paid, không silent mock | Provider/model cuối, quota/latency/retention/cost sau spike; policy approval không cấp quyền triển khai/spike ở task này |

## 4. Chính sách đã duyệt và technical decisions còn mở

### 4.1. Dataset — policy approved, dữ liệu phát hành chưa verified

Catalog nhóm quản lý phải có stableID, nguồn/quyền dùng, checkedAt/version và coverage các case1/2/3ngày tại Đà Nẵng–Hội An. Phân biệt known-zero/unknown/not-applicable. Không lấy model tự sinh làm nguồn, không coi ba fixture mock là dataset đã xác minh. Không tự ấn định số POI hoặc freshness.

Đề xuất representation để review: tên gốc/region/type/tag/coordinates; opening windows theo ngày và ngoại lệ, duration có nguồn hoặc giả định ghi rõ, giá/đơn vị/số lượng/range/coverage; source/license/reviewer/date/version/thiếu dữ liệu. Bảng chặng/mode tách nguồn và mức xác minh. Các fields/enums cụ thể **PENDING**, không phải schema mới đã duyệt.

Xác minh theo coverage matrix case phát hành, có alternative cho đóng cửa và case ngân sách bất khả thi. M02/M08 phụ trách hướng dataset/AI research-validation; M09 technicallead, M10 coverage/release verification, M01 acceptance. BA author/reviewer cụ thể, người đối soát raw survey và availability còn pending, không tự assign GitHub.

### 4.2. Provider/model — approved candidate experiment policy

Gemini Developer API là ứng viên thử nghiệm ưu tiên; thử `gemini-3.1-flash-lite` **nếu còn khả dụng trên project thực tế**. Gọi qua NestJS, API key chỉ server; structured output + validator độc lập; chỉ POI whitelist, không PII không cần thiết. Tối đa1 retry tự động có kiểm soát cho lỗi tạm thời; không billing/paid services. Model/provider cuối, quota/latency/retention/cost phải qua spike, chưa xác nhận dùng được.

Giữ input/current khi lỗi/quota/offline; kết quả muộn không tự điều hướng/ghi đè. Không silent mock fallback, không thay luồng realAI bằng mock để đạt release. Token cap/concurrency/server rate-limit và retry representation cụ thể chờ review/project evidence; không bịa RPM/TPM/RPD.

Nguồn tài liệu tham khảo đã đọc30/11/2026, không phải account evidence: [Model official](https://aistudio.google.com/docs/models/gemini-3.1-flash-lite), [deprecations](https://aistudio.google.com/docs/deprecations), [structured outputs](https://aistudio.google.com/docs/structured-output), [rate limits](https://aistudio.google.com/docs/rate-limits), [pricing](https://aistudio.google.com/docs/pricing). Chưa chạy spike trong task này.

### 4.3. Budget — policy approved

Dự toán ledger[low,high] tách ngân sách input; tổng nhóm cùng coverage/units. high<=budget: trong ngân sách dự toán; low>budget: vượt; low<=budget<high: có nguy cơ vượt. Không thêm tolerance hoặc lấy budget/numberOfDays làm chi phí ngày. Không cộng trùng khoản per-group/per-person.

Coverage gồm ăn uống, di chuyển nội vùng, vé tham quan; loại lưu trú, đi đến/rời khu vực, chi cá nhân. Unknown không0; required cost unknown phải hiện rõ và chặn confirm. Khi toàn bộ required costs đủ, vượt/nguy cơ vượt là **soft warning đã duyệt**; người dùng được confirm sau review/ack nếu không hard/error/unknown/stale và các guard còn lại hợp lệ. Không tự đổi ngân sách hoặc cắt lịch để pass. Mã warning/representation cụ thể cần PO/TechLead review; ngưỡng cảnh báo “ngân sách thấp” tại form vẫn chưa được duyệt.

### 4.4. Acknowledgment và required checks — policy approved

Draft vẫn review/diff/check, explicit ack đúng check/draft/revision trước Confirm soft. Data hoặc kết quả check đổi thì ack mất hiệu lực, guard được kiểm ngoài UI.

Theo PO-2026-11-30-02, initial generation được backend independent validation; hard/error/unknown required chặn. Budget soft-only hiển thị dưới dạng proposal trên Timeline với estimate, input budget, warning và data/check coverage. Review và explicit ack là thao tác riêng trước chấp nhận/lưu; ack đúng proposal và validation hiện hành. Save không tự là ack; generation/check/ack không tự overwrite current/saved record. Cho quay lại chỉnh sửa/tạo lại; data/validation đổi invalidate ack. Không-soft giữ Timeline → manual Save; không bắt draft giả hoặc mọi initial đi qua batch-confirm.

Required checks vẫn schema/whitelist/input/date-time/overlap/opening/budget; verifiedclosed hard, requiredunknown chặn, ack không bypass. Travel check ưu tiên cao và bắt buộc cho full-feasibility claim; thiếu mode/chặng phải nêu rõ, không mặc định ETA/mode.

Product behavior đã chốt; lifecycle, identity, intent/edit context, fields/enums/schema/API/state representation và save/apply boundary **PENDING M03/M09 technical review**. Không tự tạo control mới hoặc implementation contract từ mô tả này. Xem [M03 flow delta](../design/m03-ux-flow-screen-specification.md#initial-proposal-timeline-flow).

### 4.5. Technical proposal để PO/Technical Lead review — PENDING, không áp dụng source

Policy ở BR-04/05/06/08 đã approved; bảng dưới chỉ **đề xuất tên mã, contract và representation**, chưa là enum/field chính thức. Tận dụng Conflict hiện có `code, severity, message, activityIds`; không tạo severity `unknown` hay gộp Generation Status với Check Status.

| Tình huống / policy đã duyệt | Mã hoặc representation đề xuất | Trạng thái kỹ thuật |
| --- | --- | --- |
| Ngày/giờ không hợp lệ, overlap | `TIME_INVALID`, `ACTIVITY_OVERLAP`, severity `hard`; danh sách activity IDs liên quan | PENDING: M09 đối chiếu mã đang dùng, ưu tiên tái sử dụng thay vì tạo hai taxonomy |
| Hoạt động ngoài giờ mở cửa đã xác minh | `OPENING_HOURS_CLOSED`, severity `hard`; message nêu hoạt động và cửa sổ nguồn | PENDING tên mã/fields; hard policy đã APPROVED |
| Required opening hours hoặc required cost chưa biết | Check status `unknown`; reason đề xuất `OPENING_HOURS_UNKNOWN` / `REQUIRED_COST_UNKNOWN` ở check result, không giả thành soft Conflict | PENDING envelope/reason fields; unknown chặn đã APPROVED |
| Dự toán vượt theo cả range | `BUDGET_ESTIMATE_EXCEEDED`, severity `soft`; hiện low/high, tổng nhóm, chênh lệch và coverage; chỉ khi đủ required costs | PENDING tên mã/representation; soft policy đã APPROVED |
| Range có nguy cơ vượt | `BUDGET_ESTIMATE_AT_RISK`, severity `soft`; message nêu giới hạn trên vượt ngân sách | PENDING tên mã; không tự thêm tolerance hoặc soft category khác |
| Chưa đủ dữ liệu chặng hoặc phương tiện | `TRAVEL_CHECK_UNAVAILABLE` trong check coverage, lý do rõ; không implicit ETA/mode, không claim full feasibility | PENDING applicability/coverage contract; không dùng để bỏ qua unknown của check required |
| Kết quả kiểm tra không còn đúng bản draft | Guard so check/draft ID và revision; stale là trạng thái hiệu lực của check, không ép thêm enum `stale` nếu contract hiện có không dùng | PENDING representation; stale chặn đã APPROVED |

**Technical proposal cho draft (chưa field chính thức):** một record/field logical `softReviewAcknowledgment` có `checkId`, `draftId`, `draftRevision`; chỉ được thiết lập từ thao tác người dùng xác nhận đã đọc. Timestamp nếu lưu chỉ là audit metadata, không chứng minh đã đọc và không thay identity. Khi draft data hoặc kết quả check đổi: bỏ acknowledgment; không khôi phục chỉ vì nội dung nhìn giống bản cũ. Field/type chính xác và cách lưu state chờ M09 review, chưa thêm vào shared types hay storage.

Initial proposal dùng binding proposal/validation hiện hành như policy mới; **không áp fields draft-only ở trên bằng cách tạo draft giả**. Tên field và representation của initial còn pending, không tự chốt schema/API.

**Apply-boundary proposal:** kiểm check thuộc đúng draft/current editing session và revision, check đã hoàn tất, không hard/error/unknown/stale, và nếu có soft thì acknowledgment khớp check/draft/revision. Tất cả điều kiện phải được kiểm lại ngay lúc apply để tránh race/double press, không chỉ dựa disabled UI. Nút xác nhận đã đọc không tự Confirm và không tự mutate current. Không-soft không bị buộc acknowledgment mới ngoài policy.

**Budget/check result proposal:** ledger items có identity, category, unit, quantity, amount range hoặc trạng thái known-zero/unknown/not-applicable, source và checkedAt; aggregate giữ `inputBudgetGroupVnd` tách khỏi `estimateLowVnd`/`estimateHighVnd` và danh sách required costs còn thiếu. Đây là logical contract, không quyết định tên canonical hiện có hay storage schema. Snapshot dataset/check/model version được đề xuất để truy vết; schema/version và backward compatibility phải review riêng trước triển khai, không migrate dữ liệu cũ.

**UI representation proposal cho Task07:** Review hiển thị check coverage, source/giới hạn, range/coverage ngân sách và phần xác nhận đã đọc soft; hard/required unknown không có đường bypass. Opening unknown khác generation unknown; các bản Figma mock còn nhãn mẫu. Đề xuất bố trí control/copy chưa phải thiết kế Figma đã cập nhật hoặc được nghiệm thu.

## 5. User Story Map và Value Increments

Đây là kế hoạch lát cắt giá trị của Task03 đã nghiệm thu, không phải User Stories chi tiết hoặc PRD; thời điểm/capacity triển khai chưa cam kết. Cùng một luồng giá trị dùng cả mobile/API/data/QA; không chia increment thành “xong frontend”, “xong backend”.

```text
Backbone: Hiểu/khám phá -> Khai báo -> Nhận lịch AI -> Xem căn cứ/chi phí
                                                  -> Điều chỉnh -> Xác nhận -> Lưu/dùng lại

VI-1: catalog tối thiểu -> input -> AI thật + check -> Timeline + dự toán
                                                      -> lưu thủ công -> mở offline
VI-2: mở lịch VI-1 -> draft name/time -> check mới -> diff/soft review
                                                       -> atomic confirm -> lưu cập nhật
VI-3: search/tag/preference -> AI theo lựa chọn -> dự toán ngày/cảnh báo đã duyệt
                                                       -> review -> lưu/mở lại
VI-4: danh sách chuyến -> rename/delete riêng (nếu duyệt) -> đọc lại đúng record
       external map/POI replace chỉ thêm khi còn capacity và vượt gate riêng
```

| Increment | Tác vụ và pain được giải quyết | Feature phối hợp | Giá trị / nghiệm thu tổng quan | Dependency và điều kiện |
| --- | --- | --- | --- | --- |
| VI-1 — một chuyến AI có thể dùng lại | PER-01 nhập nhu cầu, nhận lịch và hiểu dự toán để lưu/dùng lại; INS-02/03/07 |01,02,06,09,10,12,17,18,21,22,25; core ack guard khi soft, không nâng FEAT-13Should | RealAI + independent checks → Timeline; soft-only là proposal có estimate/budget/coverage/warnings, review và ack riêng trước chấp nhận/lưu; no-soft giữ manual Save; offline reopen đúngrecord | P01/02/03/04/05/08; PD-09 product đã chốt, lifecycle/identity/contract còn review. Hard/error/unknown required chặn; không overwrite current/record ngầm; G1–G8 chưa có evidence đạt |
| VI-2 — điều chỉnh an toàn | Mở một lịch đã lưu, sửa nhiều tên/giờ, review, xác nhận hoặc hủy; INS-02/08 | 14,17 và kiểm 09/10/12/18,21/25; 13 khi duyệt | Current nguyên vẹn đến confirm; check đúng revision; chi phí/giờ cần tính lại; reject không đổi lịch; update đúng record | Có VI-1 hoặc seed snapshot đủ dữ liệu cho demo riêng; P04/05 policy đã duyệt; contract và tests chưa xác minh. Có thể nghiệm thu độc lập nhóm chỉnh sửa trên snapshot đó, không chờ VI-3. |
| VI-3 — chọn phù hợp và hiểu phân bố tiền | Tìm POI/theo sở thích, tạo lịch theo lựa chọn, xem dự toán ngày và warning rõ; INS-01/03 | 03,04,07,08,11,13 + core VI-1/2 | Người dùng thấy input preference tác động POI, tổng/ngày/hoạt động nhất quán, vượt tiền không bị che | Should, chỉ nhận khi core đã qua gate và tag/giá/mode đủ; ưu tiên07/13/19; có thể bỏ VI-3 qua PO mà không phá demo core. |
| VI-4 — quản lý bổ sung | Nhận ra và dọn danh sách chuyến; INS-07 giả thuyết quản lý | 23,24; 27/16 là nhánh Could riêng | Rename không đổi lịch, delete không xóa nhầm record, lỗi có phục hồi; map/replace chỉ demo nếu PO xác nhận Could sau core | P07/08/09 + capacity sau Must; chưa phải cam kết release. |

Mỗi VI có đường vào, dữ liệu mẫu test và kết quả người dùng quan sát được; triển khai/test/demo riêng **sau dependency của nó**, không có nghĩa tất cả độc lập về kỹ thuật hoặc chạy song song không tích hợp. VI-1 phải có vertical slice real-AI; không dùng mock để đóng increment.

## 6. Feasibility và Release Gates

Hướng trách nhiệm dưới đây được PO duyệt tại P10, chưa xác nhận availability/BA author-reviewer cụ thể và không thay đổi Issues. Số giờ khả dụng/ngày demo chưa được xác nhận; 10 người không tương đương 10 FTE. Gate là điều kiện nghiệm thu của phương án được PO chấp thuận, không phải kết quả đã chạy; thresholds kỹ thuật chưa có baseline vẫn pending.

| Gate | Bằng chứng cần có / tiêu chí | Hướng trách nhiệm phối hợp | Trạng thái thực tế Task03 |
| --- | --- | --- | --- |
| G1 Dataset readiness | Manifest version/source/license, reviewed fields, coverage 1/2/3 ngày và missing data; mỗi POI/chặng case phát hành đủ required; freshness còn phải xác minh/duyệt theo dữ liệu thực | M02/M08, M09, M10; M01 chốt | BLOCKED: fixture mock không phải release dataset; chưa xác minh quyền/coverage |
| G2 Real AI/backend | Spike NestJS gọi model từ server; model/version/request identity; schema/whitelist/independent checks; retry/cancel/late-result giữ dữ liệu; không lộ key | M09, M06/M07, M08/M10 | NOT STARTED trong main; không gọi API ở Task03 |
| G3 Quota/cost/privacy | Chứng cứ project/model khả dụng, RPM/TPM/RPD thực, token/cost run đo được, chặn paid activation, quota budget cho test/demo, payload/retention được review | M09 + M01; M08 privacy copy | BLOCKED: chưa account/quota/spike; không hứa chi phí0 |
| G4 Budget accuracy | Đối soát ledger với bộ expected do người kiểm; unit/group/range/known-zero/unknown; tổng/ngày/hoạt động nhất quán; không claim giá thực tế chính xác khi chỉ ước tính | M02/M08 và M10; M09 | NOT RUN; estimator chưa có; ngưỡng cập nhật giá P01/P03 |
| G5 Feasibility/AI quality | Bộ case khóa trước chạy; độc lập kiểm giờ/overlap/POI/coverage/chặng theo P05; ghi thất bại và giới hạn, không chỉ screenshot success | M08/M09/M10; M01 accept | NOT RUN; validator hiện chỉ time/overlap/identity prototype |
| G6 Native/offline QA | iPhone + Android mục tiêu được xác nhận; cold-start offline, save/reopen/update/failure/legacy protection, Back/keyboard/scaling/screen reader/safe area theo phạm vi đã chốt | M06/M07/M09/M10 | NOT RUN mới; không lấy web/storage tests làm native PASS |
| G7 Team capacity | Thành viên xác nhận availability, owner/reviewer từng gói, dependency/critical path, limit Should/Could, ngày rehearsal | M01 điều phối toàn nhóm | PENDING: chưa có dữ liệu giờ/ngày; không estimate giả |
| G8 Demo readiness | Chạy VI-1 và VI-2 từ bản build/dataset pin; real provider, error/quota branch, offline local; runbook/startup và bằng chứng; mock đánh dấu riêng | M01/M10 + owners | BLOCKED bởi G1–G7; chưa sẵn sàng tuyên bố release |

### Tiêu chí chất lượng AI đã duyệt P06

- Safety invariants: mọi output được chấp nhận đều tham chiếu đúng POI whitelist/đúng constraints; **không output vi phạm hard/unknown required được apply**. Đây là policy an toàn đã duyệt, không báo đã đạt 100% trên thực tế.
- Kế hoạch pilot đã duyệt: 12 case, chạy ba lần mỗi case khi quota cho phép (kế hoạch đã duyệt, chưa chạy); ghi cả 36 attempts, không bỏ lần lỗi. Bao phủ 1/2/3 ngày, hai khu vực, input optional khác nhau/rỗng, giá unknown và ngân sách bất khả thi, đóng cửa, chặng thiếu, invalid/ngoài whitelist, timeout/429/late response. Một case có thể bao phủ nhiều điều kiện; phải công bố ma trận và expected result trước chạy. Số lần này chỉ là pilot, không đảm bảo chất lượng thị trường.
- Khóa pilot manifest/expected results trước evaluation theo PO-2026-11-30-02; giữ12case×3attempts. Held-out allocation cụ thể chờ M08/M10 review; không coi đề xuất held-out là dữ liệu đã có hoặc pilot PASS.
- So sánh đầu ra và expected validator/ledger do người review; kiểm cả tuyến rejected và accepted. Lỗi model, lỗi provider, lỗi dataset phải phân loại riêng. Dữ liệu không đủ thì abstain/unknown đúng, không cố sinh lịch để tăng success rate.
- Đo tỷ lệ output schema/whitelist hợp lệ, tỷ lệ lịch qua **từng** check, tỷ lệ hoàn thành tác vụ, token/cost mỗi attempt, latency p50/p95, số retry, hallucinated POI/price và chất lượng explanation. Chưa có baseline nên chưa chốt target latency/cost hoặc tỷ lệ phù hợp sở thích. Fit cần rubric PO/M08 và đánh giá tác vụ, không tự chấm “AI tốt”.
- Giữ model/dataset/prompt/check version để tái hiện; không tuyên bố chuyến đi thực địa an toàn/chính xác tuyệt đối từ bộ test nhỏ.

Nếu không qua gate: ưu tiên bỏ VI-4/Could rồi VI-3/Should, giảm độ rộng catalog theo coverage hoặc số scenario/lượt demo với PO duyệt; giữ real-AI core và safeguards. Nếu G1–G5 core vẫn không đạt, trình PO đổi scope/claim/deadline; **không tự thay AI thật bằng mock hoặc bỏ validator bắt buộc**.

### Failure surface ưu tiên, chưa là AC chi tiết

| Rủi ro / impact | Kết quả mong đợi và phục hồi đề xuất | Nguồn / gate |
| --- | --- | --- |
| Model đưa POI/giá/giờ ngoài nguồn — cao | Không publish như lịch đạt; ghi lý do; giữ input/current, retry có giới hạn | BR-03/04; G2/G5 |
| Dataset thiếu giờ/giá/chặng required — cao | Unknown theo từng check; chặn confirm khi required; không coi 24h/miễn phí | BR-05/06; G1/G4/G5 |
| 429/timeout/offline/response tới trễ — cao | Giữ input/current, không tự điều hướng, manual retry/back; không fallback mock im lặng | P02; G2/G3 |
| Sửa draft sau check hoặc click confirm lặp — cao | Stale, kiểm identity/revision tại boundary; chỉ apply đúng một batch đủ điều kiện | BR-07/08; G5 |
| Đổi basis, giá per-person/per-group hoặc range — cao | Tổng nhóm không đổi do hiển thị; estimator unit rõ; unknown riêng | BR-02/06; G4 |
| Chuyến vượt ngày/giờ địa phương, ngày lễ chưa có — cao | Reject/unknown tùy check; không áp giờ thông thường cho ngoại lệ chưa biết | P01/P05; G1/G5 |
| Write lỗi/schema cũ/concurrent saves — cao | Không overwrite dữ liệu không tương thích; queue/ID đúng; retry không nhân bản chuyến | BR-09; G6 |
| Catalog search rỗng/ảnh lỗi — vừa | Không-kết-quả/reset hoặc placeholder có nguồn; không bịa POI để lấp UI | FEAT-02/03; G1 |
| Rename/delete chuyến đang mở — vừa | Chỉ triển khai khi P08 chốt xóa/current/save-later; không âm thầm phục hồi record đã xóa | P08; G6 |

## 7. Research → Feature → Design

Chuỗi đầy đủ từng feature nằm tại M03 §0.6 (persona/evidence/pain/need/value/flow/status). Bảng dưới tóm tắt cơ sở ưu tiên, không tăng độ mạnh bằng chứng.

| Research và persona | Pain → Need | Feature | Giá trị cần đo / design |
| --- | --- | --- | --- |
| PER-01 (PO D01); INS-01 reported40/64, INS-05 reported46/64 ảnh và46/64 reviews, không cộng | Khó tìm POI → xem nguồn/thu hẹp lựa chọn | 02/03/04/05 | Tìm điểm phù hợp và hiểu giá/giờ; Explore/detail; search/ranking là giải pháp giả định, không bằng chứng đã hiệu quả |
| INS-02 reported34/64; INS-04 thời gian chuẩn bị còn chồng lấp; INS-07 tổng hợp journey | Sắp lịch mất công → có lịch nháp dễ chỉnh | 01/06/07/08/14/16/20 | Tác vụ lập/sửa lịch hoàn thành, không autoapply; Input/Generation/Timeline/Draft/Review; 16 conditional,20 deferred |
| INS-03 reported34/64; INS-09 thiếu dataset verified | Khó tính tiền → dự toán có coverage và nguồn | 10/11/12/13 | Hiểu dự toán khác ngân sách, khoản unknown; Timeline/Review/Detail; chưa chứng minh sai số giá thực tế |
| INS-08 đề xuất từ phân tích, không thử thuật toán | Lịch có thể không thực hiện được → kiểm tra ngoài model | 09/17/18/19 | Giảm output vi phạm/check unknown không apply; Check/Hard/Unknown/Stale/Review |
| INS-07 journey tổng hợp + D04/D07/PO20, không khảo sát offline độc lập | Lịch thất lạc/mất mạng → lưu và đọc lại | 21/22/23/24/25 | Save/Reopen đúng record; Trips/offline; rename/delete là giả thuyết hỗ trợ |
| IA do PO24 duyệt design; không insight riêng năm tab | Tìm điểm bắt đầu/hiểu giới hạn → dẫn đường và trợ giúp | 26/27/28/29 | Home/Personal/Help hỗ trợ core; không suy ra nhu cầu auth/chat/map nhúng |

Khảo sát chưa có raw/questionnaire đối soát; các nhóm **cách lập lịch** tại User Research §3.2 cộng 26+22+8+7=63 so với N64 còn cần giải thích, không tự suy ra câu hỏi single-choice hoặc bù một phản hồi. Đề xuất Q07 chỉ định người đối soát và lưu nguồn ẩn danh; không yêu cầu nghiên cứu lại toàn Week1. Không có benchmark chứng minh tiết kiệm thời gian/độ chính xác/khác biệt đối thủ; PRD sau này phải giữ giả thuyết và kế hoạch đo.

<a id="design-impact"></a>

## 8. Design Impact — đủ 35 frame hiện có, chưa chỉnh Figma

Giữ DS2.1/palette/typography/components và năm tab; không tạo tab/SC/route mới từ số frame. “Giữ” là giữ thiết kế hợp lệ, không chứng minh hoàn thành runtime. “Chỉnh” là đầu vào Task07 **sau** PRD/US và PO chốt policy. Link mỗi hàng trỏ đúng node đã đọc.

| Frame / Figma | Xử lý đề xuất | Nội dung/interaction bị ảnh hưởng |
| --- | --- | --- |
| [home 143:1626](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626) | Giữ bố cục | FEAT-26; CTA vào core, chỉ đổi claim AI khi G2/G5 đạt |
| [explore 143:1644](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1644) | Chỉnh có điều kiện | FEAT-02/03/04: catalog/source, search/filter/ranking nếu duyệt |
| [input 143:1658](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1658) | Chỉnh | FEAT-01/06: mô tả AI/backend, privacy; giữ5required/optional |
| [timeline 143:1685](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1685) | Chỉnh | FEAT-09/10/12/18; dự toán/nguồn/check coverage, tách inputbudget |
| [draft 143:1713](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1713) | Giữ core, chỉnh | FEAT-14/17; name/time, kiểm lại tác động giá/giờ; không add/delete |
| [review 143:1750](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1750) | Chỉnh | BR-04/08; diff/chi phí/check summary và P04 |
| [checking 143:1768](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1768) | Chỉnh copy/trạng thái | FEAT-09/17/18; nêu đang kiểm gì, không gộp generation |
| [unknown 143:1780](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1780) | Chỉnh | Nêu check thiếu dữ liệu nào; chặn required unknown, không nút bypass |
| [updated 143:1795](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1795) | Chỉnh nội dung | Kết quả sau confirm thật, dự toán/check version; không success sớm |
| [discardDraft 143:1824](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1824) | Giữ | BR-07/08; xác nhận bỏ, current giữ nguyên |
| [detail 144:652](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-652) | Chỉnh | FEAT-02/12; giờ/giá/nguồn/checkedAt; FEAT-27 nếu duyệt |
| [detailSea 144:712](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-712) | Chỉnh | Cùng contract detail; không suy miễn phí/mở24h |
| [personal 144:772](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-772) | Giữ bố cục | Guest giữ nguyên; dẫn thông tin AI/data mới |
| [trips 144:846](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-846) | Chỉnh tối thiểu | FEAT-21/22/25; snapshot/freshness; rename/delete khi đủ điều kiện Should và review P08 |
| [help 144:903](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-903) | Chỉnh copy | FEAT-29; dự toán/AI/unknown/retry/offline thực |
| [privacy 144:954](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-954) | Chỉnh bắt buộc trước AI | P02; phân biệt dữ liệu local và payload đi backend/provider |
| [credits 144:1009](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1009) | Giữ attribution, bổ sung khi cần | Giấy phép ảnh vẫn khác bằng chứng POI/giá/giờ |
| [inputPerson 144:1064](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1064) | Giữ core, chỉnh copy | BR-02; canonical nhóm, xấp xỉ chia lẻ; không estimator=budget |
| [inputError 144:1156](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1156) | Giữ | FEAT-01; error chữ/focus/không mất input |
| [generation 144:1233](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1233) | Chỉnh | FEAT-06; AI thật/kiểm output, timeout/quota theo P02 |
| [generationError 144:1260](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1260) | Chỉnh | Error mạng/provider/quota, retry giới hạn, input giữ |
| [generationUnknown 144:1284](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1284) | Chỉnh | Không success/failure giả định; recovery theo P02/contract |
| [hard 144:1307](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1307) | Giữ core, chỉnh sau contract review | Invalid/overlap và closedverified opening hours hard đã duyệt; code/representation còn P05 |
| [stale 144:1338](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1338) | Giữ guard | Draft/check identity; policy dataset/check version mới P05 |
| [checkError 144:1369](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1369) | Chỉnh copy | Nêu không kiểm được, cho kiểm lại; không apply |
| [soft 144:1402](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1402) | Chỉnh theo P03/P04 đã duyệt; representation review | Soft-only; hành vi đã đọc gắn revision; không thêm taxonomy chưa duyệt |
| [saving 144:1453](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1453) | Giữ | Chỉ snapshot current, busy chặn lưu lặp |
| [saved 144:1479](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1479) | Giữ | Chỉ thành công sau write thực |
| [reopened 144:1541](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1541) | Chỉnh nội dung | Snapshot/source/freshness, update đúngrecord; không tự gọi AI |
| [offline 144:1639](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1639) | Giữ, làm rõ giới hạn | FEAT-25; đọc local, không generation/refresh/check ngoài mạng |
| [empty 144:1698](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1698) | Giữ | Chưa có chuyến, CTA về Planner; khác search không kết quả |
| [readError 144:1747](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1747) | Giữ, review schema mới | BR-09; không xóa/migrate/overwrite dữ liệu không tương thích |
| [saveError 144:1800](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1800) | Giữ | Input/current còn nguyên, retry không nhân record |
| [discardReview 144:1844](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1844) | Giữ | Reject cần xác nhận bỏ; tiếp tục sửa giữ draft |
| [reading 144:1869](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=144-1869) | Giữ | Không báo đã mở trước read xong; race mở2record cần QA |

Đề xuất bổ sung **trạng thái/section**, chưa cam kết thêm bao nhiêu frame: catalog no-results/filter; estimated-cost breakdown + unknown/source; output rejected do whitelist/giờ/giá; quota/timeout; soft acknowledgment; check coverage/chặng thiếu. Rename/delete dialog, replace picker, external-map failure chỉ khi P07–P09 đủ điều kiện triển khai và PO xác nhận Could. Không thêm booking/payment/map nhúng hoặc chatbot.

Task07 nhận feature IDs, business rules đã chốt, PRD/US/AC và state matrix; cập nhật frame/component instances DS2.1, tương tác và visual QA. Chưa thay copy “mẫu” hàng loạt: môi trường mock phải còn nhãn mock, môi trường AI thật chỉ đổi claim sau integration/QA. Lưu archive baseline cũ để đối chiếu, không duy trì hai baseline chính thức song song.

<a id="pending-decision-register"></a>

## 9. Decision Register — đã duyệt và phần còn pending

Nguồn chính thức của Q04–Q08 vẫn tại [Decision Log](decision-log.md#week3-decision-queue); bảng này là checklist theo task, dẫn nguồn, không đóng queue toàn bộ.

| ID / queue | Approved product policy / conditional scope | Pending technical decisions / evidence | Trách nhiệm, điều kiện giải quyết |
| --- | --- | --- | --- |
| P00 / Q04–05 | B;12Must/10Should/5Could/2Won't; realAI core; Should07/13/19 ưu tiên | Không có approval chung cho29features/coding; Must chưa nghiệm thu thực thi | M01 nhận gates/evidence trước release; Could cần xác nhận sau core |
| P01 / Q08 | Catalog nhóm xác minh, nguồn/quyền/ngày/version, knownzero/unknown/N-A; không AI làm nguồn | POI count, nguồn cụ thể, freshness, dataset field contract và coverage thực | M02/M08 dữ liệu; M09 kỹ thuật; M10 coverage; không tự đặt N hoặc thời hạn |
| P02 / Q05/Q08 | Gemini ưu tiên thử, model nếu khả dụng; NestJS/keyserver/validator, retry<=1, no billing/no silent mock | Provider/model cuối; project access/quota, measured latency/cost, retention/privacy contract; concurrency/token cap | M09 lead spike khi task riêng cho phép; M08 review AI/data; M01 duyệt thay đổi, chưa chạy spike |
| P03 / Q08 | Ledger range và3nhánh budget; requiredunknown chặn; đủdata thì vượt/nguycơ soft có review/ack | Warningcode/fields/units representation và estimator contract; nguồn giá/freshness thực; low-budget form threshold chưa duyệt | M09 đề xuất contract, M02/M08 dữ liệu, M10 expected ledger; PO/TechLead review trước source |
| P04 / Q06 | Draft explicit ack đúng check/draft/revision; initial proposal ack đúng proposal/validation tại Timeline; invalidate khi data/check đổi; không Save-as-ack, không giả draft, guard ngoài UI | Exact fields/enums/schema/state/lifecycle/save-accept identity và tests | M03/M09 review, M10 kiểm chứng; policy đã duyệt, chưa implementation PASS |
| P05 / Q05/Q08 | Required schema/whitelist/input/date-time/overlap/opening/budget; closedverified hard, requiredhoursmissing unknown; travel required cho fullclaim | Taxonomy/contract/representation, date-boundary/timezone, mode/chặngsource và data coverage; không implicit ETA/mode | M09/M08 đề xuất, M03 trace/flow, M10 QA; PO/TechLead review; thiếu data không fullclaim |
| P06 / Q08 | Pilot12×3 khi quota cho phép; hard/requiredunknown không apply; đo schema/input/hours/time/budget/hallucination/latency/token-cost/errors | Pilot actual NOT RUN; baseline và latency/cost/taskcompletion thresholds, fit rubric/expected matrix | M08 validation, M10 QA, M09 run/metrics khi được giao; M01 nghiệm thu theo evidence |
| P07 / Q04 | Replace Could; structuraladd/delete và AIrepair deferred | PO xác nhận sau core, contract/check/diff thayPOI | M03 designtrace, M09 techlead, M01 chốt đưa vào release; chưa triển khai |
| P08 / Q04/Q05 | Rename/delete Should; schema/backcompat review, không migrate/xóa dữ liệu cũ tự ý | Titlelimits/delete-current semantics, snapshotAIcostmetadata, schema compatibility proposal/QA | M09 + owner UI theo kế hoạch, M10 storage/native QA; PO review behavior mới |
| P09 / Q04 |5tabDS2.1; catalogMust/search-filter-recommendShould/externalmapCould; exclusions đã rõ | Triển khai Should theo data/capacity/QA; externalmap PO confirm; Task07 cập nhật sau PRD/US | M03 trace; M04–M07 theo kế hoạch hiện có; không tự sửaFigma/code |
| P10 / Q07 | Role direction M01, M02/M08, M03, M09, M10 được duyệt | BAauthor/reviewer cụ thể, surveyreconciliation access/person, availability từng thành viên, lịch cam kết Week4 | **Đề xuất chưa assign:** M03 BA author; M01 scope reviewer, M08 data/AI reviewer, M09 feasibility/contract reviewer, M10 testability reviewer. M01 xác nhận người/khả dụng; thành viên còn lại giữ kế hoạch nhóm |

Không đề nghị duyệt lại soft-budget/opening-hard/ack policy; chỉ phần kỹ thuật/căn cứ còn lại giữ PENDING. Availability chưa có nên không ghi giờ/ngày cam kết. Phương án phân công BA trên là đề xuất để PO review, không tự cập nhật GitHub.

## 10. Đồng bộ Knowledge Base và bàn giao

- Decision Log ghi PO-2026-11-30-01, giữ D/PO lịch sử và cập nhật Q04–Q08 từng phần; M03 là Final Feature List12/10/5/2, conditional giữ đúng điều kiện.
- AI Context, ProductREADME, Roadmap/Week3plan dẫn cùng scope/record; không tạo kế hoạch/FeatureMap/KB thứ hai. Giữ Research nguyên trạng.
- DS/Contracts/Figma/source chưa sửa. Taxonomy/contract/representation chỉ là đầu vào review tương lai; không tự chọn fields/schema/model cuối.
- Value Increment Plan §5 và designimpact35frame §8 giữ cấu trúc, bám policy mới. Task07 sau PRD/US; không thiết kế lại trước.
- Artifact hiện local, chưa commit/push. Product approval không phải implementation DONE hoặc verificationPASS; AI/backend/dataset readiness, quota/capacity/native/pilot còn mở như §6/9.

**Readiness hiện hành:** Task04 PRD v0.2/32FR đã được PO nghiệm thu nghiệp vụ tại PO-2026-11-30-03; Task05 đã được PO-04 nghiệm thu tài liệu nghiệp vụ có điều kiện; Task06 review được giao riêng. Technical/data/evidence còn pending theo register và G1–G8; [US/AC](user-stories.md) được nghiệm thu có điều kiện, 9 expected vẫn incomplete, không có quyền code mới. Product acceptance không là release readiness.
