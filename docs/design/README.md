---
status: draft
version: "0.9"
updated: 2026-12-01
---

# Design documentation

## Triển khai local hiện tại — 07/12/2026

Người dùng chọn [Heritage Editorial Refinement R2](heritage-editorial-r2.md) để cập nhật giao diện ứng dụng. Đây là bản local chờ review; các mốc DS3 bên dưới giữ làm baseline lịch sử, không phải mô tả màu/font runtime mới. PRD/AC và nghiệp vụ không đổi.


Snapshot 28/11/2026: main [`3c89134`](https://github.com/AITravel-Team/ai-travel/commit/3c89134349eccdd9fada480517b1e215e6416113) đã có tài liệu [#29](https://github.com/AITravel-Team/ai-travel/pull/29) và frontend [#30](https://github.com/AITravel-Team/ai-travel/pull/30). [Ma trận/evidence frontend](../../tests/qa/w2-10/frontend-v21/README.md) giữ kết quả theo baseline; native chưa nghiệm thu đầy đủ. Đây là snapshot có ngày, không trạng thái GitHub live.


## Baseline chính thức — Design System và Prototype v3.0

[PO-2026-12-01-03](../product/decision-log.md#po-2026-12-01-03): [DS3](design-system.md#design-system-v30), [Home](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=306-284), [library](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=304-107), [current handoff](../product/task07-design-handoff.md#ds3-current-handoff).43 frames; không tự mở Week4/đóng blockers.

### Historical — link v2.1 dưới đây chỉ đối chiếu

- [Mở Trang chủ prototype](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626), trang **09 · Official · High-Fidelity Prototype v2.1**. Chọn Home rồi Present; các nhánh lỗi có flow starting point riêng.
- [Thư viện DS v2.1](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=126-241), trang 07. PO đã duyệt DS/sáu màn và promote tại [PO-2026-11-25-02](../product/decision-log.md#po-2026-11-25-02).
- [Inventory 35 màn, Visual/Prototype QA, giới hạn và pending](design-system.md#prototype-v21-final). Không suy nghiệm thu toàn bộ requirements/MVP hoặc native/runtime/usability PASS từ việc rollout; phạm vi và verification lấy từ Decision Log/evidence.
- Trang 03/04/06 là Archive, trang 08 là Reference kiểm chứng; không duy trì hai baseline chính thức. Task KB hiện tại không chỉnh Figma/source hoặc GitHub.

<a id="knowledge-base-week3"></a>

## Shared Knowledge Base — entry point cho PO, Design, BA, Developer và QA

Task07A snapshot30/11/2026: [PO-03](../product/decision-log.md#po-2026-11-30-03) nghiệm thu PRD/FR nghiệp vụ. Nguồn yêu cầu: [PRD](../product/prd.md)/[FR](../product/prd-functional-requirements.md); Task05 conditional acceptance [PO-04](../product/decision-log.md#po-2026-11-30-04): [Stories](../product/user-stories.md), [AC](../product/acceptance-criteria.md), [Value Flow/Design Impact](../product/story-map-and-value-flow.md), [RTM mở rộng](../product/requirements-traceability.md). [Task06 Final Review](../product/final-requirements-review.md) và [Task07 checklist](../product/task07-design-handoff.md) là đầu vào PO review. [PO-05](../product/decision-log.md#po-2026-11-30-05) nghiệm thu Task06 có điều kiện; [Task07A Technical Review](../product/task07-technical-dependency-review.md)/[Figma Change Plan](../product/task07-design-delta-plan.md) đã được PO-2026-12-01-01 chấp thuận design intent. Task07B/C đã cập nhật43 frame và render/critique; xem [handoff hiện hành](../product/task07-design-handoff.md#task07-current-handoff). Click-through/native/runtime chưa PASS.

Được PO duyệt tại [PO-2026-11-28-01](../product/decision-log.md#po-2026-11-28-01). Đây là index liên kết các nguồn hiện có, không bản sao Research/DS hoặc KB thứ hai. Đọc [AI Context](../product/ai-context.md#current-state-week3), D/PO liên quan và [Shared Context Rules](../../AGENTS.md#shared-context-rules) trước khi chọn nguồn/skill theo task.

| Cần biết | Nguồn chính |
| --- | --- |
| Bối cảnh/phase/baseline và quyền tác vụ | [AI Context](../product/ai-context.md#current-state-week3), root/mobile AGENTS và chỉ dẫn PO hiện hành |
| Ai gặp vấn đề gì, bằng chứng mạnh/yếu ra sao? | [Personas](../research/personas.md), [Problem](../product/problem-statement.md), [Synthesis](../research/research-synthesis.md), [Evidence](../research/evidence-register.md), [Survey Methodology](../research/survey-methodology.md) |
| Quyết định sản phẩm và các phần chưa chốt | [Decision Log](../product/decision-log.md), [Q04–Q08](../product/decision-log.md#week3-decision-queue); approval đúng từng mục |
| Kế hoạch 5 tuần và roadmap cũ | [Roadmap hiện hành](../product/roadmap.md#course-plan-five-weeks); 12 tuần là historical/proposed reference |
| Feature thuộc đâu, flow/frame nào? | [M03 §0](m03-ux-flow-screen-specification.md#product-architecture-v2): IA/Feature Map/Screen Map/User Flow nguồn duy nhất |
| UI/data/state contract và visual | [Design System](design-system.md), Figma official ở trên; không suy nghiệp vụ/enum từ màu hoặc tên frame |
| Dữ liệu/AI có căn cứ đến đâu? | [Data Feasibility](../research/data-feasibility.md), [AI Technology](../research/ai-technology.md), D05/D06 và Decision Queue; mock/ảnh không chứng minh POI verified |
| BA dùng skill nào, requirements đã có chưa? | [Product README](../product/README.md), BA Toolset đã duyệt; PRD/Stories/AC chỉ soạn ở task được phép |
| Developer/QA kiểm implementation và evidence ở đâu? | [Architecture](../architecture/README.md), [frontend report](../../tests/qa/w2-10/frontend-v21/README.md), source/commit/build và Issues/PR thực tế khi cần |

```text
Research -> Persona/Pain -> User Need -> Feature -> Flow/Figma
                                        -> PRD -> Story -> AC -> Code/QA
```

Mapping bằng Markdown/ASCII/ID/link. Giữ nguyên INS/D/PO/PER/SC, không tự tạo FR/US để hợp thức scope; Task 02 mới đánh giá/bổ sung truy vết trong Feature Map hiện có sau PO cho phép. Mỗi mắt xích phải ghi nguồn, approval, vị trí artifact, implementation và verification; không suy một trục từ trục khác.

Home/Explore/Personal và prototype năm mục không tự xác lập scope MVP cuối. Mock Week 2 không là giới hạn cuối sản phẩm; AI/backend thật, soft-review và dataset/provider/metrics còn Q04–Q08 PENDING. Research không bị chỉnh để hợp thức thiết kế; đề xuất nâng cấp không tự approved.

### Historical — bàn giao thiết kế local 25/11/2026

Snapshot Week2:35 màn rollout ở trang09; Historical Task07 trước DS3 có43 frame (35 reuse+8 state đại diện), dùng components/variables/styles v2.1 và có render/review theo nhóm theo [báo cáo DS](design-system.md#prototype-v21-final). Các câu “chưa publish/giữ source” trong hồ sơ đợt này mô tả thời điểm design-only; frontend về sau đã tích hợp qua #30. Figma vẫn là reference thiết kế, không bằng chứng persistence/native/usability hoặc quyết định MVP mới.

Nơi lưu user flow, wireframe, screen specification, accessibility và design system riêng của AI Travel khi được yêu cầu.

- **M03 UX Flow & Screen Specification v0.6:** [m03-ux-flow-screen-specification.md](m03-ux-flow-screen-specification.md) (Owner: M03)
- **Design System & Contracts v0.9:** [design-system.md](design-system.md)
  - [Design Tokens Contract v0.3](design-system.md#tokens) (Owner: M04)
  - [Component Contracts v0.2](design-system.md#components) (Owner: M05)
  - [Screen Contracts v0.5](design-system.md#screens) (Owner: M03)
  - [Mock Data Schema v0.3](design-system.md#mock) (Owner: M02)

Đầu vào: nghiên cứu liên quan từ ../research/ và yêu cầu đã duyệt từ ../product/. Phương pháp: skill mobile-uiux-pro-max hiện có ở ../../.agents/skills/.

Hướng visual/font và bốn baseline đã approved theo Decision Log; mapping mới ngoài phạm vi vẫn cần quyết định tương ứng. Frontend prototype dùng Expo Router; đọc source/evidence theo snapshot. Thư viện component có implementation không có nghĩa mọi trạng thái native đã được nghiệm thu. Tài liệu M03 v0.6 dẫn chiếu contracts chung hiện hành; ưu tiên Decision Log khi có khác biệt. Tokens mẫu của skill không phải tokens đã duyệt của ứng dụng. Không sửa tài nguyên skill để lưu thiết kế sản phẩm.

## Lịch sử prototype trước v2.1 — chỉ đối chiếu

- [Figma Prototype v1.0 — SC-01 đến SC-06](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=43-107), trang **04 · AI Travel · Prototype v1.0**.
- [Figma Visual System v1.0](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=29-107), trang **03 · AI Travel · Visual System v1.0**. Trang 01/02 là lịch sử.
- Visual được M01 duyệt tại [PO-2026-11-23-01](../product/decision-log.md#po-2026-11-23-01); giá trị chuẩn tại [Design Tokens v0.3](design-system.md#tokens). Figma tham chiếu giao diện; contracts/Decision Log quy định hành vi. Năm tab được duyệt bổ sung design-only tại PO-2026-11-24-01; không tự mở rộng MVP/code.
- Lưu ý lịch sử trước rollout v2.1: chưa xác minh toàn bộ frame/states khớp token mới; nếu có khác biệt, báo M01, không tự đổi hành vi. Quyền truy cập đã kiểm tra bằng tài khoản Figma kết nối, chưa xác nhận quyền của từng thành viên.
- Historical — hướng dẫn bàn giao trước tích hợp: các owner tiếp tục Issues theo phân công thời điểm đó và tận dụng code. Trạng thái hiện tại phải tra GitHub/evidence; không mở lại hoặc đóng Issue chỉ từ danh sách lịch sử này.

## Design Skill Stack — project-local

Impeccable integration/audit và critique read-only (Design Skill Stack — PR phụ thuộc) ghi phiên bản, provenance, trách nhiệm và giới hạn. Skill entrypoint (Design Skill Stack — PR phụ thuộc) dùng lại Shared Knowledge Base phía trên, không tạo PRODUCT.md/DESIGN.md thứ hai. Mobile UI/UX Pro Max phụ trách mobile usability/accessibility; Impeccable phụ trách visual critique/anti-slop; Figma MCP thực thi khi được phép; DS3.0 là nguồn token/component hiện hành; các tham chiếu DS2.1 trong skill/audit cũ chỉ historical, không vượt quyết định PO mới. Hooks/live/engine chưa kích hoạt; không cấp quyền code/Figma từ việc cài skill.

## Final acceptance snapshot — 01/12/2026

[PO-2026-12-01-05](../product/decision-log.md#po-2026-12-01-05): DS3/Visual ACCEPTED, Week3 documentation ACCEPTED WITH CONDITIONS; Interaction QA PARTIAL, DS3-P01 OPEN chuyển backlog QA Week4. Không redesign hoặc sửa tiếp prototype khi chưa có bằng chứng mới. Implementation NOT GRANTED; release NOT READY.

## Design Skill Stack — current integration

[Integration, provenance and validation](design-skill-stack.md). [Impeccable](../../.agents/skills/impeccable/SKILL.md) handles visual critique/anti-slop; [AI Travel Art Direction](../../.agents/skills/ai-travel-art-direction/SKILL.md) handles brand/composition guidance; Mobile UI/UX handles mobile usability. DS3.0 is authoritative: DS2.1 references retained in older skill guidance are historical and overridden by AGENTS/current PO decisions. No hooks, engine/live mode or implementation authorization.
