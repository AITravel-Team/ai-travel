<!-- ai-travel-week2:W2-10 -->
## Giao nhiệm vụ chính thức — M01, 21/11/2026

**Owner:** @diphuong103  
**Reviewer chính:** @B1t-Phun (review PR khi được mở; GitHub Issues không có trường reviewer riêng).  
**Trạng thái:** READY cho phần độc lập; phần phụ thuộc chưa đủ ghi BLOCKED dưới đây.  
**Ưu tiên tích hợp:** 6 (0 = điều phối; được làm song song phần độc lập).  
**Quyền triển khai:** M01 đã cấp trong thông điệp giao Week 2; đúng phạm vi/allowlist/AC Issue này, không cần xin M09 phê duyệt lại việc giao task. READY không có nghĩa owner đã bắt đầu làm hoặc tính năng đã hoàn thành.

Chuẩn bị/cập nhật test cases, expected, môi trường và bằng chứng ngay. Runtime execution BLOCKED cho tới khi nhận build/fixture tương ứng; test cuốn chiếu khi có build, không chờ đủ cả tuần.

## Dependency và baseline

- Shared baseline: [PR #11](https://github.com/AITravel-Team/ai-travel/pull/11) đã merge, main commit `281632c0e8c8761fba6146c3ca3460734340f2b3`. Trước code phải cập nhật nhánh làm việc chứa baseline này.
- Dependency tích hợp (không phải vòng chờ toàn bộ nhau): [W2-02](https://github.com/AITravel-Team/ai-travel/issues/13); [W2-05](https://github.com/AITravel-Team/ai-travel/issues/16); [W2-06](https://github.com/AITravel-Team/ai-travel/issues/17); [W2-07](https://github.com/AITravel-Team/ai-travel/issues/18); [W2-07-GATE](https://github.com/AITravel-Team/ai-travel/issues/19); [W2-09](https://github.com/AITravel-Team/ai-travel/issues/21)
- Nguồn chính: [Week 2 Plan](https://github.com/AITravel-Team/ai-travel/blob/main/docs/planning/week-02-plan.md), [Decision Log](https://github.com/AITravel-Team/ai-travel/blob/main/docs/product/decision-log.md#po-2026-11-21-01), [Contracts](https://github.com/AITravel-Team/ai-travel/blob/main/docs/design/design-system.md), [Agent Guide](https://github.com/AITravel-Team/ai-travel/blob/main/docs/planning/agent-guide.md).

## Mục tiêu, phạm vi, allowlist và acceptance criteria


- Owner: M10 (@diphuong103).
- Nguồn: D02/D04/D06/D07/D09–D13; PO-2026-11-21-01.
- File allowlist: docs/testing/w2-10/**. Nếu test source mới cần code allowlist/lệnh riêng; không sửa source app hoặc evidence cũ để hợp thức PASS.
- Acceptance criteria:
  - Expected theo PO mới; baseline/commit/device/fixture/steps/actual/evidence rõ; NOT RUN giữ khi chưa chạy.
  - Kiểm tra input, generation late/error/unknown, sửa nhiều mục và W2-07-GATE, current không đổi trước confirm.
  - Kiểm tra save mới/cập nhật, reopen sau đóng/mở app và không mạng với data0.2; dữ liệu0.1 báo không tương thích, không bị xóa/ghi đè.
  - Kiểm tra busy chống bấm lặp, nhãn lỗi ngoài màu, text scaling trên mobile; log bug/owner/fix/retest.
  - Demo xuyên suốt và danh sách lỗi còn lại; M01 quyết định nghiệm thu, không tự tuyên bố production-ready.
- Reviewer: M09 (repro/environment); M01 nghiệm thu, M08 review copy/mock.

## Quy tắc thực thi và bàn giao

- Làm trên nhánh riêng, tạo PR riêng liên kết Issue. Reviewer ghi ở trên được request khi mở PR; không tự merge. Không claim In Progress khi chưa có xác nhận owner.
- Chỉ sửa trong allowlist. Shared file chỉ một owner tích hợp một lượt; M05 chỉ components, M04 theme, M09 shared types/state/routes/storage. W2-07-GATE sở hữu reducer/gate, W2-07 UI không sửa chồng.
- Contract/dependency thiếu chỉ block phần ảnh hưởng; báo blocker trong Issue, tiếp tục phần độc lập. M09 phối hợp kỹ thuật, không phải cổng duyệt lại quyền code đã được M01 cấp.
- Không tự đổi schema, quyết định sản phẩm, soft taxonomy, thêm dependency chưa duyệt, backend/AI thật/MySQL hoặc migration 0.1→0.2.
- Dữ liệu 0.1 không migrate/xóa/ghi đè, không tuyên bố đọc được; SC-06 phải thông báo lỗi không tương thích. Save/Reopen nghiệm thu trên data0.2.
- Bàn giao tới khi tích hợp và sửa lỗi thuộc phần mình: commit/build/fixture, lệnh kiểm tra, actual/evidence và phần NOT RUN. Không tính DONE chỉ vì có code rời, ảnh hoặc PR chưa tích hợp.
- Demo mốc 1: Input → Mock Generation → Timeline; mốc 2: Draft/Review/Confirm; mốc 3: Save/Reopen mobile/offline và QA. Owner xác nhận thời gian khả dụng/mốc bàn giao trong Issue, không tự gán deadline thay thành viên.
