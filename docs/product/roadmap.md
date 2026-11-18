---
status: proposed
---

# Roadmap đề xuất cho AI Travel

Ngày lập: 2026-11-17. Trạng thái: **proposed**, chưa phải phạm vi MVP hoặc lịch phát hành đã duyệt.

## Mục tiêu

Kiểm chứng một ứng dụng mobile giúp người tự tổ chức chuyến đi biến thời gian, ngân sách và sở thích thành lịch trình khả thi, có thể xem, chỉnh sửa và lưu. Ưu tiên một khu vực đủ dữ liệu trước khi mở rộng thành hệ sinh thái du lịch.

Nguồn đầu vào: [tổng hợp nghiên cứu](../research/summary.md) và các chuyên đề trong [chỉ mục nghiên cứu](../research/README.md); đối chiếu [bản chụp gốc](../research/archive/original-research.md) khi cần bằng chứng lịch sử. Khảo sát 64 người chỉ là tín hiệu trong mẫu; persona, giá mẫu và các mức ưu tiên trong nghiên cứu không tự động thành quyết định sản phẩm.

Trạng thái repo khi lập: đã có khung pnpm/Turborepo, 68 PO skill và 1 mobile UI/UX skill; apps/mobile và apps/api chỉ có tài liệu, chưa có mã ứng dụng. Tại thời điểm lập chưa có PRD hoặc MVP scope được duyệt; hiện phạm vi và các nội dung D01–D13 đã được PO chốt tại [Decision Log](decision-log.md), chưa có PRD. Roadmap này vẫn proposed.

Công nghệ đã xác nhận: React Native + Expo + TypeScript, NestJS + TypeScript, MySQL 8.x, pnpm workspaces + Turborepo. Roadmap này không cấp quyền khởi tạo mã, chọn ORM, tạo schema/migration, commit hoặc push; từng công việc triển khai cần được giao riêng.

## Cách đọc thời gian

Đề xuất 12 tuần tương đối, tính từ lúc nhóm bắt đầu và thống nhất phạm vi. Chưa có deadline, người phụ trách, số giờ làm việc hoặc năng lực đội để ước lượng đáng tin cậy; vì vậy đây là khung phân bổ, không phải cam kết. Không quy đổi thành ngày hoàn thành cố định. Chỉ chuyển mốc khi điều kiện đầu ra được đáp ứng; nếu dữ liệu hoặc thử nghiệm thất bại, thu hẹp hoặc điều chỉnh trước khi tiếp tục.

## Các giai đoạn

| Mốc | Thời gian đề xuất | Kết quả cần đạt | Công việc chính | Điều kiện hoàn thành |
| --- | --- | --- | --- | --- |
| R1 | Tuần 1 | Một vấn đề và phạm vi MVP thống nhất | Đối chiếu khảo sát, chọn persona chính, khu vực thí điểm và trường hợp sử dụng; lập product brief và MVP scope | Có quyết định được ghi nhận về người dùng, khu vực, độ dài chuyến và danh sách ngoài phạm vi |
| R2 | Tuần 2 | Chứng minh đủ dữ liệu để tạo lịch trình | Chuẩn hóa destination/POI/activity; kiểm tra nguồn và quyền sử dụng; thử một hành trình có giờ, giá và chặng nối; ước lượng chi phí/độ trễ API | Có dữ liệu hành trình kiểm tra được, giới hạn đã ghi rõ và phương án khi thiếu dữ liệu; chưa đạt thì giảm phạm vi địa lý |
| R3 | Tuần 3–4 | PRD và prototype được đánh giá | Chốt business rules, luồng mobile, trạng thái lỗi; dựng prototype; cho người thuộc nhóm mục tiêu thực hiện tác vụ; ghi phản hồi | PRD/AC và prototype nhất quán; các lỗi cản trở luồng chính đã xử lý; nhóm duyệt phạm vi cho lập trình |
| R4 | Tuần 5 | Nền tảng phát triển có thể chạy xuyên suốt | Khi được giao triển khai: khởi tạo Expo/NestJS, chọn ORM bằng quyết định kỹ thuật, dựng môi trường MySQL, kiểm tra mobile gọi API, CI cơ bản | Người khác cài theo README và chạy được môi trường; kiểm tra kết nối và cấu hình hợp lệ; không chứa secret trong repo |
| R5 | Tuần 6–7 | Tạo một lịch trình đầu cuối từ dữ liệu thực | Nhập yêu cầu → lọc POI → kiểm tra giờ/tuyến → xếp hoạt động → tính ngân sách → LLM diễn giải → hiển thị timeline | Hoàn thành một hành trình tham chiếu; điểm có nguồn; hệ thống từ chối hoặc cảnh báo ràng buộc không khả thi; không bịa giá |
| R6 | Tuần 8–9 | Lịch trình có thể chỉnh và sử dụng lại | Timeline/bản đồ theo dữ liệu được phép; thêm/xóa/đổi điểm; tính lại thời gian/chi phí; lưu và mở lại; hành vi lỗi và quyền vị trí | Kết quả đồng bộ sau chỉnh sửa; tôn trọng điểm khóa; luồng lưu/mở lại đạt AC; không cần cấp vị trí để bắt đầu |
| R7 | Tuần 10–11 | Beta nội bộ được đo và sửa | Thử trên thiết bị Android/iOS trong phạm vi nhóm có khả năng kiểm tra; so với cách lập kế hoạch hiện tại; đo độ trễ/chi phí; sửa lỗi và kiểm tra riêng tư | Có kết quả đo, danh sách lỗi và quyết định readiness; không còn lỗi chặn tác vụ chính trong phạm vi thử nghiệm |
| R8 | Tuần 12 | Bản demo hoặc bản thử nghiệm sẵn sàng bàn giao | Chuẩn bị bản cài phù hợp, dữ liệu demo, hướng dẫn chạy, báo cáo đánh giá và giới hạn, kịch bản bảo vệ đồ án | Thành viên khác chạy được demo theo hướng dẫn; kết quả và giới hạn được công bố trung thực; có backlog tiếp theo |

R2 có thể có thử nghiệm kỹ thuật nhỏ khi được giao riêng, không cần xây cả backend trước khi biết nguồn dữ liệu đủ dùng. R3 có thể thiết kế luồng sơ bộ song song với R2, nhưng không chốt lời hứa tính năng vượt quá dữ liệu khả dụng. Kiểm tra chất lượng và bảo mật thực hiện xuyên suốt, R7 là vòng đánh giá tích hợp.

## Phạm vi MVP đề xuất

### Cốt lõi

1. Đầu vào bắt buộc theo D11: điểm đến/khu vực, ngày đi, số ngày, số người, ngân sách; sở thích, phương tiện và điểm xuất phát là tùy chọn. Ngân sách chọn theo người/cả nhóm theo D12.
2. Gợi ý POI trong một khu vực thí điểm với lý do phù hợp, nguồn và trạng thái dữ liệu.
3. Tạo lịch trình ngắn theo ngày; D02 đã chốt Đà Nẵng–Hội An, 1–3 ngày.
4. Kiểm tra thời lượng, giờ mở cửa, chặng nối và ngân sách bằng logic backend.
5. Hiển thị timeline, chi phí ước tính và bản đồ/tuyến theo khả năng nguồn đã kiểm chứng ở R2.
6. Thêm/xóa/thay thế/đổi thứ tự và tính lại tác động; người dùng quyết định thay đổi cuối cùng.
7. D04 đã chốt không bắt buộc đăng nhập, lưu lịch trên thiết bị và mở lại; offline hoãn theo D07, chi tiết lưu vẫn còn mở.
8. Phân biệt thông tin kiểm chứng, ước tính và thiếu dữ liệu; xử lý lỗi API và thiếu quyền vị trí.

Không dùng RICE/ICE với điểm tự đặt để tạo cảm giác chính xác: hiện thiếu reach, effort và capacity thực. Thứ tự ở đây dựa trên rủi ro và phụ thuộc: chốt bài toán → dữ liệu → trải nghiệm → lát cắt đầu cuối → hoàn thiện → đo lường.

### Để sau MVP

Booking/thanh toán trực tiếp; cộng tác chỉnh sửa thời gian thực; OCR hóa đơn; chia tiền; dự báo giá vé; dịch trực tiếp; tự điều chỉnh liên tục theo thời tiết; cá nhân hóa hành vi nâng cao; mở rộng nhiều vùng; bản đồ offline đầy đủ. Theo dõi chi tiêu thực tế khác với dự toán, cần phạm vi riêng. Chỉ xét các mục này sau khi có bằng chứng về giá trị và nhu cầu.

## Phân chia AI và backend

- Backend giữ ID POI hợp lệ, kiểm tra ràng buộc, tính tiền và thời gian, lưu phiên bản lịch trình.
- LLM hiểu yêu cầu và giải thích kết quả dựa trên dữ liệu được truy xuất. Có cấu trúc đầu ra và kiểm tra trước khi hiển thị; không tạo giá, giờ mở cửa hoặc địa điểm từ trí nhớ.
- Khi thiếu dữ liệu hoặc không tìm được phương án, nêu nguyên nhân và lựa chọn điều chỉnh. Không tự ý bỏ điểm đã khóa, vượt ngân sách hoặc thay booking.
- Nguồn dữ liệu, ORM, AI provider, map provider và ngưỡng chất lượng vẫn là quyết định cần đánh giá, không được roadmap này tự phê duyệt.

## Những quyết định cần chốt sớm

| Quyết định | Chốt trước | Vai trò phụ trách đề xuất |
| --- | --- | --- |
| Persona và vùng/thời lượng đã chốt tại D01/D02; kiểm chứng vấn đề còn cần thực hiện | Kết thúc R1 (mốc đề xuất) | M01/PO duyệt sản phẩm; nhóm nghiên cứu thực hiện chưa phân công |
| Deadline đồ án, giờ làm việc thực và người phụ trách | Lập lịch thực hiện | Nhóm dự án |
| Nguồn POI/giá/giờ/tuyến và ngân sách API | Kết thúc R2 | Data, kỹ thuật và PO |
| D04 không bắt buộc đăng nhập, lưu local/mở lại; D07 hoãn offline; lưu nháp, chia sẻ và mở local khi mất mạng còn mở | Kết thúc R3 (mốc đề xuất) | M01/PO duyệt sản phẩm; phối hợp thiết kế/kỹ thuật chưa giao cụ thể |
| Quy tắc khi ngân sách/giờ/điểm bắt buộc xung đột | Kết thúc R3 | PO, kỹ thuật và data |
| ORM và thiết lập môi trường MySQL | Trước R4 | Kỹ thuật |
| Ngưỡng chấp nhận và cách đo so với baseline | Trước R7 | PO, QA và kỹ thuật |

D08 đã chốt hệ mã mới: M01/PO duyệt sản phẩm, M08 kiểm tra AI, M09 kiểm tra kỹ thuật/dữ liệu, M10 kiểm thử. Các vai trò thực hiện khác trong roadmap còn là đề xuất; chưa xác nhận cá nhân, năng lực hoặc lịch làm việc.

## Cách đánh giá kết quả

| Khía cạnh | Phép đo | Ghi chú |
| --- | --- | --- |
| Tiết kiệm công sức | Thời gian từ nhập yêu cầu đến lịch trình người dùng chấp nhận; số lần cần hỗ trợ | So với cách làm hiện tại trên tình huống tương đương |
| Khả thi | Tỷ lệ lịch trình vượt qua kiểm tra cứng; phân loại lỗi giờ, tuyến, ngân sách | Không coi LLM nói hợp lý là đã vượt kiểm tra |
| Phù hợp | Điểm hoặc hoạt động bị từ chối và lý do; khả năng hoàn thành tác vụ | Đối chiếu sở thích đầu vào |
| Tin cậy | Mức độ phủ nguồn và timestamp ở trường quan trọng | Chỉ rõ dữ liệu còn thiếu |
| Kỹ thuật | Độ trễ, tỷ lệ lỗi/thử lại và chi phí trên lịch trình được chấp nhận | Đo cả lần thất bại, không chỉ request thành công |
| Mobile | Luồng chính, chữ lớn, screen reader, quyền vị trí, mạng yếu | Báo rõ thiết bị và nền tảng đã thực sự kiểm tra |

Chưa có baseline, không tự đưa KPI số vào như mục tiêu đã duyệt. Chốt ngưỡng trước beta dựa trên thử nghiệm và năng lực dự án. Bổ sung test ca đóng cửa, đến muộn, vượt ngân sách, thiếu giá, sửa điểm, lỗi mạng và lưu/mở lại từ bản nghiên cứu.

## Sử dụng các skill đã cài

- R1: define-problem-statement, define-hypothesis và define-opportunity-tree khi cần làm rõ phạm vi.
- R3: deliver-prd, deliver-user-stories, deliver-acceptance-criteria, deliver-edge-cases; mobile-uiux-pro-max cho prototype và trạng thái giao diện.
- R2/R4: develop-spike-summary hoặc develop-adr khi đã có kết quả thử/đề xuất quyết định kỹ thuật.
- R5/R6: dùng tài liệu đã duyệt làm căn cứ, cập nhật truy xuất story → acceptance criteria → kết quả kiểm tra.
- R7/R8: measure-instrumentation-spec, measure-experiment-results, deliver-launch-checklist, iterate-retrospective theo nhiệm vụ thực tế.

Chỉ đọc skill phù hợp và references cần thiết. Các tên trên là skill hiện có, không phải agent tự chạy theo lịch. Roadmap không kích hoạt workflow orchestration hoặc tạo skill mới.

## Nếu thời gian không đủ

Giảm vùng dữ liệu, số ngày và kiểu phương tiện trước; giữ một hành trình đầu cuối hoạt động. Có thể hoãn chat tự do, map tùy biến nâng cao, đa ngôn ngữ và chia sẻ nhóm. Không cắt kiểm tra tính khả thi, nguồn giá, xử lý thất bại và xác minh người dùng chỉ để có thêm màn hình. Nếu R2 không có dữ liệu đủ dùng, dừng mở rộng tính năng và sửa phương án dữ liệu trước.

## Việc tiếp theo

Chốt deadline và năng lực đội để điều chỉnh lịch 12 tuần; sau đó làm R1: product brief, persona ưu tiên và MVP scope. Chưa bắt đầu mã ứng dụng từ việc tạo tài liệu roadmap này.
