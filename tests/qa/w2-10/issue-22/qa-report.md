---
status: draft
updated: 2026-11-21
task: W2-10 / Issue #22
---

# QA Report — mốc chuẩn bị ngày 21/11/2026

**Chưa đủ điều kiện kết luận ứng dụng đạt QA.** Đã chuẩn bị hồ sơ và chạy kiểm tra local; 40 case / 99 biến thể Android còn NOT RUN. Chưa có demo tích hợp, lượt retest app hoặc phiên usability.

Nguồn nhiệm vụ: [bản chụp issue10](evidence/I22-20261121-001/issue-22-source.md); D02/D04/D06/D07/D09–D13, [PO20-01](../../../product/decision-log.md#po-2026-11-20-01), [PO20-02](../../../product/decision-log.md#po-2026-11-20-02), [PO21](../../../product/decision-log.md#po-2026-11-21-01). Mọi con số dưới đây trỏ về matrix/execution, không lấy approval tài liệu làm kết quả test.

## Môi trường và mẫu số

- Branch M10-w2-10-issue-22; source baseline/HEAD `281632c0e8c8761fba6146c3ca3460734340f2b3`, không phải commit của hồ sơ chưa commit.
- Người thực hiện: Codex chạy kiểm tra kỹ thuật theo yêu cầu M10. Lượt kiểm tra đầu 21/11/2026 13:27:09 +07:00, Asia/Bangkok; execution004 kiểm hồ sơ trước biên tập, execution005 rà soát trước push và ghi snapshot môi trường mới.
- Chưa nhận app build/runtime/fixture official ID/version. Android dự kiến là emulator trên máy hiện tại; chỉ liệt kê được tên AVD, chưa xác nhận device đang kết nối.
- Test Node: Node 24.21.0, memory Map. Validator: Python 3.12.10, target apps/mobile/src. Chi tiết stdout/stderr/cwd/exit trong [executions](executions/README.md).

Matrix có **40 case / 99 biến thể**: 22/45 giữ từ lịch sử, 18/54 thêm theo nhu cầu hiện tại; không đổi ID cũ. Mẫu số không bao gồm 12 Node tests, bốn SPEC documentary checks, source findings hoặc số người thử.

| Phạm vi app | Case | Biến thể | PASS | FAIL | NOT RUN |
| --- | --- | --- | --- | --- | --- |
| Happy path | 10 | 15 | 0 | 0 | Toàn bộ |
| Biên / luồng thay thế | 15 | 41 | 0 | 0 | Toàn bộ |
| Lỗi / trạng thái chặn | 11 | 30 | 0 | 0 | Toàn bộ |
| Phi chức năng | 4 | 13 | 0 | 0 | Toàn bộ |
| Tổng Android | 40 | 99 | 0 | 0 | 40 case / 99 biến thể |

Chưa có case NOT VERIFIED hoặc N/A. Không tính tỷ lệ pass trên 0 lượt app đã chạy. Kết quả chi tiết từng biến thể nằm trong [matrix](test-matrix.md).

## Kết quả đã có

| Execution | Actual | Ý nghĩa và giới hạn |
| --- | --- | --- |
| [001](executions/I22-20261121-001.md) | Baseline chứa commit yêu cầu, đúng nhánh; đọc lại bốn SPEC; route placeholder; ADB abort, pnpm/deps chưa sẵn sàng | Chứng minh trạng thái source/tool trong phiên, không chứng minh app chạy |
| [002](executions/I22-20261121-002.md) | Existing storage: exit 0, 12 pass/0 fail; giữ warning MODULE_TYPELESS_PACKAGE_JSON | Chỉ storage core với memory Map, không persistence Android/offline |
| [003](executions/I22-20261121-003.md) | Validator exit 1, score 0/100, 3 error/23 warning/9 suggestion; không exception | Source heuristic FAIL; lỗi ở primitive colors và state scan trên shell cần owner review, không suy thành toàn bộ accessibility runtime FAIL |
| [004](executions/I22-20261121-004.md) | Kiểm tra count/mapping/link/evidence/scope theo log bàn giao | Chỉ kiểm hồ sơ mới, không nâng case app thành PASS |
| [005](executions/I22-20261121-005.md) | Rà soát tài liệu trước push, đối chiếu lịch sử và snapshot môi trường 14:00 +07:00 | Kết quả cuối trong execution005; không chạy lại test app hoặc sửa bằng chứng001–004 |
| [006](executions/I22-20261121-006.md) | Sửa dòng trắng cuối Markdown, kiểm staged diff và bảo toàn raw evidence qua .gitattributes | Khắc phục phần kiểm tra staged còn thiếu ở lượt trước; không đổi kết quả app |

Build/typecheck/Expo và adb devices chưa chạy trong hồ sơ này. Lượt005 thấy node_modules ở gốc đã có, pnpm chưa thấy trên PATH phiên Codex, ADB vẫn abort. Dependency được cài trên máy QA theo manifest/lockfile; không dùng việc thiếu thư viện để kết luận thiếu source. Chưa xác minh đủ runtime/device; xem [handoff](handoff.md) để đối chiếu từng thời điểm.

## Đối chiếu AC #22

Thứ tự dưới đây theo năm gạch đầu dòng acceptance criteria trong issue10, không tạo requirement mới.

| AC của issue | Hồ sơ / case | Phần đã có | Phần chưa xác minh |
| --- | --- | --- | --- |
| Expected theo PO; baseline/device/fixture/steps/actual/evidence | README, matrix, handoff, executions | Baseline, nguồn approved, mẫu metadata, raw checks và bảo toàn lịch sử | Metadata build/device/fixture và actual cho từng case app chờ bàn giao |
| Input/generation late/error/unknown, nhiều sửa và gate, current bất biến trước confirm | 01.1–04.3, S01–S06, QA22-001–012/018 | Expected đã tách approved/pending, wrong identity/stale/gate/busy có biến thể | Tất cả runtime NOT RUN; unknown recovery/cancel/full Back và taxonomy còn pending đúng nhánh |
| Save mới/cập nhật, reopen/offline data 0.2, bảo toàn0.1 | 05.1–05.3, QA22-013–015 | Storage Node 12/12, yêu cầu sandbox0.2/0.1 và cách so record/bytes | Native UI/AsyncStorage/device/process/offline và legacy trên thiết bị NOT RUN |
| Busy, lỗi ngoài màu, text scaling; bug/owner/fix/retest | QA22-010/016/017, issues, phiếu usability | Validator đã chạy, checklist/phiếu và triage/retest có sẵn | TalkBack/font200%/target/contrast/người thử, runtime bugs/fix/retest chưa có |
| Demo xuyên suốt và lỗi còn lại; M01 nghiệm thu | demo-checklist, issues, report này | Ba kịch bản demo và điều kiện vào rõ; blocker/pending được liệt kê | Chưa có demo tích hợp hoặc quyết định nghiệm thu |

## Issue, fix và regression

- SPEC001: đã có căn cứ policy input; SPEC002: enum unknown đồng bộ; SPEC003: interface chuẩn thống nhất, ghi chú C-01 cũ cần owner cập nhật. Chỉ đề nghị review đóng phần đặc tả tương ứng.
- SPEC004 còn OPEN: M03 per_person/per_group khác canonical person/group. Chưa có mapping tại tài liệu đó.
- ENV-M10-01 tiếp tục mở do ADB; các dependency UI/gate/storage/fixture/PO/người thử xem [issues](issues.md) và [handoff](handoff.md).
- Source findings QA22-HEUR-001/002 cần review phạm vi linter khi tích hợp. Chưa có runtime defect được xác nhận, fix commit hoặc regression app.
- Retest tài liệu đã thực hiện ở execution001; retest app NOT RUN. Không ghép Node checks hoặc approval tài liệu để gọi là fix runtime thành công.

## Mobile và usability

Đã chạy validator trên source, chưa có giao diện nghiệp vụ để đo TalkBack/focus, actual contrast/hit area, text scaling hay busy thật. M02 chưa bàn giao người thử/đồng ý; chỉ có phiếu và lời giao nhiệm vụ để review. Không có số hoàn thành task, thời gian người dùng, quote hay kết quả khảo sát được tạo ra.

Không suy ra lịch trình/AI khả thi từ dữ liệu mock, trạng thái ready hoặc xác nhận của người dùng.

## Điều kiện để chạy tiếp

Nhận từng build tích hợp và fixture/trigger tương ứng, cập nhật commit/device/fixture trong execution mới rồi chạy nhóm đó. M09 review repro/environment, M08 review copy/mock. Những phần pending PO chỉ block biến thể bị ảnh hưởng; không cần đợi tất cả câu hỏi đóng để chạy happy path đã đủ đầu vào.

Ba demo hiện **chưa sẵn sàng**. [Demo checklist](demo-checklist.md) nêu điều kiện vào và evidence cần có. M01 quyết định nghiệm thu; hồ sơ này chưa đề nghị W2-10 DONE hoặc production-ready.
