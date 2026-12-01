---
status: draft
updated: 2026-11-30
---

# Product documentation

Nguồn product dùng chung cho PO, Design, BA, Developer và QA. Đọc [AI Context](ai-context.md#current-state-week3) → [Decision Log](decision-log.md) → [Knowledge Base index](../design/README.md#knowledge-base-week3). Quy tắc nguồn/approval/verification tại [AGENTS](../../AGENTS.md#shared-context-rules).

## Week 3 — Product Requirements

[PO-2026-11-28-01](decision-log.md#po-2026-11-28-01) duyệt BA Toolset/SharedKB/kế hoạch5tuần. [PO-2026-11-30-01](decision-log.md#po-2026-11-30-01) nghiệm thu Task03 và phạm vi Balanced12 Must/10 Should/5 Could/2 Won't; Should07/13/19 ưu tiên. Đây là policy/scope có điều kiện, không xác nhận triển khai/QA xong.

Đọc [Final Feature List M03§0.6](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed) → [Approved MVPScope/BusinessRules/ValueIncrements](week-03-mvp-scope.md) → [Pending Register](week-03-mvp-scope.md#pending-decision-register) → [Week3plan trong Roadmap](roadmap.md#week3-execution-plan). Task02 là lịch sử assessment, không là FeatureMap thứ hai.

Q04–Q08 đã duyệt từng phần; model/provider cuối, dataset thực, taxonomy/contract, capacity/BAauthor-reviewer và metrics thresholds còn mở. RealAI, budgetrange/soft, explicitack và openinghours policy đã duyệt không cần chốt lại. [Decision Queue](decision-log.md#week3-decision-queue) là nguồn trạng thái.

Đã có Problem/Decision Log/Context/Roadmap/Feature–Flow–DS–Figma. [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03) nghiệm thu [PRD v0.2](prd.md), [32 FR](prd-functional-requirements.md) và [Quality Review Task04](prd-quality-review.md) ở mức nghiệp vụ. Technical/data/evidence/G1–G8 không tự hoàn thành.

Task05 **CONDITIONALLY ACCEPTED BUSINESS DOCUMENTATION — [PO-04](decision-log.md#po-2026-11-30-04)**: [Stories](user-stories.md), [Acceptance Criteria](acceptance-criteria.md), [Story Map/Value Flow/Enablers/Design Impact](story-map-and-value-flow.md), [RTM mở rộng](requirements-traceability.md), [Quality Review Task05](task05-quality-review.md). Mỗi requirement có một nguồn detail, các file khác chỉ map/link. Không code/Figma/pilot/GitHub writes; Task06 được PO-05 nghiệm thu có điều kiện; Task07B/C đã thực hiện phần design đủ dependency theo PO-2026-12-01-01, chưa Week4.

Task06: [Final Review/Coverage/Pending Plan/PO Decision Table](final-requirements-review.md), [Task07 Design Handoff Checklist](task07-design-handoff.md), [Week4 Readiness & Proposed Backlog](backlog.md), [Week3 Presentation/Shared KB Evidence/Demo Outline](week-03-presentation.md). Không tạo KB/Feature Map/RTM/Decision Queue thứ hai; mọi implementation/native/pilot acceptance còn theo evidence.

Task07B/C — [PO-2026-12-01-01](decision-log.md#po-2026-12-01-01): [Technical Review](task07-technical-dependency-review.md), [DX execution/evidence](task07-design-delta-plan.md#task07-execution-evidence), [Handoff v0.3](task07-design-handoff.md#task07-current-handoff), [Final Summary](week-03-final-summary.md).43 frame, visual reviewed; contract-dependent actions chưa nối, click-through/native NOT RUN; dừng PO nghiệm thu cuối.


## BA Toolset chính thức

| Mục tiêu task | Skill |
| --- | --- |
| PRD | [deliver-prd](../../.agents/skills/deliver-prd/SKILL.md) |
| Stories theo mục tiêu/value | [deliver-user-stories](../../.agents/skills/deliver-user-stories/SKILL.md) |
| Tiêu chí Given/When/Then | [deliver-acceptance-criteria](../../.agents/skills/deliver-acceptance-criteria/SKILL.md) |
| Ngoại lệ, race, lỗi và recovery | [deliver-edge-cases](../../.agents/skills/deliver-edge-cases/SKILL.md) |
| Ưu tiên/trade-off | [define-prioritization-framework](../../.agents/skills/define-prioritization-framework/SKILL.md) |
| Review căn cứ/tính nhất quán/testability | [utility-pm-critic](../../.agents/skills/utility-pm-critic/SKILL.md) |

Chọn đúng skill, không chạy cả sáu tự động. PO/Research/Design Skills được bổ trợ khi phù hợp nguồn/task; không cài thêm BA library hoặc chỉnh vendor. Mapping/Traceability bằng Markdown/ASCII/ID/link trong nguồn hiện có.

Chuỗi bàn giao: Research/Persona/Pain → Need/Feature → Flow/Figma → PRD → Story → AC → code/test evidence. Dùng INS/D/PO/PER/SC hiện có; mã requirements chỉ được lập trong task được phép, không tạo US/FR giả để hợp thức code cũ.

## Giới hạn và trạng thái

Ghi riêng Product Approval, Artifact Location, Implementation Status và Verification Status. File draft có thể chứa quyết định approved; PR merged hoặc Figma đẹp không làm mọi mục approved/tested. Mỗi bản draft/proposed giữ nguồn và open questions; hướng trách nhiệm P10 đã duyệt nhưng BA author/reviewer cụ thể và availability còn Q07 pending.

Khảo sát và các link nguồn chưa xác minh giữ giới hạn tại [Survey Methodology](../research/survey-methodology.md), [Evidence Register](../research/evidence-register.md). Không bù phản hồi thiếu hoặc điều chỉnh số liệu cho khớp thiết kế. M02/M08 có hướng trách nhiệm dữ liệu đã duyệt; người đối soát raw ẩn danh và quyền dữ liệu cụ thể còn Q07; không yêu cầu làm lại toàn bộ Week 1.

## Final acceptance — PO-2026-12-01-05

Week3 Documentation: **ACCEPTED WITH CONDITIONS**. DS3.0 và Visual Design: **ACCEPTED**; Electric Getaway/43 màn là official. Prototype Interaction QA/Task07C: **PARTIAL**. DS3-P01: **OPEN**, chuyển backlog QA Week4, không chặn nghiệm thu tài liệu theo quyết định PO này. Không tiếp tục sửa prototype nếu không có bằng chứng mới. Week4 Readiness: **CONDITIONAL**; Implementation Authorization: **NOT GRANTED**; Release Readiness: **NOT READY**. Giữ29Features/32FR/28US/111AC/4VI;9AC incomplete,technical/data dependencies,QR02/03,G1–G8 không đổi. [Quyết định](decision-log.md#po-2026-12-01-05).
