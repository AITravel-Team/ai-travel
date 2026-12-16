---
status: draft
updated: 2026-11-21
task: W2-10 / Issue #22
---

# Issues, câu hỏi và retest

Nguồn: [bản chụp issue10](evidence/I22-20261121-001/issue-22-source.md), D02/D04/D06/D07/D09–D13 và [PO hiện hành](../../../product/decision-log.md#po-2026-11-21-01). Đây là sổ QA local, chưa gửi/đóng issue GitHub. Người phối hợp là đề nghị theo ownership; chưa có xác nhận nhận việc, priority hoặc thời hạn.

Phân loại: runtime defect (đã tái hiện trong app), usability observation (quan sát người dùng thật), specification question (thiếu/lệch expected), environment dependency (thiếu điều kiện chạy). Hiện **0 runtime defect được xác nhận, 0 quan sát usability** vì chưa chạy app/người thử; không có nghĩa app không lỗi.

## Retest tài liệu ngày 21/11

Execution chung [I22-20261121-001](executions/I22-20261121-001.md); commit nguồn 281632c0e8c8761fba6146c3ca3460734340f2b3. Evidence: hash/trích dòng [preflight](evidence/I22-20261121-001/preflight.json). Original report/evidence [20/11](../w2-10-review-2026-11-20.md) giữ nguyên.

| Issue | Expected / bước đối chiếu | Actual mới | Kết luận local / bước tiếp |
| --- | --- | --- | --- |
| QA-W2-SPEC-001 | Đọc PO20-01/02 rồi so Invariants và TripInput tại design-system | Người nguyên1–10, ngày hợp lệ, VND nguyên >0 có nguồn duyệt; không dùng giới hạn kinh tế tự đặt | Câu hỏi căn cứ ban đầu đã được trả lời; đề nghị đóng phần tài liệu sau review. Case input runtime NOT RUN |
| QA-W2-SPEC-002 | So MockGenerationStatus trong types với bảng MockGeneration và SC02 unknown | Cả enum và schema có unknown, lifecycle riêng với check | Enum đã đồng bộ; đề nghị đóng mismatch ban đầu. Recovery unknown chuyển Q22-01, chưa kết luận UI |
| QA-W2-SPEC-003 | So PO21, components table và M05 §4.1 | Dùng label/busy, props baseline và spinner/chống lặp rõ; báo cáo M05 C-01 cũ vẫn hỏi loading/busy | Interface chuẩn đã giải quyết; đề nghị owner đồng bộ ghi chú C-01. Không có component source để retest hành vi |
| QA-W2-SPEC-004 | So M03 dòng58 với BudgetBasis/types và MoneyInput contract | M03 còn per_person/per_group; canonical dùng person/group; không có mapping được nêu ở dòng đó | OPEN — documentary mismatch tái hiện. Đề nghị M03/M09 đồng bộ hoặc chỉ dẫn canonical rõ, runtime NOT RUN |

Severity kế thừa đề xuất P2 cho bốn SPEC: gây hiểu sai khi bàn giao/viết test, chưa có bằng chứng lỗi runtime. Không tự đặt CLOSED/REOPENED cho issue GitHub; đây không phải fix ứng dụng đã retest.

## Blocker và finding mới

| ID / loại | Repro, expected, actual, evidence | Tác động / mức độ đề xuất | Phối hợp / trạng thái |
| --- | --- | --- | --- |
| ENV-M10-01 / environment | Chạy adb version trong context preflight; expected đọc được version, actual abort exit 3221226505, Cannot mkdir '\.android': Permission denied. AVD list có tên, devices chưa chạy | Chặn tiếp cận thiết bị trong phiên Codex; không phải lỗi app. Không gán severity runtime | M09; OPEN, tiếp tục blocker lịch sử |
| DEP-ENV / environment | Execution001 chưa có node_modules; lượt005 đã có ở gốc, pnpm vẫn không thấy trên PATH phiên Codex. ADB vẫn abort; chưa xác minh runtime/device | Dependency sẽ chuẩn bị theo lockfile trên máy QA; trạng thái folder không chứng minh source thiếu hoặc app chạy được | M10 chuẩn bị môi trường; M09 hỗ trợ runtime/ADB; BLOCKED cho Android |
| DEP-UI-A / DEP-UI-B / dependency | Ba route trả PlaceholderScreen; expected để test là màn hình nghiệp vụ được bàn giao | Block case runtime liên quan; source placeholder không được ghi FAIL cho nghiệp vụ chưa bàn giao | M06/M07/M05/M09 theo [README](README.md#dependencies); BLOCKED |
| DEP-GATE / DEP-STORAGE / dependency | Types/storage core hiện có, nhưng chưa nhận UI/harness/native runtime và quan sát dữ liệu | Chưa tái hiện wrong revision, confirm, persistence/offline trên thiết bị | W2-07-GATE/M09/M06/M07; BLOCKED |
| DEP-FX / dependency | Mocks trống; M02 xác nhận FX trong tài liệu là draft, chưa có official ID/version/trigger/reset | Từng nhánh chưa có dữ liệu/expected thao tác được | M02/M09; BLOCKED |
| QA22-HEUR-001 / source heuristic | Validator COL-TOK báo 3 error tại theme/index.ts:3/4/5, raw execution003. Actual là định nghĩa primitives tạm; consumers dùng token | Cần owner review khả năng false positive của linter ở nơi định nghĩa token; chưa phải lỗi contrast/runtime | M04/M09, đề nghị review; OPEN, severity runtime chưa xác định |
| QA22-HEUR-002 / source heuristic | STATE-COV có 23 warning/9 suggestion trên 9 file gồm layout/theme/placeholder | Không phải mọi file đều cần mọi state. Không thêm state giả vào shell để nâng điểm | M06/M07/M09 rà khi có UI; OPEN cho review phạm vi |
| NODE-WARN-01 / tooling observation | Test Node exit 0 giữ MODULE_TYPELESS_PACKAGE_JSON warning; execution002 | Warning module parsing, test vẫn 12/12. Không tự đổi package.json | M09 tham khảo; không coi là runtime defect |

## Câu hỏi chưa có expected đầy đủ

| ID | Câu hỏi và nguồn pending | Case bị ảnh hưởng | Người cần làm rõ |
| --- | --- | --- | --- |
| Q22-01 | R2-02: recovery riêng của generation unknown; Hủy khi loading; timeout/retry/copy. PO21 chỉ bổ sung status, không duyệt tất cả recovery | S03, S04 SC02_CANCEL; phần chi tiết QA22-012 | M01 quyết định; M03/M08/M09 đề xuất |
| Q22-02 | R3-05: full Back/header/gesture/lifecycle và route đích/copy. Không suy từ explicit Hủy/Từ chối | S05; phần route S06/QA22-011 | M01; M03/M07/M09 |
| Q22-03 | Format/rounding display; travelerCount đổi khi chưa nhập ngân sách mới; default startAnchor | 01.3, QA22-005, representation input | M01 cho hành vi; M09 mapping |
| Q22-04 | Activity.name empty/trim/length boundaries | Ngoài nhánh rename đã có expected QA22-006 | M01/M03/M07 |
| Q22-05 | Taxonomy soft, biên hard (kể cả mốc liền kề), required-for-check; thiếu hours/price tác động gate ra sao | 04.3, QA22-009 phần cần fixture phân loại | M01; M03/M08/M09 |
| Q22-06 | Lỗi đọc/recovery dữ liệu cũ, exact copy; seed/reset sandbox0.1/0.2 được hỗ trợ thế nào | 05.3, QA22-015 | M01/M09/M02/M06 |

Các phần đã approved vẫn có thể test riêng khi UI/fixture sẵn sàng. Không yêu cầu PO chốt lại toàn bộ input/gate/save.

## Triage và retest khi nhận fix

Chưa có runtime issue/fix bàn giao nên lượt retest app hiện NOT RUN; không tạo execution giả cho việc chưa chạy. Với mỗi fix:

1. Nhận issue ID, owner xác nhận, full commit fix/build, phạm vi ảnh hưởng và fixture/version.
2. Giữ original execution/evidence; tạo execution số kế tiếp chưa dùng, nối issue → original → fix → retest.
3. Chạy đúng case/biến thể trên môi trường xác định; lưu expected có nguồn, actual và evidence mới.
4. Regression theo ảnh hưởng: budget → input/basis/precision/save snapshot; identity/gate → edit/check/stale/hard/error/unknown/confirm; storage → new/update/write failure/legacy/offline. Ghi rõ phần chưa chạy.
5. Đề nghị CLOSED chỉ khi retest thành công, đủ bằng chứng và regression đã nêu. Tái hiện thì REOPENED; đã thử nhưng thiếu căn cứ NOT VERIFIED; chưa chạy NOT RUN, issue tiếp tục mở.
6. Soạn phản hồi owner nếu cần, lưu local; không tự gửi/đóng GitHub.

| Issue | Original execution | Owner nhận / severity và tác động | Fix commit/build | Retest execution / kết quả | Regression / chưa chạy |
| --- | --- | --- | --- | --- | --- |
| Chưa có fix runtime bàn giao | Chưa có | Chưa xác nhận | Chưa nhận | NOT RUN | Chưa chạy |

Báo severity theo tác động đã quan sát: mất/ghi đè dữ liệu hoặc apply sai current là rủi ro cao cần triage sớm; chưa có repro không tự gán P0/P1. Priority, owner nhận và thời hạn chỉ điền khi được xác nhận.
