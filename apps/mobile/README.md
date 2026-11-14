# AI Travel Mobile

Thư mục dành cho React Native + Expo + TypeScript. Hiện chỉ có tài liệu và quy tắc agent; chưa có mã ứng dụng, dependency Expo hoặc manifest ứng dụng.

Đọc `../../AGENTS.md`, `../../docs/README.md`, nghiên cứu ở `../../docs/research/`, yêu cầu được duyệt ở `../../docs/product/` và thiết kế ở `../../docs/design/`.

Chỉ khởi tạo Expo khi có yêu cầu riêng. Khi đó ghim phiên bản tương thích, đặt package trong workspace, dùng hướng dẫn monorepo của Expo và kiểm tra Metro trước khi thêm cấu hình thủ công. Chưa chốt router, state management, thư viện UI hoặc phương thức xác thực.

Mobile gọi API; không kết nối trực tiếp MySQL, không chứa ORM hoặc bí mật server.
