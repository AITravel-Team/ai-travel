---
status: draft
---

# Architecture documentation

## Công nghệ đã xác nhận

| Thành phần | Công nghệ | Trạng thái |
| --- | --- | --- |
| Mobile | React Native + Expo + TypeScript | Định hướng đã xác nhận; chưa khởi tạo |
| Backend | NestJS + TypeScript | Định hướng đã xác nhận; chưa khởi tạo |
| Database | MySQL 8.x | Hệ quản trị chính thức; chưa tạo database/schema/migration |
| Workspace | pnpm workspaces + Turborepo | Khung monorepo được cấu hình |

Các ứng dụng nằm ở apps/*; package dùng chung nằm ở packages/*. Chỉ thêm package khi có mục đích cụ thể. Cấu hình nền TypeScript không ép chung module resolution của Expo và NestJS.

## Công cụ của lần thiết lập

Node.js 24.x (môi trường kiểm tra 24.11.1), pnpm 11.25.0, Turborepo 2.11.11. packageManager và dependency Turbo được ghim; lockfile tạo bằng pnpm.

## Chưa quyết định

Phiên bản Expo/NestJS, ORM/query builder, bản MySQL cụ thể trong dòng 8.x, authentication, deployment, AI provider, map provider và mô hình dữ liệu. Không coi chúng là quyết định được phê duyệt.

Khi cần quyết định mới, ghi ADR với trạng thái, bối cảnh, lựa chọn, lý do và tác động. Không tạo ADR accepted khi chưa có quyết định thật. Cấu hình môi trường và credential được cung cấp riêng; không đưa secret vào repo.

## Phạm vi kiểm tra hiện tại

Kiểm tra cấu hình workspace, dependency Turbo, dry-run task graph, tài liệu và tính nguyên vẹn. Không có kiểm thử ứng dụng hay kết nối MySQL vì chưa khởi tạo ứng dụng/database.
