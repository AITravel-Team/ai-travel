# Sổ execution W2-10 / #22

Nguồn: [bản chụp issue10](../evidence/I22-20261121-001/issue-22-source.md), D02/D04/D06/D07/D09–D13 và [baseline](../README.md). Một execution là một lượt kiểm tra thật; mẫu bên dưới chưa phải execution đã chạy.

| ID | Loại kiểm tra | Kết quả / phạm vi |
| --- | --- | --- |
| [I22-20261121-001](I22-20261121-001.md) | Source/contract, Git và environment | Baseline có; SPEC recheck; environment BLOCKED |
| [I22-20261121-002](I22-20261121-002.md) | Existing Node storage tests | 12 PASS / 0 FAIL, in-memory |
| [I22-20261121-003](I22-20261121-003.md) | Source heuristic validator | FAIL, exit1; 3 error/23 warning/9 suggestion; không có kết quả runtime |
| [I22-20261121-004](I22-20261121-004.md) | Kiểm tra hồ sơ trước bàn giao | Xem kết quả kiểm tra thực tế và raw evidence trong execution |
| [I22-20261121-005](I22-20261121-005.md) | Rà soát, biên tập và kiểm tra trước push | Ghi thay đổi tài liệu, snapshot môi trường mới và kết quả kiểm tra; không phải test app |
| [I22-20261121-006](I22-20261121-006.md) | Sửa định dạng và kiểm staged diff | LF cho Markdown; bảo toàn bytes evidence bằng .gitattributes; không phải test app |

Chưa có execution Android hoặc phiên usability. Case app vẫn NOT RUN; không lấy ba lượt kiểm tra kỹ thuật làm ba lượt app PASS.

## Đặt ID và giữ lịch sử

Dùng I22-YYYYMMDD-NNN, lấy số tiếp theo chưa tồn tại trong executions/ và evidence/. Lượt retest là ID mới. Không sửa raw evidence lịch sử; khi baseline/fixture thay đổi, thêm lượt mới và ghi quan hệ với lượt trước. Hiện đã dùng001–006; lượt tiếp cùng ngày lấy007 nếu chưa được dùng.

## Mẫu runtime — CHƯA CHẠY

Sao chép thành execution mới sau khi đủ điều kiện. Không để trường bắt buộc trống trong một lượt có kết luận.

| Trường | Nội dung cần ghi |
| --- | --- |
| ID / loại | ID chưa dùng; Android runtime / usability / retest |
| Thời gian | Bắt đầu/kết thúc, Asia/Bangkok UTC+07:00 |
| Người thực hiện | Người trực tiếp thao tác, người hỗ trợ nếu có |
| Task / nguồn | W2-10/#22, D/PO/contract section và phiên bản nguồn |
| Case / biến thể | ID chính xác trong matrix; không gộp các biến thể chưa chạy |
| Commit / build | Full SHA, build ID/artifact/runtime và giới hạn nếu source dirty |
| Thiết bị | Serial/AVD, Android/API, kích thước/density, font scale, mạng, TalkBack |
| Fixture | Official ID/version/hash, schemaVersion, input/expected, trigger/reset, người bàn giao |
| Preconditions | Trạng thái current/draft/check/storage ban đầu và snapshot/ID |
| Steps | Bước đánh số, action/trigger thực đã dùng |
| Expected | Kết quả từng bước có nguồn approved; pending không tự điền |
| Actual | Quan sát/log/snapshot thực tế, gồm trường hợp không đạt |
| Evidence | Link tương đối tới evidence/<ID>/, file nào chứng minh bước nào |
| Result | PASS/FAIL/NOT VERIFIED cho phần đã thử; NOT RUN nếu chưa thực hiện |
| Dependency | READY/BLOCKED và lý do, tách khỏi kết quả case |
| Issue / retest | Issue local, original execution, fix commit, regression đã/chưa chạy |
| Giới hạn | Nhánh chưa vào được, điều công cụ không chứng minh được |

Bước runtime gợi ý: (1) xác minh build/device/fixture, (2) ghi trạng thái ban đầu, (3) làm action/trigger theo case, (4) thu actual/evidence và so expected, (5) reset bằng quy trình đã bàn giao, (6) log finding ngay. Không clear dữ liệu0.1 hoặc revert source để tạo kết quả.

## Phiếu accessibility — CHƯA CHẠY

| Kiểm tra | Cách đo cần ghi | Evidence / actual |
| --- | --- | --- |
| TalkBack | Bật TalkBack trên emulator; duyệt lần lượt label/role/state và thứ tự focus, lỗi/busy có được thông báo | Chưa có; NOT RUN |
| Text scaling | Ghi giá trị font scale thực tại mặc định và tới200% nếu runtime hỗ trợ; duyệt mọi action, keyboard/scroll và tên dài | Chưa có; NOT RUN |
| Non-color | Kích input error/check error/unknown; ghi chữ/icon và liên hệ lỗi với trường/action | Chưa có; NOT RUN |
| Touch target | Dùng công cụ inspect/overlay do M09 bàn giao; ghi bounds px, density, cách đổi dp và hit area; không suy từ screenshot đơn lẻ | Chưa có; NOT RUN |
| Contrast | Ghi công cụ lấy màu, màu foreground/background tại điểm rendered, ratio, font size/weight và ngưỡng áp dụng | Chưa có; NOT RUN |
| Busy | So TalkBack state, spinner, log callback và bấm lặp; không chỉ chụp nút disabled | Chưa có; NOT RUN |

Scope Android + React Native/Expo; dùng token/design system của project. Các trạng thái cần test: ideal/loading/error/unknown, draft/review/confirm và reopen saved offline theo màn hình. Empty list chỉ khi SC-06 bàn giao; permission/dark mode ngoài phạm vi lượt này, chưa có kết quả N/A cho case nào. Không buộc mọi layout/theme file có bảy trạng thái.
