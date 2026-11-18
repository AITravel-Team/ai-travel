---
status: reference
note: "nội dung đề xuất không phải yêu cầu đã duyệt; khi mâu thuẫn ưu tiên decision-log.md"
---

# Tổng hợp nghiên cứu AI Travel

Trạng thái: nghiên cứu và đề xuất, chưa mặc định được phê duyệt.

Nguồn chuyển đổi: bản biên tập ngày 14/11/2026; chuyển sang Markdown ngày 17/11/2026.

[Chỉ mục nghiên cứu](README.md)

Đây là điểm bắt đầu cho agent. Chỉ đọc các chuyên đề liên quan; phần sổ quyết định và phạm vi MVP trong tài liệu này là đề xuất cần chốt.

# Hoàn thiện nghiên cứu AI Travel

Tổng hợp quyết định sản phẩm và hồ sơ nghiên cứu phục vụ PO

Phiên bản biên tập ngày 14 tháng 11 năm 2026

AI Travel nên kiểm chứng khả năng tạo một lịch trình du lịch khả thi, phù hợp sở thích và ngân sách trên phạm vi địa lý hẹp trước khi mở rộng thành hệ sinh thái đa dịch vụ. Các nghiên cứu hiện có hỗ trợ hướng đi này, nhưng chưa đủ để xác nhận mức độ sử dụng, khả năng chi trả hoặc cam kết triển khai toàn bộ tính năng.

### Cách sử dụng báo cáo

Phần A hợp nhất kết quả, nêu đề xuất và xác định những việc cần hoàn thiện trước khi giao triển khai. Phần B giữ hồ sơ nghiên cứu chi tiết để đối chiếu. Khi có khác biệt về phạm vi ưu tiên giữa các nhóm, dùng sổ quyết định ở Phần A để chốt; không cộng tất cả mục Must thành MVP.

| Trạng thái | Ý nghĩa |
| --- | --- |
| Ghi nhận trong khảo sát | Kết quả được báo cáo từ mẫu 64 người; cần đối chiếu dữ liệu gốc trước khi khái quát. |
| Nghiên cứu thứ cấp | Số liệu hoặc thông tin đối thủ được dẫn từ tài liệu công khai; cần ghi ngày và kiểm chứng nguồn. |
| Giả thuyết hoặc minh họa | Persona tổng hợp, mức giá, trọng số và điểm chất lượng mẫu; chưa phải dữ liệu đã kiểm định. |
| Đề xuất cần chốt | Phạm vi MVP, quy tắc bổ sung, phép đo và kế hoạch kiểm chứng do bản biên tập đề xuất. |

Phạm vi bằng chứng: các số liệu và nguồn tham khảo trong hồ sơ gốc được bảo toàn. Chưa có dữ liệu khảo sát thô, kết quả thử nghiệm sản phẩm hoặc nội dung các bảng Google Sheets liên kết để xác nhận thêm. Các đề xuất dưới đây không thay thế quyết định của nhóm dự án.

### Nội dung chính

1 Tổng hợp nghiên cứu và cơ hội

2 Người dùng và chất lượng bằng chứng

3 Phạm vi MVP đề xuất

4 Quy tắc nghiệp vụ và trải nghiệm mobile

5 Dữ liệu và trách nhiệm hệ thống

6 Kiểm chứng và đo lường

7 Kế hoạch hoàn thiện và bàn giao PO

Phần B Hồ sơ nghiên cứu chi tiết

## 1 Tổng hợp nghiên cứu và cơ hội

Vấn đề xuyên suốt là công sức chuyển thông tin phân tán thành một kế hoạch sử dụng được. Người dùng phải chọn địa điểm, kiểm tra tuyến đường, xếp thời gian và tự tính ngân sách. Giá trị sản phẩm cần được đánh giá qua việc giảm công sức đó trong khi vẫn duy trì tính khả thi và quyền kiểm soát của người dùng.

| Mã | Ghi nhận chính | Hàm ý và giới hạn |
| --- | --- | --- |
| E01 | 40/64 người khó tìm địa điểm phù hợp | Ưu tiên hỗ trợ chọn lựa; chưa xác nhận kiểu recommendation tối ưu. |
| E02 | 34/64 người khó sắp xếp lịch trình | Kiểm chứng tác vụ tạo và chỉnh lịch trình; chưa chứng minh AI tốt hơn mọi công cụ hiện có. |
| E03 | 34/64 người khó tính chi phí | Gắn dự toán với hoạt động; phân biệt dự toán và thực chi. |
| E04 | 28/64 người chuẩn bị trong nhiều ngày | Cần đo thời gian thao tác thực; số ngày chuẩn bị không bằng số giờ làm việc. |
| E05 | 46/64 quan tâm review; 46/64 quan tâm ảnh hoặc video thực | Cần tín hiệu tin cậy; chưa đủ căn cứ ưu tiên xây cộng đồng review riêng. |
| E06 | Các giải pháp đối thủ đã có nhiều tính năng tương tự | Khác biệt về dữ liệu địa phương và tính khả thi phải được kiểm thử bằng cùng tình huống. |

### Định vị làm việc

Đề xuất: trợ lý lập kế hoạch du lịch tự túc tại Việt Nam, chuyển thời gian, ngân sách và sở thích thành lịch trình có thể kiểm tra, chỉnh sửa và lưu. Đây là giả thuyết định vị để kiểm chứng, chưa phải tuyên bố đã chứng minh lợi thế cạnh tranh.

### Ba cơ hội cần thử nghiệm

- Tạo lịch trình cá nhân hóa có ràng buộc thời gian và tuyến đường.

- Hiển thị chi phí theo hoạt động, cập nhật dự toán khi thay đổi kế hoạch.

- Gợi ý điểm đến địa phương kèm lý do phù hợp và nguồn dữ liệu.

Các tỷ lệ về ý định dùng AI trong Market Research là bối cảnh thị trường. Không sử dụng chúng để suy ra tỷ lệ chuyển đổi, doanh thu hoặc mức độ sẵn sàng trả phí của người dùng AI Travel.

## 2 Người dùng và chất lượng bằng chứng

### Persona và đối tượng ưu tiên

Giữ ba persona của nhóm: Minh Anh đại diện người trẻ tự lên kế hoạch; Hoàng Nam đại diện nhu cầu kiểm soát ngân sách; Thu Trang đại diện người tổ chức nhóm hoặc gia đình. Tên, tuổi và lời mong muốn trong persona là cách mô tả nhân vật tổng hợp, không phải hồ sơ phỏng vấn cá nhân.

Đề xuất ưu tiên kiểm chứng người tự tổ chức chuyến đi thuộc nhóm người trẻ, vì 43/64 người khảo sát nằm trong độ tuổi 18–22. Chưa chọn gia đình hoặc khách quốc tế làm persona chính chỉ từ số liệu này. Các segment có thể giao thoa, không phải ba tệp độc lập.

| Khoảng trống | Cách hoàn thiện |
| --- | --- |
| Vai trò trong chuyến đi | Xác định ai lên kế hoạch, ai quyết định, ai trả tiền; việc đi cùng gia đình không chứng minh vai trò tổ chức. |
| Lấy mẫu | Ghi thời gian, kênh tuyển, điều kiện tham gia, câu hỏi đơn hoặc đa lựa chọn, cách xử lý thiếu dữ liệu. |
| Dữ liệu gốc | Lưu bộ câu hỏi và câu trả lời ẩn danh; gắn mã người tham gia và mã câu hỏi. |
| Bằng chứng định tính | Gắn quote với mã người tham gia, bối cảnh chuyến gần nhất và ghi chú phân tích. |
| Chuyển đổi hành vi | Tìm hiểu lý do chưa dùng hoặc bỏ ứng dụng lập lịch trình; không suy nhu cầu ứng dụng mới từ tỷ lệ sử dụng thấp. |

### Các số liệu cần đối chiếu

- Cách lập lịch trình: 26 + 22 + 8 + 7 = 63; cần giải thích 1 người chưa được phân loại, không tự thêm vào một nhóm.

- Hình thức đi cùng: 61 câu trả lời và 3 không trả lời đã được ghi nhận; cần thống nhất mẫu số khi trình bày tỷ lệ.

- 37/64 người mất từ 5 giờ hoặc nhiều ngày và 28/64 người nhiều ngày không phải hai tập để cộng; cần xem lại câu hỏi và các lựa chọn gốc.

- Số liệu thị trường khác nhau giữa các chương cần đối chiếu định nghĩa, kỳ thống kê và bản cập nhật nguồn.

### Phỏng vấn bổ sung

Tuyển có chủ đích người thực sự tổ chức chuyến đi gần đây. Hỏi họ tái dựng cách làm, cho xem lịch trình hoặc bảng chi phí đã dùng và mô tả lần thay đổi kế hoạch. Bắt đầu một vòng nhỏ rồi quyết định bổ sung theo khoảng trống; không coi một số lượng phỏng vấn cố định là bằng chứng đại diện thống kê.

## 3 Phạm vi MVP đề xuất

Phạm vi dưới đây là đề xuất hợp nhất để nhóm chốt, chưa thay thế kế hoạch đã được duyệt. Giữ tầm nhìn hệ sinh thái ở roadmap; tập trung MVP vào một tác vụ đầu cuối có thể kiểm chứng.

| Hạng mục | Đề xuất làm việc |
| --- | --- |
| Người dùng | Một người tổ chức chuyến tự túc, có thể nhập số thành viên; chưa cần cộng tác chỉnh sửa đồng thời. |
| Địa lý | Một khu vực thí điểm. Đà Nẵng – Hội An là ứng viên từ nghiên cứu, cần chốt theo độ phủ dữ liệu. |
| Độ dài | Lịch trình 1–3 ngày theo đề xuất AI & Technology; các chuyến dài hơn nằm ngoài phạm vi ban đầu. |
| Đầu vào | Ngày giờ, ngân sách và đơn vị, số người, sở thích, phương tiện, điểm xuất phát, điểm bắt buộc. |
| Luồng cốt lõi | Nhập nhu cầu → lọc POI → kiểm tra khả thi → xếp lịch → tính giá → xem → sửa → lưu. |
| Đầu ra | Timeline và bản đồ khi có dữ liệu; chi phí theo hạng mục; lý do gợi ý; nguồn và cảnh báo. |
| Dữ liệu | Dữ liệu được quản lý trong khu vực thí điểm; giá tham khảo có ngày, không cam kết giá đặt chỗ. |

### Trong phạm vi đề xuất

- Nhập liệu có cấu trúc; văn bản tự do chỉ bổ sung khi đã kiểm chứng khả năng trích xuất.

- Gợi ý địa điểm và tạo lịch trình theo giờ mở cửa, di chuyển, thời lượng tham quan và ngân sách.

- Thêm, xóa, thay thế hoặc đổi thứ tự hoạt động; tính lại tác động và lưu lịch trình.

- Ghi rõ dữ liệu thiếu, ước tính và thời điểm cập nhật. Nhập địa điểm thủ công khi không dùng vị trí thiết bị.

### Ngoài phạm vi ban đầu đề xuất

Đặt chỗ và thanh toán trực tiếp; dự báo giá vé; OCR hóa đơn; chia tiền; cộng tác thời gian thực; dịch trực tiếp; cá nhân hóa từ lịch sử lớn; tự động đổi kế hoạch liên tục theo thời tiết. Các chức năng này cần quyết định ưu tiên và bằng chứng riêng.

Gợi ý khách sạn và phương tiện liên tỉnh có thể ở dạng dữ liệu tham chiếu hoặc người dùng nhập phương án đã đặt. Chưa tự động đưa toàn bộ hạng mục Must của nhóm Hotel & Transport vào MVP chung.

## 4 Quy tắc nghiệp vụ và trải nghiệm mobile

| Mã | Quy tắc đề xuất | Kết quả mong đợi |
| --- | --- | --- |
| BR01 | Tách ràng buộc cứng và ưu tiên mềm | Giữ chuyến đã đặt, giờ đến/về và hoạt động khóa; hỏi trước khi nới ràng buộc. |
| BR02 | Ngân sách có phạm vi rõ ràng | Biết theo người/nhóm, tiền tệ, đã gồm vé và khách sạn hay chưa; tránh cộng hai lần. |
| BR03 | Không giả định thiếu giá là miễn phí | Hiển thị thiếu dữ liệu hoặc khoảng ước tính có nguồn, không tạo số tiền từ trí nhớ LLM. |
| BR04 | Kiểm tra lại sau khi xếp tuyến và sửa | Giờ mở cửa, di chuyển, thời lượng, nghỉ và chi phí phải được đánh giá lại. |
| BR05 | Giữ hoạt động khóa khi tạo lại | Chỉ thay phần được phép; cho xem thay đổi trước khi áp dụng. |
| BR06 | Có lối thoát khi không tìm được phương án | Nêu điều kiện xung đột và lựa chọn nới; có giới hạn xử lý, không lặp tối ưu vô hạn. |
| BR07 | Tách dự toán khỏi thực chi | Mỗi khoản có đơn vị theo người, phòng, xe, nhóm hoặc lượt; buffer không bị cộng trùng. |
| BR08 | Người dùng quyết định cuối cùng | Không thay đổi booking hoặc hoạt động đã xác nhận chỉ vì AI gợi ý khác. |

### Những trạng thái mobile cần thiết kế

Luồng tạo chuyến đi cần có trạng thái trống, đang xử lý, thành công và lỗi có khả năng thử lại. Nếu cho hủy, dữ liệu đã nhập phải được giữ. Với mạng yếu, phải chỉ rõ nội dung đã lưu còn xem được và nội dung cần mạng; không mặc định có bản đồ offline.

Quyền vị trí cần có phương án nhập điểm xuất phát thủ công. Chỉnh thứ tự hoạt động cần có cách dùng nút hoặc menu thay cho kéo-thả. Kiểm tra chữ lớn, trình đọc màn hình, tiếng Việt có dấu và tên địa điểm dài.

### Cần chốt trước thiết kế chi tiết

Có bắt buộc đăng nhập trước lần tạo đầu không; hành vi lưu bản nháp; mức hỗ trợ offline; cách hoàn tác; chia sẻ chỉ xem hay được sửa. Đây là các quyết định sản phẩm còn mở, không phải tính năng được ngầm cam kết.

## 5 Dữ liệu và trách nhiệm hệ thống

### Chuẩn hóa mô hình địa điểm

Phân biệt destination là khu vực chuyến đi, POI là điểm ghé cụ thể và activity là trải nghiệm tại điểm. Dataset 15 mục hiện trộn thành phố, vùng và điểm tham quan; dùng làm dữ liệu minh họa taxonomy, chưa làm tập kiểm thử tuyến trực tiếp.

| Đối tượng | Thông tin cần thống nhất |
| --- | --- |
| POI | ID ổn định, tên, khu vực cha, tọa độ, category/tags, giờ mở cửa và ngoại lệ, thời lượng tham quan, nguồn, ngày cập nhật. |
| Giá | Tiền tệ, cơ sở tính theo người/phòng/xe, min–max, thuế phí, nhóm tuổi áp dụng, thời điểm hiệu lực và trạng thái ước tính. |
| Di chuyển | Điểm đầu/cuối, mode, thời gian và khoảng cách theo tuyến, buffer và nguồn; không dùng khoảng cách thẳng làm thời gian chắc chắn. |
| Hồ sơ chuyến đi | Ngày giờ và múi giờ, thành phần nhóm, ngân sách, phương án đã đặt, điểm khóa, sở thích và ưu tiên. |
| Nguồn dữ liệu | Nhà cung cấp, URL, quyền sử dụng/lưu trữ cần xác nhận, ngày thu thập, trạng thái xác minh và người phụ trách. |

### Phân chia trách nhiệm

LLM diễn giải ngôn ngữ và giải thích lựa chọn. Backend truy xuất dữ liệu, tính toán, kiểm tra ràng buộc và lưu phiên bản. Người dùng duyệt thay đổi. Retrieval có nguồn giúp kiểm soát câu trả lời nhưng không tự bảo đảm dữ liệu đúng; kiểm tra cấu trúc và nội dung vẫn cần thiết.

### Thử nghiệm dữ liệu trước khi mở rộng

- Chọn một hành trình cụ thể trong vùng thí điểm và hoàn thành dữ liệu cho toàn bộ điểm ghé, nơi xuất phát và chặng nối.

- Tạo các phương án có điểm bắt buộc, ngân sách thấp và giờ đến muộn; ghi rõ trường thiếu và kết quả không khả thi.

- Đánh giá thực tế completeness, accuracy, freshness, consistency và availability; không tái sử dụng điểm minh họa như kết quả kiểm định.

Danh sách API trong nghiên cứu là ứng viên, chưa phải tích hợp đã được cấp quyền. Chính sách lưu trữ và refresh phải theo nhà cung cấp đã chọn; không áp dụng một khoảng cache chung cho mọi nguồn.

## 6 Kiểm chứng và đo lường

### Giả thuyết sản phẩm

Người tự tổ chức chuyến đi có thể tạo một lịch trình họ chấp nhận với ít công sức hơn cách hiện tại, trong khi lịch trình đáp ứng các ràng buộc đã khai báo. Đối chiếu với công cụ họ đang dùng, không chỉ hỏi họ có thích ý tưởng AI hay không.

| Chỉ số | Định nghĩa làm việc |
| --- | --- |
| Thời gian hoàn thành | Từ bắt đầu nhập nhu cầu đến khi người dùng chấp nhận lưu; ghi cả lần thử thất bại. |
| Hoàn thành tác vụ | Số người hoàn thành tình huống được giao / số người thử; phân biệt hoàn thành có hỗ trợ. |
| Tính khả thi | Tỷ lệ lịch trình vượt qua toàn bộ kiểm tra cứng; tách từng loại lỗi giờ, tuyến, ngân sách. |
| Tính phù hợp | Đánh giá theo tiêu chí sở thích đã khai báo và lý do từ chối; không chỉ dùng điểm hài lòng chung. |
| Nguồn và độ mới | Tỷ lệ trường quan trọng có nguồn, thời điểm và trạng thái xác minh. |
| Chi phí và hiệu năng | Chi phí API trên lịch trình được chấp nhận; phân bố độ trễ, tỷ lệ lỗi và thử lại. |

Mục tiêu số chưa được chốt. Đo baseline bằng cách làm hiện tại và thử nghiệm kỹ thuật, sau đó nhóm xác định ngưỡng chấp nhận trước vòng đánh giá chính. Đây là kế hoạch đo, chưa có kết quả thực nghiệm.

### Các tình huống tối thiểu cho bộ kiểm thử

- T01 Điểm đóng cửa hoặc có giờ nghỉ trưa: không xếp hoạt động ngoài khung giờ hợp lệ.

- T02 Nhiều điểm bắt buộc vượt quỹ thời gian: nêu xung đột, không trả kết quả khả thi giả.

- T03 Ngân sách không đủ: không bịa giá hoặc tự bỏ hoạt động đã khóa.

- T04 Đổi thứ tự điểm: timeline, tuyến và tổng dự toán cập nhật nhất quán.

- T05 Thiếu giá hoặc giờ mở cửa: thể hiện mức không chắc chắn và hành vi fallback đã chốt.

- T06 API lỗi hoặc mất mạng: giữ dữ liệu nhập, không báo tạo thành công khi chưa có kết quả.

- T07 Không cấp vị trí: hoàn thành được luồng bằng địa điểm nhập tay.

- T08 Người dùng quay lại sau khi rời app: bản nháp và lịch trình lưu hành xử theo quy tắc đã chốt.

## 7 Kế hoạch hoàn thiện và bàn giao PO

| Ưu tiên | Việc cần làm | Đầu ra để đánh giá |
| --- | --- | --- |
| P0 | Nhóm chốt người dùng chính, một tình huống và khu vực thí điểm | Product brief có ngày và người quyết định. |
| P0 | Member 02 chuẩn hóa khảo sát và quote | Dữ liệu ẩn danh, bộ câu hỏi, mẫu số, evidence register. |
| P0 | Lead hợp nhất Must/P0 từ các nhóm | Một MVP scope chung, danh sách ngoài phạm vi và phụ thuộc. |
| P0 | Member 07 và 09 kiểm chứng dữ liệu một hành trình | Dataset thực có nguồn, giá/giờ và ghi nhận trường thiếu. |
| P1 | Member 04, 05, 06 thống nhất ràng buộc và đơn vị chi phí | Business rules, chính sách khi không khả thi, sơ đồ luồng. |
| P1 | Member 03 thử đối thủ bằng cùng tình huống | So sánh có ngày kiểm tra, thiết bị/gói, thời gian và lỗi quan sát. |
| P1 | Nhóm kỹ thuật và sản phẩm chạy thử tác vụ | Baseline, giới hạn hiệu năng, chi phí và quyết định tiếp tục. |
| P1 | PO chuẩn bị PRD và story cho phần đã thống nhất | Truy xuất từ bằng chứng → nhu cầu → yêu cầu → tiêu chí kiểm thử. |

### Sổ quyết định cần hoàn tất

Trạng thái hiện hành: D01 persona sinh viên/người trẻ 18–25 tự túc; D02 Đà Nẵng–Hội An 1–3 ngày; D03 nhập có cấu trúc → sinh → sửa; D04 không bắt buộc đăng nhập, lưu thiết bị và mở lại; D05 nhóm xác minh POI, AI qua backend, ưu tiên gói miễn phí có giới hạn; D06 khả thi → phù hợp → tốc độ; D07 offline để sau; D08 M01/PO duyệt sản phẩm, M08 kiểm tra AI, M09 kiểm tra kỹ thuật/dữ liệu, M10 kiểm thử (hệ mã mới). Các nội dung trên đã approved by PO; xem [Decision Log](../product/decision-log.md) cho D09–D13 và giới hạn phê duyệt. Provider, quota/chi phí, ngưỡng đo, chi tiết chia sẻ/lưu và lịch review vẫn còn mở; không tự điền deadline.

### Quy tắc sử dụng cùng bộ PO và mobile UI UX

Đưa bản này cùng tài liệu gốc vào docs/research và dùng phần A làm điểm bắt đầu. Đọc evidence register trước khi viết PRD; chỉ đánh dấu confirmed khi có quyết định hoặc bằng chứng tương ứng. Persona là mô hình tổng hợp, bảng giá và trọng số minh họa không được trở thành dữ liệu vận hành.

Chọn skill theo nhiệm vụ: define-problem-statement và define-hypothesis để chốt vấn đề; define-prioritization-framework để hợp nhất ưu tiên; deliver-prd, deliver-user-stories và deliver-acceptance-criteria cho phạm vi đã thống nhất; utility-pm-critic để phản biện. Bộ mobile UI/UX nhận PRD và các trạng thái đã chốt để thiết kế. Skill không thay thế phỏng vấn, quyết định của nhóm hoặc kiểm thử thực tế.

Story point và sprint trong hồ sơ chi tiết là dự thảo nghiên cứu, cần đội phát triển ước lượng lại. Không sử dụng làm cam kết tiến độ.

## Phần B Hồ sơ nghiên cứu chi tiết

Các chương dưới đây giữ nội dung nghiên cứu của từng nhóm để đối chiếu. Các nhận định về thị trường và đối thủ giữ nguyên trạng thái theo tài liệu nguồn; chưa xác nhận lại từng nguồn tại lần biên tập này. Giá, điểm số, trọng số và lịch sprint minh họa không phải kết quả kiểm chứng. Các ưu tiên cục bộ cần được hợp nhất theo Phần A trước khi triển khai.

AI Travel Ecosystem – Hệ sinh thái du lịch thông minh 

