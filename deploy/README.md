# Railway · AI Travel demo

Dùng repo private, root / cho mọi service, Node 24, pnpm theo packageManager. Chọn file cấu hình riêng trong Settings → Config file path. Kiểm tra gói và hạn mức trước khi tạo tài nguyên. Không đưa .env, bản dump local hoặc tài khoản người dùng lên Git. Dùng dữ liệu kiểm thử cho demo.

## 1. MySQL

Tạo MySQL 8.4 riêng với volume bền vững, chỉ kết nối qua mạng nội bộ cổng 3306. Kiểm tra backup và khả năng khôi phục trước khi có dữ liệu thật. Không dùng database cũ. Tạo mật khẩu runtime riêng gồm 32–128 ký tự ngẫu nhiên thuộc A-Z, a-z, 0-9, dấu gạch ngang hoặc gạch dưới. Đặt biến bằng giao diện Railway. Không ghi giá trị vào repo hoặc log.

## 2. Khởi tạo một lần

Tạo service tạm riêng, không có domain, tắt tự deploy, dùng /deploy/bootstrap.toml tại commit đã review. Cần giữ devDependencies (tsx) cho job này. DATABASE_HOST là DNS nội bộ của MySQL, DATABASE_NAME=ai_travel_demo, DATABASE_PASSWORD tham chiếu mật khẩu quản trị MySQL. RUNTIME_PASSWORD là mật khẩu riêng đã tạo. CONFIRM_DEMO_PROJECT và CONFIRM_DEMO_ENVIRONMENT là ID dự án và môi trường đích mà người vận hành đã kiểm tra độc lập.

Chạy một lần. Chương trình dừng nếu schema đã tồn tại. Kiểm tra ba migration, 71 hướng dẫn, 186 tiện ích, checksum và tài khoản runtime. Nếu lỗi, dừng và kiểm tra trạng thái từng bước, không xóa hoặc tự ghi đè schema. Gỡ service tạm và các biến quản trị của job khi hoàn tất. Không dùng job này làm pre-deploy.

## 3. API và web

- Tạo hai service từ repo, lấy hai domain HTTPS trước khi build. Root /, nhánh main sau khi PR được duyệt, bật Wait for CI cho cả hai. Không deploy code PR chưa duyệt với secret.
- API dùng /deploy/api.toml. DATABASE_HOST là DNS nội bộ MySQL, DATABASE_PORT=3306, DATABASE_NAME=ai_travel_demo, DATABASE_USER=ai_travel_runtime và DATABASE_PASSWORD là mật khẩu runtime. CORS_ORIGINS là origin HTTPS của web, không có dấu / cuối. Railway cấp PORT. API kiểm tra DB trước khi listen. Chỉ bật AI sau khi cấu hình nhóm AI_* và CHAT_* theo apps/api/.env.example, xác nhận quota và tài khoản Gemini. Chỉ đặt AI_API_KEY trong API. Giới hạn tần suất và quota cần được kiểm tra trước demo công khai.
- Web dùng /deploy/web.toml. EXPO_PUBLIC_API_URL là origin HTTPS của API, không có /v1 hoặc dấu / cuối. Build lại khi đổi URL. Không đưa secret vào biến EXPO_PUBLIC_*.
- Smoke test /health, /v1/catalog, /v1/content/utilities, tải lại /trip-input, đăng ký, khôi phục phiên sau restart, đăng xuất, Planner, Chat và Map. Xác nhận kết quả thực tế trước khi báo phát hành.
- Khi lỗi, rollback phiên bản app đã hoạt động tương thích schema. Thay đổi schema cần quy trình riêng và backup. Không dùng bản sao local chứa tài khoản làm seed.
