---
status: draft
updated: 2026-11-21
task: W2-10 / Issue #22
---

# Nhận bàn giao để chạy QA

Nguồn: [bản chụp issue10](evidence/I22-20261121-001/issue-22-source.md), [baseline](README.md), [matrix](test-matrix.md), D02/D04/D06/D07/D09–D13 và PO20-01/02, PO21 trong [Decision Log](../../../product/decision-log.md). Môi trường dự kiến: Android emulator trên máy hiện tại. Chưa xác nhận runtime/build đã chạy.

## Kiểm tra công cụ và môi trường

Các lệnh chạy trong phiên Codex tại D:\cd3\ai-travel. Kết quả chỉ phản ánh phiên và thời điểm được ghi; chưa kiểm tra app trên Android. Đường dẫn executable, cwd, exit code, stdout/stderr và warning được giữ trong evidence.

| Hạng mục | Lượt đầu, 13:27 +07:00 — execution001 | Rà soát trước push, 14:00 +07:00 — execution005 |
| --- | --- | --- |
| Node | --version exit 0, v24.21.0 | --version exit 0, v24.21.0 |
| Python | --version exit 0, 3.12.10 | Dùng runtime này kiểm tra tài liệu; không chạy lại probe version |
| pnpm | where.exe pnpm exit 1, không thấy trên PATH | Không tìm thấy executable trên PATH; chưa chạy pnpm --version |
| node_modules | Không có ở gốc và apps/mobile | Ở gốc đã có; apps/mobile/node_modules chưa có. Chưa xác minh đủ dependency ứng dụng |
| ADB | version abort exit 3221226505, Cannot mkdir '\.android': Permission denied | Lỗi tương tự, exit 3221226505 |
| AVD | -list-avds exit 0, Medium_Phone_API_37.0 | Kết quả tương tự, chưa xác nhận AVD đang chạy |

Evidence: [preflight001](evidence/I22-20261121-001/preflight.json) và [review-baseline005](evidence/I22-20261121-005/review-baseline.json). Các JSON ghi rõ lệnh đã chạy và lệnh không chạy được; không gán exit code cho thao tác chưa thực thi.

**Dependency là phần cài trên máy QA theo manifest/lockfile**, không phải source nghiệp vụ cần commit. Sự tồn tại của node_modules cũng chưa chứng minh mọi thư viện đã cài đúng. M10 chuẩn bị môi trường theo hướng dẫn project; M09 hỗ trợ runtime/ADB. Lượt rà soát này không cài package, sửa lockfile, SDK hoặc biến môi trường.

[Manifest mobile](../../../../apps/mobile/package.json) có dev/android/ios/web/build/typecheck/test:storage. App khai báo version 0.0.0, Expo 58.0.26, React Native 0.88.1, React 19.3.0, async-storage 2.2.0; đây là phiên bản khai báo, chưa phải xác nhận runtime tương thích.

adb devices, build, typecheck và chạy Expo vẫn NOT RUN trong hồ sơ này. Chưa biết device đang kết nối; ngoài môi trường, UI nghiệp vụ/fixture vẫn cần bàn giao.

## Test storage hiện hữu

Từ apps/mobile đã chạy:

```powershell
node --experimental-strip-types --test tests/storage/tripStorage.test.mjs
```

Actual: exit 0; tests 12, pass 12, fail 0, cancelled/skipped/todo 0. [Execution](executions/I22-20261121-002.md) và [raw command](evidence/I22-20261121-002/storage-command.json) giữ nguyên stdout/stderr, bao gồm MODULE_TYPELESS_PACKAGE_JSON warning.

Test dùng Map trong createMemoryStorage(), không khởi tạo AsyncStorage native. Bao phủ JSON/schema/status lỗi, queue ghi/concurrent save, Activity.name, POI không đổi, canonical total và bảo toàn legacy trong bộ nhớ. Không chứng minh UI lưu, đóng tiến trình, record trên thiết bị hoặc đọc offline. Toàn bộ case Android storage vẫn NOT RUN.

## Phiếu nhận build/runtime

Bảng dưới ghi đầu vào còn cần xác nhận trước runtime; dữ liệu công cụ đã probe nằm ở mục môi trường phía trên.

| Đầu vào | Nội dung cần xác nhận | Tình trạng |
| --- | --- | --- |
| Build | commit đầy đủ, nhánh/PR nguồn, build ID/artifact, thời gian build và thay đổi so với baseline | Cần nhận |
| Runtime | Expo Go/dev build/native; phiên bản tương thích, package/application ID, cách chạy từ manifest | Cần nhận từ M09 |
| Thiết bị | AVD/device serial, Android/API, độ phân giải/density, font scale, mạng, TalkBack | AVD có tên; các trường runtime khác chưa xác nhận |
| Nhóm màn hình | SC-01–06 nào có thật; route vào, chức năng đã nối, giới hạn bàn giao | Cần nhận theo từng mốc |
| Gate | W2-07 và W2-07-GATE cùng commit/build; cách quan sát current/draft/check ID/revision | Cần nhận |
| Storage | schemaVersion0.2, record ID/count/bytes, scope sandbox QA, cách đóng process và kiểm offline | Cần nhận |
| Error/late/busy | Trigger hiện có, trạng thái đầu/cuối, log quan sát, reset an toàn | Cần nhận, không tự tạo harness |
| Fix | issue, commit fix, case ảnh hưởng, cách tái hiện, regression cần chạy | Chưa có fix runtime bàn giao |

## Phiếu nhận fixture

Tên RQ bên dưới là mã yêu cầu của QA. FX-01–21 là nhu cầu từ hồ sơ M10 cũ, không mặc định trùng FX-01–05 trong báo cáo M02. Khi nhận phải lập mapping cụ thể, không tự nhận hai mã giống nhau là cùng dữ liệu.

Mỗi fixture cần: official ID, version/hash, người bàn giao, commit/build tương thích, schemaVersion nếu là dữ liệu lưu, input/expected có nguồn D/PO, trigger/reset, ID thực thể, status/evidence metadata và phạm vi mock. Hiện các trường official ID/version đều CHƯA NHẬN.

| Nhu cầu QA | FX đề xuất cũ | Nội dung cần nhận | Case/biến thể |
| --- | --- | --- | --- |
| RQ-INPUT | FX-01–06 | Input hợp lệ 1/3 ngày; thiếu bắt buộc/tùy chọn; ngày/người/VND biên; coverage; groupTotalVnd và phép chia lẻ | 01.1–01.5, QA22-001–005/018 |
| RQ-GENERATION | FX-08/18/19 | Success/error/unknown; request/result identity; trả trễ sau Back, trigger/reset | 04.1, S03/S04, QA22-012 |
| RQ-GATE | FX-07/09/10/11/12/17/20/21 | Nhiều giờ/tên; đúng/sai draft/revision; stale; hard, soft-only đã review, missing-data; current/POI snapshots | 02.1–03.2, 04.2/04.3, S02/S05/S06, QA22-006–009/011 |
| RQ-COPY | FX-16 | Nhãn generation/current/draft, nguồn và trạng thái mock/unknown | S01 |
| RQ-STORAGE02 | FX-13/14/15 | Kho QA schema 0.2: tạo mới/cập nhật/read/write error/reopen/offline; record không liên quan để kiểm bảo toàn | 05.1–05.3, QA22-013/014 |
| RQ-LEGACY01 | Chưa có mã cũ riêng | Bản gốc schema 0.1, bytes/checksum và quy trình seed/reset do M02/M09 bàn giao; sandbox riêng | QA22-015 READ_LEGACY/ATTEMPT_SAVE_WITH_LEGACY |
| RQ-BUSY | Chưa có mã cũ riêng | Delay/trigger cho từng action và log đếm callback, không đặt debounce tự chọn | QA22-010 |
| RQ-A11Y | Dùng bản tích hợp và dữ liệu dài được review | Nội dung dài, lỗi/busy; màn hình/action đầy đủ; người thử và đồng ý nếu chạy usability | QA22-016/017; usability |

Không tạo dataset chính thức, taxonomy soft, mã hard hoặc injection thay cho M02/M09. Missing hours/price không mặc nhiên chặn gate nếu chưa xác định required-for-check.

## Các nhóm có thể bắt đầu

| Nhóm | Đã đủ | Còn thiếu / điểm bắt đầu |
| --- | --- | --- |
| Chuẩn bị và đọc contract | Baseline/D/PO/types, hồ sơ cũ | READY cho review tài liệu |
| Node storage | Node và test không cần dependency ngoài | Đã chạy, 12/12; chỉ kết quả kỹ thuật |
| Validator source | Python và script hiện hữu | Đã chạy, FAIL heuristic; xem execution003 |
| Input/Generation/Timeline | Có expected phần approved | UI thật, runtime, fixture/trigger; pending chỉ block nhánh S03/cancel |
| Draft/Review/Confirm | Có policy identity/gate/name | UI + gate tích hợp, trigger và snapshots; soft/missing-data cần phân loại |
| Save/Reopen | Có contract/schema/core | Native UI/runtime, data 0.2, data 0.1 và quan sát kho |
| Mobile accessibility | Có checklist/phương pháp | Màn hình render, thiết bị, TalkBack/settings/công cụ đo |
| Usability | Có phiếu và lời giao nhiệm vụ dự thảo | Người thử, đồng ý, thời gian khả dụng và kịch bản đã review |

## Nháp trao đổi với M09 — CHƯA GỬI

> Mình đang chuẩn bị QA cho W2-10/#22 trên baseline 281632c. Bạn hỗ trợ kiểm tra ADB/runtime trên máy hiện tại: adb version trong phiên Codex abort với “Cannot mkdir '\.android': Permission denied”, exit 3221226505; emulator -list-avds có Medium_Phone_API_37.0. Lượt đầu chưa có node_modules; lượt rà soát14:00 đã có ở gốc, pnpm vẫn chưa thấy trên PATH phiên Codex. Mình sẽ chuẩn bị dependency theo lockfile. Log/context ở execution001 và005.
>
> Khi có từng phần tích hợp, nhờ bạn bàn giao commit/build ID, runtime/cách chạy, route màn hình, fixture version tương thích và trigger/reset error/unknown/late/busy. Với gate cần quan sát current/draft/check ID/revision; storage cần record ID/count/bytes, data 0.2 và sandbox0.1 giữ nguyên dữ liệu. Test Node hiện 12/12 nhưng chưa xác nhận persistence Android. Bạn cho biết phần có thể bàn giao và thời gian khả dụng của bạn; mình chạy cuốn chiếu từng phần.

## Nháp trao đổi với M02 — CHƯA GỬI

> Mình đã cập nhật matrix W2-10/#22 theo PO20-01/02 và PO21. Nhờ bạn phối hợp M09 chốt official fixture ID/version và mapping với nhu cầu FX trong hồ sơ QA; FX hiện chỉ là đề xuất, chưa coi là dữ liệu ứng dụng đã nhận.
>
> Cần input/budget/precision; generation error/unknown/late; draft ID/revision/stale, Activity.name độc lập POI, hard/soft đã review và missing-data; storage0.2 cùng mẫu0.1 không tương thích. Mỗi bộ cần input/expected có nguồn, trigger/reset, schemaVersion và build tương thích. Phần chưa có expected như unknown recovery/soft taxonomy mình giữ NOT RUN, không tự chọn rule. Nhờ bạn xác nhận thêm người thử, đồng ý tham gia/ghi hình và thời gian khả dụng để xếp phiên usability.

## Nháp cập nhật blocker #22 — CHƯA GỬI

> Đã chuẩn bị baseline, matrix 40 case/99 biến thể, phiếu nhận build/fixture và QA Report tại docs/testing/w2-10/issue-22/. Kiểm tra local: baseline 281632c đã có; Node storage 12 pass/0 fail (in-memory), validator heuristic source exit 1 với 3 error/23 warning/9 suggestion. Raw logs đã lưu.
>
> Runtime vẫn NOT RUN: SC-01–06 hiện placeholder; chưa nhận fixture ứng dụng/build tích hợp; ADB abort do quyền .android trong phiên Codex; môi trường thiết bị chưa xác minh. Dependency sẽ chuẩn bị trên máy QA theo lockfile. Cần M09 hỗ trợ environment/build/trigger, M02+M09 bàn giao fixture IDs/version. Pending PO chỉ block đúng nhánh đã liệt kê. Chưa có demo tích hợp, chưa đề nghị nghiệm thu W2-10. Mình sẽ chạy phần nào đủ đầu vào trước.

## Phiếu usability để dùng sau

Chưa tuyển/nhận người thử, chưa có phiên quan sát. M02 bàn giao người tham gia bằng mã U01/U02…; không đưa tên/thông tin cá nhân vào evidence. Ghi rõ đồng ý tham gia và đồng ý ghi hình riêng; nếu không đồng ý ghi hình thì chỉ ghi chú theo thỏa thuận.

| Trường | Điền khi có phiên thật |
| --- | --- |
| Session/execution ID, thời gian/múi giờ | Chưa có |
| Người điều phối, mã người thử, xác nhận đồng ý | Chưa có |
| Commit/build/device/fixture/version/font scale | Chưa có |
| Task và tiêu chí hoàn tất từ case | Chưa có |
| Bước quan sát, thời điểm, thao tác/lời nói nguyên văn | Chưa có |
| Hoàn tất độc lập/cần trợ giúp/chưa hoàn tất, căn cứ | Chưa có |
| Evidence được đồng ý lưu, finding và giới hạn | Chưa có |

Lời giao nhiệm vụ trung tính để M08 review: (1) “Bạn muốn chuẩn bị một chuyến đi theo thông tin trên phiếu. Hãy dùng ứng dụng để xem lịch.” (2) “Bạn muốn đổi giờ và tên hai hoạt động. Hãy kiểm tra thay đổi rồi quyết định có áp dụng không.” (3) “Bạn muốn giữ lịch để xem lại sau khi đóng ứng dụng và khi không có mạng. Bạn sẽ làm thế nào?” Dùng thông tin fixture bàn giao; không chỉ chỗ bấm, không khen/chê thao tác trong lúc thử. Hỏi cuối phiên: “Chỗ nào làm bạn phân vân? Bạn hiểu dữ liệu mẫu và kết quả kiểm tra như thế nào?”
