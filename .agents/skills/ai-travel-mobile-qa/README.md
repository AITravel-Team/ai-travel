# ai-travel-mobile-qa — mô tả

Skill kiểm thử app mobile cho AI Travel, dùng cho M10 (W4-10, Issue #44). Skill hướng dẫn agent (hoặc người) kiểm chứng một PR/commit, chạy lại case native trên Android, khám phá màn hình DS3 và ghi kết quả PASS/FAIL/BLOCKED/NOT RUN kèm bằng chứng tái lập.

## Vì sao chọn skill này

Đã tìm các repo skill về test (qaskills, qa-claude-skill, Test Master, react-native-testing, e2e-testing-mobile, superpowers TDD…). Chọn `dogfood` của Callstack vì:

- Chuyên QA app mobile iOS/Android trên thiết bị, đúng việc M10 đang làm (không phải unit test Jest hay web Playwright).
- Callstack là nguồn uy tín trong cộng đồng React Native; MIT.
- Quy trình rõ (initialize → orient → explore → document → wrap up), ghi lỗi theo kiểu repro-first, có taxonomy severity/category và mẫu báo cáo.

Phần không khớp là CLI `agent-device`. Bản này thay bằng harness Appium/adb đã có, nên không cần cài gì thêm.

## Có gì trong thư mục

| Tệp | Nội dung |
| --- | --- |
| `SKILL.md` | Quy trình 0–7 và luật dự án |
| `references/issue-taxonomy.md` | Severity/category upstream + trục nguyên nhân của dự án |
| `templates/execution-template.md` | Mẫu execution doc với bảng claim |
| `scripts/probe_labels.py` | Liệt kê nhãn accessibility (bước Orient) |
| `UPSTREAM/dogfood/` | Bản gốc, giữ nguyên để đối chiếu |
| `SOURCE.md`, `LICENSE` | Nguồn, commit, thay đổi, MIT |

## Điểm chính của bản AI Travel

1. **Cổng kiểm chứng:** không khẳng định PASS khi chưa chạy lệnh mới trên đúng commit và đọc exit code.
2. **Expected từ nguồn đã duyệt**, không sửa để PASS; AC incomplete giữ nguyên.
3. **Phân loại nguyên nhân** trước khi gọi là lỗi: app finding, harness, environment, dependency, dây chuyền.
4. **Không xoá dữ liệu thiết bị**, khôi phục Wi-Fi/reverse/font, khôi phục file Expo tự sửa.
5. **Chỉ sửa trong allowlist M10**, không sửa source app.
6. **Evidence chọn lọc** khi đưa vào PR.

## Cách dùng

Claude Code không tự nạp skill trong `.agents/skills/`. Khi giao việc, yêu cầu "làm theo `.agents/skills/ai-travel-mobile-qa/SKILL.md`"; agent đọc file rồi làm theo các bước. Nếu muốn gọi bằng `/ai-travel-mobile-qa`, cần sao chép sang `.claude/skills/` (chưa làm).

## Giới hạn

- Đưa vào repo qua PR #64; chờ M01 đồng ý vì Issue #44 không cho cài thêm skill. Hướng dẫn đầy đủ và ví dụ áp dụng: [docs/testing/week4/qa-skill](../../../docs/testing/week4/qa-skill/README.md).
- Mới hỗ trợ Android emulator với Expo Go; cold-start offline cần APK; iOS chưa có môi trường.
- Cây accessibility và ảnh không chứng minh TalkBack, contrast hay vùng chạm thật.
