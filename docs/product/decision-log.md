---
status: draft
updated: 2026-11-30
---

# Decision Log — AI Travel

## Quy tắc và nguồn phê duyệt

File có status draft vì sổ còn các mục chưa chốt. Mỗi quyết định có status riêng: approved hoặc proposed; `approval: approved by PO` chỉ áp dụng cho nội dung người dùng đã xác nhận; phần còn mở trong cùng mục không được coi là đã duyệt. Không có PRD, yêu cầu chi tiết hay quyền viết code được suy ra từ lần xác nhận này.

**PO-2026-11-18-01:** tin nhắn người dùng trong phiên làm việc ngày 18/11/2026, bắt đầu “Xác nhận đợt đầu: soạn draft bước 1-6 theo audit”. Người dùng chốt bốn nội dung được trích ở D02, D03, D09, D10 dưới đây. Đây là nguồn phê duyệt trực tiếp, không phải kết quả nghiên cứu. Không suy ra phân công hay quyền phê duyệt thường trực của các thành viên khác.

**PO-2026-11-18-02:** tin nhắn người dùng “Đây là câu trả lời cho 8 câu hỏi”, xác nhận tám nội dung được ghi dưới đây. Phê duyệt này không xác thực thêm số liệu nghiên cứu và không cho phép tạo PRD, viết code hay commit.

**PO-2026-11-18-03:** người dùng trả lời “mới” khi được hỏi về hệ mã M01/M08/M09/M10. Đây là hệ mã phân công mới, không ánh xạ sang Member 01/08/09/10 trong nghiên cứu. Trước lần xác nhận này chưa tìm thấy định nghĩa chính thức cho các mã M trong repo, AGENTS.md hoặc PO-SKILLS.md. Vai trò chỉ ghi đúng theo PO-2026-11-18-02; chưa có tên cá nhân.

Giữ D01–D08 theo [Summary](../research/summary.md), mục “Sổ quyết định cần hoàn tất”. D09–D10 là mã mới cho hai nội dung chưa có mã riêng. Nhãn “cần chốt” và Must/P0 trong nghiên cứu cũ là lịch sử/đề xuất, không thay thế các quyết định tại đây. Nghiên cứu cũ được giữ nguyên theo yêu cầu.

## D01 — Persona chính

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-02.
- Nội dung chốt: sinh viên và người trẻ 18–25 tuổi đi du lịch tự túc; lý do PO nêu là phù hợp nhất với mẫu nghiên cứu hiện tại.
- Căn cứ nghiên cứu tham khảo: INS-06, INS-12 trong [Evidence Register](../research/evidence-register.md). Nhóm tuổi khảo sát 18–22 không trùng hoàn toàn phạm vi 18–25; đây là lựa chọn sản phẩm của PO, không phải kết luận rằng khảo sát đã đại diện đầy đủ nhóm 18–25.
- Đóng câu hỏi chọn persona; tiêu chí tuyển người thực sự lập kế hoạch và xác minh nhu cầu vẫn cần thực hiện.

### Lịch sử trước lần xác nhận thứ hai

<details>
<summary>Bản ghi trước đó, không phải trạng thái hiện hành</summary>

#### D01 — Persona chính

- historical-status: proposed
- historical-approval: pending
- Đề xuất: ưu tiên vai trò người trực tiếp lập kế hoạch, rồi chọn một nhóm cụ thể sau đối soát; chưa chọn Minh Anh/Nam/Trang.
- Ưu điểm: tập trung người thực hiện tác vụ. Hạn chế: chưa biết khả năng tuyển và mức đau theo nhóm.
- Căn cứ: INS-06, INS-12; [Personas](../research/personas.md), [Survey Methodology](../research/survey-methodology.md).
- PO cần chốt: nhóm ưu tiên và tình huống dùng; là đầu vào tuyển mẫu V01.

</details>

## D02 — Khu vực và độ dài chuyến

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-01.
- Nội dung chốt: “Khu vực: Đà Nẵng - Hội An, chuyến 1-3 ngày. Ví dụ 4 ngày trong budget-research.md chỉ là minh họa”.
- Hiệu lực: ví dụ 4 ngày trong [Budget Research](../research/budget-research.md) không mở rộng MVP; đề xuất vùng có Huế tại [Hotel & Transport](../research/hotel-transport-research.md) không thêm Huế vào phạm vi.
- Trường ngày đi là bắt buộc, điểm xuất phát/kết thúc và phương tiện là tùy chọn theo D11; giờ cụ thể và quy tắc mặc định chưa chốt.

## D03 — Phạm vi MVP

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-01.
- Nội dung chốt: “MVP: nhập nhu cầu có cấu trúc -> sinh lịch trình -> chỉnh sửa. Chatbot ngân sách, cộng tác, thực chi để sau”.
- Hiệu lực: ưu tiên chat input, budget chatbot, cộng tác hoặc thực chi trong [Competitor Research](../research/competitor-research.md), [Budget Research](../research/budget-research.md), [AI Technology](../research/ai-technology.md) không được tự đưa vào MVP.
- Bổ sung được PO duyệt tại D04/D07 (lưu/offline), D11 (đầu vào), D12 (ngân sách), D13 (sửa bản nháp). Nguồn giá, booking/link đặt dịch vụ và các chi tiết chưa ghi approved vẫn còn mở.

## D04 — Đăng nhập và lưu lịch trên thiết bị

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-02.
- Nội dung chốt: không bắt buộc đăng nhập; lưu lịch trên thiết bị và mở lại được. Offline để sau, tham chiếu D07.
- Phạm vi phê duyệt không bao gồm tài khoản bắt buộc, đồng bộ cloud, chia sẻ, cộng tác hoặc khôi phục sau gỡ app/đổi máy.
- Còn mở: lưu tự động hay chủ động, thời điểm lưu, bản nháp có được lưu không, xóa/khôi phục và xử lý lỗi lưu. Chia sẻ chỉ đọc chưa được quyết định; cộng tác đã hoãn ở D03.

### Lịch sử trước lần xác nhận thứ hai

<details>
<summary>Bản ghi trước đó, không phải trạng thái hiện hành</summary>

#### D04 — Đăng nhập, lưu và chia sẻ

- historical-status: proposed
- historical-approval: pending
- Đề xuất: giữ luồng cốt lõi tập trung một người lập kế hoạch; PO chọn có cần lưu lâu dài/tài khoản hay không. Không thêm cộng tác đã hoãn tại D03.
- Ưu điểm của chưa bắt buộc tài khoản: giảm bước cản. Hạn chế: chưa xác định cách lấy lại lịch, đổi thiết bị và bảo vệ dữ liệu; chưa chọn local/cloud.
- Căn cứ: [Summary](../research/summary.md), D04 và T08; INS-12 không chứng minh nhu cầu cộng tác.
- PO cần chốt: yêu cầu lưu/quay lại và chia sẻ chỉ đọc có cần không; chia sẻ chưa được duyệt.

</details>

## D05 — Định hướng dữ liệu và API

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-02.
- Nội dung chốt: dữ liệu POI do nhóm xác minh; AI gọi qua backend; ưu tiên gói miễn phí có giới hạn.
- Phạm vi approved chỉ là trách nhiệm/định hướng trên. “Ưu tiên miễn phí” không phải cam kết đủ quota hoặc phê duyệt mọi khoản vượt hạn mức.
- Còn mở: provider/model, quyền sử dụng dữ liệu, quota thực, mức chi trần, fallback khi hết hạn mức, tiêu chuẩn/chu kỳ xác minh và xử lý dữ liệu thiếu. Chưa phê duyệt giá hay ký kết dịch vụ.
- Căn cứ phụ thuộc: INS-08–09, [Data Feasibility](../research/data-feasibility.md); phân công mã mới tại D08.

### Lịch sử trước lần xác nhận thứ hai

<details>
<summary>Bản ghi trước đó, không phải trạng thái hiện hành</summary>

#### D05 — Nguồn dữ liệu và ngân sách API

- historical-status: proposed
- historical-approval: pending
- Đề xuất: kiểm chứng dữ liệu có nguồn cho một hành trình trước chọn tích hợp; chỉ chọn provider sau đối chiếu giấy phép, độ phủ, độ mới và chi phí.
- Ưu điểm: giảm nguy cơ lịch bịa và chi phí bất ngờ. Hạn chế: cần công sức kiểm tra, có thể chưa đủ dữ liệu.
- Căn cứ: INS-08–09, [Data Feasibility](../research/data-feasibility.md).
- PO cần chốt: ai cung cấp/xác minh dữ liệu, mức chi cho thử nghiệm và vận hành, yêu cầu nguồn và chính sách thiếu dữ liệu. Chưa có giá/provider được duyệt.

</details>

## D06 — Ưu tiên đánh giá MVP

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-02.
- Nội dung chốt: tính khả thi của lịch trình trước, mức phù hợp sau, rồi tốc độ.
- Chỉ thứ tự ưu tiên được approved. Chưa duyệt baseline, ngưỡng số, tập kiểm thử, cỡ mẫu, độ trễ/chi phí chấp nhận hoặc ngày review.
- Còn mở: định nghĩa ràng buộc cứng, điều kiện lịch đạt/không đạt, cách chấm mức phù hợp và quy tắc đánh đổi. Xem [Validation Plan](../research/validation-plan.md); bản đó chưa được sửa trong lần này.

### Lịch sử trước lần xác nhận thứ hai

<details>
<summary>Bản ghi trước đó, không phải trạng thái hiện hành</summary>

#### D06 — Chỉ số, ngưỡng và thời hạn đánh giá

- historical-status: proposed
- historical-approval: pending
- Đề xuất: đo baseline cách làm hiện tại; chốt ngưỡng về hoàn thành, thời gian, khả thi, độ tin cậy, chi phí/độ trễ trước đánh giá chính.
- Ưu điểm: quyết định dựa trên tác vụ. Hạn chế: chưa có baseline/cỡ mẫu và chưa thể cam kết ngưỡng số.
- Căn cứ: INS-01–05; [Validation Plan](../research/validation-plan.md).
- PO cần chốt: mục tiêu ưu tiên, mức lỗi/chi phí/độ trễ chấp nhận, kế hoạch lấy baseline và ngày review.

</details>

## D07 — Offline hoãn sau MVP

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-02.
- Nội dung chốt: offline để sau; vẫn phải lưu lịch trên thiết bị và mở lại được theo D04.
- Không tự diễn giải “offline để sau” thành cấm đọc dữ liệu local hoặc yêu cầu toàn bộ luồng hoạt động khi mất mạng.
- Cần làm rõ ranh giới: mở lịch local khi không mạng có bắt buộc không; không tự thêm yêu cầu này hoặc bỏ yêu cầu lưu. Không phê duyệt sinh/chỉnh AI offline.

### Lịch sử trước lần xác nhận thứ hai

<details>
<summary>Bản ghi trước đó, không phải trạng thái hiện hành</summary>

#### D07 — Offline

- historical-status: proposed
- historical-approval: pending
- Đề xuất: tách nhu cầu xem lại lịch khi mất mạng khỏi sinh/chỉnh bằng AI; đánh giá sau khi quyết định lưu tại D04.
- Ưu điểm: tránh đồng nhất offline với toàn bộ hệ thống hoạt động không mạng. Hạn chế: bất tiện khi đi thực tế nếu không xem lại được lịch.
- Căn cứ: [Summary](../research/summary.md), T06/T08; [Itinerary Research](../research/itinerary-research.md), sử dụng trong chuyến.
- PO cần chốt: có bắt buộc xem lịch offline trong MVP không; chưa mặc định “có” hoặc “không”.

</details>

## D08 — Người duyệt và trách nhiệm — hệ mã mới

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-02.
- M01/PO: duyệt sản phẩm.
- M08: kiểm tra AI.
- M09: kiểm tra kỹ thuật/dữ liệu.
- M10: kiểm thử.
- Xác nhận hệ mã mới: PO-2026-11-18-03. Không suy ra danh tính, ánh xạ Member xx, hoặc chuyển quyền duyệt sản phẩm sang người kiểm tra.
- Còn mở: tên/liên hệ nếu cần giao việc, lịch review, tài liệu bàn giao và cách ghi kết quả kiểm tra. Không coi phân công là bằng chứng công việc đã hoàn thành.

### Lịch sử trước lần xác nhận thứ hai

<details>
<summary>Bản ghi trước đó, không phải trạng thái hiện hành</summary>

#### D08 — Người duyệt và trách nhiệm

- historical-status: proposed
- historical-approval: pending
- Đề xuất: chỉ định người duyệt sản phẩm, người kiểm tra dữ liệu và người đánh giá kỹ thuật; ghi rõ đầu ra mỗi người chịu trách nhiệm.
- Ưu điểm: tránh nhầm tài liệu draft là phê duyệt. Hạn chế: chưa có tên và nguồn lực được giao.
- Căn cứ: [Summary](../research/summary.md), kế hoạch bàn giao và D08.
- PO cần chốt: người/nhóm phụ trách, quyền quyết định và lịch review. Không lấy danh sách thành viên trong research làm phân công mới.

</details>

## D09 — Quyền xác nhận thay đổi

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-01.
- Nội dung chốt: “Hệ thống chỉ đề xuất thay đổi, người dùng xác nhận mới áp dụng”.
- Hiệu lực: không tự thay lịch hiện tại. Khi từ chối hoặc chưa xác nhận, đề xuất không được áp dụng. Câu “Backend tự động thay thế” trong [Itinerary Research](../research/itinerary-research.md) không có hiệu lực phê duyệt hành vi tự thay.
- D13 bổ sung xác nhận cả nhóm thay đổi trên bản nháp sau kiểm tra và hiển thị hệ quả/xung đột. Thiết kế chi tiết, undo/versioning chưa được duyệt.

## D10 — Timeline và bản đồ

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-01.
- Nội dung chốt: “Bản đồ không bắt buộc cho MVP (timeline là bắt buộc)”.
- Hiệu lực: FR06 timeline + map trong [Itinerary Research](../research/itinerary-research.md) không bắt buộc làm map; map có thể hoãn. Không loại nhu cầu dữ liệu di chuyển khi kiểm tra tính khả thi (INS-08).
- Chưa quyết định: chi tiết tương tác timeline và có làm map ở đợt sau hay không.

## D11 — Đầu vào bắt buộc và tùy chọn

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-02, câu 2.
- Bắt buộc: điểm đến/khu vực, ngày đi, số ngày, số người, ngân sách.
- Các trường khác, gồm sở thích, phương tiện, điểm xuất phát, là tùy chọn. Không tự biến trường tùy chọn thành bắt buộc.
- D02 vẫn giới hạn khu vực Đà Nẵng–Hội An, 1–3 ngày; trường điểm đến không mở rộng địa lý.
- Còn mở: giá trị mặc định/luồng hỏi lại khi thiếu trường tùy chọn, kiểm tra ngày/số người/ngân sách, cách tính ngày và phạm vi tiền tệ. Chưa chọn schema.

## D12 — Cách nhập ngân sách

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-02, câu 3.
- Nhập tổng ngân sách chuyến đi, cho phép chọn cơ sở tính theo người hoặc cả nhóm.
- Còn mở: những khoản bao gồm, tiền tệ, cách quy đổi cho trẻ em/nhóm, thuế/phí và khoản dự phòng. Không tự coi bảng giá ví dụ là giá thật hoặc ngân sách nhập là thực chi.
- Liên quan D11; chatbot ngân sách và thực chi vẫn hoãn theo D03.

## D13 — Sửa bản nháp và xác nhận cả nhóm thay đổi

- status: approved
- approval: approved by PO
- Nguồn: PO-2026-11-18-02, câu 7.
- Người dùng sửa nhiều mục trên bản nháp; hệ thống kiểm tra ràng buộc và hiển thị hệ quả/xung đột; người dùng xác nhận cả nhóm thay đổi một lần.
- Hệ thống không áp dụng vào lịch hiện hành khi chưa xác nhận. Việc sửa bản nháp không đồng nghĩa áp dụng vào lịch hiện hành.
- Liên quan D03 (luồng MVP) và D09 (quyền xác nhận). Quyền xác nhận được ghi trực tiếp ở D09; không đổi mã D03 theo cách dẫn tắt trong tin nhắn.
- Còn mở: phân loại xung đột cứng/mềm, có chặn xác nhận khi xung đột cứng hay không, trạng thái kiểm tra lỗi và cách hủy bản nháp. Chưa tự phê duyệt undo/versioning.

## Đối chiếu nội dung chưa đồng bộ trong docs/

- Đã cập nhật các dòng trạng thái quyết định trong research-synthesis, summary, data-feasibility, validation-plan, survey-methodology, evidence-register, product README và roadmap theo D01–D13. Các quyết định đã chốt không còn được liệt kê như việc cần quyết định lại; chi tiết provider/quota/chi phí, ngưỡng đo, lịch review và hành vi lưu còn mở vẫn giữ nguyên.
- Đã bổ sung frontmatter: README dùng draft, roadmap dùng proposed, research cũ dùng reference kèm note ưu tiên decision-log. Mục lục docs/README.md đã cập nhật theo frontmatter; conversion-manifest.json không áp dụng status sản phẩm và giữ nguyên nội dung.
- Mã địa điểm trong destination-preferences và archive đã đổi thành POI-01–POI-15; D01–D13 chỉ dùng cho quyết định. PER-01 định danh persona ưu tiên trong AI Context và Problem Statement.
- Các điểm còn lệch trong research cũ: tự động thay lịch (Itinerary), map bắt buộc (Itinerary/đề xuất ưu tiên), bảy nhóm đầu vào (Itinerary), chatbot (Budget/AI Technology/Competitor) và vùng có Huế (Hotel & Transport): **giữ nguyên làm bằng chứng, status reference, ưu tiên decision-log**. Không dùng những đề xuất này để mở rộng MVP hoặc thay đổi D02/D03/D09/D10/D11/D13.
- M01/M08/M09/M10 là hệ mã mới theo xác nhận PO; không đồng nhất với Member xx trong research. Khoảng tuổi khảo sát 18–22 khác persona 18–25 là giới hạn bằng chứng, không tự sửa số liệu.
- D04/D07 vẫn cần làm rõ việc mở lịch local khi mất mạng. Các OQ-01–OQ-10 chưa được đóng thêm; việc đồng bộ tài liệu không tạo kết quả validation hay phê duyệt yêu cầu mới.

## Những phần chưa được phê duyệt

Các chi tiết còn mở trong D04–D07 và D11–D13; dữ liệu khảo sát gốc, baseline và kết quả validation; lịch review; PRD/backlog. File vẫn status draft, không đồng nghĩa toàn bộ problem statement hoặc validation plan đã được duyệt. Danh sách theo dõi tại [Open Questions](../research/open-questions.md).

<a id="m01-week2-proposals"></a>
<a id="po-2026-11-20-01"></a>

## M01 — Quyết định bổ sung Tuần 2 ngày 20/11/2026

- record: PO-2026-11-20-01
- status: draft
- approval: approved by PO chỉ cho các mục approved trong bảng; các chi tiết pending chưa được duyệt
- execution_authorized: false
- Người duyệt: M01 — PO/Team Leader; ngày 20/11/2026.
- Nguồn trực tiếp: tin nhắn người dùng bắt đầu “Tôi là M01 – PO/Team Leader của AI Travel”, gồm năm nhóm quyết định và sáu yêu cầu đồng bộ.
- Phạm vi: prototype Tuần 2. Không suy ra phê duyệt production, thuật toán thật, toàn bộ contract hoặc lệnh code.

### Đối chiếu D01–D13

Không phát hiện mâu thuẫn với D01–D13 trong phạm vi nội dung được xác nhận. Giữ nguyên văn các mục D01–D13 và lịch sử phê duyệt trước đó; bản ghi này bổ sung chi tiết Tuần 2, không tạo mã D14 hoặc đổi nghĩa mã gốc. D07 tiếp tục hoãn offline đầy đủ/AI offline; yêu cầu đọc lịch đã lưu khi mất mạng là phần làm rõ D04/D07, không mở toàn bộ luồng offline. Giới hạn sửa giờ/tên là giới hạn prototype, không đổi định hướng MVP D03/D13.

Những câu “còn mở” trong các bản ghi ngày 18/11 là trạng thái tại thời điểm đó; từ 20/11 áp dụng bảng bổ sung dưới đây cho đúng phần đã được duyệt. Open Questions trong Research giữ làm nguồn lịch sử, không bị sửa trong lần đồng bộ này.

### Nội dung được PO xác nhận — nguồn ưu tiên hiện hành cho Tuần 2

| Nhóm / mã liên quan | status / approval | Kết quả được xác nhận | Giới hạn / review còn cần |
| --- | --- | --- | --- |
| Visual T-02 — D03/D10 | approved / approved by PO | Hướng chàm–vàng nghệ, nền trắng. | Duyệt hướng visual; không mặc định phê duyệt mọi HEX/alias/state trong toàn bộ token table, không duyệt brand production. |
| Font T-03 | approved / approved by PO | Sử dụng font hệ thống. | Family mapping/weight/tabular numbers và platform implementation chờ M09 review. |
| Spacing/radius T-04 | approved / approved by PO, có điều kiện | Theo M04: spacing 4/8/16/24/32; radius control/card/panel/pill 12/16/20/999; phải đáp ứng khả năng đọc và tương tác mobile. | M05 consumer review, M10 kiểm tra layout/text scaling; không ghi điều kiện đã đạt khi chưa kiểm thử. ScreenInset, target, elevation và các token khác không tự được duyệt theo T-04. |
| OQ-01 — D12 | approved / approved by PO trong phạm vi nêu | VND; giữ lựa chọn ngân sách theo người hoặc cả nhóm. Phải hiển thị rõ khoản được tính và khoản không bao gồm. | Danh sách khoản bao gồm/loại trừ cụ thể, phép quy đổi, precision/rounding và giới hạn tiền vẫn pending. Không tự áp ngưỡng 1 triệu/người. |
| OQ-02 — D02/D11 | approved / approved by PO trong phạm vi nêu | Số người 1–10; giữ đúng 5 trường bắt buộc, trường khác tùy chọn. PO đồng ý validation ngày đi và đầu vào từ phương án đã trình nếu không mâu thuẫn D01–D13: ngày lịch hợp lệ, không trước ngày hiện tại tại điểm đến; số ngày chỉ 1/2/3; số người là số nguyên 1–10; Ready khi đủ và hợp lệ. | Quy tắc chưa có giá trị cụ thể phải báo M01. Không suy ra trần tiền, tuổi trẻ em, hoặc numeric policy kinh tế. Format/timezone/mapping kỹ thuật cần M09 review; default tùy chọn chưa được tự chọn. |
| OQ-03a — D06/D09/D13 | approved / approved by PO một phần | Hard conflict chặn xác nhận. Chỉ cập nhật lịch sau khi người dùng xác nhận rõ ràng. | Danh mục hard/soft, thresholds, soft warning có cho xác nhận không và cách biểu diễn còn pending; không suy ra lịch không hard conflict là đã khả thi. |
| OQ-03b — D06/D13 | approved / approved by PO | Kiểm tra lỗi hoặc dữ liệu unknown: giữ draft, không áp dụng vào lịch hiện hành. | Danh mục dữ liệu cần kiểm tra và cách xử lý thiếu optional data cần làm rõ, không tự biến mọi trường tùy chọn thành bắt buộc. |
| OQ-04a/c — D04/D07 | approved / approved by PO | Lưu thủ công từ Timeline SC-03; lịch đã lưu phải mở lại từ thiết bị được kể cả không mạng. | Không AI/map offline. Cách chọn record, đặt tên, cập nhật/ghi đè/xóa, recovery và thư viện storage còn pending kỹ thuật/sản phẩm tương ứng. |
| OQ-04b, D-OQ-05 — D09/D13 | approved / approved by PO một phần | Không yêu cầu lưu draft lâu dài trong Tuần 2; draft trong phiên tách biệt với current. Hủy/Từ chối không làm đổi current. | Không suy ra bắt buộc xóa draft, mất draft khi background/thoát app, hoặc giữ draft sau Reject/Discard. Lifecycle, hộp thoại và điều hướng chi tiết còn pending. |
| D-OQ-08 — D03/D13 | approved / approved by PO cho Tuần 2 | Chỉ sửa giờ và tên của nhiều hoạt động; hoãn thêm/xóa hoạt động, đổi POI, kéo thả; vẫn review tổng hợp rồi xác nhận mới áp dụng. | Sửa tên không phê duyệt đổi danh tính POI/metadata ngầm. M09/M03 làm rõ dữ liệu dẫn xuất và state/interface trước code. |

### Chi tiết vẫn pending — không được dùng như yêu cầu đã duyệt

| Mã | Nội dung còn mở | Người cần chuẩn bị / quyết định |
| --- | --- | --- |
| OQ-01 | Coverage cụ thể: ăn uống/di chuyển/vé/lưu trú/đến-rời điểm đến/mua sắm/dự phòng; amount nguyên/thập phân, min/max, format/rounding và chuyển basis/ngân sách trẻ em. Phương án chi tại điểm đến chỉ là đề xuất, chưa được tự coi approved. | M02/M06/M09 chuẩn bị; M01 quyết định nội dung/giới hạn kinh tế. |
| OQ-02 | Defaults tùy chọn; các giá trị validation chưa nêu; timezone/representation và bounds kỹ thuật. Không tự thêm rule chỉ vì hợp lý về kỹ thuật. | M03/M06/M09; M01 xác nhận phần hành vi chưa có giá trị. |
| OQ-03 | Danh mục hard/soft, ngưỡng, quyền xác nhận khi chỉ có soft warning, dữ liệu required-for-check và retry/recovery. | M03/M08/M09/M10 chuẩn bị; M01 quyết định. |
| OQ-04, D-OQ-05 | Record ID/naming, lưu thêm/ghi đè/xóa, lỗi đọc/ghi, draft sau Discard/Reject/rời màn hình/background/đóng app; có dialog hay không. Không đồng nhất lưu draft lâu dài với giữ draft trong phiên. | M03/M06/M07/M09; M01 duyệt hành vi, M09 review storage. |
| R2-02 / Hủy SC-02, R3-05 | Nút Retry/Back/Hủy, giữ form, navigation guard và copy cụ thể chưa được PO duyệt riêng. Chưa xác nhận không áp dụng là invariant đã approved, không có nghĩa mọi modal/exit path cũng approved. | M02/M03/M08 đề xuất; M01 duyệt sản phẩm, M09 review kỹ thuật. |
| D-OQ-06/07 | Xóa toàn bộ activity không thuộc thao tác triển khai đợt này vì thêm/xóa đã hoãn; không cần code guard xóa. Cảnh báo ngân sách thấp/ngưỡng chưa được duyệt; không tự thêm để mở rộng scope. | M01 khi có nhu cầu; M07 không code nhánh xóa ngoài phạm vi. |
| T-01/03/05/06/07/08 | Naming/alias, tabular numbers, elevation, target/minHeight, diff/evidence và theme ngoài phạm vi hiện tại; hướng visual/font/spacing-radius đã duyệt không đồng nghĩa tất cả token approved. | M04/M05/M07/M09 review chuyên môn; M10 đo; M01 duyệt thay đổi visual/phạm vi nếu cần. |

OQ-01–04 chỉ được trả lời từng phần như trên, không đóng toàn bộ. OQ-05–10 giữ nguyên. D-OQ là câu hỏi UX, không phải mã quyết định Dxx.

### Bàn giao và điều kiện triển khai

Nguồn tham chiếu: [Kế hoạch Tuần 2](../planning/week-02-plan.md#m01-handoff), [Design System](../design/design-system.md), [báo cáo M04](../planning/M04_Week2_Design_System_Report.md), [bốn SPEC của M10](../../tests/qa/w2-10/w2-10-review-2026-11-20.md#issues).

M03 đồng bộ flow/state trong phạm vi được duyệt; M04/M05 đồng bộ visual/consumers; M02/M09 schema; M06/M07 đề xuất task nhỏ với D nguồn, files, dependencies, AC và tests. M10 cập nhật expected dựa trên nguồn PO và fix thực tế, không tự đóng SPEC bằng việc có văn bản này. Chưa có source mới hoặc kết quả test mới.

M01 đã duyệt sản phẩm theo bảng nhưng **chưa cho phép code/cài dependency**. M09 vẫn phải review kỹ thuật và allowlist; cần lệnh triển khai riêng cho từng task. Không commit, push hoặc tạo PR trong tác vụ đồng bộ này.

<a id="po-2026-11-20-02"></a>

## M01 — Làm rõ tám phương án sản phẩm Tuần 2 ngày 20/11/2026

- record: PO-2026-11-20-02
- status: draft
- approval: approved by PO chỉ cho kết quả xác nhận trong bảng; chi tiết pending chưa được duyệt
- execution_authorized: false
- Người duyệt: M01 — PO/Team Leader; ngày 20/11/2026.
- Nguồn: tin nhắn PO bắt đầu “Tôi đồng ý về nguyên tắc với 8 phương án sản phẩm trong mục 3”, kèm tám điều kiện cụ thể. Không coi các chi tiết khác trong phương án trước là được duyệt ngầm.
- Phạm vi: prototype Tuần 2; bổ sung PO-2026-11-20-01 và ưu tiên bản ghi này tại phần được làm rõ. Những phần pending ở bản ghi trước là lịch sử tại thời điểm ghi, không thay thế bảng hiện hành dưới đây. D01–D13 giữ nguyên.

### Kết quả được xác nhận

| Mục / truy vết | status / approval | Nội dung được duyệt | Chi tiết vẫn PENDING |
| --- | --- | --- | --- |
| 1. Coverage — OQ-01, D12 | approved / approved by PO | Tính ăn uống, di chuyển nội vùng, vé tham quan. Loại trừ lưu trú, chi phí đi/đến khu vực và chi cá nhân. Hiển thị rõ phạm vi này cho người dùng. | Mapping từng khoản fixture, độ tin cậy giá và cách phân bổ chi phí chung cần owner/M09 review. |
| 2. Money — OQ-01/02, D11/D12 | approved / approved by PO trong phạm vi nêu | VND nguyên, lớn hơn 0; hỗ trợ theo người/cả nhóm. Chuyển cơ sở phải giữ tổng ngân sách nhóm. | Precision khi chia không hết do M09 đề xuất; format, rounding, bounds kỹ thuật và trần kinh tế chưa chốt. Không tự thêm min 100.000 hoặc 1.000.000 VND. |
| 3. Optional — OQ-02, D11 | approved / approved by PO | Không tự gán giá trị cho sở thích/phương tiện tùy chọn. | Representation absent/null và cách xử lý thiếu dữ liệu cần cho check do M09/owners review; không biến optional thành bắt buộc. |
| 4. Hard conflict — OQ-03, D09/D13 | approved / approved by PO trong phạm vi nêu | Hard gồm thời gian không hợp lệ và hoạt động chồng giờ. Kiểm tra khác chỉ thực hiện khi đủ dữ liệu. Hard chặn xác nhận theo bản ghi trước. | Định nghĩa biên giờ/ngày, adjacency, khoảng thời gian và dữ liệu required-for-check cần M03/M08/M09/M10 rà; taxonomy khác chưa được duyệt. |
| 5. Soft warning — OQ-03, D06/D13 | approved / approved by PO trong phạm vi nêu | Cho xác nhận khi chỉ có soft warning nếu không có hard conflict, error hoặc unknown. | Danh mục/thresholds soft warning còn chờ owner rà soát; vị trí/copy cảnh báo sau xác nhận chưa chốt. Không coi thiếu dữ liệu là soft để vượt chặn unknown, không báo đã khả thi thực địa. |
| 6. Draft — D-OQ-05/R3-05, D09/D13 | approved / approved by PO trong phạm vi nêu | Sửa tiếp giữ draft. Hủy/Từ chối yêu cầu xác nhận bỏ thay đổi; không ảnh hưởng lịch trình hiện hành. Chỉ bỏ thay đổi sau khi người dùng xác nhận. | Copy/nút/đích điều hướng, Back/gesture/rời màn hình khác, background/đóng app và lifecycle kỹ thuật còn pending. Không tự duyệt toàn bộ R3-05. |
| 7. Generation — R2-02, D03/D11 | approved / approved by PO trong phạm vi nêu | Sinh lịch lỗi cho phép thử lại hoặc về form, giữ dữ liệu đã nhập. Kết quả đến trễ không tự chuyển màn hình. | Timeout, số lần retry, request identity và xử lý late result do M09 đề xuất; unknown/copy và Hủy khi đang loading chưa được duyệt toàn bộ. |
| 8. Save — OQ-04, D04/D07 | approved / approved by PO trong phạm vi nêu | Chuyến mới tạo record mới; lưu chuyến đã mở cập nhật đúng record tương ứng. Lỗi lưu giữ dữ liệu hiện tại và cho thử lại. Lưu thủ công Timeline/reopen local không mạng tiếp tục áp dụng. | ID/schema/version, tên, xóa, chống ghi trùng/ghi lỗi, storage library và lỗi đọc/phục hồi cần review. |

### Pending hiện hành và quyền triển khai

- M01: trần tiền nếu cần, hành vi chưa xác nhận trong R2-02/R3-05, tên/xóa/lỗi đọc và copy/điều hướng chưa chốt. Không cần thêm nhánh xóa hoạt động hoặc cảnh báo ngân sách thấp trong Tuần 2.
- M09 đề xuất: precision giữ tổng nhóm, schema/enum, state/revision check, late result, storage/record/update/recovery, routes, dependencies, file allowlist và môi trường.
- Owners: M03/M08/M09/M10 rà biên hard conflict và danh mục soft; M02/M09 đối chiếu coverage/fixture; M04/M05/M09 rà token/props/a11y. Review kỹ thuật không thay thế duyệt sản phẩm.
- OQ-01–04 chỉ đóng đúng phần đã trả lời; OQ-05–10 không đổi. Đọc lịch local khi mất mạng đã approved; offline đầy đủ/AI offline vẫn hoãn. Không đổi Research hoặc tự phê duyệt taxonomy còn thiếu.
- Đủ căn cứ sản phẩm để chuẩn bị task nhỏ: form theo policy đã chốt, Timeline chỉ đọc, draft sửa giờ/tên và màn review. Chưa task code nào được mở: cần owner/consumer review contract, M09 xác nhận kỹ thuật/allowlist và lệnh code riêng. Luồng quy đổi lẻ, check chi tiết, save thực tế và navigation còn phụ thuộc phần pending tương ứng.

<a id="po-2026-11-21-01"></a>

## M01 — Bốn baseline kỹ thuật Tuần 2 ngày 21/11/2026

- record: PO-2026-11-21-01
- status: approved
- approval: approved by PO cho đúng bốn baseline dưới đây
- execution_scope: đồng bộ contract, tài liệu, validator storage và fixture/test hiện có; kiểm tra phần đã triển khai
- full_day3_authorized: false
- Nguồn: tin nhắn M01 bắt đầu “Tôi thống nhất 4 baseline kỹ thuật Tuần 2 như sau”; người duyệt M01. D01–D13 và PO-2026-11-20-01/02 giữ nguyên; pending cũ được giải quyết chỉ tại phần xác nhận sau đây.

| Baseline / truy vết | Kết quả approved by PO | Giới hạn còn PENDING |
| --- | --- | --- |
| Activity.name — D03/D13 | Bổ sung name: string; sửa nhãn hoạt động không đổi poiId hoặc tên POI gốc. M02 fixture, M07 Timeline/Draft/Diff, M09 schema/storage. | Quy tắc độ dài/trim/empty và taxonomy khác chưa tự thêm. |
| Conflict & Unknown — D09/D13 | Conflict có code/severity/message/activityIds; Generation Status tách Check Status. notChecked/checking/hard/error/unknown chặn confirm; soft-only cho confirm sau review nếu không có trạng thái chặn. Kết quả gắn revision draft; sửa mới vô hiệu kết quả cũ. | Code taxonomy/danh mục soft, biên hard và các hành vi chưa duyệt giữ pending. Không suy ra mọi unknown generation có cùng recovery với error. |
| ActionButton — D03/D09/D13 | Props label/busy/disabled/variant/onPress/accessibilityLabel. busy=true hiện spinner, chặn bấm lặp; giữ variants hiện có, không tạo component trùng. | Visual mappings chưa duyệt tiếp tục pending. |
| Budget precision — D12 | Tổng nhóm nguyên VND là chuẩn; nhập/người nhân số người. Đổi basis không đổi tổng; chia không hết hiển thị xấp xỉ/người, không dùng số làm tròn tính ngược; chỉ tính lại tổng khi người dùng nhập giá trị mới. | Format/rounding hiển thị cụ thể, xử lý đổi số người khi chưa nhập mới và giới hạn kinh tế chưa chốt; không tự đặt trần ngân sách. |

Nguồn kỹ thuật dùng chung: [Design System & Contracts](../design/design-system.md), TypeScript tại apps/mobile/src/contracts/types.ts; báo cáo M02/M05 chỉ dẫn chiếu, không tạo schema thứ hai. Đợt đồng bộ thêm draft.id/revision và check.draftId/draftRevision để chống dùng kết quả của draft khác/cũ; runtime reducer/check engine/UI chưa được mở triển khai trong task này.

Storage tăng schemaVersion từ "0.1" lên "0.2" do Activity.name và budget.groupTotalVnd bắt buộc. Record cũ/không hợp lệ được báo lỗi, không tự migrate/xóa/ghi đè. Migration và trải nghiệm phục hồi dữ liệu cũ còn pending, phải xử lý trước khi hỗ trợ nâng cấp bản có dữ liệu thật. Number safe integer là giới hạn biểu diễn kỹ thuật, không phải trần ngân sách sản phẩm được PO chọn.

Không tự phê duyệt toàn bộ contracts, taxonomy, Day 3, cài dependency, component UI mới hoặc luồng nghiệp vụ. Chưa commit/push; kết quả kiểm tra báo riêng sau khi chạy thực tế.

<a id="visual-2026-11-23-01"></a>

## Phương án visual Week 2 trình M01 ngày 23/11/2026

- proposal: VISUAL-2026-11-23-01
- status: proposed
- approval: pending_M01_review
- Nguồn yêu cầu: M01 yêu cầu “tiếp tục hoàn thiện phần chốt visual rồi báo cáo tôi chưa push”. Đây là yêu cầu chuẩn bị phương án, chưa phải bằng chứng duyệt các giá trị mới.
- Nguồn lịch sử: phương án chàm tại thời điểm đề xuất. Đã được thay thế bởi [PO-2026-11-23-01](#po-2026-11-23-01); anchor cũ trong Design System chỉ giữ thông báo lưu vết, không là baseline hiện hành.
- Đề xuất chọn palette chàm/vàng nghệ cụ thể, scale typography, inset/gap, min control/target, mapping bốn variant nút, feedback/diff/evidence và elevation tối giản. Giữ font hệ thống, spacing/radius và surface trắng đã approved. Tabular numbers chưa bật; không thêm theme hoặc dependency.
- Kết quả chuẩn bị: tính lại 17 cặp fg/bg, đạt ngưỡng phép tính; chưa có kiểm thử UI/platform, text scaling hoặc screen reader của phương án.
- M04/M05/M09 cần review shape/platform; M10 kiểm trên build thực tế. Review kỹ thuật không thay M01 duyệt visual.
- D01–D13, PO-2026-11-20-01/02 và PO-2026-11-21-01 không đổi. Không tự chuyển T-01–T-08, copy, taxonomy hay hành vi Pending sang Approved. Không tự cấp thêm quyền source code hoặc đóng Issue #15.
- Phạm vi thực hiện đợt này: chỉ chuẩn bị tài liệu và báo cáo local; chưa commit/push/PR, không triển khai theme/UI thay owner.

<a id="po-2026-11-23-01"></a>

## M01 — Phê duyệt Visual Baseline v1.0 cho prototype AI Travel

- record: PO-2026-11-23-01
- date: 2026-11-23
- status: approved trong phạm vi visual đã được M01 yêu cầu chốt
- approval_source: M01 yêu cầu “đầu tiên là cập nhật vào file design system để chốt visual”, sau khi đánh giá phương án visual; vòng góp ý tiếp theo làm rõ nhận biết component và tính nhất quán tài liệu.
- Phạm vi: thay **riêng hướng chàm–vàng nghệ** ở PO-2026-11-20-01 bằng **teal đậm, cyan/vàng nhấn và nền trắng** và mapping visual tại [Design Tokens Contract v0.3](../design/design-system.md#visual-2026-11-23-02). Phương án VISUAL-2026-11-23-01 trở thành lịch sử, không áp dụng đồng thời hai palette.
- Các phần khác của PO-2026-11-20-01/02, PO-2026-11-21-01 và D01–D13 giữ nguyên. Không suy ra mọi OQ, contract hoặc task được chấp nhận toàn bộ.

### Kết quả và ranh giới

- Chốt palette, typography hệ thống, spacing/radius/layout, min target/minHeight 48 và visual states theo bảng nguồn duy nhất trong Design System; không chép lại bảng token thành nguồn thứ hai.
- Secondary có viền; focus có vòng ngoài và gap trắng; info có icon/viền trái; badge du lịch dùng chấm vàng/chữ trung tính, warning có icon cảnh báo; card tương tác có biên control. Đây là làm rõ visual, không thêm nghiệp vụ/props hoặc taxonomy.
- Giữ một light theme, card phẳng. Overlay shadow, tabular numbers, shape/naming/mapping code, keyboard/safe area và kiểm chứng platform còn PENDING chủ sở hữu liên quan.
- Kiểm tra contrast tài liệu là phép tính màu đặc; không phải PASS runtime. Chưa xác minh toàn bộ frame Figma đã đồng bộ vòng sửa nhận biết component này; text scaling, screen reader, focus và đo hit area trên thiết bị vẫn NOT RUN.
- M04/M05 đồng bộ theo Issue #15/#16 đã được giao; M09 review mapping/platform, M06/M07 dùng chung theme, M10 kiểm trên build. Không đóng Issues từ việc chốt tài liệu.
- source_code_authorized_by_this_record: false — giữ nguyên quyền triển khai đã được M01 giao ở task khác; bản ghi visual này không tự mở thêm task hoặc toàn bộ Day 3.
- Không thêm menu, AI chat, dark mode, backend/MySQL hoặc migration. Quyền commit/push/tạo PR của đợt công bố được M01 cấp riêng trong task Publish Approved Visual Baseline; không tự merge hoặc cập nhật Issues trước khi merge.


<a id="po-2026-11-24-01"></a>

## M01 — Week 2 Product Design Baseline: cấu trúc năm mục

- record: PO-2026-11-24-01
- status: approved
- approved_by: M01 — PO/Team Leader
- source: thông điệp “PO APPROVAL — WEEK 2 DESIGN BASELINE”, ngày 24/11/2026, phê duyệt cả năm đề xuất kiến trúc và yêu cầu thực hiện tài liệu/Figma.
- execution_scope: cập nhật tài liệu và Figma high-fidelity prototype; bảo toàn thay đổi local; chờ PO review đầu ra trước khi đồng bộ code.
- source_code_changes_authorized: false
- github_writes_authorized: false

| Nội dung được phê duyệt | Phạm vi và giới hạn |
| --- | --- |
| Năm mục điều hướng | Trang chủ, Khám phá, AI Planner, Chuyến đi, Cá nhân; thứ tự cố định trong prototype. |
| Trang chủ / Khám phá / Cá nhân | High-fidelity representative prototype; không tự trở thành chức năng MVP đã triển khai. |
| Planner / Chuyến đi | Tái sử dụng SC-01–06, giữ nghiệp vụ draft/check/confirm và lưu local đã duyệt. AI Planner không đồng nghĩa chatbot. |
| Chế độ khách | Không triển khai authentication, hồ sơ cloud hoặc tự điền sở thích. |
| Điều hướng tập trung | Ẩn Bottom Navigation ở Generation, Draft, Review và các trạng thái con; có Back/Cancel rõ ràng. Không dùng điều hướng để tự áp dụng hoặc mất draft. |
| Khám phá | Chỉ giới thiệu địa điểm; chưa thêm/thay POI trong lịch. CTA dẫn tới form Planner, không chọn sẵn địa điểm hoặc sở thích. |
| Visual | Cải thiện bố cục, hình ảnh, hierarchy và sự nhất quán, giữ Visual Baseline v1.0. Thay đổi lớn palette/font/brand cần PO duyệt riêng. |
| Bảo toàn | Giữ Figma v1.0, code local, bằng chứng research và D01–D13. Không backend/database/AI thật, không reset/stash/xóa, push/merge/đóng Issues. |

Quyết định này thay thế riêng giới hạn “không thêm menu/Explore” của baseline visual trước đó **ở phạm vi thiết kế prototype**. Không sửa lại lịch sử phê duyệt hoặc tự mở quyền code. Bottom nav được hiển thị ở các màn chính; form vẫn giữ input khi đổi mục trong mô hình thiết kế. Khi thực hiện sau này, lifecycle, back stack và mapping route mới cần review kỹ thuật, không thay ba route code hiện có trong đợt này.

Nguồn cấu trúc duy nhất: [IA / Feature Map / Screen Map / User Flow](../design/m03-ux-flow-screen-specification.md#product-architecture-v2). Nguồn visual/component: [Design System](../design/design-system.md#product-prototype-v2). [Figma v2.0](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=92-107) là đầu ra chờ PO review chất lượng, không phải bằng chứng runtime hoặc usability PASS. Taxonomy soft, migration và các recovery chưa chốt tiếp tục PENDING.


<a id="po-2026-11-25-01"></a>

## DS Refinement v2.1 — PO phê duyệt có điều kiện

- record: PO-2026-11-25-01
- status: conditionally_approved
- approved_by: M01 — PO/Team Leader
- source: thông điệp “PO REVIEW — CONDITIONAL APPROVAL DS REFINEMENT V2.1”, ngày 25/11/2026.
- approved_scope: định hướng/cấu trúc DS v2.1 và vai trò đại diện Home/Explore/AI Planner; bổ sung Timeline/Draft/Review & Confirm vào đợt kiểm chứng đầu.
- conditions: đối chiếu dữ liệu contrast 20/28; hướng dẫn cặp sát ngưỡng; focus không clip ở mép/hai cột; minHeight 48 thực tế; nav/safe area không thành hằng số runtime; changelog/version đúng; rõ promote/mapping/reviewer/checklist từng màn; cung cấp bằng chứng visual.
- visual_acceptance: pending_PO_confirmation
- full_35_screen_rollout_authorized: false
- source_code_changes_authorized: false
- github_writes_authorized: false

Sau nghiệm thu, DS v2.1 thay baseline thiết kế hiện hành và chỉ có một baseline official; bảo toàn bản cũ dưới dạng Archive/Reference. Không đổi palette, typography, thương hiệu, nghiệp vụ hoặc schema. Chưa tự đánh dấu bản candidate thành active từ việc xử lý góp ý; dừng để PO xác nhận trước rollout 35 màn.

Nguồn thực hiện và tiêu chí: [Design System — điều kiện và promote](../design/design-system.md#ds-v21-conditional-review), [Figma Phase 1](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=127-107). Kiểm tra Figma không đồng nghĩa accessibility/native/runtime đạt; các taxonomy/recovery/migration pending giữ nguyên.


<a id="po-2026-11-25-02"></a>

## Global Figma refinement — PO phê duyệt promote và rollout

- record: PO-2026-11-25-02
- status: approved
- approved_by: M01 — PO/Team Leader
- source: thông điệp “TASK — GLOBAL FIGMA UI/UX REFINEMENT & WEEK 2 FINALIZATION”, 25/11/2026.
- approved_scope: DS Refinement v2.1 và sáu màn Home/Explore/Planner/Timeline/Draft/Review; promote thành baseline thiết kế duy nhất, rollout đủ 35 màn và đồng bộ tài liệu bị ảnh hưởng.
- preservation: archive các phiên bản cũ, giữ toàn bộ local/source và bằng chứng nghiên cứu.
- unchanged: palette, typography, nghiệp vụ, schema; không thêm feature để trang trí.
- excluded: code React Native, backend/database/AI thật, commit/push, Issue/PR/merge.
- final_rollout_acceptance: pending_PO_review

Quyết định này hoàn tất điều kiện phê duyệt DS/sáu màn tại PO-2026-11-25-01; không sửa lịch sử của record trước, không đóng các OQ còn mở. Design-only không đồng nghĩa nghiệm thu MVP hoặc runtime. Kết quả [rollout và QA](../design/design-system.md#prototype-v21-final), [Figma official](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=143-1626). Dừng để PO nghiệm thu cuối trước đồng bộ code.


<a id="po-2026-11-26-01"></a>

## Week 2 — cấp quyền hoàn thiện frontend local theo DS v2.1

- record: PO-2026-11-26-01
- status: approved
- approved_by: M01 — PO/Team Leader
- source: yêu cầu đính kèm “TASK — COMPLETE WEEK 2 FRONTEND IMPLEMENTATION & ISSUE ACCEPTANCE”, 26/11/2026.
- approved_scope: tiếp tục hoàn thiện frontend Expo/React Native/TypeScript Week 2 trên branch local hiện tại; DS v2.1/Figma 35 màn làm baseline; Home/Explore/Personal đại diện, Planner/Trips và SC-01–06 tương tác theo contracts.
- execution_authorized: true, chỉ phạm vi frontend prototype local và kiểm thử/bàn giao liên quan.
- constraints: giữ schema và nghiệp vụ; không backend/MySQL/AI thật/authentication/booking/payment/cloud; taxonomy/recovery/migration chưa duyệt giữ pending.
- github_writes_authorized: false; không commit/push/merge/đóng Issue/đổi milestone hoặc assignee.
- acceptance: pending_PO_review_of_local_code_UI_and_evidence

Quyết định này thay thế lệnh tạm dừng code trong đợt design-only trước **đúng phạm vi local frontend**, không mặc định chuyển code Week 2 sang Week 4. Các PO records lịch sử giữ nguyên. Agent tái sử dụng đóng góp các thành viên; báo cáo task được hoàn thiện local không đồng nghĩa owner đã bàn giao/review, PR đã merge hoặc Issue đã đóng.

[Nghiệm thu local và ma trận 11 Issues / 35 frame](https://github.com/AITravel-Team/ai-travel/blob/feat/week2-frontend-v21/docs/testing/w2-10/frontend-v21/README.md). Native QA, quyền review và nghiệm thu cuối không được suy ra từ Figma hoặc build/export thành công.

<a id="po-2026-11-26-02"></a>

## PO-2026-11-26-02 — Xuất bản hai PR Week 2 để review

- source: M01 yêu cầu thực hiện task Prepare and Publish Week 2 Pull Requests, sau đó xác nhận “thực hiện lại nhiệm vụ đẩy lên nhánh và tạo PR”.
- approved_scope: commit/push các file hợp lệ lên hai nhánh riêng từ main; một PR Design System & Documentation không có code mobile, một Draft PR Frontend Prototype kèm evidence.
- github_writes_authorized: true, chỉ commit/push nhánh riêng và tạo PR/request review; không push main, force push, merge PR, đóng Issues hoặc thay đổi phân công.
- constraints: bảo toàn local, không triển khai thêm tính năng, không thay schema hoặc nghiệp vụ; tham chiếu Issues, không tự động đóng khi merge.
- acceptance: pending_team_review_and_PO_acceptance; native runtime chưa nghiệm thu. Bản ghi PO-2026-11-26-01 giữ nguyên để lưu quyền của đợt triển khai local trước xuất bản.


<a id="po-2026-11-28-01"></a>

## Week 3 Task 01 — nghiệm thu audit, BA Toolset và Shared Knowledge Base

- record: PO-2026-11-28-01
- status: approved
- approved_by: M01 — Product Owner/Team Leader
- source: thông điệp “PO APPROVAL — WEEK 3 TASK 01 & KNOWLEDGE BASE SYNCHRONIZATION”, 28/11/2026, nghiệm thu báo cáo Task 01 và nêu rõ Q01–Q03.
- Q01: APPROVED — dùng PM Skills hiện có làm BA Toolset chính thức: deliver-prd, deliver-user-stories, deliver-acceptance-criteria, deliver-edge-cases, define-prioritization-framework, utility-pm-critic. PO/Research/Design Skills bổ trợ theo nhiệm vụ; không cài BA library, tạo BA Agent độc lập hoặc sửa vendor. Story Mapping/Traceability dùng Markdown/ASCII/ID/link.
- Q02: APPROVED — đồng bộ có kiểm soát chỉ dẫn/trạng thái lỗi thời; dùng repo hiện tại làm Shared KB. Quy tắc nguồn/bốn trục status tại [AGENTS](../../AGENTS.md#shared-context-rules); entry point [AI Context](ai-context.md#current-state-week3) và [Knowledge Base index](../design/README.md#knowledge-base-week3). Không tạo KB thứ hai hoặc RAG/Vector Database chỉ để chia sẻ context.
- Q03: APPROVED — [kế hoạch 5 tuần](roadmap.md#course-plan-five-weeks): W1 Research & Discovery, W2 Design System & Prototype, W3 Product Requirements, W4 Vibe Coding, W5 Present Full Product. Roadmap 12 tuần cũ giữ historical/proposed reference, không là lịch thực hiện hiện hành.
- approved_scope: cập nhật đúng README.md, AGENTS.md, apps/mobile/AGENTS.md, docs/architecture/README.md, docs/product/ai-context.md, docs/product/README.md, docs/design/README.md, docs/planning/agent-guide.md, docs/product/roadmap.md, docs/product/decision-log.md. Tái sử dụng tài liệu, gắn historical và snapshot có ngày/commit, không sao chép KB.
- research_constraints: giữ nguyên dữ liệu/bằng chứng Research; không bù phản hồi hoặc sửa số liệu để khớp thiết kế; nêu giới hạn/nguồn chưa xác minh, chỉ đề xuất người đối soát trong Q07. Không yêu cầu làm lại toàn bộ Week 1.
- preservation: nhánh/worktree tài liệu riêng từ main đã xác minh; giữ nguyên các worktree/local changes. Không đưa lại report cũ/ảnh debug hoặc sửa source/Figma.
- execution_authorized: documents_only_KB_sync_in_explicit_allowlist
- github_writes_authorized: false — không commit/push/merge, thay Issues hoặc Pull Requests trong tác vụ này.
- excluded: PRD/User Stories chính thức; chạy Task 02 tự động; code/frontend/backend/database/Figma; cài skill/vendor edits; tự chốt Q04–Q08.
- next_gate: báo cáo diff/bảo toàn và dừng để PO review trước Task 02 — Product Feature Review & MVP Enhancement.

Phê duyệt KB/BA methods không xác lập scope MVP cuối, không mặc định mock Week 2 là giới hạn cuối sản phẩm, không xác nhận mọi yêu cầu đã được nghiệm thu. Product Approval, Artifact Location, Implementation Status và Verification Status phải ghi riêng.

### Snapshot tích hợp để đọc đúng lịch sử

Ngày kiểm tra 28/11/2026: main [`3c89134`](https://github.com/AITravel-Team/ai-travel/commit/3c89134349eccdd9fada480517b1e215e6416113) gồm docs [#29](https://github.com/AITravel-Team/ai-travel/pull/29) và frontend [#30](https://github.com/AITravel-Team/ai-travel/pull/30). Các lệnh “không merge/chưa publish” ở records 25–26/11 giữ đúng quyền thời điểm đó, không phủ nhận việc M01 sau đó chỉ đạo merge #30 và đóng các PR trùng. Snapshot này ghi sự kiện đã kiểm tra, không cấp quyền GitHub mới hoặc đổi kết quả native/QA thành PASS. Code prototype tồn tại không phê duyệt mọi chức năng MVP/AI backend cuối.

<a id="po-2026-11-30-01"></a>

## PO-2026-11-30-01 — Task03 Final MVP Scope: Balanced MVP

- status: approved_product_policy_and_conditional_scope
- approved_by: M01 — Product Owner/Team Leader
- source: thông điệp đính kèm “PO APPROVAL — TASK 03 FINAL MVP SCOPE”, nhận ngày 30/11/2026, nghiệm thu M03 §0.6 và Task03 Scope. Đây là nguồn PO, không phải bằng chứng nghiên cứu hoặc kết quả triển khai.
- canonical_feature_map: [M03 §0.6](../design/m03-ux-flow-screen-specification.md#balanced-mvp-proposed), giữ FEAT-01..29; không tạo Feature Map thứ hai. [Scope/BR/VI/gates](week-03-mvp-scope.md) là tài liệu phạm vi liên kết.
- P00 APPROVED: B — Balanced MVP, 12 Must/10 Should/5 Could/2 Won't. Must là mục tiêu core, nghiệm thu triển khai chỉ sau Release Gates; Should theo dữ liệu/capacity/QA, ưu tiên FEAT-07/13/19; Could chỉ sau core và PO xác nhận. Không cam kết triển khai cả29.
- P01 APPROVED policy: catalog nhóm xác minh, Đà Nẵng–Hội An1–3ngày; stableID/source/quyền dùng/checkedAt/version; coverage các case release; known-zero/unknown/not-applicable riêng; không dùng AI tự sinh làm bằng chứng. Số lượng, nguồn cụ thể, freshness và coverage thực tế còn PENDING, không tự ấn định.
- P02 APPROVED experiment policy: Gemini Developer API là ứng viên ưu tiên; thử gemini-3.1-flash-lite nếu còn khả dụng trên project; qua NestJS, key chỉ server, structured output + independent validator, POI whitelist, không gửi PII không cần. Tối đa1 retry tự động có kiểm soát cho lỗi tạm thời; không billing/paid services; không silent mock fallback. Provider/model cuối, quota/latency/retention/cost thực tế PENDING spike. Duyệt policy không cấp quyền chạy spike/code ở task đồng bộ này.
- P03 APPROVED: ledger range [low,high], tách inputbudget và dự toán; coverage ăn uống/nội vùng/vé, loại lưu trú/đi-đến vùng/chi cá nhân; unknown không0. high<=budget là trong dự toán; low>budget là vượt; low<=budget<high là nguy cơ vượt. Required cost unknown chặn confirm. Khi đủ dữ liệu required, vượt/nguy cơ vượt là soft warning; sau review/ack được confirm nếu không hard/error/unknown/stale và các guard khác đều hợp lệ. Mã/representation taxonomy vẫn PENDING.
- P04 APPROVED: explicit acknowledgment trước confirm soft warning, gắn checkID/draftID/revision; đổi draft hoặc check làm mất hiệu lực; enforcement ngoài UI tại apply boundary. Fields/schema/representation cụ thể PENDING PO/Technical Lead review.
- P05 APPROVED: required checks schema/whitelist, input constraints, ngày/giờ hợp lệ, không overlap, opening hours, budget coverage/estimation P03. Ngoài giờ mở cửa đã xác minh là hard; required opening hours chưa biết là unknown. Travel-time ưu tiên cao, bắt buộc cho claim kiểm khả thi đầy đủ; thiếu chặng/mode phải nêu rõ chưa kiểm, không mặc định mode/ETA; năm input required không đổi. Không dùng nhãn chưa kiểm để bỏ qua unknown của required check. Taxonomy/contract/representation cụ thể PENDING; chưa đổi source.
- P06 APPROVED pilot plan: 12case×3attempts khi quota cho phép; schema/whitelist/input/opening/time-overlap/budget/hallucination/latency/token-cost/errors. Không apply hard/unknown required; chưa test không PASS. Latency/cost/task-completion thresholds PENDING baseline.
- P07 APPROVED conditional: replacePOI vẫn Could, cần PO xác nhận sau core; structural add/delete và AIrepair DEFERRED.
- P08 APPROVED conditional: rename/delete chuyến Should; schema/backward compatibility review trước code; không tự migrate/xóa dữ liệu cũ. Snapshot metadata/behavior chi tiết chưa duyệt.
- P09 APPROVED: năm tab + DS2.1 giữ nguyên; catalog tối thiểu Must, search/filter/recommendation Should, external map Could. Không map nhúng/booking/payment/cloudsync/auth bắt buộc release này.
- P10 APPROVED responsibility direction: M01 product/scope/acceptance; M02/M08 dataset và AI research/validation; M03 flow/feature/design trace; M09 techlead/architecture/integration; M10 QA/coverage/releaseverification; các thành viên khác theo kế hoạch nhóm. BA author/reviewer cụ thể và availability/capacity tiếp tục PENDING; không tự assign GitHub hoặc ghi giờ chưa xác nhận.
- historical_scope: giữ D01–D13 và PO records trước. Week2 mock/name-time prototype không giới hạn toàn bộ MVP mới; policy P03/P04/P05 ở đây làm rõ budget soft/opening hard/review cho Balanced MVP, không sửa ngược lịch sử hoặc Research.
- execution_authorized: documents_only_Task03_approval_sync; không PRD/US chi tiết, source, Figma, vendor hoặc spike.
- github_writes_authorized: false; không commit/push/merge/đổi Issues/PR.
- implementation_status: prototype mock đã có trên main snapshot d7bc5c8; backend/LLM/release dataset chưa triển khai hoặc xác minh; product approval không là implementation DONE.
- verification_status: chưa chạy AI pilot/native mới; tests/evidence cũ giữ đúng phạm vi, không suy PASS mới.
- next_gate: PO review kết quả đồng bộ, sau đó giao Task04 PRD; không tự bắt đầu PRD.

<a id="po-2026-11-30-02"></a>

## PO-2026-11-30-02 — Task04 PRD Finalization, conditional acceptance

- status: approved_product_behavior_and_conditional_PRD_acceptance
- approved_by: M01 — Product Owner/Team Leader
- source: thông điệp “PO DECISION — TASK04 PRD FINALIZATION”, ngày30/11/2026; PO chấp thuận có điều kiện Task04 và giao hoàn thiện tài liệu trước nghiệm thu PRD chính thức.
- unchanged_scope: Balanced MVP, FEAT-01..29,12 Must/10 Should/5 Could/2 Won't,32 FR, BR-01..10 và VI-1..4 giữ nguyên; không bổ sung feature/policy ngoài nội dung đã duyệt.
- PD-09/QR-01 APPROVED — phương án A: backend independent validation sau real-AI generation. Hard/error/unknown required chặn theo policy. Kết quả chỉ có budget soft được hiển thị **proposal trên Timeline** với estimate/input budget/cảnh báo/phạm vi dữ liệu; người dùng review và explicit acknowledgment riêng trước chấp nhận/lưu. Save không phải acknowledgment mặc định, generation/validation/ack không tự ghi đè current hoặc saved record.
- initial_ack_binding: đúng proposal và validation hiện hành; data hoặc validation đổi thì ack cũ vô hiệu; ack không bypass hard/error/unknown required hoặc check không còn hiệu lực. Cho quay lại chỉnh sửa/tạo lại; không bắt tạo draft giả hoặc đưa mọi initial generation qua batch-confirm. Không-soft giữ Timeline → manual Save. Draft editing vẫn giữ ack check/draft/revision và atomic Confirm như PO-01.
- technical_pending: M03/M09 tiếp tục review lifecycle/identity/contract/state representation, record intent và cảnh chỉnh proposal; không tự chốt field names/schema/API hoặc coi product behavior đã triển khai. Logical data requirements không là technical contract approved.
- QR-02 disposition: ACCEPTED_PENDING_TECHNICAL_REVIEW; ghi nhánh blocked/dependency và giữ technical/data readiness trước Development Handoff.
- QR-03 disposition: ACCEPTED_PENDING_EVIDENCE; không đặt quota/latency/cost/metrics thresholds/capacity chưa có căn cứ, giữ G1–G8. PRD approval không là release readiness.
- QR-04 disposition: APPROVED_PRINCIPLE — khóa pilot manifest/expected results trước evaluation, giữ12cases×3attempts; held-out allocation cụ thể chờ M08/M10 review, pilot chưa chạy không PASS.
- document_work:32 FR Description và Expected Outcome cụ thể; giữ IDs/mapping/priority; namespace AI-001..AI-008; phân biệt runtime dependency và thứ tự/prerequisite hiện thực, kiểm vòng/ambiguity; đồng bộ PRD/FR/Scope/Flow/VI/EC/DesignGap/register và context/roadmap theo quyết định này.
- execution_authorized: documents_only_Task04_finalization; không US/AC chi tiết, source/Figma/Research/vendor edits, không phân công thành viên.
- github_writes_authorized: false; không commit/push/merge hoặc thay Issues/PR. Bảo toàn local.
- implementation_status: chưa có realAI/backend/dataset phát hành và proposal/ack lifecycle contract được triển khai/nghiệm thu từ quyết định này.
- verification_status: documentation checks và review chỉ ở mức tài liệu; không model/native/pilot PASS mới.
- next_gate: PO nghiệm thu PRD chính thức sau báo cáo finalization rồi mới bắt đầu Task05; Agent dừng ở tài liệu.

<a id="po-2026-11-30-03"></a>

## PO-2026-11-30-03 — Task04 business acceptance và Task05 documentation authorization

- status: approved_business_specification_Task04_and_authorized_Task05_documents
- approved_by: M01 — Product Owner/Team Leader
- source: thông điệp đính kèm “TASK05 — USER STORY MAPPING, ACCEPTANCE CRITERIA & VALUE FLOW”, ngày30/11/2026; PO chính thức nghiệm thu PRD v0.2 và32 FR ở mức đặc tả nghiệp vụ.
- accepted_baseline: Balanced MVP,29FEAT/32 FR/11NFR/8AI/11LogicalDR/21EC, BR-01..10/VI-1..4 và12 Must/10 Should/5 Could/2 Won't giữ nguyên. Ưu tiên Should FEAT-07/13/19; Could theo điều kiện đã duyệt.
- findings: QR-01 resolved at product level; QR-02 accepted pending technical review; QR-03 accepted pending evidence; QR-04 approved principle, held-out allocation pending. Không tự đóng technical dependencies hoặc G1–G8, không có implementation/release PASS từ PRD acceptance.
- Task05_scope: story map theo goal/activity/task/value; User Stories/INVEST; GWT Acceptance Criteria có stable IDs; Value Flow/VI plan/enablers; RTM hai chiều đủ32 FR/29FEAT và NFR/AI/DR/EC mapping; design impact Task07; quality review/pending references. Không ép một FR thành một story hoặc đặt số lượng story bắt buộc.
- documentation_authority: PRD/FR là business specification approved, technical fields/schema/API/taxonomy/threshold/quota/cost/capacity còn pending đúng register. Stories/AC/RTM extension mới phải giữ draft/pending PO review; AC chưa test không PASS. RTM mở rộng dùng một nguồn, PRD chỉ dẫn link, không tạo FeatureMap/KB song song.
- constraints: tiếp tục worktree/branch Week3, bảo toàn local/history/Research; không cài skill/BAAgent, không source/Figma, không chốt technical contract, không assign hoặc cam kết giờ, không chạy pilot/phát sinh chi phí.
- github_writes_authorized: false; không Issues/PR/commit/push/merge.
- next_gate: hoàn thành documentation verification/quality review rồi dừng PO nghiệm thu Task05 trước Task06, không tự chuyển bước.

<a id="po-2026-11-30-04"></a>

## PO-2026-11-30-04 — Task05 conditional business-document acceptance; Task06 review authorization

- status: approved_conditional_business_documentation_Task05_and_authorized_Task06_review
- source: thông điệp M01 “TASK06 — FINAL REQUIREMENTS REVIEW & DEVELOPMENT READINESS”, được đọc từ attachment ngày 30/11/2026; không là review độc lập của các thành viên.
- accepted_Task05: 7 Epics, 28 User Stories, 111 AC; 102 AC có expected logical, 9 AC incomplete expected; 4 Value Increments, 7 Technical Enablers, RTM32 FR/29Feature IDs và Design Impact35 frame. Giữ Balanced12 Must/10 Should/5 Could/2 Won't và BR/VI hiện hành.
- dispositions: T5-F01 ACCEPTED_PENDING_TECHNICAL_DATA_REVIEW; T5-F02 ACCEPTED_PENDING_EVIDENCE; T5-F03 ACCEPTED_AS_FUTURE_REFINEMENT. QR-02/03 và G1–G8 không tự đóng; QR-04 khóa manifest/expected là approved principle, held-out allocation còn pending.
- acceptance_limits: nghiệm thu tài liệu nghiệp vụ có điều kiện, không mọi expected complete, không story code-ready, technical contract approved, implementation DONE hoặc runtime/release PASS. Chín AC-018/022/036/065/083/089/092/100/109 tiếp tục INCOMPLETE_EXPECTED/BLOCKED.
- authorized_Task06: review toàn chuỗi KB/requirements/trace, pending resolution plan, VI review, Task07 checklist, Week4 readiness/proposed backlog và role proposals, presentation/demo outline; sửa lỗi tài liệu có nguồn và đồng bộ index/context/roadmap.
- boundaries: tiếp tục worktree Week3, bảo toàn local; không reset/stash/clean, sửa Research/source/Figma/vendor; không tự chốt model/provider/threshold/schema/API, chạy pilot/phát sinh phí, assign thực, GitHub writes/commit/push/merge.
- next_gate: hoàn thành Task06 rồi dừng M01 review/giải quyết quyết định thiếu và nghiệm thu trước Task07; chưa tự chuyển Task07/Week4.

<a id="po-2026-11-30-05"></a>

## PO-2026-11-30-05 — Task06 conditional acceptance; Task07A/design-preparation authorization

- status: approved_Task06_conditional_documentation_readiness_and_authorized_Task07_first_pass
- approved_by: M01 — Product Owner/Team Leader
- source: thông điệp “TASK07 — UX/UI FINALIZATION & DEVELOPMENT HANDOFF”, attachment được đọc ngày 30/11/2026.
- accepted_Task06: Final Requirements Review/Coverage, Pending Decisions & Blocker Resolution Plan, Task07 Design Handoff Checklist, Week4 Development Readiness/Proposed Backlog và Week3 Presentation/Agent Demo Outline; mức tài liệu có điều kiện, không implementation/release acceptance.
- dispositions: T6-F01 ACCEPTED_PENDING_TECHNICAL_DATA_REVIEW; T6-F02 ACCEPTED_PENDING_EVIDENCE; T6-F03 RESOLVED_DOCUMENTATION_ONLY; T6-F04 RESOLVED_MAPPING_ONLY; T6-F05 ACCEPTED_AS_FUTURE_REFINEMENT.
- invariants: giữ29FEAT/12 Must/10 Should/5 Could/2 Won't,32 FR,7Epic,28 US,111 AC,4 VI,7 TE và9 AC incomplete expected; QR-02/03 và G1–G8 chưa đóng. DS2.1/palette/typography/5 tabs/guest/local-first/safeguards giữ nguyên.
- authorized_this_pass: Task07A technical dependency review, logical contract proposals/examples chưa approved, PO/Technical Review tables và Task07B Design Delta/Figma Change Plan theo actual node IDs; cập nhật checklist/trace/readiness/summary và các entry points có liên quan.
- figma_control: được đọc actual frames/components/styles bằng MCP; **chưa được ghi vào Figma official baseline**. PO phải xác nhận danh sách thay đổi và giải quyết dependency liên quan trước mutation. Không tự chốt technical contract/schema/API/model/timeout/numeric bounds/retention/threshold/taxonomy hoặc chọn Could.
- preservation: tiếp tục worktree Week3, giữ local/history; không reset/stash/clean, sửa Research/source/vendor, triển khai backend/database/AI, chạy pilot/phát sinh phí, commit/push/merge hoặc GitHub Issue/PR writes.
- next_gate: dừng PO review Task07A và Design Delta; Task07B execution/Task07C chỉ sau quyền rõ ràng. Không tự chuyển Week4; design completion không bằng implementation completion.

<a id="po-2026-12-01-01"></a>

## PO-2026-12-01-01 — Task07A/design intent accepted; Task07B/C Figma authorization

- approved_by: M01 — Product Owner/Team Leader.
- source: thông điệp “PO APPROVAL — TASK07A & FIGMA FINALIZATION” và yêu cầu “tiếp tục hoàn thiện”; ghi nhận ngày 01/12/2026, không backdate hoặc sửa bản ghi PO-05.
- accepted: Task07A và Design Delta Plan; TR-01..12 ở mức định hướng sản phẩm/thiết kế, DX-01..11 ở mức design intent. Không phê duyệt technical contract, field names, schema, API, dataset, provider hoặc release readiness.
- authorized: cập nhật trực tiếp Figma phần đủ dependency, reuse35 frames/DS2.1; D3 chỉ visual proposal có annotation, chưa khóa tương tác phụ thuộc contract; D4 dùng dữ liệu mẫu có nhãn; Should có điều kiện, không tự chọn Could. Task07C render/visual critique, structural interaction checks và cập nhật checklist/summary.
- invariants: giữ29 Features/32 FR/28 US/111 AC/4 VI, palette/typography/component library; chín AC incomplete, QR-02/03 và G1–G8 không tự đóng. Official baseline duy nhất; archive để đối chiếu.
- boundaries: không source/backend/database/AI, Research/vendor, paid services, GitHub writes, commit/push/merge/Issue changes hoặc Week4. Không claim runtime/native/a11y PASS từ Figma.
- next_gate: hoàn thiện phần đủ điều kiện, nêu rõ design_completed/design_proposed/blocked_technical/blocked_data/verification_not_run và evidence; dừng M01 nghiệm thu cuối Week3.

<a id="po-2026-12-01-02"></a>

## PO-2026-12-01-02 — Design Skill Stack accepted; Home/Explore visual pilot authorized

- source: M01 “PO APPROVAL — DESIGN STACK & TASK07B PILOT”, ngày01/12/2026.
- accepted_stack: project-local Impeccable4.12.1 cùng Mobile UI/UX Pro Max, Figma MCP, DS2.1 và Shared KB. Không thêm skill/hook/engine/live browser. Kiểm Codex discovery sau reload trước mutation.
- authorized: chỉ Home143:1626 và Explore143:1644; archive Before, cải thiện composition/type/spacing/art direction trong DS2.1; critique/layout/distill/typeset/bolder/polish và render/critique/refine/re-render. Không tự rollout các màn khác hoặc promote pilot thành toàn bộ baseline.
- invariant: giữ5tabs, PRD/FR/US/AC/Research, palette/type/tokens/components; không thêm feature, dữ liệu giá/giờ chưa verified hoặc search/filter interaction thiếu dependency. Supporting composition chỉ scope pilot, không technical contract mới.
- boundaries: không source/backend/AI, không hooks/engine, không đổi pending contracts hoặc GitHub/commit/push/merge. Bảo toàn local; actual runtime/accessibility vẫn cần bằng chứng riêng.
- next_gate: trình Before/After và critique thực tế để PO đánh giá trực quan trước rollout. Kết quả pilot (Design Skill Stack — PR phụ thuộc).

<a id="po-2026-12-01-03"></a>

## PO-2026-12-01-03 — Electric Getaway DS3 approved; full redesign authorized

- approved_by: M01 — Product Owner/Team Leader.
- source: thông điệp “PO APPROVAL — DESIGN SYSTEM V3.0 & FULL UI REDESIGN”, 01/12/2026.
- approved_visual: Navy/Cobalt/Lime, Outfit/Plus Jakarta Sans, tokens/components/states; promote DS3 thành baseline thiết kế duy nhất. Chất lượng rollout/nghiệm thu cuối vẫn phải kiểm chứng.
- supersedes: visual DS2.1 cho thiết kế mới; DS2.1/prototype cũ chuyển Archive, giữ nội dung và lịch sử.
- authorized: redesign35 baseline +8 design delta, render/critique/refine, prototype QA và đồng bộ DS/Figma/handoff/summary.
- preserved:29 Features/32FR/28US/111AC/4VI; MVP Đà Nẵng–Hội An/1–3 ngày/guest/5tabs và nghiệp vụ AI/budget/draft/check/ack/confirm/save. Technical/data pending không tự được duyệt.
- boundaries: không source/backend/database/AI/Research, commit/push/merge/GitHub writes hoặc đóng AC/gates. Không tự bắt đầu Week4.
- next_gate: PO nghiệm thu official DS3 prototype và handoff; Figma walkthrough không là native/persistence/AI evidence.

<a id="week3-decision-queue"></a>

## Week 3 Decision Queue — phê duyệt từng phần, không đóng toàn bộ

Nguồn hiện hành: [PO-2026-11-30-01](#po-2026-11-30-01) và [PO-2026-11-30-02](#po-2026-11-30-02); [PO-2026-11-30-03](#po-2026-11-30-03) nghiệm thu business PRD; [PO-2026-11-30-04](#po-2026-11-30-04) nghiệm thu Task05 có điều kiện và cho review Task06; [PO-2026-11-30-05](#po-2026-11-30-05) nghiệm thu Task06 có điều kiện và chỉ cho Task07A/design preparation, giữ technical/evidence pending, cập nhật phần mở từ PO-2026-11-28-01. Đây là register quyết định còn lại; policy đã approved không cần chốt lại. Chi tiết kỹ thuật được đề xuất để PO/Technical Lead review, không tự cấp quyền code.

| Mã | Trạng thái | Đã được duyệt | Còn pending / điều kiện đóng |
| --- | --- | --- | --- |
| Q04 | APPROVED policy + CONDITIONAL scope | Balanced12/10/5/2; catalog Must, search/filter/recommendation Should,5tabDS2.1; replace/externalmap Could, rename/delete Should; exclusions release | Could cần PO xác nhận sau core; Should cần data/capacity/QA; schema/interaction cụ thể và acceptance qua gates. Không biến29ứng viên thành29cam kết |
| Q05 | APPROVED release direction + PENDING technical validation | AI thật qua NestJS, whitelist/validator; Gemini ứng viên; required checks P05; guest/local/offline | Provider/model cuối, spike/integration, data/contract/representation và travel-time capability/claim phải xác minh; không fallback mock để đóng gate |
| Q06 | APPROVED product policy + PENDING contract | Explicit acknowledgment draft gắn check/draft/revision; initial budget-soft proposal review/ack tại Timeline gắn proposal/validation hiện hành, không Save-as-ack/draft giả/ghi đè ngầm; invalidate khi data/check đổi; budget soft và opening hard/unknown đã duyệt | Lifecycle/identity/contract/field names/enums/schema/state và apply/save boundary cần M03/M09 review và tests; PD-09 đã chốt product behavior, không để policy đó còn pending |
| Q07 | APPROVED role direction + PENDING named assignment/capacity | M01/M02+M08/M03/M09/M10 theo P10; giữ nguyên Research | BA author/reviewer cụ thể, người đối soát raw survey, quyền dữ liệu, availability từng thành viên và mốc khả thi chưa xác nhận; không bịa giờ/assign Issues |
| Q08 | APPROVED data/budget/pilot policy + PENDING evidence/thresholds | Dataset có nguồn/quyền/version; ledger range/unknown; Gemini experiment/retry<=1/no billing; pilot12×3 theo quota, khóa manifest/expected trước evaluation | POI count/sources/freshness/coverage thực; quota/latency/retention/cost; metrics baseline/taskcompletion thresholds; taxonomy/contract/representation; pilot chưa chạy không PASS; held-out allocation còn chờ M08/M10 review |

Pending details có nguồn/ảnh hưởng/điều kiện tại [Scope §9](week-03-mvp-scope.md#pending-decision-register). Không thay trạng thái implementation/verification theo approval. Migration dữ liệu cũ tiếp tục không được tự thực hiện. [Survey Methodology](../research/survey-methodology.md) và [Evidence Register](../research/evidence-register.md) giữ nguyên.

<a id="po-2026-12-01-04"></a>
## PO-2026-12-01-04 — DS3 finalization và Week3 closure review

Nguồn: yêu cầu PO REVIEW — DS3.0 FINALIZATION & WEEK 3 CLOSURE, 01/12/2026. PO nghiệm thu định hướng thẩm mỹ, DS3.0 và43 màn/trạng thái; Electric Getaway chính thức, dừng redesign/exploration. Nghiệm thu cuối còn phụ thuộc DS3-P01/Prototype QA/KB audit. Không suy thành technical contract, native/runtime PASS, đóng9 AC incomplete/G1–G8 hoặc quyền Week4. Báo cáo [closure](week-03-final-summary.md#week3-final-closure); không ghi đè lịch sử PO-03.

<a id="po-2026-12-01-05"></a>
## PO-2026-12-01-05 — Week3 Final Acceptance có điều kiện

- status: APPROVED
- source: PO FINAL ACCEPTANCE — WEEK 3, 01/12/2026, M01 Product Owner.
- Task01–06 nghiệm thu đúng phạm vi/điều kiện; Task07A nghiệm thu định hướng; Task07B nghiệm thu DS3.0 Electric Getaway và43 màn/trạng thái chính thức; Task07C chấp nhận PARTIAL.
- Week3 Documentation ACCEPTED WITH CONDITIONS; Design System v3.0 ACCEPTED; Visual Design ACCEPTED; Prototype Interaction QA PARTIAL; Week4 Readiness CONDITIONAL; Implementation Authorization NOT GRANTED; Release Readiness NOT READY.
- DS3-P01 OPEN, chuyển backlog QA Week4; không tiếp tục redesign/exploration hoặc sửa prototype khi chưa có bằng chứng mới. Đây là chấp nhận ngoại lệ nghiệm thu, không xác nhận đã sửa lỗi.
- Giữ29Features/32FR/28US/111AC/4VI;9AC incomplete,technical/data dependencies,QR02/03,G1–G8 không đổi. Không tự đóng blockers hoặc coi approval là quyền code/release.
- Chỉ đồng bộ local documentation và chuẩn bị đề xuất commit/PR. Chưa commit/push/merge, không sửa source/Figma/GitHub hoặc bắt đầu Week4.

<a id="po-2026-12-02-01"></a>
## PO-2026-12-02-01 — Cho phép triển khai Week4 theo dependencies

- status: APPROVED
- source: lệnh trực tiếp M01 ngày02/12/2026: review/merge PR34, cấp quyền10Issue35–44, gỡ implementation-not-authorized và chặn toànIssue, đồng bộ Shared KB.
- Implementation Authorization: GRANTED WITH DEPENDENCIES cho #35–#44 trong scope/file ownership/allowlist tương ứng. Không cần xin lại quyền code cho đầu việc đã duyệt và đủ dependency. Owner báo phần bắt đầu/capacity; READY không tự là In Progress/DONE.
- M01 điều phối và code Home/Explore/Detail; M02 data; M03 domain/shared contracts/validation source; M04 foundations; M05 components; M06 Planner/Trips/storage; M07 itinerary UI; M08 AI adapter/prompt/output/eval; M09 API/orchestration/integration; M10 tests/native/offline/DS3-P01. Không mở task ngoài approved MVP.
- PR34 đã MERGED vào main47372adf4ade85849b8b60d5f462f8cb47de7dc2; Impeccable/AI Travel Art Direction project-local có hiệu lực cùng Mobile UI/UX và DS3. Không hooks/engine/livebrowser hoặc thêm paidservice.
- Cho thực hiện phần độc lập: DS3 foundations, components props/logic đã duyệt, existing-domain regression, data provenance/validation theo hợp đồng hiện có, nền NestJS theo stack đã duyệt, test harness. Screen style/integration chờ theme/components; phần schema/ORM/provider/API/state/ack/data chưa review giữ BLOCKED riêng.
- Technical representation/contract/schema/provider/policy đang pending không được tự coi approved từ lệnh triển khai. M03/M08/M09 review ownership/interfaces; M01 chốt hành vi mới nếu phát sinh. Thiếu đầu vào chỉ block phần bị ảnh hưởng, tiếp tục phần độc lập.
- Giữ29Features/32FR/28US/111AC/4VI. Không đóng9AC incomplete018/022/036/065/083/089/092/100/109, QR02/03, G1–G8 hoặc DS3-P01. Không redesign, tự migrate dữ liệu cũ hoặc đổi MVP. Release Readiness: NOT READY; native/realAI evidence không tự PASS.
- Đợt tổ chức này không triển khai source. Thành viên làm branch/PR riêng, không tự merge. Quyền merge PR34 chỉ là ngoại lệ được nêu rõ trong lệnh PO, không là quyền tự merge mọi PR.

<a id="po-2026-12-04-01"></a>
## PO-2026-12-04-01 — Phê duyệt phương án kỹ thuật và tiếp tục Week4 local

- status: APPROVED WITH EVIDENCE DEPENDENCIES
- source: M01 trực tiếp: “tôi phê duyệt phương án này hãy tiếp tục hoàn thiện nội dung tuần week”, 04/12/2026.
- Duyệt phương án W4-P01–P10/D01–D06 tại M09 Technical Specification: MySQL8/mysql2 snapshot, /v1 contract direction, proposal/ack/domain guards, ledger và VI1→VI2. Cho source implementation local trên nhánh dự phòng hiện có; chưa push/PR/merge.
- Gemini vẫn phải xác minh account/model/quota/cost trước live activation; không gọi AI/billing hoặc chạy DB migration thật khi chưa môi trường sẵn sàng. PO approval không xác nhận dataset rights/evidence hoặc quality/native PASS.
- Không thay29Features/32FR/28US/111AC/4VI; giữ9incompleteAC/QR02/03/G1–G8/DS3-P01 và scope conditional. Không tạo dữ liệu VERIFIED giả. Bảo toàn local, không reset/stash.

<a id="po-2026-12-04-02"></a>
## PO-2026-12-04-02 — Tiếp tục các phase Week4 local với evidence gates

- status: APPROVED WITH DEPENDENCIES
- source: task “Triển khai hoàn thiện AI Travel Week4 theo phương án kỹ thuật đã phê duyệt”, M01 gửi04/12/2026; PO xác nhận chưa có MySQL8/database riêng hoặc Gemini key và cần hướng dẫn.
- Cho audit/fetch read-only, source/test/docs đúng owner và phạm vi VI1/VI2; giữ local, không commit/push/PR/merge/Issue closure. Không tự mở rộng file ownership hoặc ghi đè source của thành viên.
- Conflict severity chỉhard/soft; unknown thuộc required-check result/state. Không đòi proposal/itinerary identity cho nhánh không tạo proposal. Giữ schema storage0.2 và không auto-migrate0.1.
- Chỉ chạy migration trên database local riêng đã được xác nhận; không destructive migration hoặc thay dịch vụ hệ thống. Chỉ live AI khi account/model/key/quota/free-tier thực sự sẵn sàng và không billing. Không gửi key/password vào chat.
- Mysql handshake local3306 là9.2.0, chưa phải MySQL8 đã duyệt; Docker engine chưa chạy. Không tự chuyển stack hoặc mutate service này. Data rights/facts/coverage, held-out/expected, native QA và release gates chưa có evidence mới từ approval này.


<a id="po-2026-12-07-01"></a>
## PO-2026-12-07-01 — Đồng bộ yêu cầu theo hướng UI/ngân sách người dùng chọn

- status: USER-DIRECTED SCOPED AMENDMENT; không là nghiệm thu implementation/native/release.
- Nguồn trực tiếp trong phiên 07/12/2026: “bỏ cái nớ đi mặc định nhập là tổng tiền”; “bỏ các cảnh báo và nguồn tham khảo”; yêu cầu bỏ nhãn draft, khối địa chỉ, mục lục, nguồn cuối bài, nút về đầu và thông tin bổ sung; sau đó “đầu tiên sửa tài liệu lại về cái hướng tôi đi”.
- Ngân sách chỉ nhập tổng nhóm. Không còn nhập theo người/switch basis; số người không tự nhân lại tổng. Bình quân mỗi người là tham khảo; quantity của từng khoản chi vẫn tuân đơn vị giá, không bị đổi thành giá nhóm.
- Proposal/Timeline giữ khoảng chi phí dự kiến và nguồn tạo Gemini/thuật toán; bỏ các khối warning/nguồn mở rộng và nút xem phạm vi/nguồn. Giữ ledger/evidence/status nội bộ, blockers và bước xác nhận xem lại riêng khi soft; không tự accept/save/confirm.
- POI Detail giữ giá, giờ, giới thiệu chia đoạn và câu chuyện đề mục động. Bỏ các phần UI được liệt kê; không xóa địa chỉ/nguồn/draft khỏi JSON và không nâng estimated/draft thành verified. Ẩn nguồn trên Detail không cấp quyền bỏ yêu cầu giấy phép/bản quyền asset; credits chung hiện có vẫn được giữ.
- Tác động: FR-001/006/012/013/014/016/019; US-001/006/010/012/013/016; AC-001/019–022/038/046–048 cùng các mô tả UI liên quan được đọc theo amendment này. Giữ nguyên IDs và các lifecycle/validation không mâu thuẫn. FEAT-13 phần UI mở rộng cũ không còn là việc thiếu phải tự khôi phục.
- Các snapshot approval lịch sử không bị viết lại. Không đóng9AC incomplete, PD/gates hoặc gán QA PASS từ việc sửa lời văn; numerical bounds còn pending không được tự chốt. Không đổi API Contract, schema database/storage, code hoặc Figma trong tác vụ tài liệu này.

### Điều chỉnh provider theo yêu cầu PO — 08/12/2026

Yêu cầu trực tiếp trong chat: tài liệu hiện hành chỉ mô tả Gemini → thuật toán dự phòng. Gemini tối đa hai attempts với lỗi có thể phục hồi; fallback vẫn phải qua validation và giữ đúng nhãn nguồn. Điều chỉnh này không thay dữ liệu POI, guard hard/unknown, review/ack hoặc các kết quả kiểm thử đã ghi nhận.


<a id="po-2026-12-08-01"></a>
## PO-2026-12-08-01 — Chốt expected bốn AC Must

- Authority: người dùng trực tiếp giao “vậy hoàn thiện chốt đi”, sau đề xuất cho bốn AC, và “tiếp tục”. Đây là ủy quyền chốt phạm vi, không giả chữ ký reviewer khác.
- Status: USER-AUTHORIZED SCOPED POLICY FINALIZATION; không là nghiệm thu release.
- AC-018: ngày hiện tại được xác định tại Asia/Ho_Chi_Minh và chuyến dài1–3ngày; nhận ngày hôm nay hoặc tương lai, không thêm trần đặt trước theo ngày; năm0001–9999 và ngày cuối chuyến không vượt9999-12-31. Chặn ngày quá khứ, ngày không tồn tại, năm0000; thiếu ngày hiện tại tại điểm đến thì giữ input và cho thử lại. Việc nhận ngày tương lai không miễn kiểm tra hiệu lực giá/giờ.
- AC-022: ngân sách là tổng nhóm nguyên VND trong khoảng1–9.007.199.254.740.991 (giới hạn biểu diễn chính xác, không phải ngân sách khuyến nghị); giữ nguyên tổng khi đổi người, chỉ bình quân tham khảo thay đổi. Giá trị nhập chuẩn là chữ số nguyên thập phân; chặn0, âm, số lẻ, ký hiệu mũ và vượt trần, không cắt/làm tròn để nhận. Overflow tính chi phí giữ unknown và không xác nhận; dấu phân nhóm chỉ dùng hiển thị.
- AC-065: giờ hoạt động có nguồn, đúng ngày địa phương Asia/Ho_Chi_Minh và còn hiệu lực; cho bắt đầu đúng giờ mở và kết thúc đúng giờ đóng; cả lượt phải nằm trong cùng một phiên, không ghép qua nghỉ trưa. Ngoại lệ ngày thay lịch tuần; đóng cả ngày chặn cả phần tràn từ phiên hôm trước. Phiên qua đêm cần dữ liệu ghi rõ; phần sau0giờ có thể thuộc phiên hôm trước nhưng không tự tạo hoạt động xuyên ngày. Ngoài phiên là hard; thiếu dữ liệu hoặc hết hiệu lực là unknown, không mặc định24/7 và không xác nhận.
- AC-083: mảng storage có bản schema0.2 hợp lệ và bản lỗi/không hỗ trợ hoặc ID trùng; hiển thị/mở các chuyến hợp lệ có ID duy nhất và thông báo số bản chưa đọc được, cho thử lại; giữ nguyên dữ liệu gốc, không xóa/migrate/chọn tùy tiện ID trùng. Khi còn bản lỗi/ID trùng chặn ghi cập nhật danh sách để không overwrite, giữ lịch hiện tại khi lưu thất bại. Nếu mọi bản đều lỗi vẫn thông báo lỗi, không nói chưa từng lưu. JSON hỏng/không phải mảng/storage lỗi thì read-error toàn danh sách và cho thử lại, không sửa dữ liệu.
- Giữ29Features/32FR/28US/111AC. Bốn expected chuyển SPECIFIED_LOGICAL; còn5AC conditional036/089/092/100/109. PD03/05/08 chỉ chốt phần tương ứng; không đóng toàn bộ PD, QR, G1–G8, không duyệt dữ liệu giá.
- Cho sửa code/tests/docs local cần thiết; không commit/push/merge/DB/Figma. Báo cáo: [AC closure](../testing/week4/must-closure/ac-policy-closure.md).
## USER-2026-12-11-MAP — Cho phép triển khai bản đồ nhúng

Người dùng: “accept vậy cập nhập tài liệu và triển khai chức năng map như ảnh và chức năng xem như ảnh đi”. Cho phép docs và code cho Explore map và xem lịch trình theo ngày như ảnh tham khảo. [Phạm vi/AC](initiatives/embedded-map/README.md). Giữ luồng Planner hiện tại; không trả phí, không routing/ETA giả, không thay dữ liệu POI; không commit/push/merge trong tác vụ này. Quyền triển khai không tương đương release acceptance hoặc chữ ký thành viên khác.

<a id="user-2026-12-11-map-02"></a>
## USER-2026-12-11-MAP-02 — Hoàn thiện yêu cầu Map 1–5

- Authority: người dùng giao “cập nhập tài liệu hoàn thiện 1-5” sau đề xuất năm mục nâng cấp.
- Yêu cầu hiện hành: theo ngày/màu; thẻ POI ảnh–giờ–giá–Chi tiết; bảng kéo/nút đồng bộ; tuyến thực tế/khoảng cách/thời lượng từ provider phù hợp phương tiện; mở chỉ đường ngoài app/web. [Đặc tả](initiatives/embedded-map/upgrade-1-5.md), [AC012–031](initiatives/embedded-map/acceptance-criteria.md).
- Thay giới hạn không có routing ở specification Map nền; bản runtime hiện tại vẫn chỉ minh họa cho đến khi triển khai và kiểm chứng. Mục5 tái sử dụng FR-029/US-024, không nhân đôi scope.
- Không tự chọn/bật provider trả phí, không giả tuyến/ETA, không sửa POI/Planner validation/draft/confirm/storage; mục6 GPS live và vệ tinh ngoài phạm vi.
- Trạng thái: USER-AUTHORIZED REQUIREMENTS UPDATE, chưa nghiệm thu implementation/release hoặc xác minh dữ liệu. Tác vụ này chỉ cập nhật tài liệu, không thay source, chạy app, commit/push/merge.

## USER-2026-12-11-MAP-03 — Triển khai Map 1–5

Người dùng giao “accept vậy triển khai đi”. Cho phép code/tests/docs local theo Map1–5. [Kết quả](../../tests/qa/week4/map-experience/upgrade-1-5/README.md):277tests/typecheckPASS, web live routing car/foot, Android catalog/POI/chỉ đường và font200%smoke. Adapter FOSSGIS chỉ bật dev opt-in1100ms/request, không bật production/paid khi điều khoản/deployment rate limit chưa đủ. Không sửa dataset/domain/API contracts hoặc Planner lifecycle. Chưa nghiệm thu toàn bộ AC/release, chưa commit/push.

## USER-2026-12-11-MAP-04 — Bổ sung vị trí hiện tại

Người dùng giao “hoàn thiện tiếp phần6 ... Vị trí hiện tại, xin quyền khi người dùng bấm ... cập nhập tài liệu và tiếp tục”. Cho phép docs/code/tests local [FR-033.6](initiatives/embedded-map/current-location.md). Thay giới hạn không định vị ở các spec trước trong phạm vi một fix foreground khi bấm; không mở GPS live/background, tự routing từ vị trí, persist hay gửi fix sang AI. Không commit/push/merge; không tự nghiệm thu release.

## USER-2026-12-11-MAP-05 — Ba kiểm tra ưu tiên

Người dùng yêu cầu sửa từng chặng đi bộ, định vị điện thoại thật và E2EAndroid trước. [Kết quả](../../tests/qa/week4/map-experience/final-three-checks/README.md):đã sửa,292tests/typecheckPASS, nativeExpoGoE2E; mục điện thoại thật chưa thực hiện vì người dùng xác nhận chỉ cóiPhone, khôngAndroid. Không suy nghiệmthuGPS vật lý hoặc release; không commit/push.

## USER-MAP-UTILITIES — Tích hợp GeoJSON tiện ích

Người dùng giao nhậpfile `export (1).geojson` vịtrí công an/bệnh viện/hiệu thuốc. [FR-033.7/AC042–047](initiatives/embedded-map/utilities.md):lớp tiện ích riêng trên Map,không đưa vào Planner/catalog du lịch; giữ nguồn/unverified,review3 bản ghi nghi vấn. Không commit/push/DB.

## PO-2026-12-13-01 — Quản lý chuyến đi đã lưu

PO xác nhận AC-089 và AC-092 ngày 13/12/2026. Tên chuyến đi bỏ khoảng trắng hai đầu, dài 1–80 ký tự, được phép trùng. Chặn xóa chuyến đang mở. Chuyến khác chỉ được xóa sau khi xác nhận. Quyết định áp dụng cho bản lưu cục bộ, không thay đổi nội dung lịch trình hoặc xác nhận nghiệm thu thiết bị.

## PO-2026-12-13-02 — Độ phù hợp, lưu trữ và chuyển điểm

- AC-036. Mỗi POI tính một lần. Ít nhất 50% điểm khớp một thẻ sở thích, ít nhất 80% lịch Gemini đủ điều kiện đạt. Báo riêng lịch không sở thích và lịch dự phòng.
- AC-100. Giữ bản lưu trên thiết bị đến khi xóa chuyến hoặc dữ liệu app. Chỉ giữ log kỹ thuật tối thiểu, công bố riêng chính sách bên thứ ba.
- AC-109. Dự phòng 10 phút mỗi chặng, đủ đúng biên thì đạt, thiếu thì cảnh báo. Thiếu nguồn hoặc sai phương tiện thì chưa xác định. Giữ các chặn an toàn.

Quyết định chốt expected. Kết quả pilot và cấu hình triển khai cần bằng chứng riêng.

<a id="account-chat-scope"></a>

## 2026-12-16 — Mở rộng tài liệu sau MVP

Theo yêu cầu M01, bổ sung đăng ký/đăng nhập, hồ sơ cá nhân, đồng bộ chuyến đi qua MySQL và chatbot tư vấn, hỗ trợ chỉnh lịch. D03/D04 vẫn mô tả MVP gốc. Phạm vi lần này là tài liệu. Các quy tắc chi tiết, bao gồm khôi phục mật khẩu, xử lý xung đột và quyền riêng tư, là đề xuất chờ duyệt. Chưa phê duyệt schema, migration, dịch vụ bên ngoài hoặc phát hành.

Truy vết qua [PRD](./prd.md), [FR-034–037](./prd-functional-requirements.md#account-chat-fr), [hành trình](./story-map-and-value-flow.md), [US-030–036](./user-stories.md) và [AC-112–122](./acceptance-criteria.md).

## Lựa chọn phương tiện trên form AI Planner

Theo xác nhận của PO, form tạo lịch chỉ cho chọn Xe máy hoặc Ô tô và yêu cầu chọn trước khi gửi yêu cầu tạo lịch. Không tự điền phương tiện. Đi bộ vẫn dùng trong Bản đồ. Giữ khả năng đọc các chuyến cũ có lựa chọn khác hoặc thiếu phương tiện.

<a id="user-2026-12-18-auth-chat"></a>

## USER-2026-12-18-AUTH-CHAT — Đăng ký/đăng nhập cơ bản và trợ lý hỏi đáp POI

Người dùng giao lập kế hoạch rồi triển khai "đăng ký, đăng nhập tài khoản mật khẩu cơ bản" và "chatbot bằng API free của Google". Cho phép code/tests/docs local trên nhánh feature, không push/merge, không phát hành.

- FR-034 rút gọn (US-030–031, AC-112–114): đăng ký, đăng nhập, đăng xuất bằng tên tài khoản và mật khẩu. Hết phiên quay về chế độ khách. Không tự tải lịch khách lên máy chủ.
- FR-037 chỉ phần hỏi đáp POI trong catalog (US-035, AC-120). Bắt buộc đăng nhập để giới hạn lượt dùng theo tài khoản. Máy chủ không lưu lịch sử chat; không gửi tên tài khoản hoặc mã người dùng sang nhà cung cấp AI.
- Cho phép migration local `003_accounts` (bảng tài khoản, phiên) và gọi Gemini Developer API free tier qua cấu hình env có sẵn. Key chỉ đặt trong `.env`, không commit.
- Đề xuất của task, chờ PO duyệt: phiên 30 ngày, mật khẩu 8–72 ký tự, tên tài khoản 3–32 ký tự `a-z0-9_.`, khóa tạm sau 5 lần đăng nhập sai trong 15 phút, chat 30 lượt/ngày/tài khoản.
- Vẫn mở: khôi phục mật khẩu (US-032/AC-115), FR-035 hồ sơ, FR-036 đồng bộ, US-036/AC-121–122 chỉnh lịch bằng chat, chính sách lưu/xóa dữ liệu tài khoản và triển khai. Không suy nghiệm thu thiết bị hoặc release.
- 18/12: người dùng cho phép commit, push nhánh `feat/auth-chat-gemini` và tạo PR sau khi QA đạt. Không được merge.
  - QA dùng execution [W4-20261218-001](../../tests/qa/week4/executions/W4-20261218-001.md), chạy trên Android API 37 với tài khoản lưu trong bộ nhớ tiến trình.
  - Kết quả: 10/10 case PASS.
  - MySQL thật, iOS và thiết bị thật vẫn NOT RUN.
