---
artifact: final-requirements-review
version: "0.1"
created: 2026-11-30
status: conditionally_accepted_documentation_Task06
approval: accepted_by_PO_with_pending_dependencies
acceptance_record: PO-2026-11-30-05
authority: PO-2026-11-30-04
execution_authorized: documentation_and_readiness_review_only
---

# Task06 — Final Requirements Review & Development Readiness

## 1. Kết luận và phạm vi review

Task05 đã được **nghiệm thu tài liệu nghiệp vụ có điều kiện** tại [PO-2026-11-30-04](decision-log.md#po-2026-11-30-04). Task06 được PO nghiệm thu Final Requirements Review/Documentation Readiness có điều kiện tại [PO-05](decision-log.md#po-2026-11-30-05); **Task07A/design intent tiếp tục được PO-2026-12-01-01 nghiệm thu; Task07B/C visual phần đủ dependency đã thực hiện, xem [handoff hiện hành](task07-design-handoff.md#task07-current-handoff); chưa Week4**. Giữ nguyên Balanced MVP, 29 Feature IDs, 32 FR, 7 Epic, 28 US, 111 AC (102 logical / 9 incomplete), 4 VI và 7 TE. Có thể review/chuẩn bị design phần độc lập sau PO giao; chưa đủ bàn giao implementation real-AI end-to-end hoặc release.

| Mức sẵn sàng | Kết luận | Điều kiện và giới hạn |
| --- | --- | --- |
| Documentation Readiness | READY WITH CONDITIONS | Task04 business accepted; Task05 conditional accepted; Task06 report đã conditional acceptance tại PO-05. Chín expected chưa đủ, không gọi toàn bộ AC complete |
| Design Handoff Readiness | READY WITH CONDITIONS cho preparation; BLOCKED ở interaction/content phụ thuộc contract | DS2.1/35 frames reuse được; Task07 checklist đã chuẩn bị, chưa cập nhật Figma hoặc nghiệm thu real-AI UX |
| Development Readiness | BLOCKED cho VI-1/2 tích hợp toàn luồng | Có frontend mock để reuse; data/contract/AI/backend/cost còn dependency. Không phải mọi việc độc lập đều bị chặn, nhưng task này không cấp quyền code |
| Release Readiness | BLOCKED | G1–G8 chưa có evidence đủ; không native/API/AI pilot PASS mới |

**Nguồn và phương pháp:** `utility-pm-critic` thực hiện inline trên Codex, dùng chuẩn deliver-prd/user-stories/acceptance-criteria/edge-cases và Mobile UI/UX cho design-alignment, không review độc lập của thành viên. Skills bổ trợ không tự thêm dark mode, permissions, timer/threshold hoặc nghiệp vụ ngoài PO scope. Thực hiện pass review trước; các đính chính tài liệu được ghi riêng tại §4.

**Artifact Location:** branch `docs/week3-shared-knowledge-base`, HEAD `3c89134349eccdd9fada480517b1e215e6416113`, worktree `local-worktree`. Hồ sơ Week3 vẫn local/uncommitted, không coi là main. Snapshot main được xác minh ở Task05: `d7bc5c8a70fd24d16bd21c1ec4a7728ebc0b29ba`; không fetch/pull/reset trong Task06. Figma MCP Task06 đọc trang `143:1625`, đủ 35 frames/178 destination references; đây là structural/text read, không click-through, render Visual QA hoặc runtime proof.

**Giới hạn GitHub:** connector đọc Issue #12 trả `404 NOT_FOUND` (cả fetch issue và URL); không đủ kết luận issue đã mất/đóng hoặc repo không tồn tại. Không xác minh live được trạng thái/AC của #12–#22 hoặc PR mới. Backlog chỉ dẫn các Issue hiện có theo snapshot tài liệu; cần read lại GitHub trước khi phân công, tránh trùng. Không thay đổi Issue/PR.

## 2. Requirements Coverage Summary

Nguồn truy vết chính thức duy nhất: [RTM](requirements-traceability.md), [Feature Map M03](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed), [Scope/BR/Gates](week-03-mvp-scope.md). Bảng dưới là kết quả audit, không tạo yêu cầu/RTM thứ hai.

| Đối tượng | Kết quả review hồ sơ | Giới hạn nghiệm thu |
| --- | --- | --- |
| Scope | 12 Must / 10 Should / 5 Could / 2 Won't; 29 FEAT IDs giữ nguyên | FEAT-15/20 deferred, có lý do không FR/US/AC triển khai; Should/Could không thành cam kết Week4 |
| FR → US → AC | 32/32 FR có liên kết; 28/28 US có FR/FEAT/AC/VI; 111/111 AC có US/FR/BR | Không orphan không giải thích; exact duplicate GWT không phát hiện; không chứng minh không thể có overlap ngữ nghĩa |
| Feature coverage | 27 feature eligible có story; 2 deferred hiện riêng trong RTM | Mapping đủ 29 không bằng implement đủ 29 |
| AI / Data / NFR / EC | 8 AI, 11 DR, 11 NFR, 21 EC có mapping context/story/AC hoặc TE | Metric, privacy, compatibility và pilot chưa đủ target/evidence; TE-only không phải functional PASS |
| Testability | 102 AC expected logical; 9 INCOMPLETE_EXPECTED/BLOCKED đúng IDs PO nêu | Tất cả AC execution NOT RUN; logical testability khác executable integration readiness |
| INVEST | I có dependency/fixture context; N trong policy; V là user goal rõ; E/S chờ contract/capacity; T phân biệt 102/9 | Không certify mọi story small/sprint-fit; US-007/010/013/019 cần refine theo scenario sau dependency |
| BR / state | BR-01..10 nhất quán với FR/US/AC core; initial proposal/validation khác draft/check/revision | Không Save-as-ack, fake draft, overwrite current/record ngầm hoặc bypass hard/error/unknown required/stale |
| Research → value | RTM có 3 chuỗi đầy đủ và nguồn giới hạn | N=64 reported, 26+22+8+7=63 chưa đối soát; composite persona/journey; INS-08 phân tích và INS-09 gap dữ liệu không là survey validated |
| Design | 35 frame IDs được đối chiếu actual text/reactions với 32 FR/28 US/111 AC qua nhóm Task07 | Hiện vẫn mock; thiếu cost ledger/provenance/initial ack và real-AI states; không nhận 35frame=35route |
| Dependencies | Phân biệt runtime collaboration với build prerequisites; VI-1/2 ưu tiên và partial Should safeguards | Technical contract/data snapshot mới chưa có; graph nghiệp vụ không là architecture approval |

**Chuỗi audit:** Research/Evidence → Persona/Pain → Need → Feature → Flow/Figma → PRD/FR → US/AC → VI → User Value. Cơ chế kiến thức chung và ba chuỗi minh họa xem [Presentation & Demo Outline](week-03-presentation.md). Đo giá trị chưa thực thi, không claim tiết kiệm thời gian hay tính khả thi thực địa.

## 3. Findings — review phản biện

Severity quy đổi: P0=Blocker, P1=Major, P2=Minor, P3=Suggestion. **5 findings: 0 Blocker tài liệu, 2 Major còn dependency, 2 Minor đã sửa, 1 Suggestion refinement.** Không có P0 tài liệu không đồng nghĩa được ship; core development/release vẫn BLOCKED theo gates.

### Major / P1 — T6-F01: Contract/data và chín expected chưa khóa

**Location:** [PRD PD-01/03/04/05/08/09](prd.md#pending-decisions), QR-02/T5-F01, 9 AC ở §5. **Issue:** chưa có dataset manifest đủ coverage, ledger/snapshot/API/state representation hoặc expected cho các biên. **Impact:** executor có thể đoán thời gian/overflow/ack identity/record intent để triển khai sai. **Fix:** đóng từng dependency bằng proposal/example/contract review; chỉ chốt product boundary mới qua M01, không mở lại policy đã duyệt. **Disposition:** ACCEPTED_PENDING_TECHNICAL_DATA_REVIEW theo PO-05; không giải quyết chỉ bằng viết thêm tài liệu review.

### Major / P1 — T6-F02: Evidence/targets/capacity chưa cho phép cam kết release

**Location:** QR-03/T5-F02, PD-02/06, Q07, G1–G8. **Issue:** chưa account/quota/model/cost/retention/real-AI result, dataset coverage, locked held-out allocation/evaluation, native QA hoặc availability đủ. Existing heuristic FAIL và native NOT RUN vẫn giữ. **Impact:** cam kết full feasibility, AI quality, miễn phí hay deadline không có căn cứ. **Fix:** task xác minh riêng khi được PO giao; khóa expected trước run, ghi version/failed attempts; M01 quyết target/conditional scope sau evidence. **Disposition:** ACCEPTED_PENDING_EVIDENCE theo PO-05, release BLOCKED.

### Minor / P2 — T6-F03: Approval/current-task text lỗi thời

**Location:** PRD §3 còn nói mọi FR draft dù PRD/FR accepted, AGENTS nói chưa có PRD/US, các index/Task05 vẫn chờ Task05 review. **Impact:** Agent có thể dừng nhầm bước hoặc suy approval sai. **Fix applied:** ghi PO-04, conditional acceptance và current Task06; giữ lịch sử Task04/05, không thay FR behavior/IDs/AC expected. **Disposition:** RESOLVED_DOCUMENTATION_ONLY.

### Minor / P2 — T6-F04: NFR-004 chưa tham chiếu AC-111 bổ sung cuối Task05

**Location:** RTM cross-cutting accessibility row. **Impact:** minimum48/focus/keyboard/text scale đã có AC nhưng reverse mapping chưa đủ rõ. **Fix applied:** thêm reference AC-111 vào dòng NFR-004, giữ TE-07 và native verification NOT RUN. **Disposition:** RESOLVED_MAPPING_ONLY; không mới tạo accessibility requirement hoặc PASS.

### Suggestion / P3 — T6-F05: Story sizing/refinement sau prerequisites

**Location:** INVEST; US-007/010/013/019 và AC-022 gồm hai nhánh boundary. **Issue:** goal-level slice có nhiều scenario; chưa có capacity/contract để ước lượng hoặc xác nhận small. **Fix đề xuất:** M03/M09/M10 review scenario slices sau contract, giữ parent IDs/trace; chỉ split/revise expected qua task cho phép, không sinh story points/giờ trong report. **Disposition:** ACCEPTED_AS_FUTURE_REFINEMENT từ T5-F03; không yêu cầu PO chốt lại scope.

## 4. Corrections và status synchronization

- Ghi Task05 acceptance + dispositions + Task06 authority tại PO-04; không ghi đè PO-01/02/03 hoặc đóng Q04–Q08.
- Cập nhật trạng thái năm artifact Task05 và 28 story approval lines: conditional business-document acceptance; giữ 9 incomplete và toàn bộ NOT RUN.
- Đính chính PRD §3 mâu thuẫn FR approval, các chỉ dẫn current-task trong AGENTS/PRD/Scope/README/AI Context/Roadmap; nội dung giai đoạn trước được giữ rõ historical khi còn hữu ích.
- RTM NFR-004 tham chiếu AC-111; không đổi 32 FR hoặc 111 GWT, scope, palette/typography, Research, source/Figma/vendor.
- Các file Task06 chỉ là audit/checklist/backlog đề xuất; pending source vẫn [PRD Register](prd.md#pending-decisions)/[Decision Queue](decision-log.md#week3-decision-queue), VI nguồn vẫn [Story Map](story-map-and-value-flow.md).

<a id="pending-resolution-plan"></a>

## 5. Pending Decisions & Blocker Resolution Plan

Mức ảnh hưởng là đánh giá rủi ro review, không xác suất đã đo hoặc Conflict severity. Cao: chặn core/safety/release; vừa: nhánh Conditional chưa chọn, không chặn core độc lập. Snapshot phân tích tác động từ register nguồn; không là Decision Queue thứ hai. “Vai trò” là người **đề xuất** theo P10, chưa assign/availability/deadline. Thời điểm là dependency checkpoint, không ngày/giờ cam kết. Product policy đã approved giữ nguyên; chỉ chi tiết thiếu mới cần quyết định.

### 5.1. PD-01..09 và tác động

| ID / nguồn | Loại / thiếu gì / mức ảnh hưởng | FR / US / VI bị ảnh hưởng | Điều kiện giải quyết | Vai trò đề xuất | Thời điểm / chặn gì |
| --- | --- | --- | --- | --- | --- |
| [PD-01](prd.md#pending-decisions) / P01 / Q08 | Data / Technical; Catalog/source/license/freshness/coverage chưa đủ; không có release manifest đã verified. **Ảnh hưởng: cao — core/safety hoặc acceptance tương ứng**. | [FR-001](prd-functional-requirements.md#fr-001), [FR-002](prd-functional-requirements.md#fr-002), [FR-003](prd-functional-requirements.md#fr-003), [FR-004](prd-functional-requirements.md#fr-004), [FR-007](prd-functional-requirements.md#fr-007), [FR-009](prd-functional-requirements.md#fr-009), [FR-010](prd-functional-requirements.md#fr-010), [FR-011](prd-functional-requirements.md#fr-011), [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014), [FR-018](prd-functional-requirements.md#fr-018), [FR-022](prd-functional-requirements.md#fr-022), [FR-029](prd-functional-requirements.md#fr-029), [FR-032](prd-functional-requirements.md#fr-032); [US-001](user-stories.md#us-001), [US-002](user-stories.md#us-002), [US-003](user-stories.md#us-003), [US-004](user-stories.md#us-004), [US-007](user-stories.md#us-007), [US-009](user-stories.md#us-009), [US-010](user-stories.md#us-010), [US-015](user-stories.md#us-015), [US-018](user-stories.md#us-018), [US-024](user-stories.md#us-024), [US-027](user-stories.md#us-027), [US-028](user-stories.md#us-028); VI-1, VI-2, VI-3, VI-4. AC chi tiết tại các story | Manifest có nguồn/quyền/version và coverage phù hợp từng case; M10 đối chiếu required fields. | M02/M08 đề xuất dữ liệu, M09 contract, M10 coverage | Trước đóng design content/data contract; trước catalog/grounding/check implementation; G1/G4/G5 |
| [PD-02](prd.md#pending-decisions) / P02 / Q05/Q08 | Technical / Evidence / Product; Provider/model cuối, access/quota/timeout/backoff/token caps, logging/retention và cost chưa được xác minh. **Ảnh hưởng: cao — core/safety hoặc acceptance tương ứng**. | [FR-007](prd-functional-requirements.md#fr-007), [FR-008](prd-functional-requirements.md#fr-008), [FR-018](prd-functional-requirements.md#fr-018), [FR-030](prd-functional-requirements.md#fr-030), [FR-031](prd-functional-requirements.md#fr-031), [FR-032](prd-functional-requirements.md#fr-032); [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008), [US-025](user-stories.md#us-025), [US-026](user-stories.md#us-026); VI-1, VI-4. AC chi tiết tại các story | Task spike riêng được phép; access/quota/cost/privacy evidence; M01 duyệt cap/threshold/retention khi có trade-off. | M09 lead đề xuất, M08 privacy/AI, M01 policy | Không chặn mock-layout review; chặn chốt copy privacy/recovery và real-AI integration/deploy; G2/G3 |
| [PD-03](prd.md#pending-decisions) / P03 / Q08 | Technical / Data; Ledger unit/quantity/range/representation, numeric bounds chưa khóa. **Ảnh hưởng: cao — core/safety hoặc acceptance tương ứng**. | [FR-004](prd-functional-requirements.md#fr-004), [FR-006](prd-functional-requirements.md#fr-006), [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014), [FR-015](prd-functional-requirements.md#fr-015), [FR-016](prd-functional-requirements.md#fr-016), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032); [US-004](user-stories.md#us-004), [US-006](user-stories.md#us-006), [US-007](user-stories.md#us-007), [US-010](user-stories.md#us-010), [US-011](user-stories.md#us-011), [US-012](user-stories.md#us-012), [US-015](user-stories.md#us-015); VI-1, VI-2, VI-3, VI-4. AC chi tiết tại các story | Contract và manual expected ledger review; không thay ba nhánh budget/unknown/soft đã approved. | M09/M02/M08/M10; M01 khi policy mới | Trước design cost details cuối và estimator/API implementation; G4 |
| [PD-04](prd.md#pending-decisions) / P04 / Q06 | Technical; Check/draft/revision/ack state và atomic boundary contract chưa review. **Ảnh hưởng: cao — core/safety hoặc acceptance tương ứng**. | [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012), [FR-016](prd-functional-requirements.md#fr-016), [FR-017](prd-functional-requirements.md#fr-017), [FR-018](prd-functional-requirements.md#fr-018), [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020), [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024), [FR-032](prd-functional-requirements.md#fr-032); [US-007](user-stories.md#us-007), [US-012](user-stories.md#us-012), [US-013](user-stories.md#us-013), [US-014](user-stories.md#us-014), [US-015](user-stories.md#us-015), [US-016](user-stories.md#us-016), [US-019](user-stories.md#us-019); VI-1, VI-2, VI-3. AC chi tiết tại các story | M03/M09 duyệt lifecycle/identity và negative tests wrong-target/stale/race; không chọn field từ PRD. | M03/M09 đề xuất, M10 testability | Trước final interaction handoff và apply/confirm implementation; G5 |
| [PD-05](prd.md#pending-decisions) / P05 / Q05/Q08 | Product / Technical / Data; Date/numeric/people-change/interval boundaries, taxonomy, opening exceptions, travel applicability và gesture lifecycle chưa đủ. **Ảnh hưởng: cao — core/safety hoặc acceptance tương ứng**. | [FR-002](prd-functional-requirements.md#fr-002), [FR-005](prd-functional-requirements.md#fr-005), [FR-006](prd-functional-requirements.md#fr-006), [FR-007](prd-functional-requirements.md#fr-007), [FR-010](prd-functional-requirements.md#fr-010), [FR-011](prd-functional-requirements.md#fr-011), [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014), [FR-017](prd-functional-requirements.md#fr-017), [FR-018](prd-functional-requirements.md#fr-018), [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020), [FR-021](prd-functional-requirements.md#fr-021), [FR-022](prd-functional-requirements.md#fr-022), [FR-032](prd-functional-requirements.md#fr-032); [US-002](user-stories.md#us-002), [US-005](user-stories.md#us-005), [US-006](user-stories.md#us-006), [US-007](user-stories.md#us-007), [US-010](user-stories.md#us-010), [US-014](user-stories.md#us-014), [US-015](user-stories.md#us-015), [US-016](user-stories.md#us-016), [US-017](user-stories.md#us-017), [US-018](user-stories.md#us-018), [US-027](user-stories.md#us-027), [US-028](user-stories.md#us-028); VI-1, VI-2, VI-3, VI-4. AC chi tiết tại các story | Đề xuất có ví dụ endpoint và expected; PO chỉ chốt behavior mới, Tech Lead review representation; source/timezone/chặng đủ. | M09/M03/M08/M10; M01 business boundaries | Task07 được chuẩn bị phần độc lập; chặn affected error/edge states, validator/input/travel branches; G1/G5/G6 |
| [PD-06](prd.md#pending-decisions) / P06 / Q08 | Evidence / Product; Rubric/held-out/expected manifest, baseline/targets latency/cost/task completion chưa có. **Ảnh hưởng: cao — core/safety hoặc acceptance tương ứng**. | [FR-003](prd-functional-requirements.md#fr-003), [FR-009](prd-functional-requirements.md#fr-009), [FR-031](prd-functional-requirements.md#fr-031); [US-003](user-stories.md#us-003), [US-009](user-stories.md#us-009), [US-026](user-stories.md#us-026); VI-3, VI-4. AC chi tiết tại các story | Khóa case/expected/model/data versions trước run; M08/M10 review held-out; chỉ chạy khi được cấp quyền/quota, M01 duyệt mục tiêu có căn cứ. | M08/M10/M09 đề xuất; M01 acceptance | Không chặn bố cục core; chặn chốt quality claims/evaluation acceptance và release; G3/G5/G7/G8 |
| [PD-07](prd.md#pending-decisions) / P07/P09 / Q04 | Product / Capacity / Technical; Could chưa được chọn vào release sau core; replace/map/navigation contracts chưa khóa. **Ảnh hưởng: vừa — Conditional, không chặn core độc lập**. | [FR-004](prd-functional-requirements.md#fr-004), [FR-022](prd-functional-requirements.md#fr-022), [FR-028](prd-functional-requirements.md#fr-028), [FR-029](prd-functional-requirements.md#fr-029), [FR-030](prd-functional-requirements.md#fr-030); [US-004](user-stories.md#us-004), [US-018](user-stories.md#us-018), [US-023](user-stories.md#us-023), [US-024](user-stories.md#us-024), [US-025](user-stories.md#us-025); VI-4. AC chi tiết tại các story | Sau core/capacity, M01 chọn từng Could nếu còn phù hợp; M03/M09 review tác động. | M01 quyết định; M03/M09 đề xuất | Không chặn core Task07/VI-1/2; chặn Could-specific handoff/code/release |
| [PD-08](prd.md#pending-decisions) / P08 / Q04/Q05 | Product / Technical; Snapshot metadata/schema/backcompat/mixed read/title bounds/delete-active chưa đủ. **Ảnh hưởng: cao — core/safety hoặc acceptance tương ứng**. | [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012), [FR-019](prd-functional-requirements.md#fr-019), [FR-022](prd-functional-requirements.md#fr-022), [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025), [FR-026](prd-functional-requirements.md#fr-026), [FR-027](prd-functional-requirements.md#fr-027); [US-013](user-stories.md#us-013), [US-018](user-stories.md#us-018), [US-019](user-stories.md#us-019), [US-020](user-stories.md#us-020), [US-021](user-stories.md#us-021), [US-022](user-stories.md#us-022); VI-1, VI-4. AC chi tiết tại các story | Proposal tương thích/record intent + expected/failure recovery được review; PO chốt behavior còn mới; không tự migrate0.1. | M09 đề xuất, M10 QA, M01 behavior; owner UI theo kế hoạch | Trước saved metadata/recovery design cuối và storage/rename/delete implementation; G6 |
| [PD-09](prd.md#pending-decisions) / P04 / Q06 | Technical; Initial budget-soft Timeline behavior đã approved; proposal/validation/ack identity, accept/save/edit/regenerate lifecycle còn mở. **Ảnh hưởng: cao — core/safety hoặc acceptance tương ứng**. | [FR-007](prd-functional-requirements.md#fr-007), [FR-008](prd-functional-requirements.md#fr-008), [FR-012](prd-functional-requirements.md#fr-012), [FR-016](prd-functional-requirements.md#fr-016), [FR-018](prd-functional-requirements.md#fr-018), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024), [FR-032](prd-functional-requirements.md#fr-032); [US-007](user-stories.md#us-007), [US-008](user-stories.md#us-008), [US-012](user-stories.md#us-012), [US-013](user-stories.md#us-013), [US-019](user-stories.md#us-019); VI-1, VI-3. AC chi tiết tại các story | M03/M09 review state/contract/record intent, M10 wrong-target/late-result tests; không hỏi lại phương án A. | M03/M09 đề xuất, M10 verification | Chặn final initial-soft interaction và nhánh implementation tương ứng; G5/G6 |

### 5.2. Chín AC incomplete expected — không tự điền lời giải

Các AC dưới là nhánh chưa đủ expected, không thay 102 logical AC khác thành incomplete. Không phép chạy/pilot hoặc kết luận PASS từ report.

| AC / Story / FR / VI | Thiếu expected / phân loại | Tác động / điều kiện gỡ | Vai trò đề xuất / checkpoint |
| --- | --- | --- | --- |
| [AC-018](acceptance-criteria.md#ac-018) / [US-005](user-stories.md#us-005) / [FR-005](prd-functional-requirements.md#fr-005) / VI-1 | Product / Technical; PD-05: cần rule/representation ngày và expected nhận/chặn cụ thể trước executable test. **Ảnh hưởng: cao — required/core hoặc privacy/full-claim**. | Cần ví dụ date boundaries và expected nhận/chặn, timezone representation; không chọn ngày min/max tự ý. | M03/M09 đề xuất, M01 chốt business boundary; trước input edge-state handoff/code; chặn nhánh tương ứng và release nếu áp dụng |
| [AC-022](acceptance-criteria.md#ac-022) / [US-006](user-stories.md#us-006) / [FR-006](prd-functional-requirements.md#fr-006) / VI-1 | Product / Technical; PD-03/05: behavior khi đổi people và numerical bounds/format còn chờ review, không tự chọn max. **Ảnh hưởng: cao — required/core hoặc privacy/full-claim**. | Tách phân tích đổi people sau per-person với overflow/representation; PO chọn behavior mới, M09 đề xuất numeric bounds có căn cứ. | M09/M03/M10, M01 business decision; trước budget/input handoff/code; G4 |
| [AC-036](acceptance-criteria.md#ac-036) / [US-009](user-stories.md#us-009) / [FR-009](prd-functional-requirements.md#fr-009) / VI-3 | Data / Evidence / Product; PD-06: rubric và target relevance chưa có baseline; policy grounded/tag đã kiểm ở AC khác, quality verdict còn blocked. **Ảnh hưởng: vừa — Should riêng**. | Dataset/tag và rubric relevance/expected/target do M08/M10 đề xuất, M01 review; không dùng model tự chấm. | M08/M10/M01; trước nghiệm thu personalized Should, không chặn bố cục core; G5/G7 |
| [AC-065](acceptance-criteria.md#ac-065) / [US-015](user-stories.md#us-015) / [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032) / VI-2 | Product / Technical / Data; PD-05: interval/date exceptions/timezone representation và expected cho biên cần review; không tự đặt rule. **Ảnh hưởng: cao — required/core hoặc privacy/full-claim**. | Intervals/endpoint inclusive/exclusive/timezone/date exception có nguồn và expected rõ; hard/unknown approved không hỏi lại. | M08 data, M09 contract, M03 flow, M10, M01 nếu policy mới; trước opening check edge states/code; G1/G5 |
| [AC-083](acceptance-criteria.md#ac-083) / [US-019](user-stories.md#us-019) / [FR-024](prd-functional-requirements.md#fr-024) / VI-1 | Product / Technical; PD-08: mixed-record read/recovery policy/representation và expected toàn danh sách chưa chốt. **Ảnh hưởng: cao — required/core hoặc privacy/full-claim**. | Chọn trải nghiệm fail cả danh sách hay phục hồi từng phần có lỗi hiển thị; giữ raw/legacy không xóa. | M09/M10 đề xuất, M01 review behavior; trước mixed-read recovery handoff/code; G6 |
| [AC-089](acceptance-criteria.md#ac-089) / [US-021](user-stories.md#us-021) / [FR-026](prd-functional-requirements.md#fr-026) / VI-4 | Product / Technical; PD-08 title policy/limits/active-record representation cần review trước executable AC. **Ảnh hưởng: vừa — Should riêng**. | Title normalization/empty/length boundary và messages cần expected; không tự truncate/max. | M03/M09 đề xuất, M01 review; trước rename Should handoff/code, không chặn core không rename |
| [AC-092](acceptance-criteria.md#ac-092) / [US-022](user-stories.md#us-022) / [FR-027](prd-functional-requirements.md#fr-027) / VI-4 | Product / Technical; PD-08 delete-current/save-later semantics chưa duyệt; không có expected state cuối để báo pass. **Ảnh hưởng: vừa — Should riêng**. | Chốt current và save-later sau delete active; không tự reset/keep/recreate record. | M09/M03/M10, M01 behavior; trước delete Should handoff/code, không chặn core không delete |
| [AC-100](acceptance-criteria.md#ac-100) / [US-025](user-stories.md#us-025) / [FR-030](prd-functional-requirements.md#fr-030) / VI-4 | Technical / Evidence / Product; PD-02: project/provider retention/logging/data-flow review chưa có evidence, không tự đặt thời gian. **Ảnh hưởng: cao — required/core hoặc privacy/full-claim**. | Provider/project data-flow/logging/retention thực rồi disclosure nhất quán; không đặt retention giả. | M09/M08 đề xuất, M01 privacy policy; trước final real-AI privacy copy/integration/release; vẫn bắt buộc NFR-006 dù Personal Could |
| [AC-109](acceptance-criteria.md#ac-109) / [US-028](user-stories.md#us-028) / [FR-011](prd-functional-requirements.md#fr-011) / VI-3 | Technical / Data / Product; PD-05 travel data/applicability/buffer-boundary/taxonomy chưa review; giữ safeguard không full claim ở AC khác. **Ảnh hưởng: cao — required/core hoặc privacy/full-claim**. | Travel applicability/mode/source/interval/buffer và severity cần review; không tự bịa ETA hoặc full-feasibility claim. | M09/M08/M10, M01 nếu policy mới; trước travel Should/full-claim handoff/code/release |

### 5.3. Carry-forward findings, capacity và release gates

| ID / nguồn | Loại / ảnh hưởng | Điều kiện giải quyết / vai trò đề xuất | Chặn Task07 / development / release |
| --- | --- | --- | --- |
| QR-02 / T5-F01 | Technical/Data; TE-01/03/04/05/07 và các story §5.1/5.2 | Giữ accepted pending; không đóng tới contract/data được review theo PD nguồn; M03/M09/M02/M08/M10 | Phần design phụ thuộc và affected implementation bị chặn; core release bị chặn |
| QR-03 / T5-F02 | Evidence/Capacity; mọi VI | G1–G8 evidence thực + availability + targets có căn cứ; M08/M09/M10/M01 | Cho preparation phần độc lập khi được giao; không cam kết toàn Week4/release |
| QR-04 / PD-06 | Evidence; AI-008/TE-06, US-007/009/027/028 | M08/M10 review held-out và lock manifest/expected trước evaluation; 12×3 chỉ khi quota và task cho phép | Không chặn bố cục; chặn evaluation verdict/release quality claims |
| T5-F03 / T6-F05 | Capacity/Technical; INVEST/US-007/010/013/019 | Refine size theo contract/capacity, giữ trace; M03/M09/M10 đề xuất | Không là scope blocker Task07; chặn sprint commitment khi chưa estimate/khả dụng |
| Q07/P10 | Capacity; tất cả VI/TE | M01 xác nhận người author/reviewer, người/quyền raw reconciliation và availability; đề xuất 10 vai trò tại Backlog | Không chặn review hồ sơ; chặn giao implementation/deadline/cam kết đủ Should/Could |
| G1 Dataset | Data; VI-1/2/3/4 catalog branch | Manifest/version/source/license/checkedAt/coverage và required-data review; M02/M08/M09/M10 | Data-specific design cuối/code blocked; release BLOCKED |
| G2 Real AI/backend | Technical; VI-1/3, core | Spike riêng + server credential boundary/whitelist/checks/identity/recovery evidence; M09/M08/M10 | Real-AI interaction handoff/integration blocked; chưa có task cho spike; release BLOCKED |
| G3 Quota/cost/privacy | Evidence/Product; core và AI | Account quota/caps/cost/retention review theo PD-02; không bịa free-tier hoặc tự activate paid; M09/M08/M01 | Privacy/recovery copy cuối và integration/deploy blocked; release BLOCKED |
| G4 Budget | Data/Technical/Evidence; US-006/010/011/012/013 | Ledger expected có unit/range/coverage/unknown kiểm độc lập; M02/M08/M09/M10 | Cost details/estimator blocked ở phần thiếu; test actual NOT RUN |
| G5 Feasibility/quality | Data/Technical/Evidence; US-007/009/013/015/016/027/028 | Checks + locked cases + attempts/evaluation đúng phạm vi; M08/M09/M10/M01 | Check-state handoff phụ thuộc contract; release tests NOT RUN, không full claim thiếu chặng |
| G6 Native/offline | Technical/Evidence; UI, US-019/020/021/022 | Device/OS matrix, cold-start offline/save/read/update/failure/legacy/Back/scaling/focus; M06/M07/M09/M10 | Không chặn Figma mock review; chặn runtime acceptance/release; native NOT RUN |
| G7 Capacity | Capacity; mọi VI | Owner/reviewer/availability và limit Conditional được M01 xác nhận | Không giả deadline từ 10 thành viên; chưa cam kết Week4/release |
| G8 Demo | Evidence; VI-1/2 ưu tiên | Build/dataset/model/check pin, E2E real-provider+error/quota+offline runbook và evidence; M01/M10+owners | Sau dependencies, hiện BLOCKED; screenshot/Figma không thay rehearsal |

Không đóng các gate từ review hồ sơ. Snapshot thực tế giữ NOT STARTED/NOT RUN/PENDING/BLOCKED như [Gate source](week-03-mvp-scope.md), không gộp thành một tỷ lệ thành công.

<a id="po-decision-table"></a>

## 6. PO Decision Table — chỉ đề xuất cho phần chưa chốt

| Nguồn | Đề xuất / lựa chọn và trade-off | PO cần chốt khi nào |
| --- | --- | --- |
| PD-05 / AC-018/022/065 | M03/M09 gửi ví dụ ngày/people/endpoint và 2 phương án expected. Giữ tổng group khi đổi people dễ bảo toàn trần; giữ per-person rồi recompute dễ theo ý đơn giá nhưng thay total. Đây là đề xuất cần xét nguồn/input intent, chưa chọn | Trước freeze các nhánh input/budget/check bị ảnh hưởng; không hỏi lại basis-switch giữ tổng |
| PD-08 / AC-083 | Fail toàn danh sách đơn giản và bảo toàn atomic read nhưng chặn record tốt; partial recovery tăng khả dụng nhưng cần reporting/identity/retry rõ và giữ nguyên raw lỗi | Sau technical proposal, trước mixed-record UI/contract implementation |
| PD-08 / AC-089/092 | Title validation và delete-current/save-later cần UI/state options M03/M09; reset current hoặc giữ bản in-memory có trade-off mất ngữ cảnh/tái lưu, chưa chọn | Chỉ trước rename/delete Should; có thể để ngoài release nếu core/capacity chưa đủ, M01 quyết |
| PD-02/06 | Model/provider/caps/retention và quality targets phải dựa evidence; Gemini chỉ preferred candidate. Target chặt hơn tăng độ tin nhưng cần data/quota/capacity; không chọn con số/model tại review | Trước spike/integration/privacy/evaluation/release theo nhánh được giao |
| Q07 / G7 | Xác nhận role proposals, named owner/reviewer và availability; không mặc định vai trò cũ là assignment mới | Trước giao implementation và cam kết scope/mốc |
| PD-07 | Ưu tiên VI-1/2; Should07/13/19 theo điều kiện; Could sau core + PO confirm. Giảm Conditional làm demo ít rộng nhưng không hạ safeguards/realAI | Sau gate/capacity evidence; không buộc PO duyệt lại Balanced MVP |
| Task06 → Task07 | PO nghiệm thu report và cho preparation phần độc lập; final handoff chỉ khi nhánh PD liên quan đã đóng đúng phạm vi | Sau review này; chưa thực hiện Task07 tự động |

Đã APPROVED, **không hỏi lại**: Balanced12/10/5/2; realAI qua backend/whitelist/checks; initial Timeline soft proposal/ack riêng/no Save-as-ack; draft/check/revision/atomic confirm; opening hard/unknown; ledger ba nhánh; local/guest/no migration; pilot12×3 và khóa manifest nguyên tắc.

## 7. Value Flow, thiết kế và chuẩn bị Week4

- [VI-1..4 nguồn](story-map-and-value-flow.md): đủ 13 trường goal/value/flow/Feature/FR/US/AC/TE/dependency/entry/acceptance/demo/evidence/pending. **VI-1** cung cấp một chuyến AI có căn cứ để lưu/mở lại; **VI-2** sửa an toàn rồi update đúng record. Đây là critical path giá trị, không hoàn thành khi chỉ xong UI/API/DB.
- VI-3 chọn Should07/13/19 và các Should liên quan khi data/capacity/QA đủ; đặc biệt travel cần đủ mới full claim. VI-4 chỉ management Should và Could đã được PO chọn sau core. FR-031 help hỗ trợ theo scope hiện có, không thành chatbot.
- **Incremental:** bổ sung khả năng dùng được end-to-end theo VI. **Iterative:** cùng capability được cải thiện qua feedback/faults/evaluation, giữ expected version trước run; không đổi expected sau output để pass. Review chi tiết tại [Value Flow §4](story-map-and-value-flow.md), không bản VI thứ hai.
- [Task07 Design Handoff Checklist](task07-design-handoff.md): inventory link/reuse/update/missing/technical gaps, giữ DS2.1 và 35frame, không thiết kế lại ở Task06.
- [Week4 Development Readiness & Proposed Backlog](backlog.md): 10 capability groups, 28 US + 7 TE references, VI order/role proposals/Issue reuse; chưa assign hoặc cấp quyền implementation.

## 8. Verification và bằng chứng

Kiểm tra thực thi trong Task06: YAML/frontmatter/status blocks; internal links/anchors; stable namespaces/counts; coverage hai chiều; exact GWT duplicates; FR/AC behavior và Research/DS/source/vendor preservation; old decision prefix; git diff --check. Log chi tiết được giữ ngoài repository tại `local-worktree`, không tạo evidence runtime giả.

Bằng chứng trước đây: [Frontend v2.1](../../tests/qa/w2-10/frontend-v21/README.md) báo 60 unit/integration, 13+9 web E2E và exports PASS tại baseline của báo cáo; heuristic FAIL, lint NOT CONFIGURED, strict-unused FAIL, native/a11y/offline-cold NOT RUN/BLOCKED được giữ nguyên. [M10 preparation QA](../../tests/qa/w2-10/issue-22/qa-report.md) có 40 case/99 variants NOT RUN tại snapshot21/11; không cộng với pilot12×3 hoặc coi QA cũ thành execution của 111AC mới. Task06 không chạy lại app/test/model/pilot.

### Kết quả kiểm tra tài liệu đã thực thi

| Check | Actual result |
| --- | --- |
| Count/trace/invariants | 32 FR,29 FEAT,28 US,111 AC;102logical/9incomplete;7Epic/4VI/7TE giữ nguyên |
| GWT / story behavior | Không đổi Given/When/Then hoặc fields nghiệp vụ của28story; chỉ cập nhật approval status |
| Dependency graph | 32FR prerequisites không vòng/self-edge; Must không prerequisite sau Should/Could |
| Figma read-only |35frames;178destination references;33target nodes tồn tại, gồm scroll-to child instances; không click-through/render/native QA |
| YAML / links / whitespace | 16 frontmatter và 2 YAML blocks parse hợp lệ; 3.745 internal links/anchors hợp lệ; git diff --check đạt; log chi tiết ngoài repo |
| Preservation | Source/Research/DS/M03/vendor/QA evidence và mọi file ngoài17doc thay đổi được đối chiếu hash; HEAD không đổi; không stage/commit/push |
| Runtime / pilot | NOT RUN — task documentation; không chi phí hoặc PASS sản phẩm mới |

### Danh sách file thay đổi trong Task06

**4 file mới:** [Final Review](final-requirements-review.md), [Task07 checklist](task07-design-handoff.md), [Backlog đề xuất](backlog.md), [Presentation/Demo](week-03-presentation.md).

**13 file cập nhật:** [AGENTS](../../AGENTS.md), [Design index](../design/README.md), [Product index](README.md), [AC](acceptance-criteria.md), [AI Context](ai-context.md), [Decision Log](decision-log.md), [PRD](prd.md), [RTM](requirements-traceability.md), [Roadmap](roadmap.md), [Story Map/Value Flow](story-map-and-value-flow.md), [Task05 Review](task05-quality-review.md), [Stories](user-stories.md), [Approved Scope](week-03-mvp-scope.md). Đây là diff tính từ đầu Task06, không toàn bộ dirty worktree từ Task01–05.

## Status Summary

Task06 cung cấp review hồ sơ và kế hoạch gỡ blocker; Task05 conditional acceptance được đồng bộ. Hai Major kế thừa vẫn mở, hai Minor tài liệu đã sửa và một Suggestion để refinement tương lai. PO-05 đã nghiệm thu Task06 có điều kiện và giao Task07A/design preparation; [Technical Review](task07-technical-dependency-review.md) và [Design Delta](task07-design-delta-plan.md) đang chờ PO review. Không đủ cơ sở cho implementation/release toàn bộ.

## Status

```yaml
artifact:
  path: docs/product/final-requirements-review.md
  type: final-requirements-and-development-readiness
findings:
  total: 5
  p0: 0
  p1: 2
  p2: 2
  p3: 1
disposition:
  open_major_dependencies: 2
  resolved_documentation_minor: 2
  future_refinement_suggestion: 1
readiness:
  documentation: READY_WITH_CONDITIONS
  design_preparation: READY_WITH_CONDITIONS
  contract_dependent_design_handoff: BLOCKED
  end_to_end_development: BLOCKED
  release: BLOCKED
refusal:
  triggered: false
  reason: null
recommended_action: Task06_accepted_Task07A_proposal_only_resolve_dependencies_before_Figma_execution
dispatch:
  mode: inline-execution
  client: codex-cli
```
