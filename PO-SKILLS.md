# PO và Mobile UI UX skills

Mở gốc repository làm dự án trong Codex. Các skill hiện có nằm ở .agents/skills và được giữ nguyên trong lần thiết lập monorepo.

| Bộ | Số skill | Phiên bản | Commit nguồn |
| --- | --- | --- | --- |
| product-on-purpose/pm-skills | 68 | 2.35.1 | 3456e5e309f38ac2a66943f20d4aaf8031268dfb |
| noumanzindani/mobile-app-uiux-pro-max-skill | 1 | 0.4.0 | 9501388411dca7439cd2a7a066a6cf41b39808d1 |

Nguồn: https://github.com/product-on-purpose/pm-skills và https://github.com/noumanzindani/mobile-app-uiux-pro-max-skill. License và tài nguyên đi kèm vẫn giữ tại vị trí cũ.

Đọc docs/README.md và docs/research/README.md trước tác vụ sản phẩm; đọc yêu cầu được duyệt trước tác vụ thiết kế hoặc triển khai. Skill cung cấp phương pháp; nghiên cứu chứa bối cảnh dự án. Không chép toàn bộ nghiên cứu vào SKILL.md.

Ví dụ gọi: `$define-problem-statement`, `$deliver-prd`, `$deliver-user-stories`, `$deliver-acceptance-criteria`, `$utility-pm-critic`, `$mobile-uiux-pro-max`. Chỉ chọn skill phù hợp, không chạy tất cả 69 skill cho mọi nhiệm vụ.

Trong tài nguyên PM, đường dẫn agents/, _workflows/, docs/, site/, scripts/ và library/ tính từ .agents/. Trong skill mobile, đường dẫn tương đối tính từ .agents/skills/mobile-uiux-pro-max/. Đường dẫn tài liệu dự án tính từ gốc repo.

Agent và slash command của thư viện PM là tài nguyên tham chiếu; Codex dùng các dispatch skill tương ứng khi cần. Việc có file hooks không đồng nghĩa hooks đã được kích hoạt. Không chạy updater PM nguyên trạng vào gốc monorepo: bản cài đã ghim có cấu trúc riêng; cần xem diff và giữ các skill khác khi nâng cấp.

Validator mobile cần Python 3.9 trở lên. Môi trường Codex đã tìm thấy Python đi kèm runtime, dù lệnh python mặc định chưa khả dụng. Tìm runtime hiện hành, không hardcode đường dẫn máy này vào lệnh chung cho cả nhóm.

```sh
python .agents/skills/mobile-uiux-pro-max/quality-checks/validators/run_all.py apps/mobile
```

Chỉ chạy khi có mã mobile. Hiện chưa có mã để audit; không báo PASS cho ứng dụng dựa trên một thư mục rỗng. Các validator là kiểm tra tĩnh có giới hạn, không thay thế kiểm tra giao diện và accessibility trên thiết bị.
