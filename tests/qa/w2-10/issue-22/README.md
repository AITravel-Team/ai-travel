---
status: draft
updated: 2026-11-21
task: W2-10 / Issue #22
---

# W2-10 — QA cuốn chiếu / Issue #22

**40 case / 99 biến thể Android đang NOT RUN.** Source tại baseline chỉ có route placeholder; chưa nhận UI tích hợp và fixture ứng dụng để chạy ba luồng demo.

Nguồn giao việc: [Issue #22](https://github.com/AITravel-Team/ai-travel/issues/22), được giữ trong [bản chụp issue10](evidence/I22-20261121-001/issue-22-source.md). Snapshot copy nguyên bytes từ file local; chưa kiểm tra trạng thái Issue trực tiếp trên GitHub.

## Đọc hồ sơ

| File | Dùng để |
| --- | --- |
| [Test matrix](test-matrix.md) | Chạy từng case; tra mapping 22 case / 45 biến thể cũ |
| [Handoff](handoff.md) | Chuẩn bị môi trường, nhận build/fixture và trao đổi M02/M09 |
| [Issues](issues.md) | Theo dõi SPEC, blocker, câu hỏi và retest |
| [QA Report](qa-report.md) | Tổng hợp kết quả, phạm vi và mức đáp ứng AC |
| [Demo checklist](demo-checklist.md) | Chuẩn bị ba mốc demo tích hợp |
| [Executions](executions/README.md) | Tra lượt kiểm tra thực tế và mẫu ghi runtime |
| [PR handoff](pr-handoff.md) | Review phạm vi stage, commit/push và mở PR |
| [PR description](pr-description.md) | Nội dung dùng khi mở PR |

## Baseline và nguồn yêu cầu

| Trường | Giá trị |
| --- | --- |
| Branch | `M10-w2-10-issue-22` |
| Source HEAD / baseline | `281632c0e8c8761fba6146c3ca3460734340f2b3` |
| Kiểm tra baseline | HEAD bằng commit yêu cầu; merge-base --is-ancestor exit 0 tại execution001 |
| Build / device / fixture app | Chưa nhận; liệt kê được AVD chưa chứng minh app đã chạy |
| Thời gian | 21/11/2026, Asia/Bangkok UTC+07:00; timestamp riêng trong từng execution |
| Người thực hiện | Codex kiểm tra kỹ thuật local theo yêu cầu M10; chưa có lượt QA Android/người thử |
| Evidence ban đầu | [Execution001](executions/I22-20261121-001.md), [preflight](evidence/I22-20261121-001/preflight.json) |
| Rà soát trước push | [Execution005](executions/I22-20261121-005.md) rà nội dung; [execution006](executions/I22-20261121-006.md) kiểm staged diff và bảo toàn raw evidence |

Nguồn sản phẩm: D02/D04/D06/D07/D09–D13 trong [Decision Log](../../../product/decision-log.md); [PO20-01](../../../product/decision-log.md#po-2026-11-20-01), [PO20-02](../../../product/decision-log.md#po-2026-11-20-02), [PO21](../../../product/decision-log.md#po-2026-11-21-01). Chỉ áp dụng phần approved của từng mục.

Nguồn kỹ thuật: [Contracts](../../../design/design-system.md), [types](../../../../apps/mobile/src/contracts/types.ts), [storage core](../../../../apps/mobile/src/services/storage/tripStorageCore.ts), [Week 2 Plan](../../../planning/week-02-plan.md). Contracts v0.5, Components v0.2, Screens v0.5, Mock Schema v0.3 và schema dữ liệu lưu `"0.2"` có mục đích khác nhau; không coi toàn bộ contract draft là approved.

Commit trên là baseline source, chưa phải commit của hồ sơ QA. Khi nhận build/fixture/quyết định mới, ghi execution mới và phần cần chạy lại.

## Source hiện có

- SC-01/02 trong [trip-input.tsx](../../../../apps/mobile/src/app/trip-input.tsx), SC-03/04/05 trong [timeline.tsx](../../../../apps/mobile/src/app/timeline.tsx), SC-06 trong [saved-trips.tsx](../../../../apps/mobile/src/app/saved-trips.tsx) đều trả PlaceholderScreen.
- Types có Activity.name, groupTotalVnd, Conflict, generation unknown và identity/revision của check; chưa có UI/gate tích hợp để thao tác.
- Storage core, adapter AsyncStorage và [test storage](../../../../apps/mobile/tests/storage/tripStorage.test.mjs) đã có. Execution002 đạt 12/12 bằng memory Map; persistence native chưa kiểm tra.
- Mocks/prototype chỉ có .gitkeep. [M02, mục đồng bộ 21/11](../../../deliverables/M02_W2-02_Deliverables.md) ghi fixture ứng dụng chưa tích hợp.

Dependency được cài trên máy QA theo manifest/lockfile, thường không commit cùng source. Thiếu thư viện trong một phiên kiểm tra không chứng minh frontend/backend chưa được viết. Kết quả môi trường mới nhất ở handoff; phần nghiệp vụ đang chờ UI/fixture bàn giao.

## Rà lại bốn SPEC

Chi tiết và bằng chứng tại [issues.md](issues.md), execution001 và source baseline trên. Đây là đối chiếu đặc tả, chưa phải retest app.

| ID | Kết quả | Phần còn lại |
| --- | --- | --- |
| QA-W2-SPEC-001 | PO20-01 duyệt số người nguyên 1–10 và ngày đi hợp lệ; PO20-02 duyệt VND nguyên >0 | Đề nghị review đóng câu hỏi căn cứ; runtime NOT RUN |
| QA-W2-SPEC-002 | Types và schema đều có generation unknown, tách check status | Recovery unknown R2-02 vẫn mở ở Q22-01 |
| QA-W2-SPEC-003 | Contract và M05 §4.1 dùng label/busy theo PO21 | Ghi chú C-01 cũ cần owner đồng bộ; runtime NOT RUN |
| QA-W2-SPEC-004 | M03 còn per_person/per_group, khác person/group ở canonical contract | OPEN; chưa có mapping tại M03 hoặc bằng chứng runtime |

<a id="dependencies"></a>

## Dependency theo nhóm

Người phối hợp theo ownership của Issue, chưa có nghĩa đã nhận việc hoặc cam kết thời hạn.

| ID | Nhóm case | Đầu vào cần nhận/chuẩn bị | Phối hợp | Trạng thái |
| --- | --- | --- | --- | --- |
| DEP-UI-A | Input, generation, save; copy/busy/a11y liên quan | UI SC-01/02/06 và đường lưu từ SC-03, commit/build, route | M06 #17; M05 #16; M09 #21 | BLOCKED |
| DEP-UI-B | Timeline, draft, review; copy/busy/a11y | UI SC-03/04/05: sửa giờ/tên, diff, dialog, confirm | M07 #18; M05 #16 | BLOCKED |
| DEP-GATE | Check identity/revision/stale, confirm | W2-07 và W2-07-GATE cùng build; trigger, cách quan sát current/draft/check | W2-07-GATE #19; M09/M07 | BLOCKED |
| DEP-STORAGE | 05.1–05.3, QA22-013–015 | UI nối storage native; record ID/bytes/count; sandbox data 0.2/0.1 và reset | M09 #21; M06 | BLOCKED |
| DEP-FX | Từng nhánh kiểm thử | Official fixture ID/version/schema, input/expected, trigger/reset và mapping FX | M02 #13; M09; M08 review mock | BLOCKED |
| DEP-ENV | Android runtime | Cài dependency theo lockfile, xác minh runtime/device; xử lý lỗi ADB trong phiên Codex | M10 chuẩn bị máy; M09 hỗ trợ | BLOCKED cho runtime; xem thời điểm trong handoff |
| DEP-PO | Chỉ biến thể pending | Unknown/cancel, full navigation, display rounding, name bounds, taxonomy/required-for-check | M01; M03/M08/M09 chuẩn bị | BLOCKED đúng nhánh |
| DEP-USER | Usability | Người thử, đồng ý tham gia/ghi hình, thời gian khả dụng, kịch bản đã review | M02; M08 review lời giao nhiệm vụ | BLOCKED |

## Chạy tiếp và nghiệm thu

Có nhóm nào đủ build, fixture và expected thì test nhóm đó trước; không cần đợi toàn bộ project. Tạo execution mới, chạy đúng biến thể và ghi finding ngay. M09 review repro/environment, M08 review copy/mock; M01 quyết định nghiệm thu W2-10.

## Tài liệu lịch sử

[QA/usability](../w2-10-qa-usability.md), [readiness](../w2-10-qa-readiness-review.md), [review 20/11](../w2-10-review-2026-11-20.md), [test Screen v0.3](../w2-10-screen-contract-v03-tests.md) và evidence cũ giữ nguyên. Các số 16/30 hoặc 22/45 trong hồ sơ trước thuộc baseline lúc đó; bộ dùng cho Issue #22 là matrix 40/99 ở thư mục này.
