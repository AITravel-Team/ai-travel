# Railway · AI Travel demo

Dùng repo private, root / cho mọi service, Node 24, pnpm theo packageManager. Railway đã ngừng nhận đường dẫn TOML mới. Dùng các giá trị buildCommand, startCommand, healthcheck và restart trong TOML làm tham chiếu khi cấu hình Service Settings. Kiểm tra gói và hạn mức trước khi tạo tài nguyên. Không đưa .env, bản dump local hoặc tài khoản người dùng lên Git. Dùng dữ liệu kiểm thử cho demo.

## 1. MySQL

Tạo MySQL 8.4 riêng với volume bền vững, chỉ kết nối qua mạng nội bộ cổng 3306. Kiểm tra backup và khả năng khôi phục trước khi có dữ liệu thật. Không dùng database cũ. Tạo mật khẩu runtime riêng gồm 32–128 ký tự ngẫu nhiên thuộc A-Z, a-z, 0-9, dấu gạch ngang hoặc gạch dưới. Đặt biến bằng giao diện Railway. Không ghi giá trị vào repo hoặc log.

## 2. Khởi tạo một lần

Tạo service tạm riêng, không có domain, tắt tự deploy, dùng các lệnh build và start ghi trong /deploy/bootstrap.toml tại commit đã review. Cần giữ devDependencies (tsx) cho job này. DATABASE_HOST là DNS nội bộ của MySQL, DATABASE_NAME=ai_travel_demo, DATABASE_PASSWORD tham chiếu mật khẩu quản trị MySQL. RUNTIME_PASSWORD là mật khẩu riêng đã tạo. CONFIRM_DEMO_PROJECT và CONFIRM_DEMO_ENVIRONMENT là ID dự án và môi trường đích mà người vận hành đã kiểm tra độc lập.

Chạy một lần. Chương trình dừng nếu schema đã tồn tại. Kiểm tra ba migration, 71 hướng dẫn, 186 tiện ích, checksum và tài khoản runtime. Nếu lỗi, dừng và kiểm tra trạng thái từng bước, không xóa hoặc tự ghi đè schema. Gỡ service tạm và các biến quản trị của job khi hoàn tất. Không dùng job này làm pre-deploy.

Cả job và API đều cần DATABASE_SSL_CA_BASE64 là base64 của chứng chỉ CA công khai dạng PEM lấy qua kênh quản trị Railway, tuyệt đối không dùng khóa riêng. RUNTIME_PASSWORD của job tham chiếu DATABASE_PASSWORD của API. Không lưu các giá trị bí mật trong Git. Kiểm tra job kết thúc với Bootstrap finished trước khi gỡ job.

## 3. Railway API, Vercel Web

- Đặt build và start theo deploy/api.toml tại root. PORT=3000, domain HTTPS trỏ đúng cổng. DATABASE_HOST là DNS nội bộ MySQL, DATABASE_PORT=3306, DATABASE_NAME=ai_travel_demo, DATABASE_USER=ai_travel_runtime. CORS_ORIGINS là origin HTTPS của web, không có dấu / cuối. Chỉ bật Gemini khi xác nhận tài khoản, hạn mức, cấu hình AI_* và CHAT_* riêng trên API.
- Với frontend, đặt EXPO_PUBLIC_API_URL là origin HTTPS API không có / cuối hoặc /v1. Chạy node deploy/export-web.cjs tại root sau pnpm install --frozen-lockfile. Chép riêng apps/mobile/dist sang thư mục sạch ngoài Git, chạy vercel deploy --prod bằng tài khoản được duyệt. Không tải repo, .env, bản sao database hoặc thông tin đăng nhập lên Vercel. Không cần chạy web trên Railway.
- Kiểm tra /health, /v1/catalog, /v1/content/utilities, tải trực tiếp /trip-input, đăng ký, phiên sau restart, đăng xuất, Planner và Map. Sau khi tích hợp vào main, workflow AI Travel CI kiểm tra hai Actions Secrets RAILWAY_TOKEN (project token đúng environment production) và VERCEL_TOKEN (chỉ dự án web). Thiếu secret sẽ báo cảnh báo và bỏ qua deploy. Sau khi thêm, chạy Actions → AI Travel CI → Run workflow trên main. Mỗi push tiếp theo vào main phải qua CI trước khi cập nhật API, kiểm tra health và catalog, rồi xuất bản web và kiểm tra CORS. Không cấp token deploy cho PR. Khi có lỗi, khôi phục bản ứng dụng tương thích với schema. Không chạy bootstrap trong các lần deploy mới.
