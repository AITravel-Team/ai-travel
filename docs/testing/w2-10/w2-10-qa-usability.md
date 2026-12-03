---
status: draft
version: "0.2"
updated: 2026-11-19
task: W2-10
owner: M10
method: deliver-acceptance-criteria
review_status: pending
source_commit: fe24f9baa7d534b6e63c4cc5c676f2782410d6cc
---

# W2-10 — Kế hoạch kiểm thử QA & Usability

M10 phụ trách xây dựng kịch bản, chạy test, theo dõi lỗi, retest và lập QA Report theo [W2-10 trong kế hoạch Tuần 2](../../planning/week-02-plan.md#backlog).

File này gồm 16 test case, cách ghi kết quả, theo dõi lỗi và mẫu QA Report. [Báo cáo chuẩn bị kiểm thử](w2-10-qa-readiness-review.md#delivery) ghi 30 biến thể, dữ liệu cần nhận và câu hỏi cho PO. **Hiện các case đều NOT RUN**; phần đã làm là chuẩn bị tài liệu và kiểm tra công cụ.

Tra cứu: [Test case](#test-cases) · [Đầu vào cần nhận](#dependencies) · [Usability](#usability) · [Mẫu ghi kết quả](#evidence) · [Lỗi và retest](#issues) · [QA Report](#qa-report).

<a id="qa"></a>

## Phạm vi và cách ghi kết quả

M10 phụ trách QA; M02 chuẩn bị kịch bản/người thử; M08 review trải nghiệm AI; M09 review kỹ thuật/dữ liệu. Nguồn chính: [D03/D04/D06/D08/D09–D13](../../product/decision-log.md); D01/D02/D07 xác định người dùng, vùng thí điểm và giới hạn offline. Tài liệu tham khảo: [Screen Contracts v0.1](../../design/design-system.md#screens), [Mock Schema v0.1](../../design/design-system.md#mock), [Open Questions](../../research/open-questions.md).

Bản v0.2 ngày 19/11/2026 đang **draft, chờ review**. Mã QA dùng để quản lý kiểm thử. Hành vi sản phẩm căn cứ theo từng quyết định Dxx đã duyệt; phần còn chờ PO chốt được ghi TBD.

Luồng sinh lịch và kiểm tra ràng buộc dùng mock theo [phạm vi prototype Tuần 2](../../planning/week-02-plan.md#baseline). Kết quả ở vòng này chỉ đánh giá luồng và cách trình bày; chưa đánh giá chất lượng AI, provider hoặc độ chính xác của dữ liệu thực tế. D05 quy định AI thật đi qua backend khi được triển khai.

**Hiện trạng tại commit `fe24f9b`:** source đã có Expo Router và `FoundationScreen`; chưa có SC-01–06, fixture nghiệp vụ, điều phối luồng hoặc lưu trên thiết bị để chạy năm nhóm test. Căn cứ: `rg --files apps/mobile/src apps/api` và [Mobile README](../../../apps/mobile/README.md). Một số mô tả trong kế hoạch vẫn theo thời điểm trước khi có phần nền; cần M01/M09 đồng bộ.

### Quy tắc ghi kết quả

| Result | Khi nào được dùng |
| --- | --- |
| NOT RUN | Chưa thực hiện case trên build/runtime cụ thể. Ghi lý do chờ màn hình, fixture, thiết bị hoặc OQ; không dùng N/A để bỏ case thuộc phạm vi. |
| PASS | Đã chạy đủ bước/biến thể áp dụng, expected có nguồn được duyệt, actual phù hợp và có evidence truy xuất được. |
| FAIL | Đã chạy và actual trái expected đã xác định; tạo/link issue với bước tái hiện. |
| NOT VERIFIED | Đã thử nhưng bằng chứng, môi trường hoặc expected chưa đủ để kết luận; mô tả phần đã quan sát và phần còn thiếu. |
| N/A | Điều kiện không áp dụng cho phạm vi/build này; bắt buộc có lý do và nguồn phạm vi. Thiếu implementation hay OQ chưa chốt không phải lý do N/A. |

Các case dùng Given/When/Then để mô tả điều kiện, thao tác và kết quả mong đợi. Hành vi dẫn trực tiếp Dxx có căn cứ approved; nội dung thông báo, xử lý lỗi và quy tắc còn TBD cần chốt trước khi kết luận phần đó. Lịch dự kiến: D2 review kế hoạch test, D6 chạy prototype, D7 retest và báo cáo. Ngày/giờ cụ thể chưa được xác nhận.

### Năm nhóm kiểm thử và nguồn yêu cầu

| Nhóm case | D / SC | Điều kiện / thao tác dự kiến | Kết quả mong đợi / phần còn chờ | Bằng chứng / người review |
| --- | --- | --- | --- | --- |
| QA-W2-01 | D02/D03/D11/D12; SC01–03 | Nhập fixture hợp lệ → sinh mock → xem timeline | Năm trường bắt buộc; đúng vùng và 1–3 ngày. Validation/tiền tệ chờ OQ-01/02 | Dữ liệu đầu vào, build, thiết bị, ảnh chụp; M03/M09 |
| QA-W2-02 | D09/D13; SC04–05 | Sửa ít nhất hai mục trên nháp → kiểm tra → review → xác nhận nhóm | Lịch hiện hành giữ nguyên trước xác nhận; sau xác nhận áp dụng cả nhóm. Điều kiện xác nhận khi có xung đột chờ OQ-03 | Dữ liệu trước sửa/bản nháp/sau xác nhận, video hoặc log; M08/M10 |
| QA-W2-03 | D09/D13; SC04–05 | Sửa nháp, chưa xác nhận hoặc từ chối | Lịch hiện hành giữ nguyên; giữ/bỏ nháp sau từ chối còn TBD | Dữ liệu so sánh và bước thực hiện; M08/M10 |
| QA-W2-04 | D03/D05/D06; SC02/05 | Chọn nhánh lỗi/thiếu dữ liệu → xem trạng thái | Thể hiện đúng mức lỗi/chưa xác minh. Cách khôi phục, thử lại và canConfirm chờ review/OQ-03 | Fixture ID, cách vào nhánh lỗi, ảnh chụp; M08/M09 |
| QA-W2-05 | D04/D07; SC06 | Lưu, đóng/mở app; mô phỏng lỗi đọc/ghi theo hướng dẫn | D04 cần lưu thật trên thiết bị; chỉ giữ trong bộ nhớ là chưa đủ. Đọc khi mất mạng chờ OQ-04 | Thiết bị/runtime, thao tác đóng/mở, dữ liệu trước/sau; M09/M10 |

<a id="test-cases"></a>

### Luồng chính — nhập nhu cầu, xem timeline và xác nhận

<a id="case-qa-w2-01-1"></a>

#### QA-W2-01.1 — Tạo lịch qua timeline; D02/D03/D04/D10/D11, SC01–03.

**Given** fixture Đà Nẵng–Hội An 1–3 ngày, năm trường bắt buộc hợp lệ theo quy tắc được duyệt và chưa đăng nhập.

**When** nhập nhu cầu, yêu cầu sinh mock và nhận fixture thành công.

**Then** có lịch trình dạng timeline để xem, không bắt buộc đăng nhập theo D04. Đầu vào/fixture và quy tắc OQ-01/02 cần được xác nhận trước khi chạy case.

<a id="case-qa-w2-01-5"></a>

#### QA-W2-01.5 — Cơ sở ngân sách; D12, SC01.

**Given** form ngân sách và bộ giá trị hợp lệ đã được duyệt.

**When** lần lượt chọn theo người và cả nhóm.

**Then** có thể nhập tổng ngân sách theo người hoặc cả nhóm và nhận biết cơ sở đang chọn. Khoản bao gồm, tiền tệ và phép quy đổi còn TBD OQ-01; phần kiểm tra số tiền tính ra chờ quy tắc được chốt.

<a id="case-qa-w2-02-1"></a>

#### QA-W2-02.1 — Sửa nhiều mục trên nháp; D09/D13, SC04.

**Given** lịch hiện hành đã được chụp lại và các thao tác sửa đã được M03/M01 làm rõ.

**When** sửa ít nhất hai mục trên bản nháp trước xác nhận.

**Then** lịch hiện hành vẫn như trước khi sửa. Lưu dữ liệu gốc, bản nháp và lịch hiện hành để đối chiếu.

<a id="case-qa-w2-02-2"></a>

#### QA-W2-02.2 — Review hệ quả; D13, SC04–05.

**Given** bản nháp có nhiều thay đổi.

**When** yêu cầu kiểm tra và mở phần review.

**Then** hệ thống kiểm tra ràng buộc và trình bày hệ quả/xung đột trước xác nhận; kết quả kiểm tra không tự áp dụng vào lịch hiện hành. Danh mục hard/soft và điều kiện canConfirm còn TBD OQ-03.

<a id="case-qa-w2-02-3"></a>

#### QA-W2-02.3 — Xác nhận cả nhóm; D09/D13, SC05.

**Given** nhóm thay đổi đã được review và đủ điều kiện xác nhận theo quy tắc được duyệt.

**When** người dùng xác nhận nhóm đó một lần.

**Then** toàn bộ nhóm thay đổi đã review được áp dụng vào lịch hiện hành. So sánh dữ liệu trước sửa, bản nháp và sau xác nhận; nếu chỉ áp dụng một phần, ghi actual và issue. Chờ chốt canConfirm trước khi chạy nhánh này.

<a id="case-qa-w2-05-1"></a>

#### QA-W2-05.1 — Lưu và mở lại; D04/D07, SC06.

**Given** lịch hiện hành, cơ chế lưu và trường dữ liệu cần bảo toàn đã được làm rõ theo OQ-04.

**When** lưu theo quy tắc đã chốt, đóng tiến trình app rồi mở lại trên cùng thiết bị và đọc lịch đã lưu.

**Then** mở lại được lịch từ thiết bị mà không bắt buộc đăng nhập. Đối chiếu nội dung trước/sau; quay lại route hoặc giữ state trong memory chưa đủ chứng minh PASS. Không gỡ app/xóa dữ liệu; mở khi mất mạng kiểm tra riêng sau quyết định OQ-04.


### Trường hợp biên — đầu vào và quyền từ chối

<a id="case-qa-w2-01-2"></a>

#### QA-W2-01.2 — Thiếu trường bắt buộc; D11, SC01.

**Given** dữ liệu các trường khác hợp lệ.

**When** lần lượt để trống điểm đến/khu vực, ngày đi, số ngày, số người và ngân sách rồi thử yêu cầu sinh.

**Then** đầu vào thiếu trường bắt buộc không được coi là hợp lệ. Cách báo lỗi, hỏi lại và giữ input còn theo OQ-02; ghi riêng từng biến thể, không suy ra copy/default.

<a id="case-qa-w2-01-3"></a>

#### QA-W2-01.3 — Trường tùy chọn để trống; D11, SC01.

**Given** năm trường bắt buộc hợp lệ theo policy.

**When** để trống sở thích, phương tiện và điểm xuất phát.

**Then** các trường đó vẫn là tùy chọn. Cách xử lý dữ liệu thiếu, giá trị mặc định và bước tiếp theo chờ OQ-02; chưa có căn cứ để mặc định phương tiện là xe máy hoặc điểm xuất phát là vị trí thiết bị.

<a id="case-qa-w2-01-4"></a>

#### QA-W2-01.4 — Biên số ngày; D02/D11, SC01.

**Given** các trường khác hợp lệ, khu vực trong phạm vi.

**When** thử từng giá trị 1, 3, 0 và 4 ngày nếu UI cho nhập.

**Then** 1 và 3 nằm trong phạm vi; 0 và 4 không hợp lệ theo MVP đã duyệt. Nếu UI chỉ cho chọn 1–3, lưu bằng chứng giới hạn lựa chọn và ghi đúng phần đã thử. Thông báo và cách sửa đầu vào còn TBD OQ-02.

<a id="case-qa-w2-03-1"></a>

#### QA-W2-03.1 — Chưa xác nhận; D09/D13, SC04–05.

**Given** bản nháp có thay đổi và có thể đã kiểm tra thành công.

**When** người dùng chưa thực hiện xác nhận.

**Then** lịch hiện hành không nhận các thay đổi đó, kể cả khi kiểm tra thành công. Ghi trạng thái bản nháp và lịch hiện hành tại thời điểm quan sát; autosave hoặc timeout chưa có trong expected này.

<a id="case-qa-w2-03-2"></a>

#### QA-W2-03.2 — Từ chối; D09/D13, SC05.

**Given** có nhóm thay đổi đang chờ xác nhận và thao tác từ chối theo flow đã review.

**When** người dùng từ chối.

**Then** các thay đổi đó không được áp dụng vào lịch hiện hành. Giữ hay bỏ bản nháp sau từ chối còn TBD; không lấy một trong hai hành vi làm lỗi khi chưa có policy.


### Nhánh lỗi — sinh mock và lưu/đọc

Cách thể hiện và xử lý lỗi dưới đây là đề xuất từ Screen Contracts, cần M03/M08/M09 review và M01 chốt quy tắc liên quan. Hành vi không áp dụng thay đổi khi chưa xác nhận đã có căn cứ D09/D13.

<a id="case-qa-w2-04-1"></a>

#### QA-W2-04.1 — Sinh mock lỗi; D03/D05, SC02.

**Given** fixture lỗi xác định do M02/M09 bàn giao.

**When** chạy bước sinh với fixture đó.

**Then** lỗi không bị trình bày thành kết quả sinh thành công. Loading/error copy, retry/cancel/back và giữ input phải ghi expected sau review; chưa tự yêu cầu một hành động recovery cụ thể. Video/log phải chứng minh đúng error scenario, không chỉ chụp một màn hình lỗi.

<a id="case-qa-w2-04-2"></a>

#### QA-W2-04.2 — Kiểm tra nháp lỗi; D06/D09/D13, SC04–05.

**Given** lịch hiện hành, bản nháp và fixture constraint-check error.

**When** chạy kiểm tra.

**Then** bản nháp không tự được áp dụng khi kiểm tra lỗi; đề nghị UI thể hiện kiểm tra chưa thành công. Việc cho phép hay chặn xác nhận trong trường hợp này chờ OQ-03.

<a id="case-qa-w2-04-3"></a>

#### QA-W2-04.3 — Xung đột hoặc thiếu dữ liệu; D06/D13, SC05.

**Given** từng fixture hard conflict, soft conflict hoặc thiếu giờ/giá có nhãn mock/unknown.

**When** mở review.

**Then** đề nghị trình bày đúng xung đột/mức chưa xác minh, không đổi unknown thành verified/feasible. Quy tắc canConfirm, mức nghiêm trọng và recovery còn TBD OQ-03; kết quả mock không chứng minh lịch thực tế khả thi.

<a id="case-qa-w2-05-2"></a>

#### QA-W2-05.2 — Lỗi ghi local; D04, SC06.

**Given** lịch hiện hành và cách kích hoạt lỗi ghi có thể tái hiện do M09 bàn giao.

**When** thực hiện lưu nhưng thao tác ghi thất bại.

**Then** đề nghị không báo đã lưu thành công. Nội dung còn giữ, thông báo, retry và recovery phải theo OQ-04; chỉ ghi actual nếu expected chưa được duyệt.

<a id="case-qa-w2-05-3"></a>

#### QA-W2-05.3 — Lỗi đọc local; D04, SC06.

**Given** cách kích hoạt lỗi đọc có thể tái hiện do M09 bàn giao.

**When** mở lịch nhưng thao tác đọc thất bại.

**Then** đề nghị không trình bày như đã đọc thành công lịch được yêu cầu. Chính sách dữ liệu hỏng/khôi phục và recovery còn TBD OQ-04; không xóa dữ liệu thật của người thử để tạo lỗi.


Tổng cộng **16 case**: nhóm 01 có 5; nhóm 02 có 3; nhóm 03 có 2; nhóm 04 có 3; nhóm 05 có 3. Lưu kết quả riêng cho từng biến thể; chỉ kết luận PASS khi đã chạy đủ biến thể áp dụng. Kiểm tra phi chức năng và usability có bản ghi riêng, chưa tính trong tổng này.

<a id="dependencies"></a>

### Đầu vào cần nhận trước khi chạy

| Phần cần làm rõ/bàn giao | Case/phần bị ảnh hưởng | Đầu vào M10 cần nhận |
| --- | --- | --- |
| OQ-01/02: tiền tệ/phạm vi chi, input/default/validation | Nhóm 01; dữ liệu đầu vào của luồng xuyên suốt | Quyết định M01 + fixture M02 + Screen Contract được đồng bộ; không chỉ có giá trị minh họa |
| OQ-03: canConfirm, conflict, thiếu dữ liệu/check error | 02.2/02.3, nhóm 04 | Policy có nguồn; fixture từng nhánh và cách kích hoạt do M02/M09 bàn giao; M08 review nội dung |
| OQ-04: thời điểm/cơ chế lưu, đọc lại, draft, lỗi lưu | Nhóm 05; nhánh lưu draft/read-offline | Policy M01 + implementation/hướng dẫn M09; không thay local persistence bằng memory-only |
| Prototype và contracts | Tất cả case ứng dụng | Commit/build cụ thể, Screen/Component/Tokens/Mock version, cách chạy và danh sách phần đã triển khai từ các owner/M09 |
| Thiết bị và người thử | Runtime/a11y/usability | Thiết bị/OS khả dụng do nhóm xác nhận; M02 chuẩn bị người thực sự lập chuyến theo D01, chưa mặc định đã tuyển được |
| OQ-07: baseline/ngưỡng đánh giá | Kết luận khả thi/phù hợp/tốc độ theo D06 | Ngưỡng và cách đo được M01 xác nhận; không lấy thời gian mock làm độ trễ AI thật |

Có thể review UI bằng fixture có nhãn mock khi chưa có POI được xác minh. Phần đó chưa đủ để kết luận H02 hoặc tính khả thi của lịch thực tế. Tích hợp AI/API/MySQL thật nằm ngoài phạm vi prototype Tuần 2.

### Checklist giao diện và accessibility

Checklist dưới đây đề xuất cách kiểm tra theo [Mobile UI/UX Skill](../../../.agents/skills/mobile-uiux-pro-max/SKILL.md); các ngưỡng đánh giá sản phẩm D06 vẫn cần PO chốt. Vòng này kiểm tra một theme theo phạm vi Tuần 2; dark mode, quyền truy cập và offline chỉ áp dụng khi có trong phạm vi được duyệt.

- [ ] Token/props/screens/schema khớp version bàn giao; labels tiếng Việt và tên địa điểm dài được review.
- [ ] Với theme thực dùng, đo contrast cặp text/background: 4.5:1 text thường, 3:1 large text/UI khi áp dụng theo skill; ghi cặp màu và cách đo. Không lấy contrast trên bộ token mẫu upstream làm kết quả app.
- [ ] Đo vùng chạm trên OS được thử theo hướng dẫn skill (44pt iOS/48dp Android); ghi kích thước/vị trí thực. Source lint chưa chứng minh vùng chạm runtime.
- [ ] Thử cỡ chữ lớn, mốc 200% khi OS/runtime hỗ trợ; ghi setting thực tế, clipping/overlap và khả năng cuộn. Thiếu môi trường thì NOT RUN/NOT VERIFIED, không suy ra từ source.
- [ ] Dùng TalkBack hoặc VoiceOver theo thiết bị có sẵn: đọc label/role/state, thứ tự focus, thao tác xác nhận/từ chối và thông báo lỗi. Các hành động chính phải được kiểm tra trực tiếp; chưa có thiết bị thì ghi rõ.
- [ ] Error/unknown/đang chờ xác nhận không chỉ phân biệt bằng màu; nội dung mock và giới hạn kiểm chứng rõ. M08 review cách diễn đạt.
- [ ] Loading/success/error đúng fixture; thiếu màn hình không được coi là N/A. Permission-denied chỉ N/A khi build không xin quyền và có lý do; full offline AI/map/queue ngoài phạm vi. Đọc local khi mất mạng tiếp tục chờ OQ-04.
- [ ] Kiểm tra evidence/network phù hợp với M09 để xác nhận prototype mock-only; source review riêng chưa đủ khẳng định không có real network runtime.

<a id="usability"></a>

### Usability — giao nhiệm vụ và ghi quan sát

M02 chuẩn bị người thử theo PER-01/D01 và bối cảnh D02, xác nhận đồng ý tham gia/ghi hình nếu có. M10 điều phối và ghi nhận. Chưa xác nhận số người, lịch hoặc kết quả buổi thử. Buổi walkthrough nội bộ cần ghi đúng loại, tách khỏi nghiên cứu với người dùng mục tiêu.

| Nhóm case | Lời giao nhiệm vụ trung tính đề nghị | Quan sát cần thu |
| --- | --- | --- |
| 01 | Với bộ dữ liệu chuyến đi được giao, hãy tạo lịch và cho biết bạn hiểu kế hoạch của từng ngày thế nào. | Điểm do dự, nhập sai, đọc timeline, hoàn thành hay cần hỗ trợ |
| 02 | Hãy thay đổi ít nhất hai mục, xem ảnh hưởng và quyết định có dùng các thay đổi đó không. | Phân biệt nháp/hiện hành, hiểu hệ quả và thời điểm thay đổi có hiệu lực |
| 03 | Bạn đổi ý và muốn giữ lịch trước khi chỉnh; hãy thực hiện theo cách bạn thấy phù hợp. | Có vô tình áp dụng thay đổi không; thao tác/quãng dừng và lời giải thích của người thử |
| 04 | Trong tình huống thông báo lỗi hoặc thiếu thông tin được giao, hãy cho biết bạn hiểu kết quả đến đâu và sẽ làm gì tiếp. | Có nhầm mock/unknown thành thông tin đã xác minh không; tìm được recovery nếu policy đã có |
| 05 | Hãy giữ lại lịch, đóng app và tìm lại lịch sau khi mở app. | Có tìm được lịch, có hiểu trạng thái lưu; dữ liệu trước/sau và trợ giúp cần thiết |

Để người thử tự tìm cách làm trước khi hướng dẫn. Nếu cần trợ giúp, ghi nội dung và thời điểm hỗ trợ. Ghi riêng thời gian thao tác/thời gian chờ, kết quả completed/assisted/not completed, nhận xét và câu nói thực tế theo mã người thử ẩn danh và case. Khi chưa có baseline/ngưỡng OQ-07, chỉ báo quan sát trong phạm vi buổi thử. Thông tin liên hệ, dữ liệu nhạy cảm và thông tin đăng nhập phải được loại khỏi bằng chứng công khai.

<a id="evidence"></a>

### Mẫu ghi kết quả khi nhận build

Dùng mẫu dưới cho từng lần thử, biến thể và thiết bị; đặt execution ID riêng và giữ lịch sử khi retest. Với build có thay đổi chưa commit, ghi base commit kèm diff để xác định đúng mã đã thử. Mẫu hiện chưa có dữ liệu thực thi.

```text
Execution ID / task / case / biến thể:
Ngày giờ thực hiện, timezone / người thực hiện:
Commit đầy đủ / build ID hoặc base commit + diff artifact:
App version / contract versions:
OS + version / thiết bị hoặc emulator / Expo Go hay development build + version:
Network / theme / text-size / screen reader / trạng thái dữ liệu local:
Fixture ID + version / loại phiên: functional, internal walkthrough hoặc target-user:
Preconditions / dữ liệu đầu vào (đã ẩn danh):
Steps (đánh số, tái hiện được):
Expected / Dxx + policy/contract section/version / phần còn TBD:
Actual (quan sát thực tế):
Evidence (file/link screenshot, video, log hoặc snapshot, có mốc tương ứng):
Result: NOT RUN | PASS | FAIL | NOT VERIFIED | N/A
Lý do chưa kết luận hoặc lý do N/A:
Issue ID nếu có / owner tiếp nhận / fix reference:
Retest execution ID / regression liên quan:
```

Bằng chứng cần mở được, khớp build/case và thể hiện đủ thao tác đã chạy. Nhóm 02/03 cần dữ liệu trước sửa, bản nháp và sau xác nhận/từ chối; nhóm 05 cần bằng chứng đóng/mở tiến trình và so sánh dữ liệu. Chỉ điền người thực hiện, thời gian, actual và kết quả khi có lần chạy tương ứng.

<a id="issues"></a>

### Theo dõi lỗi và retest

Chưa có issue ứng dụng từ lần chạy W2-10 vì các case chưa được thực hiện. Khi ghi nhận lỗi, dùng mã tạm `QA-W2-ISS-NNN`, liên kết execution/case và nguồn expected. M10 ghi lỗi, người phụ trách module xử lý, M08/M09 review theo chuyên môn. Vấn đề thuộc contract/OQ chưa chốt được ghi là câu hỏi cần quyết định.

| Trường của mỗi issue | Nội dung bắt buộc |
| --- | --- |
| ID / title / state / loại | Runtime defect, usability observation, dependency hoặc specification question; không trộn các loại khi tổng hợp lỗi |
| Case / D / source | Expected có nguồn và section/version; nêu rõ TBD nếu là câu hỏi |
| Build / environment / fixture | Cùng thông tin truy xuất như execution; frequency thực tế nếu đã thử lặp |
| Steps / expected / actual / evidence | Bước đánh số; mô tả khác biệt quan sát được; file/link bằng chứng |
| Severity / priority / owner / reviewer | Severity đề nghị kèm tác động; priority/owner tiếp nhận do nhóm xác nhận, không tự cam kết lịch sửa |
| Fix / retest / closure | Commit/build fix, execution retest, regression đã thử, lý do đóng hoặc mở lại |

Severity sau đây là quy ước QA **đề nghị review**, không thay quyền PO: P0 sự cố nghiêm trọng như mất dữ liệu không khôi phục/lộ thông tin trong phạm vi thử; P1 chặn luồng cốt lõi, áp dụng khi chưa xác nhận hoặc báo lưu thành công nhưng không mở lại được; P2 lỗi có đường tiếp tục nhưng ảnh hưởng dùng/hiểu; P3 lỗi trình bày ít ảnh hưởng. M10 ghi tác động thực tế để M01/M09 thống nhất severity và priority; thiếu implementation ở giai đoạn chưa bàn giao là dependency, không mặc định P1.

Luồng đề nghị: OPEN → IN PROGRESS → READY FOR RETEST → CLOSED; còn tái hiện thì REOPENED. READY FOR RETEST cần owner cung cấp fix reference/build và cách thử; không đóng chỉ vì có commit. Câu hỏi chưa có expected giữ NEEDS DECISION và chuyển M01/M03, không coi là lỗi đã sửa. Owner tiếp nhận theo phân công module trong [kế hoạch](../../planning/week-02-plan.md#backlog), chưa tự gán cá nhân mới.

Retest D7 dự kiến:

1. Giữ bản ghi thất bại và issue gốc; xác nhận build đã sửa, fixture và thay đổi quy tắc/contract nếu có.
2. Chạy lại đúng bước và biến thể trên môi trường tương đương. Nếu đổi môi trường, ghi phần chưa xác minh.
3. Chạy regression liên quan: sửa/xác nhận/từ chối cho thay đổi bản nháp; lưu/đóng/mở lại cho dữ liệu trên thiết bị. Nhờ M09 xác định thêm phạm vi ảnh hưởng nếu cần; liệt kê case đã chạy và còn chờ.
4. Tạo execution mới với expected/actual/evidence. Hết tái hiện và đủ bằng chứng thì đề nghị CLOSED; còn lỗi thì REOPENED; chưa đủ kiểm tra thì NOT VERIFIED. Nếu quy tắc thay đổi, liên kết quyết định mới và giữ lịch sử expected/kết quả cũ.

<a id="qa-report"></a>

### QA Report — tình trạng trước khi chạy test

| Mục | Ghi nhận ngày 19/11/2026 |
| --- | --- |
| Phạm vi / version | W2-10, kế hoạch QA v0.2 draft; source được rà soát tại `fe24f9b`; chưa chạy case nghiệp vụ |
| Cách rà soát | Đọc Dxx/OQ/contracts, kiểm kê source bằng `rg --files apps/mobile/src apps/api`, đối chiếu Mobile README |
| Môi trường | Windows; dự kiến chạy Android emulator. [Kết quả kiểm tra công cụ](w2-10-qa-readiness-review.md#environment) ghi riêng; chưa mở app để chạy case |
| Hiện trạng bàn giao | Có Expo shell; SC-01–06, fixture nghiệp vụ và local persistence chưa có trong source baseline |
| Kết quả test | 16 case NOT RUN; PASS 0, FAIL 0, NOT VERIFIED 0, N/A 0. Các biến thể, accessibility và usability cũng chưa chạy |
| Issue / retest | Chưa có lỗi ứng dụng hoặc retest từ test execution. ENV-M10-01 được theo dõi riêng là vướng mắc môi trường |
| Usability | Chưa xác nhận runtime, người thử hoặc lịch; chưa có buổi thử hay dữ liệu quan sát |
| Kết quả tham khảo từ W2-09 | Mobile README ghi typecheck/export/validator của lần dựng nền; M10 chưa chạy lại. Các kết quả đó chưa chứng minh các case nghiệp vụ đạt |
| Đầu vào còn chờ | OQ-01–04/OQ-07; review contracts/fixtures; prototype, thiết bị hoạt động và người thử. Chi tiết ở bảng đầu vào phía trên |
| Việc cần M01/M09 đồng bộ | Mô tả app/version/router trong kế hoạch cũ chưa khớp source hiện tại; cần cập nhật hiện trạng và phạm vi theo phân công |
| Kết luận M10 | Đã chuẩn bị kế hoạch test và mẫu ghi kết quả. Chưa đủ đầu vào để chạy test/nghiệm thu prototype; review M08/M09 và xác nhận M01 còn PENDING |

Sau khi chạy test, cập nhật build/môi trường, case và biến thể đã chạy, số kết quả trên tổng phạm vi, issue theo mức độ/trạng thái, retest/regression và quan sát usability. Ghi lý do cho phần NOT RUN/NOT VERIFIED/N/A, việc tiếp theo và người review. Báo cáo D6/D7 cần các kết quả thực tế này. P0/P1 còn mở phải được xử lý hoặc báo chưa đạt; giữ nguyên kết quả quan sát để M01 quyết định nghiệm thu theo D08.

<a id="readiness"></a>

### Checklist review D2

Các mục dưới đang chờ xác nhận. Trước khi chạy từng nhánh cần có:

- [ ] M01 trả lời OQ liên quan và có nguồn expected; phần còn TBD được ghi rõ/chặn riêng.
- [ ] M03/M06/M07 review steps; M02 bàn giao fixture/version và người thử nếu làm usability.
- [ ] M08 review AI copy/error/unknown; M09 review mock triggers, build và cách thu bằng chứng local persistence.
- [ ] Có build/commit, thiết bị/runtime và người thực hiện; các case thuộc phạm vi được bàn giao, quyền test phù hợp.
- [ ] M10 rà traceability và mẫu execution/issue/retest; reviewer xác nhận hoặc ghi pending bằng bằng chứng thực.

M10 xác nhận phần đủ điều kiện kiểm thử; M08 review trải nghiệm AI, M09 review kỹ thuật/dữ liệu, M01 chốt quy tắc và nghiệm thu sản phẩm. Đánh dấu checklist khi có bằng chứng xác nhận tương ứng.
