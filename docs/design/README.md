---
status: draft
version: "0.6"
updated: 2026-11-21
---

# Design documentation

Nơi lưu user flow, wireframe, screen specification, accessibility và design system riêng của AI Travel khi được yêu cầu.

- **M03 UX Flow & Screen Specification v0.4:** [m03-ux-flow-screen-specification.md](m03-ux-flow-screen-specification.md) (Owner: M03)
- **Design System & Contracts v0.6:** [design-system.md](design-system.md)
  - [Design Tokens Contract v0.3](design-system.md#tokens) (Owner: M04)
  - [Component Contracts v0.2](design-system.md#components) (Owner: M05)
  - [Screen Contracts v0.5](design-system.md#screens) (Owner: M03)
  - [Mock Data Schema v0.3](design-system.md#mock) (Owner: M02)

Đầu vào: nghiên cứu liên quan từ ../research/ và yêu cầu đã duyệt từ ../product/. Phương pháp: skill mobile-uiux-pro-max hiện có ở ../../.agents/skills/.

Hướng visual/font và bốn baseline đã approved theo Decision Log; mapping/visual khác và thư viện UI chưa tự được duyệt. Shell dùng Expo Router. Tài liệu M03 v0.4 dẫn chiếu contracts chung hiện hành; ưu tiên Decision Log khi có khác biệt. Tokens mẫu của skill không phải tokens đã duyệt của ứng dụng. Không sửa tài nguyên skill để lưu thiết kế sản phẩm.

## Prototype chính thức — Week 2

- [Figma Prototype v1.0 — SC-01 đến SC-06](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=43-107), trang **04 · AI Travel · Prototype v1.0**.
- [Figma Visual System v1.0](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=29-107), trang **03 · AI Travel · Visual System v1.0**. Trang 01/02 là lịch sử.
- Visual được M01 duyệt tại [PO-2026-11-23-01](../product/decision-log.md#po-2026-11-23-01); giá trị chuẩn tại [Design Tokens v0.3](design-system.md#tokens). Figma tham chiếu giao diện; contracts/Decision Log quy định hành vi. Không thêm menu dưới hoặc mở rộng MVP.
- Chưa xác minh toàn bộ frame/states khớp token mới; nếu có khác biệt, báo M01, không tự đổi hành vi. Quyền truy cập đã kiểm tra bằng tài khoản Figma kết nối, chưa xác nhận quyền của từng thành viên.
- Tiếp tục Issues #15/#16/#17/#18/#21, tận dụng code hiện có; không làm lại từ đầu. Ưu tiên Input → Mock Generation → Timeline rồi Draft/Review/Confirm và Save/Reopen.
