---
status: draft
updated: 2026-11-21
task: W2-10 / Issue #22
---

# Demo readiness — W2-10 / #22

Nguồn [bản chụp issue10](evidence/I22-20261121-001/issue-22-source.md), D02/D04/D06/D07/D09–D13 và [PO21](../../../product/decision-log.md#po-2026-11-21-01). Baseline source: 281632c0e8c8761fba6146c3ca3460734340f2b3. Hiện chỉ chuẩn bị kịch bản; **chưa chạy demo thực tế**.

| Mốc | Tình trạng | Đã có | Thiếu để chạy |
| --- | --- | --- | --- |
| 1. Input → Mock Generation → Timeline | BLOCKED / chưa sẵn sàng | Matrix/expected input, budget, error/late; types | UI SC-01/02/03, build/runtime, fixture và trigger |
| 2. Draft → Review → Confirm | BLOCKED / chưa sẵn sàng | Policy name/identity/revision/gate, diff/confirm cases | UI W2-07 + gate #19 tích hợp, fixture/snapshots |
| 3. Save/Reopen mobile/offline | BLOCKED / chưa sẵn sàng | Schema0.2/core và Node 12/12 | UI/native storage/runtime; data 0.2/0.1, ID/bytes và trigger/reset |

## Gate chung trước mỗi mốc

- [ ] Ghi full commit/build ID, runtime/device/AVD và Android/API, fixture ID/version/schemaVersion, input/expected và source.
- [ ] Xác nhận phạm vi màn hình bàn giao, cách vào nhánh/reset và quan sát dữ liệu; không dùng placeholder.
- [ ] M09 đã có thông tin để review repro/environment, M08 có copy/mock để review; ghi xác nhận thật nếu nhận được.
- [ ] Ghi execution/evidence cho lượt tích hợp đang demo; issue còn mở và phần không demo phải hiện rõ.
- [ ] M01 quyết định nghiệm thu sau khi xem evidence; không đánh dấu đạt vì checklist được soạn.

## Mốc 1 — thao tác dự kiến

1. Dùng fixture hợp lệ trong Đà Nẵng–Hội An, năm trường bắt buộc; kiểm coverage và cơ sở ngân sách.
2. Tạo mock và mở Timeline; so inputSnapshot/số ngày/nhãn mock.
3. Trình bày nhánh error và Back giữ form, late result không tự điều hướng bằng trigger đã bàn giao; unknown recovery chỉ khi expected đã duyệt.
4. Kiểm bấm lặp khi busy ở phần bàn giao; lưu video và log action.

Case chính: 01.1/01.5, 04.1, S01/S04, QA22-004/005/010/012. Boundary input chạy trong QA theo matrix, không cần nhét mọi biến thể vào demo. Chưa có execution thực tế cho mốc1.

## Mốc 2 — thao tác dự kiến

1. Lưu snapshot current/POI; sửa giờ và tên ít nhất hai hoạt động trên nháp.
2. Review diff/check đúng draft ID/revision; chứng minh current chưa đổi.
3. Sửa tiếp để làm stale kết quả; cho kết quả cũ/sai identity về bằng harness bàn giao, chứng minh không mở gate.
4. Với ready hoặc soft-only đã review, đúng identity và không blocker, confirm một lần rồi so cả nhóm thay đổi.
5. Minh họa một nhánh chặn hard/error/unknown và dialog bỏ thay đổi nếu fixture được giao; liệt kê các nhánh không trình diễn.

Case chính: 02.1–03.2, 04.2/04.3, QA22-006–011. Không đặt taxonomy hoặc biên hard mới để làm demo. Chưa có execution thực tế cho mốc2.

## Mốc 3 — thao tác dự kiến

1. Từ Timeline lưu thủ công chuyến mới data 0.2, ghi record ID/count/nội dung.
2. Mở lại một record, sửa/xác nhận hợp lệ rồi lưu; chứng minh cập nhật đúng record và không đổi record khác.
3. Đóng tiến trình; tắt mạng emulator theo cách bàn giao; mở lại và đọc đúng record/nội dung.
4. Với sandbox QA riêng, minh họa write error/retry và bộ0.1 không tương thích; đối chiếu bytes/checksum trước/sau cả đọc và thử lưu.
5. Ghi môi trường/setting, video/log và phần chưa thể trình diễn. Không clear data, gỡ app hoặc tự migrate để làm demo qua.

Case chính: 05.1/05.2, QA22-013–015; 05.3 chỉ theo expected lỗi đọc đã đủ rõ. Node 12/12 được báo riêng, không dùng thay đoạn persistence trên thiết bị. Chưa có execution thực tế cho mốc3.

## Phiếu ghi demo sau khi chạy

| Mốc | Execution | Commit/build/device/fixture | Kết quả thực tế | Issue còn mở / phần chưa chạy |
| --- | --- | --- | --- | --- |
| 1 | Chưa có | Chưa nhận | NOT RUN | DEP-UI-A/DEP-FX/DEP-ENV |
| 2 | Chưa có | Chưa nhận | NOT RUN | DEP-UI-B/DEP-GATE/DEP-FX/DEP-ENV |
| 3 | Chưa có | Chưa nhận | NOT RUN | DEP-UI-A/DEP-STORAGE/DEP-FX/DEP-ENV |

Mỗi mốc phải có evidence từ đúng build đã ghi. Để kết luận demo xuyên suốt, chạy lại cả chuỗi trên một build tích hợp với fixture tương thích; ảnh/video rời từ các build khác nhau chỉ chứng minh các phần riêng.

## Handoff sau demo

- [ ] Cập nhật qa-report và issues bằng kết quả có evidence; không đổi các nhánh chưa chạy thành PASS.
- [ ] Nối fix/retest/regression bằng execution mới, giữ bản gốc.
- [ ] Nhận review M09 về repro/môi trường và M08 về copy/mock; ghi rõ phần chưa nhận.
- [ ] M01 ghi quyết định nghiệm thu. Hiện chưa có xác nhận nào trong các mục này.
