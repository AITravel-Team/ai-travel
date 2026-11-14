# Shared packages

`typescript-config/` là package cấu hình TypeScript nền hiện có.

Chỉ thêm package mã dùng chung khi có nhu cầu và phạm vi cụ thể. Dùng tên `@ai-travel/<name>` và dependency `workspace:*`. Không tạo một thư mục `shared` gom mọi loại mã.

Ứng dụng không import trực tiếp mã từ ứng dụng khác. Package dùng chung cho mobile không được kéo theo NestJS, ORM, MySQL client hoặc bí mật server. Chưa tạo package UI, contracts hay database.

Base TypeScript chỉ chứa quy tắc dùng chung; module resolution, JSX, decorators, target và emit sẽ theo Expo/NestJS khi được phép khởi tạo. Không có script build/typecheck giả cho package JSON này.
