---
status: draft
version: "0.9"
updated: 2026-11-26
---

# Design documentation

[Frontend local theo DS v2.1 — ma trận 11 Issues, 35 frame và evidence](https://github.com/AITravel-Team/ai-travel/blob/feat/week2-frontend-v21/docs/testing/w2-10/frontend-v21/README.md), được cấp quyền tại PO-2026-11-26-01; chưa publish GitHub/native nghiệm thu.


## Baseline chính thức — Design System và Prototype v2.1

- [Mở Trang chủ prototype](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626), trang **09 · Official · High-Fidelity Prototype v2.1**. Chọn Home rồi Present; các nhánh lỗi có flow starting point riêng.
- [Thư viện DS v2.1](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=126-241), trang 07. PO đã duyệt DS/sáu màn và promote tại [PO-2026-11-25-02](../product/decision-log.md#po-2026-11-25-02).
- [Inventory 35 màn, Visual/Prototype QA, giới hạn và pending](design-system.md#prototype-v21-final). Toàn bộ rollout mới chờ PO nghiệm thu cuối; không phải native/runtime/usability PASS.
- Trang 03/04/06 là Archive, trang 08 là Reference kiểm chứng; không duy trì hai baseline chính thức. Không sửa source hoặc GitHub.

<a id="knowledge-base-week3"></a>

## Knowledge Base — đầu vào BA Week 3

### Bàn giao thiết kế local ngày 25/11/2026

35 màn đã rollout trên trang 09, dùng components/variables/styles v2.1; đã render và review theo nhóm, kiểm tra liên kết và các trạng thái. Xem [báo cáo trong DS](design-system.md#prototype-v21-final) để tránh duy trì báo cáo song song. Source mobile được bảo toàn; không commit/push/đóng Issues. BA có thể bắt đầu PRD/US draft từ nguồn dưới đây, giữ rõ approved/design-only/pending và chờ PO nghiệm thu thiết kế cuối.

| Câu hỏi BA | Nguồn chính |
| --- | --- |
| Ai gặp vấn đề gì, bằng chứng và giới hạn? | [Personas](../research/personas.md), [Problem](../product/problem-statement.md), [Synthesis](../research/research-synthesis.md), [Evidence](../research/evidence-register.md) |
| Đã chốt điều gì, ai phê duyệt? | [Decision Log](../product/decision-log.md), đặc biệt D01–D13 và các PO records; design-only không phải MVP approval |
| Feature thuộc đâu, đi qua màn nào? | [M03 §0](m03-ux-flow-screen-specification.md#product-architecture-v2); không tạo Feature Map thứ hai |
| UI/data/state contract là gì? | [Design System](design-system.md): tokens/components/screens/mock; không suy enum từ màu hoặc tên frame |
| Có thể nhìn và thử kịch bản ở đâu? | Figma v2.1, flow Trang chủ và các error starting points; chưa phải runtime evidence |
| Cần xác nhận trước PRD/US/AC? | Soft taxonomy, unknown/recovery còn mở, route lifecycle/adaptive behavior, dữ liệu POI/giá/giờ, migration và tiêu chí usability; tham chiếu quyết định từng mục |

Chuỗi truy vết: Research → Persona/Pain → Feature Map → Flow → DS → Figma. Chưa có PRD/User Stories approved được tạo trong tác vụ này. Prototype mới chờ PO review, source code giữ nguyên, không thay đổi Issues trên GitHub.


Nơi lưu user flow, wireframe, screen specification, accessibility và design system riêng của AI Travel khi được yêu cầu.

- **M03 UX Flow & Screen Specification v0.6:** [m03-ux-flow-screen-specification.md](m03-ux-flow-screen-specification.md) (Owner: M03)
- **Design System & Contracts v0.9:** [design-system.md](design-system.md)
  - [Design Tokens Contract v0.3](design-system.md#tokens) (Owner: M04)
  - [Component Contracts v0.2](design-system.md#components) (Owner: M05)
  - [Screen Contracts v0.5](design-system.md#screens) (Owner: M03)
  - [Mock Data Schema v0.3](design-system.md#mock) (Owner: M02)

Đầu vào: nghiên cứu liên quan từ ../research/ và yêu cầu đã duyệt từ ../product/. Phương pháp: skill mobile-uiux-pro-max hiện có ở ../../.agents/skills/.

Hướng visual/font và bốn baseline đã approved theo Decision Log; mapping/visual khác và thư viện UI chưa tự được duyệt. Shell dùng Expo Router. Tài liệu M03 v0.6 dẫn chiếu contracts chung hiện hành; ưu tiên Decision Log khi có khác biệt. Tokens mẫu của skill không phải tokens đã duyệt của ứng dụng. Không sửa tài nguyên skill để lưu thiết kế sản phẩm.

## Lịch sử prototype trước v2.1 — chỉ đối chiếu

- [Figma Prototype v1.0 — SC-01 đến SC-06](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=43-107), trang **04 · AI Travel · Prototype v1.0**.
- [Figma Visual System v1.0](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=29-107), trang **03 · AI Travel · Visual System v1.0**. Trang 01/02 là lịch sử.
- Visual được M01 duyệt tại [PO-2026-11-23-01](../product/decision-log.md#po-2026-11-23-01); giá trị chuẩn tại [Design Tokens v0.3](design-system.md#tokens). Figma tham chiếu giao diện; contracts/Decision Log quy định hành vi. Năm tab được duyệt bổ sung design-only tại PO-2026-11-24-01; không tự mở rộng MVP/code.
- Lưu ý lịch sử trước rollout v2.1: chưa xác minh toàn bộ frame/states khớp token mới; nếu có khác biệt, báo M01, không tự đổi hành vi. Quyền truy cập đã kiểm tra bằng tài khoản Figma kết nối, chưa xác nhận quyền của từng thành viên.
- Tiếp tục Issues #15/#16/#17/#18/#21, tận dụng code hiện có; không làm lại từ đầu. Ưu tiên Input → Mock Generation → Timeline rồi Draft/Review/Confirm và Save/Reopen.
