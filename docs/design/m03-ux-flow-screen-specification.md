---
status: draft
version: "0.10"
updated: 2026-12-01
owner: M03 — UX Analyst / UX Designer (@Duy1806)
consumers: "M06 (Part A: SC-01, SC-02, SC-06), M07 (Part B: SC-03, SC-04, SC-05)"
reviewers: M01 (PO), M08 (AI Review), M09 (Tech Lead), M10 (QA)
approval: Task03_product_policy_approved_conditional_scope
changelog: "v0.10 — Task07 Figma state projection và handoff evidence theo PO-2026-12-01-01; giữ Feature Map/SC/routes và nghiệp vụ, contract/runtime vẫn pending."
---

# M03 — UX Flow & Screen Specification v0.10

<a id="product-architecture-v2"></a>

**Baseline visual hiện hành:** [PO-2026-11-25-02](../product/decision-log.md#po-2026-11-25-02), [DS/rollout v2.1](design-system.md#prototype-v21-final). Snapshot Week2: trang09 có35màn; sau Task07 là43 frame (35 reuse+8 state đại diện), archive trước sửa189:2136; xem projection cuối tài liệu. Trang06 là archive cũ. IA/Feature/Screen Map dưới đây giữ nguyên phạm vi đã duyệt, không đổi routes code; nghiệm thu cuối rollout chờ PO.


## 0. Product Architecture v2.0 — phạm vi thiết kế đã duyệt

Nguồn: [PO-2026-11-24-01](../product/decision-log.md#po-2026-11-24-01). Cấu trúc dưới đây là **design prototype approved**; Figma được dựng để PO review, chưa phải code mới hoặc kết quả kiểm thử. Các mục 1–8 bên dưới tiếp tục mô tả luồng SC-01–06, ba route hiện tại và lịch sử bàn giao. Khi có khác biệt về cấu trúc tổng thể, dùng mục 0; khi có khác biệt nghiệp vụ, ưu tiên Decision Log và shared contracts.

### 0.1. Information Architecture

```text
AI Travel (guest / không authentication)
|
+-- Trang chủ: giá trị sản phẩm -> bắt đầu Planner / xem Khám phá
+-- Khám phá: địa điểm mẫu -> chi tiết -> vào form Planner
|             không thêm / thay POI trong lịch
+-- AI Planner: SC-01 -> SC-02 -> SC-03
|                              SC-04 -> SC-05 -> SC-03
+-- Chuyến đi: SC-06 -> mở lại SC-03 -> sửa SC-04/05
+-- Cá nhân: chế độ khách / dữ liệu local / trợ giúp / nguồn ảnh
```

SC-03–05 là màn dùng chung, không nhân đôi theo tab. Bottom Navigation hiển thị ở Home, Explore/Detail, form SC-01, Timeline SC-03, SC-06 và Personal. Ẩn trong SC-02, SC-04, SC-05, saving và xác nhận bỏ draft; Back/Cancel giữ các bất biến đã duyệt. Tab đang chọn có nền + marker + nhãn; không chỉ phân biệt bằng màu. Trạng thái tab, form và vị trí cuộn cần được bảo toàn khi triển khai, nhưng đợt này chưa đổi runtime/navigation architecture.

### 0.2. Feature Map và truy vết bằng chứng

| Nhóm / tính năng | Giá trị và nguồn | Trạng thái thiết kế / giới hạn |
| --- | --- | --- |
| Home: hiểu sản phẩm, bắt đầu Planner | [Problem Statement](../product/problem-statement.md), PER-01/D01; giảm phân tán điểm bắt đầu là giả thuyết thiết kế | Approved representative prototype; chưa có bằng chứng dashboard làm tăng completion. |
| Explore: xem ảnh/địa điểm và chi tiết đại diện | [Synthesis](../research/research-synthesis.md): khó tìm địa điểm 40/64; ảnh/review là tín hiệu trong mẫu | Approved representative prototype; không review thật, search live, rating, wishlist hoặc thêm POI. |
| Planner: đầu vào -> lịch mẫu | D02/D03/D11/D12; khó sắp lịch 34/64, dự toán 34/64 | Tái dùng SC-01/02/03; Week 2 mock, không chatbot/AI thật. |
| Draft / Review / Confirmation | D09/D13 và PO-2026-11-21-01 | Sửa name/time, revision-bound check, confirm cả nhóm; giữ taxonomy chưa chốt ở pending. |
| Trips: Save/Reopen local | D04 và PO-2026-11-20-01/02 | Lưu thủ công từ Timeline, đọc local offline, schema mới 0.2; không migrate dữ liệu cũ. |
| Personal: guest, trợ giúp, giải thích dữ liệu | D04; nhu cầu có tab Personal chưa được nghiên cứu xác nhận riêng | Approved representative prototype; không login, profile cloud hoặc settings nghiệp vụ mới. |

[Personas](../research/personas.md) là tổng hợp tham khảo; PER-01 là ưu tiên PO đã chọn. Không cộng gộp các nhóm khảo sát chồng nhau, không coi mẫu 64 người đại diện toàn thị trường. [User Journey](../research/user-journey.md) mô tả hành trình tìm hiểu/lập lịch/sử dụng; không chứng minh người dùng cần đúng năm tab. Nghiên cứu không bị thay đổi để hợp thức hóa quyết định này.

### 0.3. Screen Map — tên thiết kế, không tự tạo mã SC mới

| Tên trên Figma v2 | Mục / đường vào | Vai trò | Độ sâu |
| --- | --- | --- | --- |
| home | Trang chủ | Editorial hero, Planner CTA, giới thiệu điểm đến | Đại diện high-fidelity; chưa cá nhân hóa |
| explore / detail / detailSea | Khám phá | Danh sách giới thiệu, chi tiết Hội An/Mỹ Khê | Đại diện; chỉ vào form, không thêm POI |
| input / inputPerson / inputError | AI Planner / SC-01 | Năm trường bắt buộc, budget basis, validation | Tái dùng contract hiện hành |
| generation / generationError / generationUnknown | SC-02 | Loading, retry/back, unknown | Ẩn nav; unknown recovery còn pending |
| timeline / updated / reopened | SC-03 | Timeline hiện tại và các ngữ cảnh mở | Màn dùng chung; dữ liệu mẫu |
| draft / discardDraft | SC-04 | Sửa nhiều tên/giờ; xác nhận bỏ draft | Không tự tăng revision khi chỉ điều hướng |
| review / checking / hard / unknown / stale / checkError / soft / discardReview | SC-05 | Diff, check gate và confirm | Không coi ready là feasible; soft taxonomy pending |
| trips / saved / empty / offline / readError | Chuyến đi / SC-06 | Danh sách, đã lưu, rỗng, offline và lỗi đọc | Prototype mô phỏng, chưa chứng minh storage thật |
| saving / saveError | Lưu từ SC-03 | Busy và retry khi lỗi | Không hiện success trước khi thao tác thành công |
| personal / privacy / help / credits | Cá nhân | Guest, dữ liệu local, trợ giúp và attribution | Đại diện; không authentication |

Ba route nghiệp vụ `/trip-input`, `/timeline`, `/saved-trips` giữ nguyên path. PO-2026-11-26-01 đã cho triển khai local năm tab; bổ sung `/`, `/explore`, `/destination`, `/personal`, `/help`, `/privacy`, `/credits` (Home `/` tái sử dụng route index). Draft/Review nằm trong Timeline, Generation nằm trong Trip Input; không tạo 35 route. Các điều hướng mới vẫn chờ PO nghiệm thu code local trước đồng bộ GitHub. `home`, `detail`... là tên frame, không phải mã FR/US/SC nghiệp vụ mới.

### 0.4. User Flow tổng thể và nhánh an toàn

```text
Home --Bắt đầu--> SC-01 --đủ/hợp lệ--> SC-02 --success--> SC-03
Explore -> Detail --Lập kế hoạch--> SC-01                  |
                            lỗi -> retry / form giữ input |
                          unknown -> chưa áp dụng         |
                                                          v
SC-03 --Chỉnh sửa--> SC-04 --Kiểm tra--> SC-05 --Confirm--> SC-03
                      ^                   |
                      +-- Sửa tiếp -------+
              đổi dữ liệu -> stale / tăng revision
              hard/error/unknown/notChecked/checking/stale -> chặn
              Hủy/Từ chối -> xác nhận bỏ -> SC-03 (current giữ nguyên)

SC-03 --Lưu thủ công--> saving --success--> Chuyến đi / SC-06
                              lỗi -> giữ current / thử lại
SC-06 --Mở lại--> SC-03 --Lưu cập nhật--> cùng record
       đọc local khi mất mạng; dữ liệu cũ lỗi -> giữ nguyên dữ liệu
Personal -> Trợ giúp / Dữ liệu local / Nguồn ảnh -> Personal
```

Figma dùng kịch bản cố định và frame variants: không nhập/lưu dữ liệu thật, không chứng minh phép tính ngân sách, revision hoặc storage runtime. Các nhánh lỗi có điểm bắt đầu riêng để review, không thêm nút QA vào UI sản phẩm. Không nối unknown generation thành success tự động. Không coi yêu cầu Back rõ ràng là phê duyệt mọi biến thể R2-02/R3-05 còn mở.

<a id="initial-proposal-timeline-flow"></a>

#### 0.4.1. Current product flow delta — initial budget-soft proposal

Nguồn: [PO-2026-11-30-02](../product/decision-log.md#po-2026-11-30-02), làm rõ phần chuyển Generation→Timeline trong sơ đồ Week2 phía trên. Giữ ba route nghiệp vụ/năm tab; không tạo mã SC/route mới, không sửa Figma. Đây là behavior/UX intent đã duyệt, không phải lifecycle/identity contract hay implementation đã hoàn thành.

```text
SC-01 -> backend AI -> independent validation
                      |
                      +-- hard / error / unknown required -> block theo policy, giữ dữ liệu
                      |
                      +-- no soft -> Timeline -> manual Save (flow hiện hành)
                      |
                      +-- budget soft-only -> Timeline [PROPOSAL, chưa overwrite current/record]
                                               |
                                               +-> xem estimate + budget + warnings + coverage
                                               +-> explicit ACK RIÊNG đúng proposal/validation
                                               +-> explicit chấp nhận/lưu theo intent hiện hành
                                               |   [kiểm lại ack, validation và blockers tại boundary]
                                               +-> quay lại chỉnh sửa / tạo lại

Data hoặc validation đổi -> ACK cũ vô hiệu -> review/ack lại nếu còn soft-only
Save không tạo ACK ngầm; ACK không tự accept/save và không bypass blockers
```

Không bắt draft giả hoặc đưa mọi initial qua batch-confirm SC-04/05. Draft editing giữ check/draft/revision, review/ack/atomic Confirm đã duyệt. Với proposal chưa chấp nhận, M03/M09 review ngữ cảnh edit/Back/regenerate, identity/validation freshness, transition vào current và record target trước triển khai; không tự dùng `current = proposal` để tái sử dụng editor. Tên nút, fields/schema/API và state representation chưa được chốt bởi flow này.

Liên kết PRD: [FR-007](../product/prd-functional-requirements.md#fr-007), [FR-012](../product/prd-functional-requirements.md#fr-012), [FR-018](../product/prd-functional-requirements.md#fr-018), [FR-019](../product/prd-functional-requirements.md#fr-019), [FR-023](../product/prd-functional-requirements.md#fr-023); [PD-09 technical remainder](../product/prd.md#pending-decisions). Prototype35 frame hiện chưa là bằng chứng có ack/guard runtime.

### 0.5. Knowledge Base cho BA Week 3

Chuỗi nguồn: [Research Index](../research/README.md) -> [Evidence Register](../research/evidence-register.md) / [Synthesis](../research/research-synthesis.md) -> [Personas](../research/personas.md) / [Problem](../product/problem-statement.md) -> Feature Map 0.2 -> Flow 0.4 -> [Screens / Components / Tokens](design-system.md) -> [Figma v2.1 chính thức](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626).

BA phải giữ ba mức riêng: **(a)** nghiệp vụ D01–D13 và các PO records đã duyệt; **(b)** cấu trúc/visual prototype đã duyệt trong PO-2026-11-24-01, chưa phải cam kết MVP mới; **(c)** đề xuất/taxonomy/recovery/migration chưa chốt. PRD/User Stories Week 3 cần ghi nguồn quyết định, AC, dependency và câu hỏi còn mở; không chuyển frame thành yêu cầu runtime một cách tự động.

Chưa có usability validation cho năm tab. Đề xuất thử tác vụ tìm Planner, tìm lịch đã lưu, phân biệt Explore/Trips, sửa rồi hủy và đọc unknown; ghi thời gian, lỗi điều hướng, mức cần hỗ trợ và nhận biết mock. Cỡ mẫu/ngưỡng nghiệm thu chưa được PO chốt; không báo PASS hay tỷ lệ cải thiện.


<a id="balanced-mvp-proposed"></a>

### 0.6. Feature Map — Balanced MVP đã duyệt, Task03 ngày 30/11/2026

Nguồn phê duyệt: [PO-2026-11-30-01](../product/decision-log.md#po-2026-11-30-01). Giữ FEAT-01..29 và MoSCoW12 Must/10 Should/5 Could/2 Won't, ánh xạ T2-F01..29 trong [Task02](../product/week-03-feature-review.md) đã nghiệm thu làm đầu vào. §0.2 là baseline nhóm tính năng/design Week2; §0.6 là catalog sản phẩm hiện hành cùng nguồn M03, không có Feature Map thứ hai. Anchor `balanced-mvp-proposed` giữ tương thích link cũ; status hiện hành lấy từ record trên, không từ tên anchor.

**Phạm vi:** Must là mục tiêu core còn phải qua Release Gates; Should theo dữ liệu/capacity/QA, ưu tiên FEAT-07/13/19; Could chỉ sau core và PO xác nhận; Won't không thuộc release. Scope approval không là quyền code hay DONE. [Scope/Business Rules/VI/gates/pending register](../product/week-03-mvp-scope.md) chỉ dẫn chiếu ID nguồn ở đây.

**Bốn trục:** policy sản phẩm approved/conditional; artifact hiện local trên `docs/week3-shared-knowledge-base`; implementation đọc main `d7bc5c8` (KB worktree HEAD3c89134); verification có nguồn theo commit, không có test realAI/native mới. Backend/dataset/LLM chưa hoàn thành. Không nâng trạng thái thực thi/kiểm thử theo phê duyệt.

**Traceability:** mỗi hàng hướng tới [PER-01](../research/personas.md); mã INS dẫn [Evidence Register](../research/evidence-register.md). Persona là mô hình tổng hợp, n64 reported/raw chưa đối soát; không chứng minh hiệu quả giải pháp. [Problem](../product/problem-statement.md), [Journey](../research/user-journey.md), [Data Feasibility](../research/data-feasibility.md) bổ sung ngữ cảnh. Không tạo Vision/Feature Map thứ hai.

**References:** BR/G/P ở Task03 scope; [bảng35 frame](../product/week-03-mvp-scope.md#design-impact) là impact cho Task07, chưa chỉnh Figma. §1–8 và §0.1–0.5 giữ nguyên baseline Week2/historical handoff, không phủ định policy mới; source Screen Contracts vẫn DS. MoSCoW theo PO; không tạo ICE/RICE/capacity giả.

<a id="feat-01"></a>

#### FEAT-01 — Nhập nhu cầu chuyến đi

- **Mô tả / phạm vi:** Năm trường bắt buộc; optional chỉ ghi nhận khi người dùng chọn.
- **Persona / Research Evidence:** PER-01; INS-02/03; D02/D11/D12.
- **Pain Point → User Need → User Value:** Thông tin đầu vào rời rạc → Khai báo ràng buộc một lần → Lịch đầu ra có tiêu chí đối chiếu.
- **Priority / Dependencies:** Must; BR-01/02; FEAT-06.
- **Business Rules:** Ngày/nhóm/VND theo baseline; không tự chọn phương tiện.
- **Flow / Screen / Figma Reference:** input, inputPerson, inputError; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — giữ input/budget policy; chi tiết contract chưa chốt giữ PENDING.
- **Implementation Status:** Có form/validation/basis trong main; chưa nối backend.
- **Verification Status:** Có evidence Week2; không chạy lại/native Task03.

<a id="feat-02"></a>

#### FEAT-02 — Danh mục và chi tiết POI kiểm soát

- **Mô tả / phạm vi:** Xem POI nằm trong dataset phát hành, có nguồn và giới hạn dữ liệu; không review/rating live.
- **Persona / Research Evidence:** PER-01; INS-01/05/09.
- **Pain Point → User Need → User Value:** Khó tìm thông tin địa điểm đáng tin → Xem thông tin có nguồn trước lập lịch → Giảm tìm kiếm phân tán.
- **Priority / Dependencies:** Must; G1; BR-03; dữ liệu ảnh có quyền.
- **Business Rules:** Chỉ dữ liệu được duyệt cho release; ảnh không chứng minh giá/giờ.
- **Flow / Screen / Figma Reference:** explore, detail, detailSea; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — catalog kiểm soát tối thiểu; dữ liệu/quyền/coverage thực chưa xác minh.
- **Implementation Status:** Hai card/detail mẫu; không catalog verified.
- **Verification Status:** Chưa nghiệm thu dữ liệu/khả năng tìm POI.

<a id="feat-03"></a>

#### FEAT-03 — Tìm kiếm và lọc catalog

- **Mô tả / phạm vi:** Tìm theo tên, lọc khu vực/loại trên catalog kiểm soát; không geocoding/autocomplete ngoài.
- **Persona / Research Evidence:** PER-01; INS-01/07; giả thuyết giải pháp.
- **Pain Point → User Need → User Value:** Tốn công tìm POI phù hợp → Thu hẹp danh sách dễ hiểu → Tìm điểm dừng nhanh hơn, chưa có đo uplift.
- **Priority / Dependencies:** Should; FEAT-02; G1/G7.
- **Business Rules:** Không trả POI ngoài catalog; có không-kết-quả/reset.
- **Flow / Screen / Figma Reference:** explore; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; technical details còn PENDING.
- **Implementation Status:** Chưa triển khai search/filter.
- **Verification Status:** NOT RUN.

<a id="feat-04"></a>

#### FEAT-04 — Gợi ý khám phá theo sở thích

- **Mô tả / phạm vi:** Xếp thứ tự theo tag đã chọn và giải thích đơn giản; không hồ sơ theo dõi.
- **Persona / Research Evidence:** PER-01; INS-01; PER-01; giải pháp giả định.
- **Pain Point → User Need → User Value:** Danh sách chưa sát nhu cầu → Xem lựa chọn liên quan sở thích → Giảm công sàng lọc.
- **Priority / Dependencies:** Should; FEAT-02/03; tag coverage.
- **Business Rules:** Không chọn ngầm sở thích; không gọi ranking là tối ưu.
- **Flow / Screen / Figma Reference:** explore, detail; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; technical details còn PENDING.
- **Implementation Status:** Chưa có ranking.
- **Verification Status:** NOT RUN.

<a id="feat-05"></a>

#### FEAT-05 — Lọc POI theo ngân sách

- **Mô tả / phạm vi:** Chỉ lọc trên chi phí có đơn vị/coverage; giá chưa biết phải hiện riêng.
- **Persona / Research Evidence:** PER-01; INS-03/09; giải pháp giả định.
- **Pain Point → User Need → User Value:** Khó hiểu POI có phù hợp tiền dự kiến → Phân biệt giá biết/chưa biết → Tránh loại nhầm POI vì giá unknown=0.
- **Priority / Dependencies:** Could; FEAT-02/12; policy giá.
- **Business Rules:** Không so giá/người với tổng nhóm; không suy tổng chuyến từ vé đơn lẻ.
- **Flow / Screen / Figma Reference:** explore; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Could/CONDITIONAL — chỉ sau core và PO xác nhận; chưa cam kết triển khai.
- **Implementation Status:** Chưa có.
- **Verification Status:** NOT RUN.

<a id="feat-06"></a>

#### FEAT-06 — Tạo lịch bằng AI thật qua backend

- **Mô tả / phạm vi:** Một pipeline NestJS gọi model với shortlist POI kiểm soát; trả lịch có ID tham chiếu.
- **Persona / Research Evidence:** PER-01; INS-02/04/07; D03/D05; Task03 PO.
- **Pain Point → User Need → User Value:** Lập lịch thủ công mất công → Có bản lịch theo ràng buộc → Có điểm khởi đầu để xem/sửa/lưu.
- **Priority / Dependencies:** Must; FEAT-01/09/10/12/17/18/21/25; G1–G8.
- **Business Rules:** Không gọi model từ app; không bịa POI; không autoapply vào current cũ. Initial budget-soft proposal: Timeline review/ack riêng đúng proposal/validation trước chấp nhận/lưu theo PO-2026-11-30-02; no Save-as-ack/overwrite ngầm/draft giả; no-soft flow giữ nguyên; lifecycle/contract pending.
- **Flow / Screen / Figma Reference:** generation, generationError, generationUnknown, timeline; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — AI thật qua NestJS; Gemini/model chỉ ứng viên thử nghiệm, provider cuối/quota/retention/cost PENDING spike.
- **Implementation Status:** Chỉ mock state machine; apps/api chưa triển khai.
- **Verification Status:** Real AI/backend NOT RUN.

<a id="feat-07"></a>

#### FEAT-07 — Cá nhân hóa lịch theo sở thích

- **Mô tả / phạm vi:** Dùng optional đã chọn để chọn POI theo tag có nguồn; nêu không đủ lựa chọn nếu cần.
- **Persona / Research Evidence:** PER-01; INS-01/02; D11 optional; tác động chưa đo.
- **Pain Point → User Need → User Value:** Lịch chung chung → Biết sở thích ảnh hưởng gì → Lịch phù hợp hơn có thể giải thích.
- **Priority / Dependencies:** Should; FEAT-06; dataset tag.
- **Business Rules:** Optional rỗng không thành một lựa chọn ngầm.
- **Flow / Screen / Figma Reference:** input, timeline; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; ưu tiên cao theo PO; technical details còn PENDING.
- **Implementation Status:** Có nhập optional, mock không chứng minh ảnh hưởng.
- **Verification Status:** NOT RUN end-to-end.

<a id="feat-08"></a>

#### FEAT-08 — Sắp lịch theo thời gian/ngân sách/phương tiện

- **Mô tả / phạm vi:** Heuristic có kiểm tra độc lập; không cam kết nghiệm tối ưu toàn cục.
- **Persona / Research Evidence:** PER-01; INS-02/03/08.
- **Pain Point → User Need → User Value:** Lịch khó thực hiện → Biết thời gian và chi phí phù hợp → Giảm lịch bất khả thi.
- **Priority / Dependencies:** Should; FEAT-06/10/18/19; D11.
- **Business Rules:** Chỉ tuyên bố các kiểm tra thực sự chạy; thiếu mode không tự mặc định.
- **Flow / Screen / Figma Reference:** input, timeline, review; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; technical details còn PENDING.
- **Implementation Status:** Mock chặng cố định, chưa optimizer.
- **Verification Status:** NOT RUN.

<a id="feat-09"></a>

#### FEAT-09 — Giải thích phạm vi kiểm tra và giới hạn

- **Mô tả / phạm vi:** Trình bày kiểm tra đã chạy/chưa đủ dữ liệu, nguồn/phiên bản và kết quả; không nhãn feasible bao trùm.
- **Persona / Research Evidence:** PER-01; INS-08/09; D06/D09; Task03.
- **Pain Point → User Need → User Value:** Không biết có nên tin lịch AI → Nhìn thấy căn cứ và giới hạn → Quyết định có thông tin.
- **Priority / Dependencies:** Must; FEAT-06/17/18/12; BR-04/05.
- **Business Rules:** Schema JSON hợp lệ không chứng minh lịch đúng; unknown không PASS. Initial budget-soft proposal: Timeline review/ack riêng đúng proposal/validation trước chấp nhận/lưu theo PO-2026-11-30-02; no Save-as-ack/overwrite ngầm/draft giả; no-soft flow giữ nguyên; lifecycle/contract pending.
- **Flow / Screen / Figma Reference:** timeline, review, unknown, checkError; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — minh bạch required checks theo P05; taxonomy/representation PENDING review.
- **Implementation Status:** Có trạng thái mock; chưa independent real-AI validator.
- **Verification Status:** NOT RUN real data.

<a id="feat-10"></a>

#### FEAT-10 — Dự toán tổng chi phí

- **Mô tả / phạm vi:** Tổng/range từ ledger đã biết; coverage và thiếu dữ liệu hiển thị cạnh ngân sách đầu vào.
- **Persona / Research Evidence:** PER-01; INS-03; Task03 budget direction.
- **Pain Point → User Need → User Value:** Nhầm tiền có thể chi với tiền sẽ chi → So sánh dự toán với ngân sách → Hiểu độ chắc chắn trước xác nhận.
- **Priority / Dependencies:** Must; FEAT-12; BR-02/06; G1/G4.
- **Business Rules:** Không lấy budget input làm estimated total; unknown không 0.
- **Flow / Screen / Figma Reference:** timeline, review; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — ledger range/coverage/unknown và so sánh P03; representation/contract PENDING.
- **Implementation Status:** Có input budget; chưa estimator.
- **Verification Status:** NOT RUN.

<a id="feat-11"></a>

#### FEAT-11 — Chi phí theo ngày

- **Mô tả / phạm vi:** Tổng các khoản gắn đúng ngày; không lấy ngân sách chia đều số ngày.
- **Persona / Research Evidence:** PER-01; INS-03; giả thuyết trình bày.
- **Pain Point → User Need → User Value:** Khó nhận biết ngày chi nhiều → Xem phân bố dự toán → Điều chỉnh ngày tốn kém.
- **Priority / Dependencies:** Should; FEAT-10/12.
- **Business Rules:** Giữ cùng ledger và unknown; không nhân chi phí nhóm lặp.
- **Flow / Screen / Figma Reference:** timeline, review; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; technical details còn PENDING.
- **Implementation Status:** Chưa có breakdown.
- **Verification Status:** NOT RUN.

<a id="feat-12"></a>

#### FEAT-12 — Chi phí hoạt động và chặng có nguồn

- **Mô tả / phạm vi:** Vé/ăn uống/chặng theo đơn vị, số lượng/range, nguồn, ngày kiểm; không coi tên hoạt động là bằng chứng giá.
- **Persona / Research Evidence:** PER-01; INS-03/09; PO-20/11 coverage; Task03.
- **Pain Point → User Need → User Value:** Giá thiếu đơn vị hoặc đã cũ → Biết khoản nào được tính → Có thể kiểm và giải thích tổng.
- **Priority / Dependencies:** Must; G1/G4; BR-03/06.
- **Business Rules:** Bao gồm ăn uống/di chuyển nội vùng/vé; loại lưu trú/đi-đến vùng/chi cá nhân.
- **Flow / Screen / Figma Reference:** detail, timeline, review; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — ledger/nguồn/đơn vị; dataset thực và schema representation PENDING.
- **Implementation Status:** priceEstimate mock, không dữ liệu release.
- **Verification Status:** NOT RUN.

<a id="feat-13"></a>

#### FEAT-13 — Cảnh báo dự toán vượt ngân sách

- **Mô tả / phạm vi:** Chỉ so cùng coverage/tổng nhóm khi dữ liệu đủ; không tự thêm soft code.
- **Persona / Research Evidence:** PER-01; INS-03; policy mới.
- **Pain Point → User Need → User Value:** Không phát hiện dự toán vượt tiền → Biết mức chênh và lựa chọn → Tránh xác nhận mù chi phí.
- **Priority / Dependencies:** Should; FEAT-10/12; P03/P04.
- **Business Rules:** Vượt hoặc nguy cơ vượt là soft khi đủ required costs; unknown required chặn; ack đúng check/draft/revision; code taxonomy PENDING.
- **Flow / Screen / Figma Reference:** timeline, review, soft; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; ưu tiên cao theo PO; technical details còn PENDING.
- **Implementation Status:** Chưa kiểm ngân sách đầu ra.
- **Verification Status:** NOT RUN.

<a id="feat-14"></a>

#### FEAT-14 — Chỉnh sửa nhiều tên và giờ trong draft

- **Mô tả / phạm vi:** Giữ current; diff cả nhóm; tăng revision khi dữ liệu thực đổi; xác nhận nguyên tử.
- **Persona / Research Evidence:** PER-01; INS-02/08; D09/D13; PO-21/11.
- **Pain Point → User Need → User Value:** Khó điều chỉnh mà không mất lịch → Xem thay đổi trước áp dụng → Kiểm soát lịch và hủy an toàn.
- **Priority / Dependencies:** Must; FEAT-17; BR-07/08.
- **Business Rules:** Activity.name không đổi poiId/tên POI; Sửa tiếp không tự tăng revision.
- **Flow / Screen / Figma Reference:** draft, review, updated, discardDraft, discardReview; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — name/time draft và current tách biệt; contract kiểm tra mới PENDING.
- **Implementation Status:** Có prototype code draft/diff/reducer.
- **Verification Status:** Evidence Week2; native mới NOT RUN.

<a id="feat-15"></a>

#### FEAT-15 — Thêm/xóa cấu trúc hoạt động

- **Mô tả / phạm vi:** Thêm/bớt hoạt động làm đổi cấu trúc ngày.
- **Persona / Research Evidence:** PER-01; INS-02; giải pháp chưa xác minh.
- **Pain Point → User Need → User Value:** Muốn thay đổi cấu trúc lịch → Linh hoạt hơn → Giá trị chưa đủ để ưu tiên release.
- **Priority / Dependencies:** Won't; Schema/validator/QA rộng.
- **Business Rules:** DEFERRED theo Task03, không tạo UI/code mới.
- **Flow / Screen / Figma Reference:** draft (không hỗ trợ); các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Won't/DEFERRED — không thuộc release này.
- **Implementation Status:** Không có.
- **Verification Status:** NOT RUN / ngoài release.

<a id="feat-16"></a>

#### FEAT-16 — Thay thế một POI

- **Mô tả / phạm vi:** Đổi một-một trong draft từ catalog, tính lại giờ/chi phí/check; không thêm/xóa ngầm.
- **Persona / Research Evidence:** PER-01; INS-01/02/08; giải pháp giả định.
- **Pain Point → User Need → User Value:** Điểm dừng không phù hợp → Chọn phương án khác có kiểm soát → Linh hoạt mà vẫn review.
- **Priority / Dependencies:** Could; FEAT-02/12/17/18/19; P07; G7.
- **Business Rules:** Chỉ sau PO duyệt + rerun checks; Explore không tự mutate current.
- **Flow / Screen / Figma Reference:** draft + picker chưa có; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Could/CONDITIONAL — chỉ sau core và PO xác nhận; chưa cam kết triển khai.
- **Implementation Status:** Không có.
- **Verification Status:** NOT RUN.

<a id="feat-17"></a>

#### FEAT-17 — Validation và Confirmation Gate

- **Mô tả / phạm vi:** Thời gian hợp lệ/không chồng; bind draft/check/revision; blocked states không apply.
- **Persona / Research Evidence:** PER-01; INS-08; D09/D13; PO-21/11.
- **Pain Point → User Need → User Value:** Thay đổi sai hoặc check cũ được áp dụng → Chỉ áp dụng bản đã kiểm → Ngăn mất tính toàn vẹn lịch.
- **Priority / Dependencies:** Must; FEAT-14; BR-04/07/08; Q06.
- **Business Rules:** Required states chặn; acknowledgment P04 và guard ngoài UI đã duyệt; taxonomy/fields cụ thể PENDING. Initial budget-soft proposal: Timeline review/ack riêng đúng proposal/validation trước chấp nhận/lưu theo PO-2026-11-30-02; no Save-as-ack/overwrite ngầm/draft giả; no-soft flow giữ nguyên; lifecycle/contract pending.
- **Flow / Screen / Figma Reference:** checking, hard, stale, unknown, checkError, soft, review; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — guard + explicit acknowledgment P04; field/schema/representation PENDING.
- **Implementation Status:** Có time/overlap/identity guard; chưa check dữ liệu thực đầy đủ.
- **Verification Status:** Evidence reducer/storage cũ; Q06 chưa nghiệm thu.

<a id="feat-18"></a>

#### FEAT-18 — Kiểm tra giờ mở cửa

- **Mô tả / phạm vi:** Kiểm cửa sổ giờ của mọi hoạt động liên quan theo ngày địa phương; cả sau sửa.
- **Persona / Research Evidence:** PER-01; INS-08/09; Task03 kiểm tra độc lập.
- **Pain Point → User Need → User Value:** Tới nơi lúc đóng cửa → Nhìn thấy lịch có phù hợp giờ biết được → Giảm lịch vô dụng.
- **Priority / Dependencies:** Must; G1/G5; BR-03/04; P05.
- **Business Rules:** Ngoài opening window đã xác minh là hard; required opening hours chưa biết là unknown; taxonomy/representation PENDING.
- **Flow / Screen / Figma Reference:** timeline, review, unknown, hard; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — ngoài giờ đã xác minh là hard, required giờ chưa biết là unknown; taxonomy/contract PENDING.
- **Implementation Status:** openingHours null ở mock; chưa validator.
- **Verification Status:** NOT RUN.

<a id="feat-19"></a>

#### FEAT-19 — Kiểm tra thời gian di chuyển

- **Mô tả / phạm vi:** Kiểm khoảng chuyển giữa hai POI theo phương tiện đã chọn và nguồn chặng.
- **Persona / Research Evidence:** PER-01; INS-08/09.
- **Pain Point → User Need → User Value:** Hoạt động nối nhau không kịp → Biết thời gian chặng có căn cứ → Lịch khả thi hơn về chuyển điểm.
- **Priority / Dependencies:** Should; G1/G5; dữ liệu chặng/mode; P05.
- **Business Rules:** Nếu claim full feasibility thì bắt buộc vượt gate chặng; thiếu mode không tự gán.
- **Flow / Screen / Figma Reference:** timeline, review, unknown; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; ưu tiên cao theo PO; technical details còn PENDING.
- **Implementation Status:** travelEstimate mock cố định, không route engine.
- **Verification Status:** NOT RUN.

<a id="feat-20"></a>

#### FEAT-20 — AI tự đề xuất sửa lịch

- **Mô tả / phạm vi:** AI repair sau phát hiện vấn đề.
- **Persona / Research Evidence:** PER-01; INS-02/08; giải pháp giả định.
- **Pain Point → User Need → User Value:** Khó tự sửa lịch lỗi → Có gợi ý mới → Có thể giảm công sửa nhưng tăng rủi ro.
- **Priority / Dependencies:** Won't; AI/data/validator/policy nâng cao.
- **Business Rules:** DEFERRED; không tự sửa hoặc apply.
- **Flow / Screen / Figma Reference:** draft, review (chưa có repair); các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Won't/DEFERRED — không thuộc release này.
- **Implementation Status:** Không có.
- **Verification Status:** NOT RUN / ngoài release.

<a id="feat-21"></a>

#### FEAT-21 — Lưu và mở lại chuyến

- **Mô tả / phạm vi:** Lưu thủ công từ Timeline; record mới/cập nhật đúng record đã mở; lỗi giữ dữ liệu.
- **Persona / Research Evidence:** PER-01; INS-07; D04; PO-20/11.
- **Pain Point → User Need → User Value:** Lịch thất lạc giữa ứng dụng → Giữ bản đã xác nhận → Tiếp tục dùng lịch sau lập kế hoạch.
- **Priority / Dependencies:** Must; FEAT-22/25; BR-09; G6.
- **Business Rules:** Chỉ confirmed/current, không lưu draft dài hạn; schema mới phải PO duyệt. Initial budget-soft proposal: Timeline review/ack riêng đúng proposal/validation trước chấp nhận/lưu theo PO-2026-11-30-02; no Save-as-ack/overwrite ngầm/draft giả; no-soft flow giữ nguyên; lifecycle/contract pending.
- **Flow / Screen / Figma Reference:** saving, saved, reading, reopened, saveError, readError; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — manual Save/Reopen; snapshot metadata/schema mới PENDING review.
- **Implementation Status:** Có AsyncStorage/queue; chưa snapshot metadata AI mới.
- **Verification Status:** Storage 18 PASS theo #32; Task03 không chạy lại; native NOT RUN.

<a id="feat-22"></a>

#### FEAT-22 — Danh sách nhiều chuyến local

- **Mô tả / phạm vi:** Chọn đúng record để mở/cập nhật; danh sách rỗng/lỗi đọc rõ.
- **Persona / Research Evidence:** PER-01; INS-07; record policy PO-20/11.
- **Pain Point → User Need → User Value:** Không tìm lại được chuyến đã lập → Quản lý các bản đã lưu → Tái sử dụng nhiều chuyến.
- **Priority / Dependencies:** Must; FEAT-21; BR-09.
- **Business Rules:** Không ghi đè nhầm record; lỗi phiên bản giữ nguyên dữ liệu.
- **Flow / Screen / Figma Reference:** trips, empty, readError, reopened; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — nhiều record đúng ID; schema/compatibility review trước đổi.
- **Implementation Status:** Có list nhiều record.
- **Verification Status:** Evidence storage cũ; native NOT RUN.

<a id="feat-23"></a>

#### FEAT-23 — Đổi tên chuyến

- **Mô tả / phạm vi:** Đổi tiêu đề chuyến, không đổi Activity.name hoặc nội dung lịch.
- **Persona / Research Evidence:** PER-01; INS-07; giả thuyết hỗ trợ quản lý.
- **Pain Point → User Need → User Value:** Khó nhận ra record → Đặt nhãn dễ nhớ → Tìm lại đúng chuyến.
- **Priority / Dependencies:** Should; FEAT-22; P08 schema/metadata.
- **Business Rules:** Không dùng ID làm tên; validation/title limits PENDING.
- **Flow / Screen / Figma Reference:** trips + dialog chưa có; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; technical details còn PENDING.
- **Implementation Status:** Chưa có.
- **Verification Status:** NOT RUN.

<a id="feat-24"></a>

#### FEAT-24 — Xóa một chuyến

- **Mô tả / phạm vi:** Chọn record, xác nhận xóa; thất bại giữ record; không clear-all.
- **Persona / Research Evidence:** PER-01; INS-07; giả thuyết quản lý dữ liệu.
- **Pain Point → User Need → User Value:** Danh sách thừa/không muốn giữ dữ liệu → Xóa có kiểm soát → Giảm lộn xộn và kiểm soát dữ liệu.
- **Priority / Dependencies:** Should; FEAT-22; P08; storage QA.
- **Business Rules:** Bảo vệ record khác; tình huống chuyến đang mở chờ policy.
- **Flow / Screen / Figma Reference:** trips + dialog chưa có; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; technical details còn PENDING.
- **Implementation Status:** Không single-record delete UI.
- **Verification Status:** NOT RUN.

<a id="feat-25"></a>

#### FEAT-25 — Đọc lịch đã lưu offline

- **Mô tả / phạm vi:** Cold-start mở snapshot local đã xác nhận; chỉ hiển thị dữ liệu đã lưu, có freshness.
- **Persona / Research Evidence:** PER-01; INS-07; D04/D07; PO-20/11.
- **Pain Point → User Need → User Value:** Mất mạng khi đang đi → Đọc được lịch trên thiết bị → Giữ giá trị trong chuyến đi.
- **Priority / Dependencies:** Must; FEAT-21/22; G6.
- **Business Rules:** Không hứa AI/routing/catalog live offline; không tự xóa/migrate 0.1.
- **Flow / Screen / Figma Reference:** offline, trips, reopened, readError; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Must — đọc local/offline; native cold-start chưa được xác minh.
- **Implementation Status:** Có storage code; Figma mô phỏng offline.
- **Verification Status:** Native offline cold-start NOT RUN.

<a id="feat-26"></a>

#### FEAT-26 — Trang chủ dẫn vào luồng giá trị

- **Mô tả / phạm vi:** CTA Planner, gợi ý khu vực từ catalog; không dashboard cá nhân hóa dịch vụ mới.
- **Persona / Research Evidence:** PER-01; INS-07; giả thuyết IA PO-24/11.
- **Pain Point → User Need → User Value:** Chưa biết bắt đầu ở đâu → Tìm Planner/Trips nhanh → Điểm vào dễ hiểu.
- **Priority / Dependencies:** Could; FEAT-01/02/22.
- **Business Rules:** Năm tab approved design, không thành năm dịch vụ bắt buộc.
- **Flow / Screen / Figma Reference:** home; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Could/CONDITIONAL — chỉ sau core và PO xác nhận; chưa cam kết triển khai.
- **Implementation Status:** Có UI đại diện.
- **Verification Status:** Chưa usability validation.

<a id="feat-27"></a>

#### FEAT-27 — Liên kết bản đồ ngoài

- **Mô tả / phạm vi:** Mở ứng dụng/trình duyệt bản đồ với POI/tọa độ đã kiểm; không map nhúng.
- **Persona / Research Evidence:** PER-01; INS-08; D10; giải pháp hỗ trợ.
- **Pain Point → User Need → User Value:** Khó tìm đường tới điểm dừng → Mở công cụ chỉ đường có sẵn → Giảm chuyển chép địa chỉ.
- **Priority / Dependencies:** Could; FEAT-02; verified coordinates; P09.
- **Business Rules:** External link không chứng minh ETA/kiểm chặng; không yêu cầu GPS nếu không cần.
- **Flow / Screen / Figma Reference:** detail, timeline + link chưa có; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Could/CONDITIONAL — chỉ sau core và PO xác nhận; chưa cam kết triển khai.
- **Implementation Status:** Chưa có link nghiệp vụ.
- **Verification Status:** NOT RUN.

<a id="feat-28"></a>

#### FEAT-28 — Cá nhân chế độ khách

- **Mô tả / phạm vi:** Thông tin local/privacy/help/credits; không tài khoản, cloud hoặc lịch sử đồng bộ.
- **Persona / Research Evidence:** PER-01; D04; PO-24/11; không có insight riêng cho tab.
- **Pain Point → User Need → User Value:** Cần hiểu dữ liệu của mình ở đâu → Dễ tìm thông tin dữ liệu/hỗ trợ → Giảm hiểu nhầm dữ liệu local.
- **Priority / Dependencies:** Could; FEAT-29; P02 privacy AI.
- **Business Rules:** Không nói toàn bộ dữ liệu không rời thiết bị khi đã gọi backend.
- **Flow / Screen / Figma Reference:** personal, privacy, credits; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Could/CONDITIONAL — chỉ sau core và PO xác nhận; chưa cam kết triển khai.
- **Implementation Status:** Có UI guest/privacy đại diện.
- **Verification Status:** Chưa review privacy luồng AI thực.

<a id="feat-29"></a>

#### FEAT-29 — Trợ giúp và minh bạch AI/dữ liệu

- **Mô tả / phạm vi:** Giải thích dự toán, nguồn, kiểm tra, offline, lỗi/retry; không live support/chatbot.
- **Persona / Research Evidence:** PER-01; INS-05/09; D06; Task03.
- **Pain Point → User Need → User Value:** Hiểu nhầm AI chính xác hoặc giá chắc chắn → Biết giới hạn và cách phục hồi → Tin có căn cứ thay vì tin mù.
- **Priority / Dependencies:** Should; FEAT-06/09/10/25; BR-10.
- **Business Rules:** Không biến ảnh/model thành nguồn xác minh; không tự thêm chat.
- **Flow / Screen / Figma Reference:** help, privacy, credits; các luồng tại §0.4 và Task03 VI; không tự tạo mã SC mới.
- **Approval Status:** APPROVED Should/CONDITIONAL — theo dữ liệu, nguồn lực và QA; technical details còn PENDING.
- **Implementation Status:** Có trang static; chưa phản ánh AI thật.
- **Verification Status:** Nội dung mới NOT RUN/review pending.

> [!IMPORTANT]
> **Nguồn chính thức duy nhất cho Screen Contracts SC-01 đến SC-06** là [`docs/design/design-system.md#screens`](design-system.md#screens).
> File này chỉ chứa UX Flow, sơ đồ điều hướng (Screen Navigation Flow), Screen Map, Screen States Matrix và các quy tắc an toàn luồng bổ sung của M03. Hợp đồng màn hình chung được cập nhật tập trung tại `design-system.md#screens` qua owner đang tích hợp, tài liệu này chỉ dẫn chiếu về đó để tránh sao chép thành chuẩn thứ hai. Hai sơ đồ chính (Navigation Flow và User Flow) được mô hình hóa trực tiếp bằng mã khối ASCII thay cho ảnh PNG để đảm bảo tính nhất quán, lưu vết version và dễ bảo trì.

---

## 1. Mục tiêu & Phạm vi M03

### 1.1. Nội dung tài liệu này
- **Sơ đồ điều hướng (Screen Navigation Flow):** Thể hiện quan hệ chuyển đổi giữa 6 nhóm màn hình/trạng thái SC-01 đến SC-06 trên nền **3 route Expo** (`/trip-input`, `/timeline`, `/saved-trips`), bao gồm các nhánh quay lại (`Back`, `Retry`, `Discard`, `Reject`) bằng mã ASCII trực quan.
- **User Flow 10 bước:** Phân tích chi tiết hành động người dùng, xử lý hệ thống, luồng lưu thủ công từ Timeline, cơ chế tăng revision và stale check khi sửa `name`/`time`, điều kiện chặn/mở Batch Confirmation và các nhánh ngoại lệ bằng sơ đồ mã ASCII.
- **Screen Map:** Bảng tổng hợp vai trò, ownership và mapping chính xác theo 3 route Expo đã thống nhất tại PR #11 và đề xuất kỹ thuật M09.
- **Screen States Matrix:** Ma trận 7 trạng thái UI chuẩn theo skill `mobile-uiux-pro-max`, đồng bộ trạng thái đọc local khi mất mạng (OQ-04), lưu trữ schema "0.2", và thông báo lỗi không tương thích dữ liệu "0.1".
- **Quy tắc an toàn luồng & Bất biến:** Nguyên tắc Draft vs Committed, quy tắc Stale Check & Revision Invariant, quy tắc xác nhận bỏ thay đổi (Discard/Reject Confirmation), quy tắc R2-02 (Unknown State tại SC-02) và quy tắc R3-05 (Navigation Guard tại SC-05) — R2-02 và R3-05 là đề xuất hành vi UX mới chờ PO duyệt (M09 review kỹ thuật không thay thế duyệt sản phẩm).
- **Phân định trạng thái quyết định:** Cập nhật các nội dung đã được PO duyệt theo PO-2026-11-20-01/02 và PO-2026-11-21-01; phần chưa duyệt tiếp tục giữ `Pending / TBD / Proposed`, không tự ý biến thành approved.

### 1.2. Phân định trách nhiệm (RACI)
- **M03 (tài liệu này — @Duy1806):** UX Flow, sơ đồ điều hướng, Screen Map, Screen States Matrix, quy tắc UX an toàn luồng.
- **M06 (Part A):** Phụ trách triển khai SC-01 (Trip Input), SC-02 (Mock Generation), SC-06 (Save & Reopen).
- **M07 (Part B):** Phụ trách triển khai SC-03 (Timeline), SC-04 (Draft Editing), SC-05 (Review & Confirmation).
- **M01 (PO):** Phê duyệt sản phẩm và các quyết định kinh doanh. RACI trong tài liệu này không thay đổi trách nhiệm đã được M01 xác nhận trong Decision Log.
- **M08:** Review nội dung AI, vị trí/tông nhãn mock và copy cảnh báo xung đột.
- **M09:** Review kỹ thuật, dữ liệu dùng chung (`types.ts`), state lifecycle, Expo routing, navigation interceptor và lưu trữ (`tripStorage`).
- **M10:** Kiểm thử theo kế hoạch D08 và kịch bản test contracts.

---

## 2. Ràng buộc nghiệp vụ — Cập nhật theo quyết định PO

> [!NOTE]
> Phần này phản ánh trung thực các quyết định đã có trong Decision Log ([`docs/product/decision-log.md`](../product/decision-log.md)), bao gồm các mốc phê duyệt D01–D13, PO-2026-11-20-01/02 và **bốn baseline kỹ thuật PO-2026-11-21-01**.

### 2.1. Các quyết định đã duyệt — diễn giải đúng phạm vi

| Mã | Nội dung quyết định đã duyệt | Diễn giải đúng phạm vi Tuần 2 | Không suy ra |
|---|---|---|---|
| **D01** | Persona: Sinh viên/người trẻ 18–25 tự túc (`PER-01`). | Thiết kế UX và tông giọng hướng đến nhóm này. | Không loại trừ người dùng khác. |
| **D02** | Điểm đến: Đà Nẵng–Hội An. Thời lượng 1–3 ngày (giới hạn cứng). | Form SC-01 giới hạn cứng số ngày 1, 2, 3. | Không hỗ trợ 4 ngày hoặc vùng khác trong prototype Tuần 2. |
| **D03** | Luồng: Nhập liệu → Sinh mẫu → Chỉnh sửa & Lưu. Hoãn: chatbot, cộng tác, thực chi. | Phạm vi 6 màn hình SC-01–SC-06 trên 3 route Expo. | Không tự thêm chức năng hoãn vào flow. |
| **D04** | **Không ép đăng nhập.** Lưu/mở lại từ thiết bị. Cloud Sync/chia sẻ hoãn. | SC-06 hoạt động trên thiết bị không cần tài khoản; lưu trữ AsyncStorage. | **Không đồng nghĩa cấm tài khoản** — tính năng tài khoản chưa đưa vào phạm vi, không phải bị cấm. |
| **D05** | Mock Engine & Mock Data cho **prototype Tuần 2**, không gọi API LLM thật. | SC-02 dùng mock fixture tạo mẫu; tách biệt `MockGenerationStatus` khỏi `MockCheckStatus`. | **D05 là phạm vi prototype Tuần 2**, không phải toàn bộ nội dung D05. |
| **D07** | Hoãn ngoại tuyến đầy đủ/AI offline; đọc lịch đã lưu trên thiết bị khi mất mạng đã approved (PO-2026-11-20-01). | Đọc lịch local khi không mạng được hỗ trợ; không sinh hay chỉnh lịch AI ngoại tuyến. | Không tự thêm tính năng offline sync hay background queue. |
| **D09/D13** | Nhiều thay đổi trên Draft; kiểm tra và hiển thị hệ quả/xung đột trước xác nhận; chưa xác nhận thì không áp dụng. | Batch Confirmation tại SC-05 là chốt chặn duy nhất cập nhật $I_C$. Sửa draft tăng revision, vô hiệu hóa check cũ (Stale Check). | Không tự áp dụng thay đổi ngầm khi check thành công. |
| **D10** | **Timeline bắt buộc.** Map **không bắt buộc** — Tuần 2 không triển khai map theo kế hoạch. | SC-03 chỉ có timeline dạng danh sách theo ngày. | **D10 không cấm map khỏi toàn bộ MVP.** Map hoãn theo kế hoạch Tuần 2, không phải cấm vĩnh viễn. |
| **D11** | 5 trường bắt buộc: Điểm đến, Ngày bắt đầu, Số ngày (1–3), Số người (1–10), Ngân sách (> 0). | SC-01 chỉ bắt buộc 5 trường này; các trường sở thích, phương tiện, điểm đón là tùy chọn. | Không tự biến trường tùy chọn thành bắt buộc. |
| **D12** | Ngân sách: Tổng nhóm nguyên VND (`groupTotalVnd`) là chuẩn canonical. | SC-01 cho chọn basis `per_person` hoặc `per_group`; đổi basis không làm đổi tổng nhóm; chia lẻ hiển thị xấp xỉ có nhãn. | Format làm tròn cụ thể và trần ngân sách còn pending. |
| **PO-2026-11-21-01** | Bốn baseline: `Activity.name`, Conflict object & separate check status, ActionButton props, Budget VND safe integer. | Sửa draft chỉ sửa `name` và `time`; hard conflict chặn confirm; soft-only cho confirm sau review; storage schema "0.2". | Chưa mở Day 3; không tự thêm taxonomy code soft hay migration 0.1→0.2. |

### 2.2. Danh mục Open Questions (OQ-01–OQ-04 và D-OQ-05–D-OQ-08)

Các câu hỏi mở dưới đây được cập nhật trạng thái chính xác theo mốc PO-2026-11-20-01/02 và PO-2026-11-21-01:

| Mã OQ | Nội dung câu hỏi mở | Trạng thái hiện tại | Ghi chú & Thẩm quyền |
|---|---|---|---|
| **OQ-01** | Coverage đã chốt; VND nguyên > 0, hai basis giữ tổng nhóm. | `approved một phần / pending kỹ thuật` | Tổng nhóm nguyên VND là chuẩn; chia lẻ hiển thị xấp xỉ; format hiển thị cụ thể còn pending. Xem PO-2026-11-20-02 / PO-2026-11-21-01. |
| **OQ-02** | Giữ 5 trường bắt buộc; người 1–10, days 1/2/3, ngày theo policy duyệt; không gán mặc định sở thích/phương tiện. | `approved một phần / pending chi tiết` | Các ràng buộc biên cốt lõi đã duyệt; representation/mapping UI cụ thể cần M06 đối chiếu. |
| **OQ-03** | Hard (thời gian không hợp lệ/chồng giờ) chặn confirm; error/unknown không apply; soft-only được confirm sau review. | `approved một phần / taxonomy pending` | Ràng buộc chặn/mở confirm đã duyệt; danh mục mã lỗi (code taxonomy) và biên soft chi tiết giữ pending. |
| **OQ-04** | Lưu thủ công từ Timeline, mở lại local không mạng; tạo record mới/cập nhật record đã mở; lỗi lưu giữ dữ liệu cho retry. | `approved một phần / kỹ thuật pending` | Thao tác lưu từ Timeline và đọc local đã duyệt; schema version "0.2" đã chốt; naming/delete/read recovery chi tiết còn pending. |
| **D-OQ-05** | Sửa tiếp giữ draft; Hủy (Discard) và Từ chối (Reject) yêu cầu xác nhận bỏ thay đổi, $I_C$ không đổi. | `approved một phần / lifecycle pending` | Nguyên tắc xác nhận bỏ draft đã duyệt; copy chi tiết dialog, exit/gesture/background khác giữ pending. |
| **D-OQ-06** | Chặn xóa toàn bộ activity trong một ngày tại SC-04. | `hoãn nhánh xóa trong prototype` | Tuần 2 chỉ sửa `name`/`time`, hoãn thêm/xóa POI; không cần tự chốt guard xóa trong prototype này. |
| **D-OQ-07** | Ngưỡng và hành vi cảnh báo ngân sách thấp tại SC-01. | `pending / chưa duyệt` | Cảnh báo đề xuất; không tự đặt ngưỡng cảnh báo hoặc thêm tính năng này để mở rộng phạm vi task. |
| **D-OQ-08** | Phạm vi thao tác sửa Draft: Sửa giờ (`time`) và nhãn (`name`) nhiều hoạt động; review tổng hợp và batch confirm. | `approved by PO cho Tuần 2` | Hoãn thêm/xóa/đổi POI/kéo thả trong Tuần 2 theo PO-2026-11-21-01. |

> **Lưu ý phân biệt và dẫn chiếu mã:** OQ-01 đến OQ-04 dẫn chiếu trực tiếp từ nguồn chính [`docs/research/open-questions.md`](../research/open-questions.md). Các mã **D-OQ-05 đến D-OQ-08** là câu hỏi mở đề xuất riêng cho thiết kế UX nhằm tránh trùng namespace với nguồn nghiên cứu. Các phần ghi pending là **chưa được PO duyệt**, không đưa thành Acceptance Criteria bắt buộc và không dùng làm căn cứ code khi chưa có lệnh.

---

## 3. Screen Map & Sơ đồ điều hướng (Screen Navigation Flow)

### 3.1. Sơ đồ điều hướng tổng thể trên 3 route Expo

> [!NOTE]
> - Theo đề xuất kỹ thuật M09 ([`docs/architecture/m09-technical-proposal.md`](../architecture/m09-technical-proposal.md)) đã được M01 đồng ý, ứng dụng tổ chức trên **3 route Expo**:
>   1. `/trip-input`: Chứa SC-01 (Trip Input form) và SC-02 (Mock Generation loading overlay).
>   2. `/timeline`: Chứa SC-03 (Timeline $I_C$), SC-04 (Draft Editing $I_D$ mode/sheet) và SC-05 (Review & Confirmation panel Before/After).
>   3. `/saved-trips`: Chứa SC-06 (Save & Reopen danh sách chuyến đi).
> - **Lưu từ Timeline:** Thao tác Lưu được kích hoạt thủ công từ SC-03 (Timeline) lưu $I_C$ vào storage local (chỉ lưu committed, không lưu draft dở dang). Nút Mở chuyển hướng sang `/saved-trips`.
> - **Phạm vi sửa Draft:** Chỉ sửa nhãn (`Activity.name`) và thời gian (`Activity.start`, `Activity.end`). Hoãn thêm/xóa/đổi POI.
> - **Cơ chế Stale Check:** Mỗi thay đổi dữ liệu thực tế tại SC-04 làm tăng `draft.revision` ($+1$), vô hiệu hóa kết quả check trước đó (`MockCheckStatus` chuyển `notChecked`). Bấm *"Xem lại"* kích hoạt check mới cho đúng revision.
> - **Chặn/Mở Confirm tại SC-05:** Nút "Xác nhận áp dụng tất cả" bị **KHÓA** khi check ở trạng thái `notChecked`, `checking`, `error`, `unknown` hoặc có `hard` conflict. Chỉ **MỞ** khi kết quả là `ready` hoặc `soft-only`.
> - **Xác nhận bỏ thay đổi (Discard/Reject):** Thoát khỏi SC-04 (Discard) hoặc SC-05 (Reject) đều kích hoạt hộp thoại xác nhận bỏ draft. Chỉ khi người dùng xác nhận bỏ thì $I_D$ mới bị hủy, quay về SC-03 giữ nguyên $I_C$. Nếu chọn Sửa tiếp, giữ nguyên $I_D$.
> - **Quy tắc R2-02 & R3-05:** Là đề xuất hành vi UX mới từ M03 chờ PO duyệt; M09 review kỹ thuật không thay thế quyết định phê duyệt sản phẩm của PO.

```text
+==============================================================================================================+
|                           SO DO DIEU HUONG 3 ROUTE EXPO (SCREEN NAVIGATION FLOW v0.4)                         |
+==============================================================================================================+

  [ROUTE 1: /trip-input] (M06 Part A)
  +----------------------------------------------------------------------------------------------------------+
  |  SC-01: Trip Input                                                                                       |
  |  - 5 truong bat buoc (D11/D02): Diem den DN-HA, Ngay di, 1-3 ngay, 1-10 nguoi, Ngan sach > 0 VND (D12)   |
  |  - Truong tuy chon: so thich, phuong tien, diem don (khong bat buoc)                                     |
  +----------------------------------------------------+-----------------------------------------------------+
                                                       |
                                                       | [Submit form hop le: du 5 truong & VND > 0]
                                                       v
  +----------------------------------------------------------------------------------------------------------+
  |  SC-02: Mock Generation (State Overlay tren /trip-input)                                                 |
  |  - Mock Engine sinh fixture mau (D05 Tuan 2, 1-2s); hien thi MockGenerationStatus minh bach              |
  +--------------------+---------------------------------------------------------------+---------------------+
                       |                                                               |
                       | [Loi / Unknown (R2-02) / Timeout / Huy]                       | [Thanh cong: nhan bao]
                       | -> Banner bao ro rang + 2 lua chon:                           | "Da tao lich trinh
                       |    * Nút 1: "Thu lai"                                         |  mau thanh cong"
                       |    * Nút 2: "Quay lai" SC-01 (GIU NGUYEN FORM)                |
                       v                                                               v
  +----------------------------------------------------------------------------------------------------------+
  |  [Quay lai SC-01 giu form] <-------------------------------------------------------+                     |
  +----------------------------------------------------------------------------------------------------------+
                                                                                       |
=======================================================================================|========================
  [ROUTE 2: /timeline] (M07 Part B)                                                    |
                                                                                       v
  +----------------------------------------------------------------------------------------------------------+
  |  SC-03: Timeline (Lich trinh mau - Committed Itinerary Ic)                                               |
  |  - Hien thi dong thoi gian theo ngay (D10, hoan map); nhan "Lich trinh mau"                              |
  |  - Nut "Luu": Ghi thu cong Ic vao AsyncStorage local (schema 0.2)                                        |
  |  - Nut "Danh sach": Chuyen huong sang Route 3 (/saved-trips)                                              |
  |  - Nut "Chinh sua": Khoi tao che do sua draft                                                            |
  +--------------------+---------------------------------------------------------------+---------------------+
                       |                                                               |
                       | [Nguoi dung bam "Chinh sua"]                                  | [Nguoi dung bam "Luu"]
                       | -> Tao ban nhap doc lap: Id = Clone(Ic), khoi tao revision = 1| -> Ghi thu cong Ic
                       v                                                               |    vao storage may
  +-----------------------------------------------------------------------+            |    (schema 0.2)
  |  SC-04: Draft Editing (Che do / sheet sua nhap)                       |            |
  |  - CHI SUA: Activity.name (nhan) va start/end (gio) (D-OQ-08)         |            |
  |  - Hoan: them / xoa / doi POI / keo tha (reorder)                     |            |
  |  - Chi sua doi du lieu thuc te: TANG revision (+1), STALE check cu    |            |
  +--------------------+-----------------------------------+---------------+            |
                       |                                   |                           |
                       | [Nguoi dung bam "Huy" (Discard)]  | [Bam "Xem lai"            |
                       v                                   |  khi co >= 1 thay doi]    |
       +-------------------------------+                   v                           |
       | DIALOG XAC NHAN BO DRAFT      |   +---------------------------------------+   |
       | "Ban co chac muon bo cac thay |   | SC-05: Review & Confirmation (Panel)  |   |
       |  doi? Ic se giu nguyen."      |   | 1. LOADING STATE: "Dang kiem tra..."  |   |
       | - "Sua tiep": O lai SC-04     |   |    (chay check gan dung revision)     |   |
       | - "Xac nhan bo": Ve SC-03     |   | 2. RESULT STATE: Before/After diff,   |   |
       +---------------+---------------+   |    chi phi, danh sach Conflict        |   |
                       |                   | 3. R3-05 GUARD: Thoat unconfirmed     |   |
                       | [Xac nhan bo]     |    kich hoat dialog canh bao          |   |
                       | (giu Ic)          +---+-------------------+---------------+   |
                       v                       |                   |                   |
  +--------------------+-----------------------+                   |                   |
  |                                                                |                   |
  | [Bam "Sua tiep"] ----------------------------------------------+                   |
  | -> Quay ve SC-04, giu draft; chua doi du lieu thi giu revision/check cu.           |
  | -> Chi khi du lieu thuc te thay doi: revision +1, check cu thanh notChecked.        |
  |                                                                                    |
  | [Bam "Tu choi" (Reject)]                                                           |
  | -> Dialog xac nhan bo draft -> "Xac nhan bo": Ve SC-03 (giu Ic)                    |
  |                                                                                    |
  | [DANH GIA DIEU KIEN BATCH CONFIRMATION tai SC-05]:                                 |
  | * KHOA nut Confirm neu: notChecked (stale), checking, error, unknown,             |
  |   hoac co HARD conflict (sai gio, chong gio).                                      |
  | * MO nut Confirm neu: DUNG draftId & revision VA status la ready hoac soft-only.   |
  |                                                                                    |
  | [Nguoi dung chu dong bam "Xac nhan ap dung tat ca" khi nut MO]:                    |
  | -> ATOMIC COMMIT: Ic := Id; giai phong Id; render lai SC-03 voi Toast xanh         |
  +--------------------+---------------------------------------------------------------+
                       |
                       v
  +----------------------------------------------------------------------------------------------------------+
  |  SC-03: Timeline cap nhat Ic moi thanh cong (Hien Toast xanh thong bao)                                  |
  +----------------------------------------------------+-----------------------------------------------------+
                                                       |
=======================================================|======================================================
  [ROUTE 3: /saved-trips] (M06 Part A)                 |
                                                       v
  +----------------------------------------------------------------------------------------------------------+
  |  SC-06: Save & Reopen (Danh sach chuyen di da luu)                                                       |
  |  - 10a (Luu thu cong): Nhan ghi committed Ic tu SC-03 vao key @ai_travel_saved_trips (schema 0.2)        |
  |  - 10b (Mo lai): Doc record schema 0.2 tu local may (ho tro ca khi khong mang OQ-04) -> Nap vao SC-03    |
  |  - XU LY RECORD SCHEMA 0.1 CU: Bao loi khong tuong thich ("read-error"), KHONG TU DONG XOA/GHI DE        |
  |  - Nut "Tao chuyen di moi": Chuyen huong ve Route 1 (/trip-input)                                        |
  +----------------------------------------------------------------------------------------------------------+
+==============================================================================================================+
```

### 3.2. Bảng Screen Map 3 route Expo

| Mã MH | Tên màn hình | Route Expo | Owner | Mục đích chính & Luồng chuyển đổi | Màn hình trước | Màn hình sau | Chi tiết Contract |
|---|---|---|---|---|---|---|---|
| **SC-01** | Trip Input | `/trip-input` (hoặc `/`) | M06 Part A | Thu thập 5 trường bắt buộc (D11/D02); VND nguyên canonical (D12); validation đồng bộ; không tự thêm cảnh báo ngân sách thấp (D-OQ-07 pending). | Khởi động / SC-06 | SC-02 | [SC-01 Contract](design-system.md#screens) |
| **SC-02** | Mock Generation | `/trip-input` (state overlay) | M06 Part A | Chờ Mock Engine sinh fixture (D05 Tuần 2, 1–2s); nhãn "Đã tạo lịch trình mẫu thành công". Lỗi/Unknown (R2-02) cho Thử lại hoặc Quay lại SC-01 giữ form; kết quả trễ không tự chuyển màn hình. | SC-01 | SC-03 (thành công) / SC-01 (Lỗi/Unknown/Hủy) | [SC-02 Contract](design-system.md#screens) |
| **SC-03** | Timeline | `/timeline` | M07 Part B | Hiển thị lịch trình mẫu (Committed Itinerary $I_C$) theo ngày (D10, hoãn map); nhãn hiển thị màn hình là "Lịch trình mẫu" (không gắn ký hiệu $I_C$ vào nhãn UI). Nút Chỉnh sửa tạo Draft $I_D$; nút Lưu kích hoạt lưu thủ công $I_C$ vào storage máy (D04); nút Danh sách mở `/saved-trips`. | SC-02 / SC-05 / SC-06 | SC-04 (sửa) / SC-06 (quản lý lưu) | [SC-03 Contract](design-system.md#screens) |
| **SC-04** | Draft Editing | `/timeline` (mode/sheet) | M07 Part B | Chỉnh sửa bản nháp độc lập ($I_D = \text{Clone}(I_C)$). **Chỉ sửa `name` và `time`** (D-OQ-08); chỉ khi dữ liệu thực tế thay đổi mới tăng `revision` ($+1$) và làm stale check cũ. Bấm Hủy (Discard) mở dialog xác nhận bỏ draft; bấm "Xem lại" khởi động check. | SC-03 / SC-05 | SC-05 (xem lại) / SC-03 (Hủy bỏ nháp) | [SC-04 Contract](design-system.md#screens) |
| **SC-05** | Review & Confirmation | `/timeline` (panel/modal) | M07 Part B | Đối soát Before/After. Tách biệt Loading State ("Đang kiểm tra lịch trình...") và Result State. **Nút Confirm bị khóa nếu `notChecked`/`checking`/`hard`/`error`/`unknown`; chỉ mở khi `ready` hoặc `soft-only`**. Từ chối (Reject) mở dialog xác nhận bỏ draft; Sửa tiếp quay về SC-04, giữ draft và revision; chỉ thay đổi dữ liệu thực tế mới làm stale check cũ. Áp dụng R3-05 Navigation Guard. | SC-04 | SC-03 (xác nhận thành công hoặc Hủy) / SC-04 (sửa tiếp) | [SC-05 Contract](design-system.md#screens) |
| **SC-06** | Save & Reopen | `/saved-trips` | M06 Part A | Quản lý danh sách chuyến đi đã lưu. Nhận lưu thủ công từ SC-03 (ghi schema "0.2"). Mở lại nạp $I_C$ vào SC-03. **Record cũ schema "0.1": Báo lỗi không tương thích phiên bản (`read-error`), không tự động xóa/ghi đè**. Hỗ trợ đọc offline local (OQ-04). | SC-03 / Menu | SC-03 (mở lịch) / SC-01 (tạo mới) | [SC-06 Contract](design-system.md#screens) |

---

## 4. User Flow chi tiết (10 bước)

### 4.1. Sơ đồ User Flow chi tiết

```text
+==============================================================================================================+
|                                    SO DO USER FLOW CHI TIET 10 BUOC (v0.4)                                   |
+==============================================================================================================+

   +------------------------------------+
   | [BUOC 1] SC-01: Nhap thong tin     | <------------------------------------------+ (Quay lai giu form)
   | (Diem den, Ngay, So nguoi, Budget) | <-------------------+ (Focus truong loi)   |
   +-----------------+------------------+                     |                      |
                     |                                        |                      |
                     v                                        |                      |
            /-----------------\                               |                      |
           <  BUOC 2: Hop le?  > -----(Khong hop le)----------+                      |
            \-----------------/                                                      |
                     | (Hop le: Mo nut Submit)                                       |
                     v                                                               |
   +------------------------------------+                                            |
   | [BUOC 3] SC-02: Mock Generation    |                                            |
   | (Loading overlay, fixture 1-2s)    |                                            |
   +-----------------+------------------+                                            |
                     |                                                               |
         +-----------+-----------+                                                   |
         |                       |                                                   |
         | (Loi / Timeout)       | (Thanh cong)                                      |
         v                       v                                                   |
   /-----------\         +------------------------------------+                      |
  < Thu lai k?  >        | [BUOC 4] SC-03: Xem Lich trinh mau | <----------------+   |
   \-----------/         | (Timeline ngay, nhan: Lich mau)    |                  |   |
     |        |          +----+----------------+-----------+--+                  |   |
     |        |               |                |           |                     |   |
     |        +-(Quay lai)----+                |           |                     |   |
     |                                         |           |                     |   |
     +---(Thu lai)--> [Ve BUOC 3]              |           |                     |   |
                                               |           |                     |   |
               +-------------------------------+           |                     |   |
               | [Bam "Chinh sua"]                         |                     |   |
               v                                           |                     |   |
   +------------------------------------+                  |                     |   |
   | [BUOC 5] SC-04: Sua Ban nhap Id    | <------------+   |                     |   |
   | (Clone Ic, rev=1; sua name & time) |              |   |                     |   |
   +-----+------------------------+-----+              |   |                     |   |
         |                        |                    |   |                     |   |
         | [Bam "Huy"]            | [Bam "Xem lai"]    |   |                     |   |
         v                        v (co >= 1 thay doi) |   |                     |   |
   /------------\        +--------------------------+  |   |                     |   |
  < Dialog Huy?  >       | [BUOC 6] Mock Check      |  |   |                     |   |
   \------------/        | (Loading State 500ms-1s) |  |   |                     |   |
     |        |          +------------+-------------+  |   |                     |   |
     |        | (Tiep tuc sua)        | (Check xong)   |   |                     |   |
     |        +-----------------------+                |   |                     |   |
     | (Xac nhan bo)                                   |   |                     |   |
     +-------------------------------------------------+---+                     |
     | (Huy Id, giu Ic)                                |                         |
     |                                                 |                         |
     |                   v-----------------------------+                         |
     |                   |                                                       |
     |                   v                                                       |
     |   +------------------------------------+                                  |
     |   | [BUOC 7] SC-05: Doi soat Review    |                                  |
     |   | (Before/After, Conflict Hard/Soft) |                                  |
     |   +---+--------------------+-------+---+                                  |
     |       |                    |       |                                      |
     |       | [Bam "Tu choi"]    |       | [Bam "Sua tiep"]                     |
     |       v                    |       +----------------------------------+   |
     |  /------------\            |                                          |   |
     | < Dialog Huy?  >           | (Sua tiep: giu draft, revision/check cu) |   |
     |  \------------/            +----------------------------------------->+   |
     |    |        |                                                             |
     |    |        +-(Tiep tuc o lai SC-05)                                      |
     |    | (Xac nhan bo)                                                        |
     +----+----------------------------------------------------------------------+
     | (Huy Id, giu Ic)   |
     |                    v
     |           /------------------\
     |          <  BUOC 8: canConfirm? >
     |           \------------------/
     |             |              |
     |             | (Hard/Stale/ | (Ready hoac Soft-only)
     |             |  Error)      | [MO NUT CONFIRM]
     |             v              v
     |   +------------------+   +------------------------------------+
     |   | [KHOA CONFIRM]   |   | Nguoi dung bam "Xac nhan tat ca"   |
     |   | (Bat buoc sua lai|   +-----------------+------------------+
     |   |  ve BUOC 5)      |                     |
     |   +--------+---------+                     |
     |            |                               v
     |            +--------------------> +------------------------------------+
     |                                   | [BUOC 9] SC-03: Atomic Commit      |
     |                                   | (Ic := Id, Toast xanh thanh cong)  |
     |                                   +----------------+-------------------+
     |                                                    |
     +----------------------------------------------------+--------------------->+ (Render lai Ic moi)
                                                                                 |
                     +-----------------------------------------------------------+
                     |
                     | [Bam "Luu"]                          | [Bam "Danh sach"]
                     v                                      v
   +------------------------------------+   +------------------------------------+
   | [BUOC 10a] SC-03: Luu thu cong     |   | [BUOC 10b] SC-06: Quan ly Mo lai   |
   | (Ghi Ic vao AsyncStorage v0.2)     |   | (/saved-trips: List, Reopen, New)  |
   +------------------------------------+   +---+-----------------+----------+---+
                                                |                 |          |
                              (Chon chuyen 0.2) |                 |          | (Record 0.1 cu)
                                                v                 |          v
                                    +-----------------------+     |    +-----------------------+
                                    | Nap vao SC-03 (B4)    |     |    | Bao loi read-error    |
                                    | (Ho tro doc offline)  |     |    | (Khong xoa / ghi de)  |
                                    +-----------------------+     |    +-----------------------+
                                                                  |
                                           (Bam "Tao chuyen moi") |
                                                                  v
                                                     [Tro ve BUOC 1: SC-01]
+==============================================================================================================+
```

### 4.2. Bảng phân tích 10 bước User Flow

| Bước | Route / Màn hình | Tác nhân | Đầu vào | Hành động & Xử lý hệ thống | Đầu ra | Nhánh ngoại lệ & Cơ chế an toàn |
|---|---|---|---|---|---|---|
| **1** | `/trip-input`<br>(SC-01) | Người dùng | Mở ứng dụng (D04 — không ép login). | Người dùng điền 5 trường bắt buộc (D11/D02): Điểm đến (Đà Nẵng–Hội An), Ngày đi, Số ngày (1–3), Số người (1–10), Ngân sách (> 0). Toggle basis `per_person`/`per_group` (D12). Tùy chọn: sở thích, phương tiện, điểm đón. | Form state cập nhật. | Nhập ký tự không hợp lệ → chặn nhập / báo lỗi tại ô nhập. |
| **2** | `/trip-input`<br>(SC-01) | Hệ thống | Form có thay đổi. | Client live validation. Kiểm tra đủ 5 trường hợp lệ, VND nguyên > 0. Không tự đặt cảnh báo ngân sách thấp (D-OQ-07 pending). | Form hợp lệ → Nút "Tạo lịch trình" mở (`enabled`). | Thiếu/sai → báo lỗi đỏ dưới trường tương ứng; tự động focus vào trường lỗi đầu tiên (Accessibility). Nút Submit bị khóa (`disabled`). |
| **3** | `/trip-input`<br>(SC-02 overlay) | Hệ thống | Submit form hợp lệ từ SC-01. | Chuyển sang SC-02 (Mock Generation loading overlay). Mock Engine sinh fixture (D05 Tuần 2, 1–2s). Quản lý `MockGenerationStatus`. | Khi thành công: Banner "Đã tạo lịch trình mẫu thành công (Mock Engine)" → chuyển sang SC-03. | • Gặp lỗi / timeout / unknown (R2-02): Banner thông báo rõ ràng + 2 nút: "Thử lại" hoặc "Quay lại" SC-01 giữ nguyên form.<br>• Kết quả giả lập về muộn: Tuyệt đối không tự động chuyển màn hình hay ghi đè. |
| **4** | `/timeline`<br>(SC-03) | Người dùng | $I_C$ nạp từ SC-02, SC-05 hoặc SC-06. | Hiển thị timeline theo ngày (D10). Nhãn hiển thị giao diện: **"Lịch trình mẫu"** (đại diện cho Committed Itinerary $I_C$, tránh từ "Lịch chính thức" để không gây ngộ nhận tính khả thi; không gắn ký hiệu $I_C$ vào nhãn UI). Nút Chỉnh sửa mở SC-04; nút Lưu kích hoạt lưu thủ công. | Dòng thời gian hiển thị đầy đủ thẻ hoạt động; nút Chỉnh sửa và nút Lưu khả dụng. | • Thiếu thông tin POI → giữ nhãn `[Chưa có thông tin]`, không tự đánh dấu verified.<br>• Cảnh báo tồn tại (nếu có) hiển thị theo taxonomy pending. |
| **5** | `/timeline`<br>(SC-04 mode) | Người dùng | Bấm "Chỉnh sửa" từ SC-03. | Tạo bản nháp độc lập $I_D = \text{Clone}(I_C)$, gán `revision = 1`. Trạng thái: **"Bản nháp đang được chỉnh sửa"** (chưa qua Constraint Check). $I_C$ được giữ nguyên vẹn.<br>Người dùng **CHỈ sửa nhãn (`name`) và giờ (`start`/`end`)** của các hoạt động (D-OQ-08). Chỉ khi dữ liệu thực tế thay đổi mới tăng `revision` ($+1$) và làm stale kết quả check cũ. | $I_D$ + danh sách `pendingChanges`. Nút "Xem lại" mở khi có $\ge 1$ thay đổi. | • Bấm Hủy (Discard) → Hộp thoại xác nhận bỏ thay đổi (Discard Confirmation Prompt). Xác nhận bỏ: Hủy $I_D$, về SC-03 giữ $I_C$. Chọn Sửa tiếp: ở lại SC-04 giữ $I_D$.<br>• Hoãn thêm/xóa POI trong Tuần 2. |
| **6** | `/timeline`<br>(SC-04 → SC-05) | Hệ thống | Bấm "Xem lại" tại SC-04 (có $\ge 1$ thay đổi). | Kích hoạt Mock Constraint Check gắn đúng `draftId` và `revision` hiện tại. Hiển thị Loading State ("Đang kiểm tra lịch trình...", spinner/shimmer 500ms–1s giả lập). M09 review thứ tự và lifecycle. | Kết quả kiểm tra đối soát hoàn tất → chuyển sang Result State tại SC-05. | Lỗi engine check → Báo lỗi tại SC-05; `MockCheckStatus` chuyển `error`, nút Confirm bị khóa. |
| **7** | `/timeline`<br>(SC-05 panel) | Người dùng | $I_D, I_C$, kết quả `MockCheck`. | Result State: Bảng đối soát Before/After (thay đổi gì về giờ, tên, chi phí), danh sách Conflict object (code, severity `hard`/`soft`, message). Kích hoạt Navigation Guard R3-05 nếu bấm thoát chưa xác nhận. | Bảng so sánh trực quan; các cảnh báo phân biệt màu (Hard đỏ, Soft vàng); nút điều khiển. | • Rời màn hình unconfirmed → R3-05 Guard kích hoạt hộp thoại cảnh báo; $I_D$ tuyệt đối không tự áp dụng vào $I_C$.<br>• Bấm Từ chối (Reject) → Hộp thoại xác nhận bỏ draft → xác nhận bỏ thì về SC-03 giữ $I_C$.<br>• Bấm Sửa tiếp → về SC-04, giữ nguyên draft và revision; chưa đổi dữ liệu thì kết quả check cũ chưa stale. Khi dữ liệu thực tế thay đổi, tăng revision và chuyển check về `notChecked`. |
| **8** | `/timeline`<br>(SC-05 panel) | Hệ thống & Người dùng | Đánh giá điều kiện `canConfirm`. | Kiểm tra điều kiện xác nhận (PO-2026-11-21-01 / OQ-03):<br>• Khóa nút nếu `notChecked`, `checking`, `error`, `unknown` hoặc có `hard` conflict.<br>• Mở nút nếu đúng `draftId`/`revision` VÀ trạng thái là `ready` hoặc `soft-only`. | Nút "Xác nhận áp dụng tất cả" ở trạng thái `enabled` hoặc `disabled` phù hợp. | Có hard conflict (thời gian không hợp lệ, chồng giờ) → Bắt buộc người dùng bấm "Sửa tiếp" để quay lại SC-04 điều chỉnh. |
| **9** | `/timeline`<br>(SC-03) | Hệ thống | Bấm "Xác nhận áp dụng tất cả" khi nút mở. | Thực hiện cam kết nguyên tử (Atomic Commit): $I_C := I_D$; giải phóng bộ nhớ $I_D$; đóng panel đối soát; render lại Timeline SC-03 với dữ liệu mới; hiển thị Toast xanh thông báo cập nhật thành công. | $I_C$ cập nhật mới trên màn hình Timeline; Toast xanh xuất hiện. | Không có commit một phần; nếu commit thất bại (in-memory lỗi) → giữ nguyên $I_C$ cũ và báo lỗi. |
| **10** | `/saved-trips`<br>(SC-06) | Người dùng | • 10a: Bấm Lưu tại SC-03.<br>• 10b: Mở danh sách chuyến đi. | • **10a (Lưu thủ công):** Kích hoạt từ SC-03, ghi $I_C$ vào storage máy qua `tripStorage.save(itinerary)`. Tạo mới record hoặc cập nhật record đã mở (schema version "0.2").<br>• **10b (Mở lại):** Mở `/saved-trips`, liệt kê danh sách qua `tripStorage.list()`. Bấm vào chuyến đi → nạp vào SC-03.<br>• Hỗ trợ mở local khi không có mạng (OQ-04). | Danh sách chuyến đi hiển thị; trạng thái lưu/đọc cập nhật. | • Record lỗi / không đúng cấu trúc / record cũ **schema "0.1"**: Báo lỗi không tương thích (`read-error`), **tuyệt đối không tự động xóa hay ghi đè**.<br>• Lỗi ghi (bộ nhớ đầy) → giữ nguyên dữ liệu trong bộ nhớ, cho phép thử lại (`write-error`). |

---

## 5. Phân công trách nhiệm màn hình (Screen Ownership & RACI)

> [!IMPORTANT]
> Bảng RACI này phản ánh phân công phối hợp công việc hiện tại. **RACI không thay đổi bất kỳ trách nhiệm nào đã được M01 xác nhận trong Decision Log.** Mọi thay đổi phân công phải do M01 quyết định.

| Mã MH | Tên màn hình | Phân hệ | Route Expo | Responsible (R) — Thiết kế UX | Accountable (A) — Lead triển khai | Consulted (C) | Informed (I) | Approver |
|---|---|---|---|---|---|---|---|---|
| **SC-01** | Trip Input | Part A | `/trip-input` | M03 (@Duy1806) | M06 | M04 (Tokens), M05 (Components), M02 (Schema), M09 (Validation OQ-02) | M10 (QA) | **M01** (PO) |
| **SC-02** | Mock Generation | Part A | `/trip-input` (overlay) | M03 (@Duy1806) | M06 | M08 (AI copy), M09 (Mock Adapter, timeout/retry) | M10 (QA) | **M01** (PO) |
| **SC-03** | Timeline | Part B | `/timeline` | M03 (@Duy1806) | M07 | M04 (Tokens), M05 (Card/Timeline), M02 (Schema), M09 (Router) | M10 (QA) | **M01** (PO) |
| **SC-04** | Draft Editing | Part B | `/timeline` (mode) | M03 (@Duy1806) | M07 | M05 (Inputs), M09 (Revision lifecycle, Stale check) | M08 (AI copy), M10 (QA) | **M01** (PO) |
| **SC-05** | Review & Confirmation | Part B | `/timeline` (panel) | M03 (@Duy1806) | M07 | M08 (Conflict copy), M05 (ReviewPanel/Diff), M09 (Commit, canConfirm) | M10 (QA) | **M01** (PO) |
| **SC-06** | Save & Reopen | Part A | `/saved-trips` | M03 (@Duy1806) | M06 | M09 (AsyncStorage, Schema 0.2, tripStorage), M05 (Card/Dialog) | M10 (QA) | **M01** (PO) |

---

## 6. Screen States Matrix — Ma trận 7 trạng thái UI

> [!NOTE]
> Skill nguồn: `mobile-uiux-pro-max`. Ma trận áp dụng đầy đủ 7 trạng thái UI chuẩn, phản ánh các baseline đã duyệt và ranh giới rõ ràng với phần pending.

### 6.1. Bảng 7 trạng thái trên 6 màn hình

| Mã MH | 1. Empty State | 2. Loading / Busy | 3. Ideal / Active | 4. Error State | 5. Success State | 6. Conflict / Warning | 7. Permission / Offline |
|---|---|---|---|---|---|---|---|
| **SC-01** | Form mở ban đầu, các ô nhập trống, nút Submit khóa (`disabled`). | N/A — Validation chạy đồng bộ tại client, không có tác vụ mạng async. | Đủ 5 trường bắt buộc hợp lệ, VND nguyên > 0, nút Submit mở (`enabled`). | Báo lỗi validation đỏ dưới trường sai; tự động focus vào trường lỗi đầu tiên (Accessibility). | Submit hợp lệ → khóa form, kích hoạt overlay chuyển sang SC-02. | Cảnh báo ngân sách thấp: `Pending D-OQ-07` (không tự ý đặt ngưỡng cảnh báo làm mở rộng task). | N/A — D04 không ép login (không cấm tài khoản); D10 map hoãn Tuần 2. Không xin quyền hệ thống. |
| **SC-02** | N/A — Màn hình chỉ xuất hiện khi nhận snapshot hợp lệ từ SC-01. | Spinner xoay + thông điệp mock AI ("Đang tạo lịch trình mẫu..."); ước lượng giả lập 1–2s. | Đồng nhất với Loading State (màn hình chuyển tiếp tiến trình). `MockGenerationStatus`. | Banner lỗi đỏ rõ ràng; cung cấp 2 nút: "Thử lại" hoặc "Quay lại" SC-01 giữ nguyên dữ liệu form đã nhập. | Đã tạo lịch trình mẫu thành công (Mock Engine) → tự chuyển sang SC-03. Kết quả trễ không tự điều hướng/ghi đè. | Cảnh báo trễ (timeout). Trạng thái `unknown` (R2-02): banner không xác định trạng thái + 2 nút Thử lại / Quay lại (đề xuất chờ PO duyệt, M09 review kỹ thuật). | N/A — Chạy mock nội bộ, không quyền thiết bị. |
| **SC-03** | Ngày có fixture trống (chưa có hoạt động nào trong ngày). | Skeleton loading khi nạp lịch từ storage SC-06 vào Timeline. | $I_C$ hiển thị đầy đủ thẻ hoạt động theo ngày; nhãn hiển thị là "Lịch trình mẫu" (không đưa ký hiệu $I_C$ vào nhãn UI). Nút Chỉnh sửa & Lưu khả dụng. | Banner đỏ khi tệp lịch hỏng hoặc lỗi đọc từ storage (`read-error`). | Toast xanh khi $I_C$ vừa được cập nhật sau Batch Confirmation hoặc lưu thành công. | Cảnh báo tồn tại (nếu có) hiển thị theo taxonomy pending. Không mặc định Warning N/A; người dùng xác nhận không chứng minh lịch khả thi. | N/A — Không GPS (D10 map hoãn Tuần 2 theo kế hoạch). |
| **SC-04** | Clean Draft mới mở (`0 thay đổi`), nút Xem lại khóa (`disabled`). | N/A — Thao tác chỉnh sửa form `name`/`time` diễn ra in-memory. | Dirty Draft: có $\ge 1$ thay đổi về `name` hoặc `time`, badge đếm mục sửa, nút Xem lại mở (`enabled`). Bản nháp đang được chỉnh sửa. | Báo lỗi tại trường giờ nếu format sai hoặc giờ kết thúc trước giờ bắt đầu. | Bản nháp đang được chỉnh sửa; nút Xem lại sẵn sàng bấm khi dữ liệu hợp lệ. | Cảnh báo thay đổi dở dang khi bấm Hủy (Discard Confirmation Prompt). Hoãn thêm/xóa POI (D-OQ-06/08). | N/A — Thao tác hoàn toàn in-memory trên thiết bị. |
| **SC-05** | N/A — Chỉ vào khi có $\ge 1$ thay đổi từ SC-04. | Loading State: "Đang kiểm tra lịch trình..." (Busy/Checking, spinner ước lượng 500ms–1s). | Result State: Bảng đối soát Before/After hiển thị đủ; **nút Confirm mở (`enabled`) khi đúng revision VÀ kết quả là `ready` hoặc `soft-only`**. | Banner đỏ khi check error; **nút Confirm bị khóa (`disabled`) khi `notChecked`, `checking`, `error`, `unknown`**. | Toast xanh xác nhận thành công → đóng panel, chuyển về SC-03. | • Hard Conflict (đỏ: sai giờ, chồng giờ) → **Khóa nút Confirm**.<br>• Soft Warning (vàng) → Cho phép confirm sau review.<br>• R3-05 Guard khi thoát chưa confirm. | N/A — Xử lý thuật toán đối soát in-memory. |
| **SC-06** | Chưa lưu chuyến đi nào (hình minh họa trống + nút Tạo chuyến mới). | Đọc/ghi storage local (ước lượng giả lập <100ms). | Danh sách chuyến đi hiển thị đầy đủ thẻ tóm tắt (schema "0.2"). Hỗ trợ mở lại khi không có mạng (OQ-04). | Banner đỏ báo bộ nhớ đầy / lỗi ghi (`write-error`), hoặc record không tương thích **schema "0.1"** (`read-error`). Không tự xóa dữ liệu cũ. | Toast xanh xác nhận lưu thành công vào thiết bị. | Cảnh báo ghi đè khi trùng tên chuyến đi (proposed Pending OQ-04). | N/A — Sandbox AsyncStorage ứng dụng, không xin quyền ngoài. |

### 6.2. Giải thích các trạng thái đặc thù
- **Permission State = N/A (cả 6 màn hình):** Tuần 2 không dùng GPS, Camera, Danh bạ, Push Notification. D04 không ép login (không đồng nghĩa cấm tài khoản). D10 map hoãn Tuần 2.
- **Offline State:** D07 hoãn offline đầy đủ sau MVP (không tự mở rộng chức năng offline cho sinh/chỉnh lịch bằng AI). Đọc lịch đã lưu trên thiết bị khi mất mạng: **Approved by PO (PO-2026-11-20-01 / OQ-04)**; phân biệt rõ với draft persistence (D-OQ-05).
- **SC-06 Schema Version Incompatibility:** Storage schema version hiện hành là "0.2" (bắt buộc `Activity.name`, `budget.currency: 'VND'`, `budget.groupTotalVnd`). Nếu gặp record cũ schema "0.1", SC-06 hiển thị lỗi không tương thích phiên bản (`read-error`), bảo toàn dữ liệu, không tự động migrate, xóa hay ghi đè.

---

## 6.3. Quy tắc an toàn luồng & Bất biến hệ thống

> [!IMPORTANT]
> **Nguyên tắc thẩm quyền:** Quy tắc R2-02 và R3-05 là các đề xuất hành vi UX mới từ M03 nhằm tăng độ an toàn cho luồng ứng dụng và đang **chờ PO (M01) phê duyệt chính thức**. Việc M09 review tính khả thi kỹ thuật (routing, interceptor, timeout) chỉ phục vụ đánh giá thực thi kỹ thuật, **không thay thế quyết định phê duyệt hành vi sản phẩm của PO**. Các quy tắc Stale Check và Discard Confirmation là hiện thực hóa các quyết định đã duyệt từ PO-2026-11-20-01/02 và PO-2026-11-21-01.

### 6.3.1. Quy tắc R2-02 — Xử lý trạng thái Unknown tại SC-02 (Mock Generation)
- **Mục đích & Ngữ cảnh:** SC-02 phụ trách hiển thị tiến trình sinh lịch trình mẫu từ Mock Engine. Khi Mock Engine trả về trạng thái không xác định (`unknown`) do lỗi nội bộ fixture, timeout không phản hồi hoặc phản hồi bất thường, cần có quy chuẩn UX rõ ràng để người dùng không bị kẹt hay ngộ nhận.
- **Phân biệt 3 trạng thái tại SC-02:**
  - *Success State:* Sinh lịch trình mẫu thành công từ fixture hợp lệ → Thông báo: "Đã tạo lịch trình mẫu thành công (Mock Engine)" → Tự động điều hướng sang SC-03.
  - *Error State:* Lỗi xác định rõ ràng → Banner lỗi màu đỏ + nút "Thử lại".
  - *Unknown State (R2-02):* Không thể xác định trạng thái xử lý (không rõ thành công hay thất bại cụ thể).
- **Thông báo hiển thị (Copy chuẩn):**
  > *"Không thể xác định trạng thái sinh lịch trình mẫu. Vui lòng thử lại hoặc quay lại kiểm tra thông tin đầu vào."*
- **Hành vi tương tác (CTA Buttons):**
  - **Nút 1 (Primary CTA — "Thử lại"):** Kích hoạt lại Mock Generation với fixture/snapshot hiện tại.
  - **Nút 2 (Secondary CTA — "Quay lại"):** Điều hướng quay về SC-01 (Trip Input) và **giữ nguyên toàn bộ dữ liệu form đã nhập**, cho phép người dùng điều chỉnh thông tin nếu muốn.
- **Ràng buộc bất biến cốt lõi:**
  - Tuyệt đối **KHÔNG tự động coi `unknown` là thành công**.
  - Tuyệt đối **KHÔNG tự động điều hướng sang SC-03** khi ở trạng thái `unknown`.
- **Trạng thái phê duyệt:** Đề xuất hành vi UX mới — chờ PO (M01) duyệt. M09 review khả thi kỹ thuật không thay thế quyết định duyệt sản phẩm.
- **Yêu cầu kỹ thuật cần M09 review:** Cơ chế timeout threshold (ngưỡng xác định unknown), chiến lược retry policy, và dọn dẹp tác vụ in-memory đang treo (đánh giá kỹ thuật, không thay thế duyệt sản phẩm).

### 6.3.2. Quy tắc R3-05 — Navigation Guard tại SC-05 (Review & Confirmation)
- **Mục đích & Ngữ cảnh:** Tại SC-05, người dùng đang ở bước đối soát Before/After giữa bản nháp ($I_D$) và lịch hiện tại ($I_C$). Nếu người dùng tìm cách rời khỏi SC-05 (bấm nút Back trên header, bấm nút Back vật lý / gesture vuốt cạnh trên Android/iOS, hoặc chuyển sang tab khác) mà **CHƯA bấm "Xác nhận áp dụng tất cả"**, hệ thống phải kích hoạt Navigation Guard để bảo vệ tính toàn vẹn của dữ liệu.
- **Hành vi UX — Hộp thoại cảnh báo (Navigation Guard Prompt):**
  - Hệ thống chặn hành vi điều hướng mặc định và hiển thị Modal/Dialog cảnh báo:
    - **Tiêu đề:** *"Thay đổi chưa được áp dụng"*
    - **Nội dung (Copy):** *"Các thay đổi trong bản nháp chưa được xác nhận áp dụng vào lịch trình. Bạn có chắc muốn rời màn hình?"*
    - **Lựa chọn 1 — "Ở lại" (Stay):** Đóng hộp thoại cảnh báo. Người dùng tiếp tục ở lại SC-05 để xem xét kết quả đối soát và đưa ra quyết định.
    - **Lựa chọn 2 — "Rời màn hình" (Leave):** Cho phép thoát khỏi SC-05 và điều hướng theo ý muốn của người dùng (quay lại SC-04 để sửa tiếp hoặc quay về SC-03).
- **Ràng buộc bất biến cốt lõi:**
  - **Bất biến nguyên tử (Atomic Invariant):** Dù người dùng chọn "Ở lại" hay "Rời màn hình", bản nháp $I_D$ **KHÔNG BAO GIỜ được tự động áp dụng** vào lịch hiện tại $I_C$.
  - Lịch trình $I_C$ **CHỈ ĐƯỢC PHÉP CẬP NHẬT** khi người dùng chủ động bấm "Xác nhận áp dụng tất cả" (Batch Confirmation theo D09/D13) tại SC-05 và đáp ứng đầy đủ điều kiện theo policy đã duyệt (phụ thuộc OQ-03).
- **Chính sách lưu trữ/giải phóng bản nháp ($I_D$):**
  - M03 **không tự ý quyết định** bản nháp $I_D$ sẽ được giữ lại trong bộ nhớ tạm hay bị hủy bỏ khi người dùng rời màn hình SC-05.
  - Chính sách này tiếp tục liên kết chặt chẽ với **D-OQ-05** và giữ trạng thái `Pending PO Decision` cho đến khi M01 phê duyệt chính thức.
- **Trạng thái phê duyệt:** Đề xuất hành vi UX mới — chờ PO (M01) duyệt. M09 review khả thi kỹ thuật không thay thế quyết định duyệt sản phẩm.
- **Yêu cầu kỹ thuật cần M09 review:** Phương án triển khai Navigation Guard trong Expo Router / React Navigation (ví dụ: `beforeRemove` event listener hoặc navigation interceptor), xử lý tương thích với gesture back trên cả iOS và Android, và quản lý state lifecycle của $I_D$ (đánh giá kỹ thuật, không thay thế duyệt sản phẩm).

### 6.3.3. Quy tắc Stale Check & Revision Invariant (D09/D13, PO-2026-11-21-01)
- **Mục đích:** Đảm bảo kết quả kiểm tra (Constraint Check) tại SC-05 luôn phản ánh chính xác 100% nội dung mới nhất của bản nháp $I_D$, triệt tiêu hoàn toàn rủi ro người dùng xác nhận nhầm trên kết quả kiểm tra của bản nháp cũ.
- **Cơ chế vận hành:**
  1. Khi người dùng tạo Draft tại SC-04, hệ thống gán `draft.id` duy nhất và khởi tạo `draft.revision = 1`.
  2. Mỗi thao tác chỉnh sửa thực tế (`Activity.name` hoặc `Activity.start`/`Activity.end`) làm tăng `draft.revision` lên 1 đơn vị ($+1$).
  3. Khi bấm *"Xem lại"*, hệ thống kích hoạt Constraint Check và gắn kết quả `MockCheck` với đúng cặp `(draftId, draftRevision)`.
  4. Bấm *"Sửa tiếp"* từ SC-05 chỉ quay lại SC-04 và giữ nguyên bản nháp; thao tác điều hướng không tự tăng `draft.revision` hoặc làm stale kết quả kiểm tra.
     - Chỉ khi `Activity.name`, `Activity.start` hoặc `Activity.end` thực tế thay đổi so với giá trị đang có thì `draft.revision` tăng ($+1$), check cũ bị vô hiệu hóa và `MockCheckStatus` chuyển về `notChecked`. Nhập lại cùng giá trị không tính là thay đổi mới.
     - Bấm *"Xem lại"* khởi động kiểm tra cho đúng cặp `(draft.id, draft.revision)` hiện tại. Trong lúc checking hoặc khi kết quả không khớp cặp này, không được xác nhận.
     - Kết quả của draft/revision cũ không được dùng để mở nút Confirm; không tự áp dụng thay đổi vào $I_C$.
- **Điều kiện chốt chặn Confirm (`canConfirm`):**
  - Nút "Xác nhận áp dụng tất cả" tại SC-05 **BỊ KHÓA (disabled)** nếu:
    - Cặp `(check.draftId, check.draftRevision)` không khớp chính xác với `(draft.id, draft.revision)` hiện tại (kết quả stale).
    - `check.status` thuộc một trong các trạng thái: `notChecked`, `checking`, `error`, `unknown`.
    - `check.conflicts` chứa bất kỳ xung đột nào có `severity === 'hard'` (thời gian không hợp lệ, chồng giờ).
  - Nút "Xác nhận áp dụng tất cả" **CHỈ MỞ (enabled)** khi:
    - Đúng `draftId` và `draftRevision` hiện tại.
    - `check.status === 'ready'` hoặc `check.status === 'conflict'` mà toàn bộ xung đột là `severity === 'soft'` (soft-only).

### 6.3.4. Quy tắc Hủy / Từ chối có xác nhận bỏ thay đổi (PO-2026-11-20-02)
- Khi người dùng bấm **Hủy (Discard)** tại SC-04 hoặc **Từ chối (Reject)** tại SC-05:
  - Hệ thống không tự ý thoát ngay lập tức mà hiển thị hộp thoại xác nhận bỏ thay đổi (Discard Confirmation Prompt):
    - **Nội dung:** *"Bạn có chắc chắn muốn hủy bỏ toàn bộ các chỉnh sửa trong bản nháp? Lịch trình hiện tại sẽ được giữ nguyên."*
    - **Nút 1 — "Tiếp tục sửa":** Đóng dialog, giữ nguyên $I_D$ và ở lại màn hình hiện tại.
    - **Nút 2 — "Xác nhận bỏ":** Hủy bỏ bản nháp $I_D$, giải phóng các thay đổi tạm thời, điều hướng quay về Timeline SC-03 và giữ nguyên $I_C$.

---

## 7. Ghi chú UX bổ sung — Accessibility

> [!IMPORTANT]
> Các yêu cầu accessibility dưới đây là **đề xuất từ M03** căn cứ trên skill `mobile-uiux-pro-max` và WCAG 2.2, đồng bộ với Component Contracts trong `design-system.md`. Chưa có implementation, chưa chạy validator. Cần M09 (kỹ thuật) và M10 (kiểm thử) xác nhận khi triển khai code.

| Yêu cầu Accessibility | Màn hình áp dụng | Trạng thái kỹ thuật |
|---|---|---|
| Phân biệt trạng thái bằng **text/icon bổ sung ngoài màu sắc** (không chỉ dựa màu đỏ/vàng/xanh). | SC-01 (lỗi), SC-04 (warning), SC-05 (conflict) | Đề xuất M03 — M05/M09 thực thi trong components. |
| Mỗi control có `accessibilityLabel` và `role` phù hợp. | Tất cả màn hình | Đề xuất M03 — M05 (Component Contracts) thực thi. |
| Khi báo lỗi validation, **focus tự động về trường lỗi đầu tiên** và thông báo lỗi. | SC-01 | Đề xuất M03 — M06/M09 thực thi trong form handler. |
| Thông báo thay đổi trạng thái qua `accessibilityLiveRegion` (loading, success toast, error). | SC-02, SC-03, SC-05, SC-06 | Đề xuất M03 — M09/M06/M07 thực thi. |
| **Text scaling:** Hỗ trợ cỡ chữ lớn hệ thống, layout không vỡ, không cắt cụt text quan trọng. | Tất cả màn hình | Đề xuất M03 — M10 kiểm thử khi có UI. |
| **Touch target:** Tối thiểu 44pt/48dp cho tất cả các nút và vùng tương tác theo skill. | Tất cả màn hình | Đề xuất từ skill — M09/M10 xác nhận. |

---

## 8. Nguyên tắc Draft vs Committed & Batch Confirmation (D09/D13)

1. **Phân tách 2 vùng trạng thái (đã duyệt D09/D13):**
   - **Committed Itinerary ($I_C$):** Lịch trình mẫu hiển thị tại SC-03; nhãn hiển thị người dùng là "Lịch trình mẫu" (không đưa ký hiệu kỹ thuật $I_C$ vào nhãn UI; tránh dùng từ "Lịch chính thức" để không gây ngộ nhận tính khả thi). **Bất biến** trong suốt quá trình người dùng chỉnh sửa nháp.
   - **Draft Itinerary ($I_D$):** Bản sao độc lập ($I_D = \text{Clone}(I_C)$) tại SC-04 và SC-05. Mọi thao tác chỉnh sửa chỉ tác động trên $I_D$.
2. **Phạm vi chỉnh sửa đã duyệt Tuần 2 (PO-2026-11-21-01 / D-OQ-08):**
   - Người dùng được phép chỉnh sửa:
     - Nhãn hoạt động: `Activity.name` (sửa tên hiển thị, không đổi `poiId` hoặc tên POI gốc).
     - Thời gian hoạt động: `Activity.start`, `Activity.end` (sửa giờ bắt đầu/kết thúc).
   - Hoãn trong prototype Tuần 2: Thêm mới POI, xóa POI, đổi sang POI khác, kéo thả sắp xếp lại thứ tự (reorder).
3. **Cơ chế Batch Confirmation (đã duyệt D09/D13):**
   - Chỉ cập nhật committed itinerary khi người dùng chủ động bấm "Xác nhận áp dụng tất cả" tại SC-05 và thỏa mãn điều kiện theo policy đã duyệt:
     $$I_C := \text{Commit}(I_D), \quad \text{Giải phóng } I_D, \quad \text{Render lại } SC-03$$
   - Tuyệt đối không có transition tự động áp dụng $I_D$ khi Constraint Check thành công.
   - Áp dụng quy tắc **R3-05 (Navigation Guard)**: Người dùng rời khỏi SC-05 khi chưa xác nhận sẽ nhận cảnh báo; $I_D$ tuyệt đối không tự động commit vào $I_C$.
4. **Hành vi chưa duyệt (giữ nguyên TBD):**
   - Format làm tròn tiền tệ và trần ngân sách: Thuộc OQ-01 (Pending PO Decision).
   - Danh mục mã lỗi soft conflict (Soft taxonomy): Thuộc OQ-03 (Pending PO Decision).
   - Cơ chế khôi phục/migration dữ liệu storage cũ (schema "0.1" $\to$ "0.2"): Thuộc OQ-04 (Pending PO Decision).

---

## 9. Trạng thái Open Questions & Handoff

### 9.1. Tổng hợp OQ cần M01 quyết định tiếp theo

| Mã OQ | Nội dung câu hỏi mở | Chờ thẩm quyền | Tác động nếu thiếu quyết định |
|---|---|---|---|
| **OQ-01** | Format hiển thị làm tròn ngân sách chia lẻ, trần ngân sách | M01 (PO) | M06/M07 chưa chốt định dạng chuỗi hiển thị chia lẻ. |
| **OQ-02** | Representation/mapping UI chi tiết cho các trường tùy chọn | M01 (PO) | M06 cần đối chiếu trước khi code form nâng cao. |
| **OQ-03** | Danh mục mã lỗi soft conflict (Soft taxonomy) chi tiết | M01 (PO) | M07/M08 cần bảng mã chuẩn để render icon và copy cảnh báo. |
| **OQ-04** | Migration / phục hồi dữ liệu cũ từ schema "0.1" lên "0.2", xóa từng lịch | M01 (PO) + M09 | M06 tạm thời chỉ hiển thị lỗi không tương thích phiên bản. |
| **D-OQ-05** | Exit/gesture/background lifecycle chi tiết ngoài Navigation Guard | M01 (PO) | M07/M09 cần quy chuẩn sâu hơn khi app bị kill ngầm. |
| **D-OQ-06** | Chặn xóa hoạt động trong ngày | Hoãn Tuần 2 | Prototype Tuần 2 chưa hỗ trợ thao tác xóa item. |
| **D-OQ-07** | Ngưỡng và hành vi cảnh báo ngân sách thấp tại SC-01 | M01 (PO) | Không tự đưa vào scope Tuần 2 khi chưa có quyết định. |
| **D-OQ-08** | Mở rộng phạm vi sửa draft (thêm/xóa/đổi POI) | M01 (PO) | Hoãn sau Tuần 2; Tuần 2 chốt phạm vi sửa `name` và `time`. |

### 9.2. Handoff Matrix giữa các nhiệm vụ

| Nhận bàn giao | Thành phần từ M03 | Căn cứ phụ thuộc & Baseline |
|---|---|---|
| **M06 (Part A)** | Screen Map (SC-01, SC-02 trên `/trip-input`; SC-06 trên `/saved-trips`), Navigation Flow (ASCII), States Matrix. Quy tắc R2-02 (Unknown handling), luồng lưu thủ công từ SC-03, và thông báo lỗi schema "0.1". | Nguồn Screen Contracts tại [design-system.md#screens](design-system.md#screens). Tuân thủ D11 (5 trường bắt buộc), D12 (VND nguyên canonical), storage schema "0.2". |
| **M07 (Part B)** | Screen Map (SC-03, SC-04, SC-05 trên `/timeline`), Navigation Flow (ASCII), States Matrix. Quy tắc Stale Check & revision, phạm vi sửa `name`/`time` (D-OQ-08), điều kiện `canConfirm` (chặn hard/error/unknown, mở ready/soft-only), Dialog xác nhận bỏ draft, và R3-05 Navigation Guard. | Nguồn Screen Contracts tại [design-system.md#screens](design-system.md#screens). Tuân thủ D09/D13 (Batch Confirmation), PO-2026-11-21-01. |
| **M08** | Vị trí và tông nhãn mock AI (SC-02), copy hộp thoại xác nhận bỏ draft (SC-04/SC-05), copy cảnh báo xung đột (SC-05). | Chờ M08 review copy theo tiêu chuẩn minh bạch AI. |
| **M09** | Navigation Flow 3 route Expo (ASCII), State Lifecycle ($I_C, I_D$, revision increment, Stale check), R2-02 (Unknown handling), R3-05 (Navigation Guard interceptor), AsyncStorage schema "0.2" integration. | Đối chiếu kỹ thuật với `docs/architecture/m09-technical-proposal.md` và `apps/mobile/src/contracts/types.ts`. M09 review kỹ thuật không thay thế quyết định phê duyệt sản phẩm của PO. |
| **M10** | States Matrix (7 trạng thái), Acceptance Criteria từ [design-system.md#screens](design-system.md#screens), User Flow 10 bước chi tiết (ASCII) để xây dựng test suites. | Đối chiếu với bộ test kế hoạch kiểm thử tại `docs/testing/w2-10/`. |

---

## 10. Checklist nghiệm thu M03 (v0.4)

> [!NOTE]
> Checklist phân biệt rõ 4 cấp độ trạng thái:
> - **[Drafted]**: Đã được M03 biên soạn đầy đủ trong tài liệu.
> - **[Reviewed / Pending]**: Đang chờ review kỹ thuật từ M09 hoặc chờ xác nhận từ consumer M06/M07.
> - **[PO Approved]**: Đã được M01 phê duyệt chính thức.
> - **[Tested]**: Đã được M10 kiểm thử thực tế trên code triển khai (chờ implementation).

| # | Hạng mục kiểm tra | Trạng thái | Ghi chú & Căn cứ thẩm quyền |
|---|---|---|---|
| 1 | Sơ đồ Navigation Flow mô hình hóa trực tiếp bằng mã ASCII thể hiện đúng 6 màn hình trên nền **3 route Expo** (`/trip-input`, `/timeline`, `/saved-trips`) và các nhánh quay lại (`Back`, `Retry`, `Discard`, `Reject`). | [Drafted] | Khớp đề xuất kỹ thuật M09 và PR #11. |
| 2 | Sơ đồ User Flow mô hình hóa trực tiếp bằng mã ASCII thể hiện đúng 10 bước nghiệp vụ, luồng lưu thủ công từ Timeline, sửa `name`/`time`, stale check và các nhánh ngoại lệ. | [Drafted] | Khớp quyết định PO-2026-11-21-01. |
| 3 | Screen Map ánh xạ chính xác SC-01–06 vào 3 route Expo (`/trip-input`, `/timeline`, `/saved-trips`). | [Drafted] | Thống nhất với cấu trúc thư mục `apps/mobile/src/app/`. |
| 4 | Nguồn chính Screen Contracts trỏ về `design-system.md#screens`; file M03 không duplicate hợp đồng màn hình. | [Drafted] | Giữ một nguồn sự thật duy nhất (Single Source of Truth). |
| 5 | D04, D05, D07, D10, D11, D12 được diễn giải đúng phạm vi đã duyệt (không cấm tài khoản, mock Tuần 2, đọc local offline approved, timeline bắt buộc, 5 trường bắt buộc, VND nguyên canonical). | [Drafted] | Căn cứ Decision Log PO-2026-11-20-01/02 và PO-2026-11-21-01. |
| 6 | Phạm vi sửa Draft được giới hạn: Chỉ sửa nhãn (`Activity.name`) và thời gian (`start`/`end`); hoãn thêm/xóa/đổi POI/kéo thả. | [Drafted] | Khớp D-OQ-08 approved by PO cho Tuần 2. |
| 7 | Bổ sung quy tắc **Stale Check**: Chỉ thay đổi dữ liệu thực tế mới tăng `draft.revision` và vô hiệu hóa check cũ; Sửa tiếp đơn thuần giữ draft/revision; check stale không thể xác nhận. | [Drafted] | Khớp `types.ts` và PO-2026-11-21-01. |
| 8 | Điều kiện chốt chặn **canConfirm**: Khóa nếu `notChecked`/`checking`/`hard`/`error`/`unknown`; chỉ mở khi đúng revision VÀ kết quả là `ready` hoặc `soft-only`. | [Drafted] | Khớp D09/D13 và OQ-03 approved một phần. |
| 9 | Luồng Hủy (Discard tại SC-04) và Từ chối (Reject tại SC-05) có Dialog xác nhận bỏ thay đổi (Discard Confirmation Prompt); xác nhận bỏ thì về SC-03 giữ nguyên $I_C$. | [Drafted] | Khớp PO-2026-11-20-02 và D-OQ-05. |
| 10 | SC-06 quản lý lưu trữ: Nhận lệnh lưu thủ công từ SC-03; ghi schema "0.2"; record schema "0.1" cũ báo lỗi không tương thích (`read-error`), không tự xóa/ghi đè. | [Drafted] | Khớp `tripStorageCore.ts` và storage test baseline. |
| 11 | SC-03: Nhãn giao diện chuẩn hóa "Lịch trình mẫu" (đại diện cho $I_C$, bỏ ký hiệu kỹ thuật khỏi nhãn UI) thay cho "Lịch chính thức" (tránh ngộ nhận khả thi). | [Drafted] | Đồng bộ toàn bộ tài liệu và sơ đồ. |
| 12 | SC-02: Thông báo "Đã tạo lịch trình mẫu thành công (Mock Engine)" và quy tắc R2-02 Unknown State (đề xuất chờ PO duyệt, M09 review kỹ thuật). | [Drafted] | Bổ sung copy, 2 nút Thử lại/Quay lại giữ form, không auto-redirect. |
| 13 | SC-05: Tách biệt Loading State ("Đang kiểm tra lịch trình...") và Result State, cùng quy tắc R3-05 Navigation Guard (đề xuất chờ PO duyệt, M09 review kỹ thuật). | [Drafted] | Cảnh báo rời màn hình unconfirmed, không auto-apply $I_D$ vào $I_C$. |
| 14 | Các mốc thời gian (1–2s, 500ms–1s, storage <100ms) ghi rõ là ước lượng giả lập prototype, không phải SLA duyệt. | [Drafted] | Không tạo ngộ nhận về hiệu năng hệ thống. |
| 15 | Yêu cầu Accessibility (text/icon ngoài màu, label/role, focus lỗi đầu tiên, live region, text scaling, touch target 44pt/48dp) đã nêu rõ là đề xuất. | [Drafted] | Chờ M09 và M10 xác nhận áp dụng khi có UI. |
| 16 | RACI ghi chú rõ ràng không thay đổi trách nhiệm đã được M01 xác nhận trong Decision Log; M01 là Approver duy nhất. | [Drafted] | Bảo toàn nguyên tắc quản trị dự án. |
| 17 | Tài liệu không mô tả tính năng như thể đã code hay đã chạy thực tế; chỉ đặc tả hợp đồng UX và luồng logic. | [Drafted] | Minh bạch về tiến độ kỹ thuật. |
| 18 | **M09 review kỹ thuật:** 3 route Expo, state lifecycle, revision increment, stale check, navigation interceptor và storage integration. | [Reviewed / Pending] | Chờ M09 review kỹ thuật đối chiếu types/routes. |
| 19 | **M06 & M07 xác nhận consumer needs:** M06 (Part A: SC-01, SC-02, SC-06) và M07 (Part B: SC-03, SC-04, SC-05). | [Reviewed / Pending] | Chờ M06 và M07 xác nhận tài liệu đáp ứng nhu cầu code. |
| 20 | **M01 phê duyệt chính thức tài liệu M03 v0.4.** | [PO Approved: Chưa] | **Chờ M01 xem xét phê duyệt sau khi hoàn tất.** |

<a id="task07-screen-projection"></a>

## Task07 — Screen/state projection cho PRD/US handoff

Theo [PO-2026-12-01-01](../product/decision-log.md#po-2026-12-01-01), giữ Feature Map/35 node gốc/SC IDs/routes; bổ sung8 state đại diện trong cùng page, không screen nghiệp vụ hoặc route mới. [Inventory/FR-US-AC/DH mapping và QA](../product/task07-design-delta-plan.md#task07-execution-evidence), [handoff status](../product/task07-design-handoff.md#task07-current-handoff).

Initial proposal ACK tại Timeline khác draft Review ACK; không Save-as-ack hoặc fake draft. Figma thể hiện unacked/acked/stale, nhưng Save/soft Confirm sau ack chưa nối final action tới khi contract đủ. No-soft vẫn Timeline→Manual Save; Generation→checking→Timeline là walkthrough sample, không engine validation. Search/no-results chỉ Should conditional, không tự chọn Could. Không đóng9 AC incomplete hoặc thay requirement nguồn từ screenshot.


### Visual reference update — 01/12/2026

[PO-2026-12-01-03](../product/decision-log.md#po-2026-12-01-03): [DS3 official](design-system.md#design-system-v30) thay visual DS2.1. Flow/FR/US/AC và pending contracts không đổi; [node targets hiện hành](../product/task07-design-handoff.md#ds3-current-handoff). Các nodeDS2.1 cũ là historical/reference.

## Closure reference — DS3 official

Nguồn visual hiện hành duy nhất: [DS3.0](design-system.md#design-system-v30), [official43 frame map](evidence/ds3-2026-12-01/frame-map.json). Node DS2.1 trong phần lịch sử không là target triển khai mới. Feature/Flow và requirements không thay đổi từ closure review; [interaction limits](../product/task07-design-handoff.md#ds3-closure-qa) giữ guard/technical pending.
