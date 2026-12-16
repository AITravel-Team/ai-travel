---
artifact: ai-evaluation-preparation
status: draft
owner: M10
issue: 44
---

# W4-10 — Chuẩn bị integration và pilot 12×3

**BLOCKED / execution NOT RUN.** File này là checklist nhận đầu vào, không phải manifest đã khóa, bộ 12 input chính thức hoặc kết quả evaluation.

Nguồn: [PRD evaluation](../../../../docs/product/prd.md), [AC-023–036](../../../../docs/product/acceptance-criteria.md#ac-023), [Scope](../../../../docs/product/week-03-mvp-scope.md), [Decision Queue](../../../../docs/product/decision-log.md#week3-decision-queue).

## Cần nhận trước chạy

| Đầu vào | Cần review / bằng chứng |
| --- | --- |
| 12 input và expected | Manifest ID/version, phạm vi case/constraints, người review; chưa chọn thay M08/M02 |
| Heldout allocation | M08/M10 thống nhất trước evaluation; chưa đánh dấu locked |
| Data | Version/source/quyền/freshness/required coverage, whitelist và independent expected |
| Model/prompt/validator | Version hoặc định danh có thể truy xuất; contract output/error/retry được review |
| API/runtime/quota | Backend hoạt động, cách chạy, quota phù hợp; không paid, không secret trong evidence |
| Rubric/metrics | M08/M10 đề xuất và M01 review phần cần quyết định; AC-036/threshold vẫn pending |
| Fault harness | Sai cấu trúc/ngoài whitelist/injection/hard/required unknown/late/retry; trigger được bàn giao |

## Trình tự khi đủ điều kiện

1. Xác nhận và lưu manifest/expected/heldout đã khóa trước lần evaluation đầu.
2. Chạy đúng 12 input × 3 attempt theo kế hoạch duyệt; ghi cả error/refusal/unknown và auto-retry để không chọn lọc kết quả tốt.
3. Đối chiếu độc lập output với whitelist/constraints/cost/opening/travel theo contract đã review; không dùng model tự chấm làm căn cứ duy nhất.
4. Giữ raw đã bỏ secret, ghi per-attempt kết quả và denominator; không suy quality threshold hoặc market success-rate từ sample.
5. Review cùng M08/M09; M01 quyết định nghiệm thu/gates. Chưa đủ expected thì NOT VERIFIED, chưa chạy thì NOT RUN.

## Mẫu bản ghi attempt

Attempt ID; input ID; manifest/dataset/model/prompt/contract/check version; build/time/environment; request intent; retry count; expected/source; output/validator result; actual/evidence; error/refusal/unknown; human review; kết quả và giới hạn.

Chưa điền attempt hoặc số liệu giả. G1–G8 và QR02/03 vẫn mở; không fallback mock để tính real-AI success.
