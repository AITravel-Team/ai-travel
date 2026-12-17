---
artifact: demo-readiness
status: draft
owner: M10
issue: 44
---

# W4-10 — Demo readiness

Đã chạy các đoạn frontend mock trên cùng baseline/runtime Android API 37 trong [W4-20261203-002](../executions/W4-20261203-002.md), [W4-20261203-004](../executions/W4-20261203-004.md) và keyboard triage giới hạn ở [W4-20261203-005](../executions/W4-20261203-005.md). Đây chưa phải demo tích hợp Week4 đủ API/AI/DS3/cold-start offline. W4-004 có Node 87/87 và typecheck PASS; chưa chạy lại. 44 variant groups native vẫn 41 PASS/1 FAIL/2 NOT RUN; keyboard finding chưa phân định xong.

| Mốc | Điều kiện / kiểm tra cần chạy | Hiện tại |
| --- | --- | --- |
| Input → Generation → Timeline/cost | Build/runtime, dữ liệu và expected; input hợp lệ, busy/error/unknown/late; output/coverage đúng môi trường | Đã chạy happy mock, input/budget và error/unknown UI; busy/cancel/late chưa đầy đủ. VI-1 real AI/coverage cần M08/M09/M02 |
| Draft → Check → Review → Confirm/Discard | Seed current, data/check đúng revision, nhiều thay đổi, current trước/sau; ack mới có contract/build tương ứng | Đã chạy UI nhiều thay đổi, no-soft confirm, hard/stale block và discard. Chưa chứng minh full VI-2/explicit ack mới |
| Save/Reopen mobile/offline | ID/new/update, lỗi đọc/ghi, process restart/offline snapshot 0.2, raw legacy 0.1 giữ nguyên | Đã quan sát manual save/update nội dung và warm reopen; raw ID/schema, read/write fault, legacy và cold-start offline vẫn NOT RUN |

## Checklist từng lần demo

W4-20261203-004 chạy warm-open record QA khi Wi-Fi tắt và Metro reverse gỡ; nội dung mở được trong process Expo Go đang chạy. Không kiểm process cold-start, raw ID/schema hoặc write fault. W4-005 không giải quyết keyboard assertion: hai retest FAIL ở điểm harness/render và một NOT RUN do Appium không ẩn được Gboard tại precondition. Busy không bắt được trong cửa sổ 700ms; TalkBack focus không chuyển tới target; các điểm đó chưa sẵn sàng để demo.

- Ghi cùng commit/build, device/runtime, fixture/dataset/contract versions và execution ID.
- Chọn case đủ expected; thông báo rõ mock/real AI, legacy/DS3 và phần thiếu.
- Ghi actual cùng screenshot/video chọn lọc, lỗi còn mở và giới hạn của mỗi bước.
- Nếu đổi build, ghi lượt mới; không gộp log từ nhiều build thành demo xuyên suốt đã thành công.
- VI-3/VI-4 theo Should/Could đã chọn và dependency riêng; chưa chọn không tự triển khai để có demo.
- M09 kiểm repro/environment, M08 review phần AI/copy phù hợp, M01 quyết định nghiệm thu.

Chín AC incomplete, QR02/03/G1–G8 và DS3-P01 tiếp tục mở. Không tuyên bố production-ready từ tài liệu hoặc từ suite Node.
