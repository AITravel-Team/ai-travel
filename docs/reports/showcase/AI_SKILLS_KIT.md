# Bộ kỹ năng AI cho nhóm AI Travel

## Cách dùng có kiểm soát

Đọc [AGENTS.md](../../../AGENTS.md), chốt mục tiêu, commit và tệp được phép sửa. Chọn đúng một công việc cho mỗi lượt. Ghi đầu vào đã ẩn danh, kết quả, bước kiểm tra của người và đường dẫn bằng chứng. Không gửi khóa, phiên đăng nhập hay phản hồi khảo sát nhận diện được người tham gia.

| Công việc | Hướng dẫn | Bằng chứng và giới hạn |
|---|---|---|
| Phân tích sản phẩm | [PO-SKILLS](../../../PO-SKILLS.md) | So [Problem Statement](../../product/problem-statement.md) với INS-01–03. Đây là quy trình có thể dùng lại, chưa xác nhận công cụ tạo bản gốc. |
| Thiết kế | [Design skill stack](../../design/design-skill-stack.md) | Đối chiếu [Design System](../../design/design-system.md), nhãn, trạng thái và khả năng thao tác. Kiểm tra giao diện thật riêng. |
| Kiểm thử | [ai-travel-mobile-qa](../../../tests/qa/week4/qa-skill/README.md) | M10 mô tả cách phân biệt lỗi công cụ và lỗi ứng dụng. Đọc cùng [execution 001](../../../tests/qa/week4/executions/W4-20261216-001.md). |
| Ghi chú bản demo | [deliver-release-notes](../../../.agents/skills/deliver-release-notes/SKILL.md) | Đã dùng cho [ghi chú](RELEASE_NOTES.md). Người review đối chiếu PR #90 và giới hạn đầu vào. |
| Họp tổng kết | [iterate-retrospective](../../../.agents/skills/iterate-retrospective/SKILL.md) | Đã dùng để chuẩn bị [khung họp](RETRO.md). Chỉ nhóm tham dự mới xác nhận quyết định. |

## Ba prompt có thể dùng lại

**Khám phá** — “Đọc evidence-register và khảo sát. Trích ba trở ngại có mẫu số, chỉ ra phần có thể chồng lấp, đề xuất một phép thử cho từng trở ngại. Không tự điền dữ liệu thiếu.” Người kiểm tra đối chiếu từng INS và mẫu số.

**QA** — “Từ màn hình Planner và quy tắc đã duyệt, viết ca biên ngày, người, tổng tiền, trạng thái thiếu dữ liệu và hủy chỉnh sửa. Tách kỳ vọng khỏi thực thi. Gắn commit, môi trường và bằng chứng cho từng PASS.” Người kiểm tra chạy lại một ca đạt và một ca lỗi.

**Phát hành** — “Đối chiếu diff với bản demo, loại thay đổi đã revert, phân loại tính năng, sửa lỗi và giới hạn. Gắn từng tuyên bố với PR hoặc kết quả test.” Người duyệt kiểm tra mã thực tế và mở link demo.

## Cách ghi nhận lần dùng tiếp theo

Ghi ngày, mã nhiệm vụ, tên skill, tệp đầu vào, prompt rút gọn, đầu ra, điều người review sửa và liên kết xác minh. Phân biệt Gemini chạy trong sản phẩm với AI hỗ trợ nhóm phát triển.
