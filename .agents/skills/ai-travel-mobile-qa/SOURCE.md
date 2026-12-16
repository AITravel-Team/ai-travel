# Nguồn và thay đổi

## Upstream

- Skill: `dogfood` (mobile exploratory QA), tác giả gốc `callstackincubator/agent-device`.
- Lấy từ bản vendor trong `callstackincubator/agent-skills`, đường dẫn `plugins/vendored/.agents/skills/dogfood`, commit `59e9d17446a248b21d86f078fcd0bd2d36db1ca4`. `skills-lock.json` ghi hash `47e0ea18e07bbe14fc7547b3f79f9f4f1bd895e6d7cbb514055076d78c6ba9d0`.
- License: MIT (Callstack Incubator, 2026), sao chép tại [LICENSE](LICENSE).
- Bản gốc giữ nguyên từng byte trong [UPSTREAM/dogfood](UPSTREAM/dogfood/). SHA-256 `SKILL.md`: `636114643b4ff178cb7409b698ff750f151d673886d23d76621083a6a540ebc0`.
- Cổng kiểm chứng lấy ý từ `.agents/skills/verification-before-completion` (obra/superpowers, MIT), không sao chép file đó.
- Tải về: 16/12/2026, clone shallow vào thư mục tạm, chỉ đọc; không chạy script nào của upstream.

## Thay đổi so với upstream

| Upstream | Bản AI Travel | Lý do |
| --- | --- | --- |
| CLI `agent-device` (`allowed-tools`) | Appium 4.0.2/UiAutomator2 + adb + harness `tests/e2e/android-api37` | Issue #44 không cho cài thêm tool; harness đã được duyệt cho M10 |
| Output `./dogfood-output/` | `docs/testing/week4/evidence/<Execution ID>/` + execution doc | Cấu trúc evidence hiện có của dự án |
| Khám phá toàn app, mục tiêu 5–10 issue | Bắt đầu từ danh sách claim/case của Issue; khám phá có mục tiêu | Expected phải truy vết AC/D/PO |
| Severity + category | Giữ nguyên; thêm trục nguyên nhân (app/harness/environment/dependency/dây chuyền) và PASS/FAIL/BLOCKED/NOT RUN | Quy tắc bốn trục và trạng thái của dự án |
| "Never read source code" | Quan sát runtime trước; đọc source chỉ để triage, ghi là giả thuyết | QA M10 cần chỉ owner đúng chỗ, vẫn không suy defect từ code |
| Đăng nhập/OTP | Bỏ | App guest/local, không có auth |
| Video repro | Ảnh + XML trước/sau | Harness hiện chụp ảnh/XML; không thêm công cụ quay |
| — | Thêm cổng kiểm chứng, luật dữ liệu thiết bị, khôi phục trạng thái, quy tắc evidence cho PR | Bài học W4-20261203-* và W4-20261216-001 |
| — | Thêm `scripts/probe_labels.py` | Bước Orient, đã dùng ở W4-20261216-001 |

## Trạng thái

Đưa vào repo qua PR #64 theo yêu cầu của M10 ngày 16/12/2026; **chờ M01 đồng ý** vì Issue #44 mục 10 ghi "không… cài thêm skill". Skill không có hook, không tự chạy. Hướng dẫn và ví dụ áp dụng: [docs/testing/week4/qa-skill](../../../docs/testing/week4/qa-skill/README.md).
