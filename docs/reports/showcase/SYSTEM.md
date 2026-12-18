# Kiến trúc bản demo · adbdc97

## Dòng dữ liệu

```mermaid
flowchart LR
  W[Expo Web trên Vercel] -->|HTTPS| A[NestJS trên Railway]
  N[Ứng dụng Expo khi cấu hình API] --> A
  A -->|Truy vấn| DB[(MySQL)]
  A -->|Planner và trợ lý| G[Gemini]
  G -->|Đề xuất| V[Kiểm tra lịch ở backend]
  F[Thuật toán dự phòng] --> V
  V --> A
  W --> L[Lịch lưu trên trình duyệt]
  N --> D[Lịch lưu trên thiết bị]
  W --> M[Bản đồ và dịch vụ tuyến]
  N --> M
```

Mở [mã giao diện](../../../apps/mobile/src/features), [API](../../../apps/api/src) và [quy tắc miền](../../../packages/domain). Thiết bị nhận dữ liệu qua API. Hệ thống tách việc tạo đề xuất khỏi kiểm tra lịch. Khi có cảnh báo cần xác nhận, người dùng phải xem trước khi áp dụng. Khi chỉnh lịch, kiểm tra lại bản nháp hiện tại. Không dùng kết quả kiểm tra cũ cho bản đã thay đổi.

| Điểm tích hợp | Mục đích |
|---|---|
| GET /health | Kiểm tra tiến trình API |
| GET /v1/catalog và /v1/catalog/:poiId | Phân trang bằng nextCursor, lấy chi tiết theo ID |
| GET /v1/content/utilities | Dữ liệu tiện ích bản đồ |
| POST /v1/itineraries/proposals | Tạo đề xuất theo đầu vào và phiên bản dữ liệu |
| POST /v1/itineraries/checks | Kiểm tra lại lịch sau chỉnh sửa |

## Quan hệ dữ liệu MySQL

```mermaid
erDiagram
  dataset_releases ||--o{ dataset_release_poi : contains
  poi_identity ||--o{ dataset_release_poi : identifies
  dataset_release_poi ||--o| poi_guides : describes
  dataset_releases ||--o{ map_utilities : includes
  dataset_releases ||--o| release_context : configures
  users ||--o{ auth_sessions : owns
```

- [001_catalog.sql](../../../apps/api/migrations/001_catalog.sql) tách ID địa điểm ổn định khỏi dữ liệu theo phiên bản. Khóa ghép của dataset_release_poi là release_id và poi_id.
- [002_content.sql](../../../apps/api/migrations/002_content.sql) nối bài giới thiệu theo cùng cặp khóa. Tiện ích dùng release_id và source_id. release_context có tối đa một hàng mỗi phiên bản.
- [003_accounts.sql](../../../apps/api/migrations/003_accounts.sql) liên kết người dùng với phiên qua user_id. Bảng phiên dùng token_sha256 làm khóa. Lịch đã lưu nằm ngoài quan hệ tài khoản này.
- Bảng thứ chín schema_migrations độc lập, lưu phiên bản, checksum và thời điểm áp dụng. Sơ đồ dựa trên DDL, không phải bản sao dữ liệu Cloud.

## Triển khai

[GitHub Actions](../../../.github/workflows/ci.yml) kiểm tra kiểu, chạy test, build API và export Expo. Sau kiểm tra trên main và khi có cấu hình phù hợp, CD triển khai API, kiểm tra sức khỏe và catalog rồi phát hành web. Xem [hướng dẫn vận hành](../../../deploy/README.md). Migration và import cần quy trình riêng. Không dùng trang web truy cập được để suy ra mọi bảng đã có dữ liệu.
