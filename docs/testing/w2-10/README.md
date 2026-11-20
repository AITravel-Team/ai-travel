---
status: draft
updated: 2026-11-20
task: W2-10
owner: M10
review_status: pending
---

# W2-10 — Hồ sơ QA & Usability

M10 phụ trách kịch bản kiểm thử, theo dõi lỗi, retest và QA Report theo [W2-10](../../planning/week-02-plan.md#backlog), căn cứ [D03/D04/D06/D08/D09–D13](../../product/decision-log.md).

## Đợt rà soát ngày 20/11

Nguồn: commit `01d66e89cf7eefef74c4e9c97f2a7ab40da5862d`, sau khi merge `main` vào nhánh M10.

| Tài liệu | Nội dung |
| --- | --- |
| [Báo cáo rà soát cập nhật](w2-10-review-2026-11-20.md) | Thay đổi từ main, bốn vấn đề cần làm rõ, kết quả kiểm tra môi trường và việc tiếp theo |
| [Test bổ sung cho Screen Contracts v0.3](w2-10-screen-contract-v03-tests.md) | Sáu case/15 biến thể, điều kiện chạy và dữ liệu cần bàn giao |
| [Bằng chứng nguồn và môi trường](evidence/2026-11-20/source-and-environment.json) | Lệnh, exit code, kết quả, trích đoạn có số dòng và hash nguồn |
| [Kết quả kiểm tra hồ sơ](evidence/2026-11-20/document-validation.json) | Đối chiếu mã case/biến thể, liên kết và phạm vi file; tách khỏi kết quả ứng dụng |

Danh mục hiện có **22 case/45 biến thể**: 16 case/30 biến thể ban đầu và 6 case/15 biến thể bổ sung. Tất cả đều **NOT RUN**. Hai case đề xuất CAND-REGION/CAND-STALE-CHECK vẫn nằm ngoài tổng này. CT-01–11 của M05 là kế hoạch component riêng, chưa cộng vào số case của M10.

Chưa có SC01–06 để chạy trên app. ADB vẫn lỗi trong môi trường thực thi Codex; cần kiểm tra lại ở terminal phát triển thông thường. Kết quả rà soát tài liệu và công cụ không thay cho kiểm thử ứng dụng.

## Tài liệu chuẩn bị ngày 19/11

- [Kế hoạch test ban đầu](w2-10-qa-usability.md): 16 case, quy tắc kết quả, mẫu execution/issue và retest.
- [Báo cáo chuẩn bị ban đầu](w2-10-qa-readiness-review.md): 30 biến thể, FX-01–15, ASK-01–10 và kịch bản usability.

Hai file ngày 19/11 giữ nguyên để đối chiếu lịch sử tại source `fe24f9b`. Khi nhận build mới, dùng chúng cùng phần bổ sung v0.3 và kiểm tra quyết định hiện hành trước khi chốt expected.
