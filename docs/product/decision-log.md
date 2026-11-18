---
status: draft
updated: 2026-11-18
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
