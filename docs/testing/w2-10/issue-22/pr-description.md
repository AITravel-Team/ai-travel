Chuẩn bị QA cuốn chiếu W2-10 theo baseline `281632c0e8c8761fba6146c3ca3460734340f2b3` và PO ngày 20–21/11. Hồ sơ nằm trong `docs/testing/w2-10/issue-22/`.

- Matrix 40 case/99 biến thể, giữ mapping 22 case/45 biến thể cũ và tách expected approved/pending.
- Rà lại bốn SPEC; bổ sung phiếu nhận build/fixture, sổ issue/retest, kịch bản usability và ba mốc demo.
- Lưu execution/raw evidence; giữ nguyên tài liệu và bằng chứng lịch sử.

Kiểm tra đã có: execution002 chạy test storage bằng Node đạt 12/12 với memory Map, giữ warning. Execution003 chạy validator source, exit 1 với 3 error/23 warning/9 suggestion; cần review phạm vi lint ở token primitives và state scan trên shell. Kết quả rà soát hồ sơ trước push nằm trong execution005.

Android vẫn NOT RUN cho toàn bộ 40 case/99 biến thể: UI SC-01–06 còn placeholder, chưa nhận build/fixture ứng dụng. ADB lỗi quyền .android trong phiên Codex; môi trường thiết bị chưa được xác minh. Cài dependency là bước chuẩn bị trên máy QA, không dùng việc thiếu thư viện để kết luận source chưa hoàn thiện.

Chưa có demo tích hợp, phiên usability hoặc retest app; chưa đề nghị nghiệm thu toàn bộ W2-10. Các yêu cầu M02/M09 đang lưu nháp, chưa gửi.

Nhờ @B1t-Phun review hồ sơ; M09 review repro/environment, M08 review copy/mock.

Refs #22
