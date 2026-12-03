# Mẫu ghi kiểm thử

Hiện có [mẫu execution](execution.md), gồm thời gian, case/AC/FR/US, commit/build, môi trường, fixture, bước chạy, expected, actual, evidence và kết quả.

Các ô trong mẫu được để trống hoặc ghi “Chưa chạy” để điền khi thực hiện. Kết quả đã chạy nằm trong [executions](../executions/README.md), không điền ngược vào mẫu.

Khi chạy lượt mới, tạo bản ghi với ID chưa dùng trong `executions/` và lưu ảnh/log dưới `evidence/<execution-id>/`. Chỉ ghi PASS sau khi kiểm tra thành công; phần chưa chạy giữ NOT RUN, dependency thiếu ghi rõ điều kiện mở chặn.
