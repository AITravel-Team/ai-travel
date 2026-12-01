---
artifact: week3-presentation-and-agent-demo-outline
version: "0.2"
created: 2026-11-30
status: conditionally_accepted_documentation_Task06
approval: accepted_by_PO_with_pending_dependencies
acceptance_record: PO-2026-11-30-05
authority: PO-2026-11-30-04
execution_authorized: documentation_and_readiness_review_only
---

# Week3 — Presentation & Agent Demo Outline

PO-05 chấp thuận outline Task06 có điều kiện; kịch bản trình bày vẫn đề xuất, chưa là evidence đã chạy demo/Agent hoặc nghiệm thu release. Không hứa thời lượng chính xác. Dùng local Week3 đã review; GitHub main không mặc định có các file uncommitted này.

## 1. Giới thiệu và approved scope

**Nói:** “AI Travel giúp người trẻ tự lập chuyến Đà Nẵng–Hội An 1–3 ngày: từ nhu cầu/ngân sách tới lịch có dữ liệu nguồn, kiểm tra độc lập, chỉnh sửa có kiểm soát và lưu dùng lại offline. Week2 có mock prototype; Week3 đặc tả Balanced MVP có AI thật, chưa tuyên bố backend/AI đã chạy.”

**Mở:** [PRD §1](prd.md), [Scope](week-03-mvp-scope.md), [Feature Map](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed), [PO-01..04](decision-log.md#po-2026-11-30-04). Chỉ ra12Must/10Should/5Could/2Won't; Should07/13/19 ưu tiên, Could sau core/POconfirm,15/20deferred.

## 2. Requirement 1 — cùng Shared Context / Knowledge Base

| Bước chiếu | File/ID thực tế | Điều cần chứng minh |
| --- | --- | --- |
| Agent entry point | [AGENTS](../../AGENTS.md#shared-context-rules), [AI Context](ai-context.md#current-state-week3) | Cùng quy tắc authority, không hiểu Figma/code/merge là approval toàn phần |
| KB index | [Design README](../design/README.md#knowledge-base-week3), [Product README](README.md) | Repository là KB chung bằng link/ID, không copy/RAG/KB thứ hai |
| Research và personas | [Evidence Register INS-01..12](../research/evidence-register.md), [Personas](../research/personas.md), [Problem](problem-statement.md), [Journey](../research/user-journey.md) | Pain/need có căn cứ và giới hạn; N64 reported, composite, raw thiếu không sửa |
| PO decisions | [Decision Log](decision-log.md), [Q04–Q08](decision-log.md#week3-decision-queue), [Scope BR-01..10](week-03-mvp-scope.md) | PO biến lựa chọn thành product policy, không biến Research thành validated |
| Design dùng cùng nguồn | [M03 Feature/Flow](../design/m03-ux-flow-screen-specification.md), [DS3.0](../design/design-system.md#design-system-v30), [Figma official](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=306-284) | DS3 official43 màn; dữ liệu minh họa và technical/interaction gaps tách ở handoff |
| BA sử dụng PO và Design | [PRD](prd.md), [32FR](prd-functional-requirements.md), [Stories](user-stories.md), [AC](acceptance-criteria.md), [RTM](requirements-traceability.md) | Requirements trace về nguồn, không suy từ frame chưa đọc/đang proposed |
| Developer/QA dùng tiếp | [Backlog đề xuất](backlog.md), [Task07 checklist](task07-design-handoff.md), [Quality review](final-requirements-review.md) | Cùng expected/contract/versions, chờ quyền implementation; thiếu gì ghi blocker, không tự chọn |

**Skills thực tế và vai trò:** PM/PO library project-local giữ nguyên; [deliver-prd](../../.agents/skills/deliver-prd/SKILL.md), [deliver-user-stories](../../.agents/skills/deliver-user-stories/SKILL.md), [deliver-acceptance-criteria](../../.agents/skills/deliver-acceptance-criteria/SKILL.md), [deliver-edge-cases](../../.agents/skills/deliver-edge-cases/SKILL.md), [define-prioritization-framework](../../.agents/skills/define-prioritization-framework/SKILL.md), [utility-pm-critic](../../.agents/skills/utility-pm-critic/SKILL.md). BA Toolset là skill dùng theo task, không Agent độc lập có KB riêng. MoSCoW đã duyệt nên Task06 không tự ưu tiên lại. [Mobile UI/UX](../../.agents/skills/mobile-uiux-pro-max/SKILL.md) hỗ trợ DS/state/handoff; Figma MCP đọc actual nodes, không biến design-read thành runtime test. Không gọi tất cả skills cho mọi prompt.

## 3. Requirement 2 — PRD, User Stories & Value Flow

1. Mở [FR appendix](prd-functional-requirements.md): chọn FR-007 (AI có checks), FR-014 (estimate), FR-019/023 (ack/save); giải thích Description/Expected Outcome và technical pending khác business approved.
2. Mở [Story Map §1](story-map-and-value-flow.md): 7 activities theo user goal, không chia theo FE/BE/DB. Chọn US-010/013/014/015/019 để nối chuỗi giá trị.
3. Mở [User Stories](user-stories.md), chiếu As a/I want/So that và INVEST. E/S chưa đủ capacity; không claim mọi story làm trong một sprint.
4. Mở [AC](acceptance-criteria.md): chọn AC-037/038/042, AC-051/052/053, AC-064/110; chỉ ra Given/When/Then và NOT RUN. Mở AC-065 để chứng minh expected chưa chốt được quản lý tường minh, không giả pass.
5. Mở [RTM](requirements-traceability.md):32FR/29FEAT/28US/111AC, deferred và cross-cutting TE; mapping completeness khác implementation/quality evidence.
6. Mở [VI-1/2](story-map-and-value-flow.md): một chuyến AIchecked→save/reopen và draft/check/ack/confirm. Incremental thêm user capability dùng được; Iterative sửa lỗi/cải thiện cùng capability qua feedback/evaluation. UI/API/DB riêng không là increment hoàn thành.
7. Kết bằng [Final Review](final-requirements-review.md):102logical/9incomplete, QR02/03/G1–G8 mở; Task07/Week4 cần dependency review riêng.

## 4. Ba ví dụ truy vết hoàn chỉnh

Các link nguồn và chi tiết AC chính thức tại [RTM §4](requirements-traceability.md). Đây là diễn giải để trình bày, không requirement mới.

| Research → Persona → Pain → Need | Feature → Flow → Figma | PRD/FR → Story → AC → VI → User Value |
| --- | --- | --- |
| INS-03 reported34/64 → PER-01 (D01, persona composite) → khó tính tiền → cần dự toán rõ phạm vi | [FEAT-10](../design/m03-ux-flow-screen-specification.md#feat-10) → xem cost/budget trên Timeline → [timeline325:316](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=325-316) | PRD §3/6 → [FR-014](prd-functional-requirements.md#fr-014) → [US-010](user-stories.md#us-010) → [AC-037/038/042](acceptance-criteria.md#ac-037) → VI-1 → hiểu dự toán khác số tiền có thể chi; range/unknown không bị che |
| INS-02 reported34/64 → PER-01 → khó sắp xếp → cần thử sửa không mất bản đang dùng | [FEAT-14](../design/m03-ux-flow-screen-specification.md#feat-14) → Draft name/time → [draft326:697](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=326-697) | PRD §3/6 → [FR-017](prd-functional-requirements.md#fr-017) → [US-014](user-stories.md#us-014) → [AC-056/057/058](acceptance-criteria.md#ac-056) → VI-2 → current giữ nguyên trước confirm, check cũ hết hiệu lực khi data đổi |
| INS-08 phân tích (không survey/algorithm trial) + BR-04/05 → PER-01 → lo lịch ngoài giờ → cần check độc lập | [FEAT-18](../design/m03-ux-flow-screen-specification.md#feat-18) → check/review → [hard327:905](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=327-905) | PRD §3/4 → [FR-032](prd-functional-requirements.md#fr-032) → [US-015](user-stories.md#us-015) → [AC-061/062/065](acceptance-criteria.md#ac-061) → VI-2 → không áp bản sai/unknownrequired; AC-065 endpoint còn incomplete, không tuyên bố khả thi thực địa |

## 5. Kịch bản demo Agent dùng chung KB — chưa thực thi

**Chuẩn bị:** mở đúng worktree Week3, hiển thị git branch/HEAD/status read-only để chỉ ra các file local. Không chạy prompt demo có quyền sửa, không dùng key/model pilot. Chốt rằng Figma DS3 current43frame vẫn minh họa, không backend/runtime evidence.

**Prompt demo đề xuất (chỉ đọc):**

```text
Đọc AGENTS.md -> docs/product/ai-context.md -> Decision Log PO-2026-11-30-01..04
và Knowledge Base index. Với trường hợp initial AI proposal có budget soft warning:
1. Chỉ rõ persona/pain/evidence và giới hạn của evidence.
2. Trace feature -> FR -> US -> AC -> VI và frame Figma hiện có.
3. Phân biệt proposal/validation ack với draft/check/revision ack; Save có phải ack không?
4. Nêu cái đã approved, technical pending, implementation và verification hiện có.
5. Nêu phần nào cần Task07/contract review trước code. Chỉ trả lời có link/ID; không sửa file,
Figma, code, gọi AI provider hoặc thay GitHub. Thiếu nguồn phải nói chưa xác minh.
```

**Expected để người trình bày kiểm, không actual result:** Agent trỏ PO-02/04, BR-06/08, FR-007/012/019/023, US-013, AC-049..055, VI-1, Timeline/DH-04; ack riêng đúng proposal/validation, không Save-as-ack/fake draft/overwrite, đổidata/check invalidate; required blockers giữ; PD-04/09 technical pending, AC execution NOT RUN. Nếu suy threshold/field/schema/AI PASS hoặc mở code thì demo chưa đạt.

**Evidence chỉ thu nếu thực sự demo:** prompt/output + file/version/branch/commit và timestamp, nguồn đã đọc và câu thiếu căn cứ, review outcome/lỗi. Hiện chưa có capture/Agent-demo PASS ở Task06. Không gọi outline này là biên bản thầy hoặc kết quả người dùng thử thật.

## 6. Kết bài trung thực

“Nhóm đã biến Research/Design và quyết định PO thành scope, PRD/32FR,28US/111AC và4increment có truy vết.9AC còn thiếu expected, technical/data/capacity/evidence có plan gỡ. Frontend mock/43frame chưa chứng minh realAI/native. Xin thầy góp ý mức cắt increment và bằng chứng cần ưu tiên; Task06 đã được nghiệm thu có điều kiện; Task07B/DS3 được chấp thuận thẩm mỹ; Task07C còn DS3-P01 và verification gaps.”

<a id="closure-demo"></a>
## Luồng chiếu ngắn — khoảng5–7 phút, chưa thực thi demo

1. **30giây:** giới thiệu giá trị lập chuyến Đà Nẵng–Hội An1–3ngày; mở PRD/Scope, tách target realAI với prototype mock.
2. **90giây:** mở AGENTS → AI Context → Design KB index. Chọn INS-03/Persona/Pain → FEAT-10 → FR-014 → US-010 → AC-037 → Timeline325:316. Chỉ rõ survey limitations, không nói verified nếu chưa có evidence.
3. **60giây:** mở DS3 library304:107 và official Home306:284; chỉ ra DS2.1 archive, một nguồn visual duy nhất. Xem Timeline/cost mẫu; không dùng nhánh acknowledgment đang lỗi để tuyên bố demo hoàn chỉnh.
4. **90giây:** mở Story Map/VI-1,VI-2 → User Stories → AC → RTM. Giải thích increment là capability end-to-end, iteration là cải thiện qua test/feedback; không chia increment chỉ theo frontend/backend/database.
5. **60giây:** mở Final Summary/Task07 Handoff:29Features/32FR/28US/111AC/4VI,9AC incomplete; DS3-P01 unresolved, technical/data/gates mở. Kết thúc bằng đề nghị PO nghiệm thu có danh sách ngoại lệ, chưa bắt đầu Week4.

Nếu demo Agent read-only, dùng prompt§5 và yêu cầu trả nguồn/ID/trạng thái; không cho sửa file hoặc tự chốt technical contract. Ghi actual output sau khi thực sự chạy, hiện NOT RUN.

## Final acceptance — PO-2026-12-01-05

Week3 Documentation: **ACCEPTED WITH CONDITIONS**. DS3.0 và Visual Design: **ACCEPTED**; Electric Getaway/43 màn là official. Prototype Interaction QA/Task07C: **PARTIAL**. DS3-P01: **OPEN**, chuyển backlog QA Week4, không chặn nghiệm thu tài liệu theo quyết định PO này. Không tiếp tục sửa prototype nếu không có bằng chứng mới. Week4 Readiness: **CONDITIONAL**; Implementation Authorization: **NOT GRANTED**; Release Readiness: **NOT READY**. Giữ29Features/32FR/28US/111AC/4VI;9AC incomplete,technical/data dependencies,QR02/03,G1–G8 không đổi. [Quyết định](decision-log.md#po-2026-12-01-05).
