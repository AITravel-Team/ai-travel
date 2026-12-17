---
artifact: edge-cases
status: draft
owner: M10
issue: 44
---

# W4-10 — Biên, lỗi và phục hồi cần kiểm tra

## Feature Overview

Phạm vi là guest/local/offline, Đà Nẵng–Hội An 1–3 ngày và các nhánh Week4 đủ dependency. Nguồn expected: [AC](../../../../docs/product/acceptance-criteria.md), [PO](../../../../docs/product/decision-log.md#po-2026-12-02-01), [case chạy](test-cases.md), [matrix](../traceability/ac-traceability-matrix.md). Bảng này không định nghĩa thêm policy, enum, threshold hoặc API.

Ưu tiên P1/P2 bên dưới là đề xuất thứ tự kiểm tra theo tác động mất/ghi nhầm dữ liệu hoặc chặn luồng chính; chưa phải priority owner đã xác nhận. N/A chỉ dùng khi có lý do scope được xác nhận; dependency thiếu giữ BLOCKED.

## Edge Case Categories

### Input Validation

| Scenario | Expected có nguồn | Ưu tiên đề xuất | Case |
| --- | --- | --- | --- |
| Bỏ lần lượt năm trường required; nhập amount thập phân/không phải số | Không tạo request; lỗi chữ đúng trường, giữ dữ liệu còn lại | P1 | TC-W4-013/014 |
| Optional trống, không mode/anchor | Không tự gán lựa chọn hoặc ETA ngầm | P1 | TC-W4-016/105/107 |
| Days 0/1/3/4, people 0/1/10/11 | Nhận/chặn theo biên approved trong AC-015 | P1 | TC-W4-015 |
| Ngày quá khứ hoặc literal E2E đã hết hạn | Regression policy ngày điểm đến; script phải có input phù hợp; không sửa app để nhận ngày sai | P1 | TC-W4-014; harness ngày |
| Title rỗng/dài hoặc đổi people sau nhập/người | Expected chi tiết chưa chốt; không tự truncate/recompute | P2 | TC-W4-022/089, BLOCKED |

### Boundary Conditions

| Scenario | Expected có nguồn | Ưu tiên đề xuất | Case |
| --- | --- | --- | --- |
| Chia tổng 1.000.000 VND cho 3; đổi basis lặp | Tổng nhóm giữ nguyên; nhãn xấp xỉ, không tính ngược từ số hiển thị | P1 | TC-W4-019/020/021 |
| Budget đủ required: high=budget; low>budget; low=budget<high | Trong dự toán; vượt theo soft policy; có nguy cơ vượt tương ứng | P1 | TC-W4-039/040/041 |
| Giá known-zero, unknown required, N/A | Không nhập nhằng; N/A có lý do và không né required check | P1 | TC-W4-042 |
| start=end; giờ sai; hai hoạt động overlap | Hard, không Confirm, current giữ nguyên | P1 | TC-W4-063 |
| Opening endpoint, date exceptions, travel buffer/boundary | Chờ expected đúng nhánh; không chọn inclusive/exclusive/ETA/severity | P1 | TC-W4-018/065/109, BLOCKED |

### Error States

| Scenario | Expected có nguồn | Ưu tiên đề xuất | Case |
| --- | --- | --- | --- |
| Generation error và generation unknown | Hai trạng thái riêng; giữ input/current; không giả success | P1 | TC-W4-031/032 |
| Catalog/search lỗi, no-results | Phân biệt lỗi với rỗng; giữ query/filter; có recovery theo contract | P2 | TC-W4-003/005/006 |
| Write/read failure; retry update record đã mở | Giữ dữ liệu/raw cũ; retry đúng ID, không nhân record | P1 | TC-W4-078/079/086 |
| JSON hỏng hoặc schema 0.1 | Báo không tương thích/lỗi; không migrate/xóa/ghi đè | P1 | TC-W4-081 |
| Mixed record hợp lệ/lỗi | Giữ raw; disposition danh sách/recovery chờ review | P1 | TC-W4-083, BLOCKED |

### Concurrency

| Scenario | Expected có nguồn | Ưu tiên đề xuất | Case |
| --- | --- | --- | --- |
| Double generation/Confirm/Save khi busy | Không nhân intent/apply hoặc tạo record trùng | P1 | TC-W4-029/070/077/082 |
| Response generation/check cũ, đổi revision hoặc bỏ draft | Không điều hướng/áp dụng nhầm/hồi sinh draft | P1 | TC-W4-033/058/064/073 |
| Save đang chờ ghi, read và save tiếp đã vào queue | Không đọc bản ghi chưa hoàn tất hoặc làm mất record; Node kiểm memory adapter riêng | P1 | TC-W4-077/079/082, regression subset |
| Một write thất bại, write tiếp đã được xếp hàng | Record cũ không bị hỏng; queue tiếp tục cho intent tiếp theo | P1 | TC-W4-078/082, regression subset |

### Integration Failures

| Scenario | Expected có nguồn | Ưu tiên đề xuất | Case |
| --- | --- | --- | --- |
| Model output sai cấu trúc/ngoài whitelist/prompt injection trong source | Independent validator chặn, không publish sai hoặc overwrite current | P1 | TC-W4-023–028 |
| Required opening/travel/cost không đủ | Unknown/coverage đúng; không full-feasibility claim hoặc dùng ack bypass | P1 | TC-W4-026/042/062/107 |
| Ack sai proposal/check/revision; data đổi sau review | Ack vô hiệu, guard chặn boundary; current/record giữ nguyên | P1 | TC-W4-049–054/067/068 |
| Provider retryable, quota hoặc unavailable | Tối đa một auto-retry theo policy; không paid/silent mock; error mapping chờ contract | P1 | TC-W4-030 |
| Native offline cold-start | Đọc snapshot 0.2 đã lưu; không phát sinh AI offline | P1 | TC-W4-084–086 |
| External map không có handler | Giữ lịch và báo lỗi; Could chỉ chạy khi được chọn | P2 | TC-W4-095–097 |

## Error Messages

Expected ở mức hành vi; copy nguyên văn phải lấy từ build/contract đã review. Không đặt thông báo mới làm tiêu chí nghiệm thu.

| Trạng thái | Người dùng cần nhận biết | Hành động / dữ liệu |
| --- | --- | --- |
| Required sai | Đúng trường lỗi bằng chữ, không chỉ màu | Sửa trường; giữ các input khác |
| Generation error | Tạo lịch chưa thành công | Retry thủ công/quay form theo contract; giữ input/current |
| Generation unknown | Chưa xác định kết quả, không success giả | Recovery riêng theo contract; không mặc định giống error |
| Check hard/error/unknown/stale | Chưa đủ điều kiện Confirm | Sửa/kiểm lại; current không đổi |
| Read/write/legacy | Đọc/lưu chưa thành công hoặc không tương thích | Giữ raw, retry an toàn; không clear/migrate |

## Recovery Paths

**Generation:** ghi input/current trước và sau; dùng đúng đường recovery đang được bàn giao. Không tự suy timeout, cancel hoặc recovery unknown chưa chốt.

**Draft/ack:** giữ draft khi Sửa tiếp; data/check đổi phải review lại; bỏ draft sau xác nhận thì response cũ không được hồi sinh. Không dùng Save-as-ack.

**Storage:** với write failure, chụp raw bytes, ID và current trước/sau rồi retry cùng intent; với legacy/mixed, giữ dữ liệu gốc. Không tự triển khai partial-list recovery của AC-083.

**Offline:** giữ snapshot đã lưu; reconnect không tự cho AI ghi đè. Native process restart và web reload phải được ghi thành hai loại bằng chứng khác nhau.

## Test Scenarios

**Must Test (P1):** required/budget invariants; hard/stale guard; current trước Confirm; double intent; record-ID/preservation; provider whitelist/required checks; native offline khi đủ đầu vào.

**Should Test (P2):** no-results/reset, Help/copy, Should/ Could được chọn và các nhánh hỗ trợ.

Nhánh chưa đủ dependency được liệt kê ở [issues](../issues/issues-and-retest-log.md#blocked-dependencies). Chưa đánh dấu case ở đây đã chạy; execution mới là nơi ghi actual/evidence/result.
