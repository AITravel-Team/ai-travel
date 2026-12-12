---
status: local_implementation_for_review
updated: 2026-12-07
---

# Heritage Editorial — Refinement R2

Người dùng yêu cầu cập nhật giao diện và tài liệu theo [Page R2, node 484:107](https://www.figma.com/design/IffevFvfisugbKOirCFs3U?node-id=484-107) ngày 07/12/2026. Đây là triển khai local để review. Không sửa Figma, không ghi đè thư viện Design System chính thức, không suy thành nghiệm thu sản phẩm hoặc thay đổi PRD/AC.

## Hướng thiết kế và phạm vi

Heritage Editorial × Modern Travel: nền Ivory, Deep Teal, tiêu đề serif Cormorant Garamond, nội dung Plus Jakarta Sans. Ảnh thật tập trung vào Đà Nẵng – Hội An; danh sách mở, ít khung, không shadow hoặc gradient trang trí. Duy trì năm mục điều hướng hiện tại.

| Figma R2 | Runtime implementation | Tổ chức nội dung |
| --- | --- | --- |
| Home 484:167 | `HeritageHomeScreen` | Brand nhỏ, tiêu đề, ảnh Cầu Rồng 198dp, CTA, hai di sản |
| Explore 484:110 | `HeritageExploreScreen` | Tìm kiếm 48dp, tab khu vực, di sản 2 cột, ảnh ngang Cầu Rồng |
| Detail 484:128 | `HeritageDetailScreen` | Ảnh 300dp, tiêu đề, thông tin tham quan, giới thiệu/nguồn mở rộng, CTA |
| Planner 484:141 / 759 / 776 | `HeritagePlannerScreen` | Ba bước: thông tin → ngân sách → sở thích/phương tiện |
| Generation 484:429 | `GenerationScreen` | Ảnh Hội An, trạng thái tạo/khôi phục, giữ thông tin đã nhập |
| Proposal 484:262 | `ProposalReviewScreen` | Chi phí cạnh ảnh, cảnh báo, hoạt động, xác nhận trước nhận lịch |
| Timeline 484:195 | `SC03_TimelineView` | Ngân sách/dự toán, ngày, hoạt động dạng dòng, sửa/lưu cạnh nhau |
| Review 484:360 | `DiffRow`, `ReviewConfirmationPanel` | Phân biệt cũ/mới bằng nhãn và phân cấp, không dùng chồng khối màu |
| Trips 484:537 | `SavedItineraryScreen` | Ảnh nhỏ cạnh dữ liệu chuyến thực tế; mở/tạo mới dưới nội dung |
| Personal 484:615 | `personal.tsx` | Chế độ khách, ba hàng chức năng, thông tin lưu trên thiết bị |

Các trạng thái lỗi, unknown, stale, discard, loading và lưu/đọc lỗi tiếp tục dùng các state machine/guard hiện có và shell R2. Không khẳng định đã nghiệm thu riêng mọi frame trạng thái chỉ vì component dùng chung đã đổi.

## Tokens runtime

`apps/mobile/src/theme/heritage.ts` và semantic theme giữ API tương thích với consumer cũ. Các tên primitive cũ như navy/cobalt vẫn là alias tương thích; màu runtime đã chuyển sang R2.

- Canvas #F7F5EF; primary text #183C3C; action #1E6262; secondary #586562.
- Title 32/40; Planner 30/40; section 26/32; body 14/20; body strong 16/24; caption 13/18; navigation 11/16.
- Editorial inset 16dp; operational inset 24dp; grid gap 12dp; ảnh vuông; media radius 14dp; control radius 10dp; tương tác tối thiểu 48dp.
- Feedback là thông tin inline với nhãn/biểu tượng/trạng thái riêng, không chỉ dựa vào màu. Focus ring, busy và disabled vẫn được giữ.

## Điều chỉnh có chủ đích để bảo vệ nghiệp vụ

1. Chỉ có hành trình kết hợp Đà Nẵng – Hội An trong contract hiện tại. Hai ảnh chọn cùng phạm vi này và có nhãn rõ; không thêm endpoint hay lựa chọn vùng chưa hỗ trợ.
2. Không mặc định số ngày, số người, ngân sách hay cơ sở ngân sách. Giới hạn vẫn lấy từ validator hiện có: 1–3 ngày, 1–10 người; tiền nguyên dương và phép quy đổi an toàn. Quay lại trong ba bước giữ dữ liệu.
3. Theo yêu cầu tiếp theo của người dùng, bỏ lựa chọn cơ sở ngân sách: đầu vào luôn là tổng nhóm; bản nháp cũ theo người được quy đổi giữ tổng tiền. Sở thích và phương tiện vẫn tùy chọn; trường tự nhập được giữ qua disclosure.
4. Cập nhật Explore theo yêu cầu tiếp theo: Home, Explore và Detail đọc catalog API hiện hành chung với Planner khi API mode được cấu hình. Ảnh/mô tả nghiên cứu chỉ ghép khi tên chuẩn hóa khớp duy nhất; bản ghi chưa có nội dung giữ trống. Không tự thêm rating, miễn phí, giờ hoạt động hoặc chi phí từ hình minh họa Figma.
5. Proposal vẫn hiển thị nguồn Gemini/thuật toán và cảnh báo ước lượng. Soft warning phải được xác nhận; draft không tự áp dụng, không tự ghi đè lịch lưu. BudgetEvidence tiếp tục cho xem phạm vi và nguồn dự toán.
6. Chi phí trong ảnh concept không được chép thành dữ liệu. Summary lấy từ input và cost ledger thực tế; null hiển thị chưa rõ.

## Assets và giấy phép

Ba ảnh trong `src/assets/r2` được lấy từ asset của Figma R2, byte-identical với ảnh discovery đã có. Nguồn/tác giả/giấy phép ở `src/features/discovery/discoveryImages.ts`; trang Về AI Travel tiếp tục hiển thị credits. Không dùng screenshot nguyên màn làm giao diện. Search icon xuất từ component D2 278:327; icon điều hướng hiện có được tái sử dụng.

Cormorant Garamond SemiBold được bundle từ Expo Google Fonts; SIL OFL đi cùng trong `src/assets/fonts`. Font lỗi tải chuyển sang system fallback. Không tải font runtime từ CDN.

## Kiểm tra

Xem [evidence R2](../testing/week4/r2/README.md). Web 390 × 844 là kiểm tra responsive của Expo Web, không thay thế nghiệm thu Android/iOS, screen reader, Dynamic Type hoặc offline cold-start trên thiết bị thật.


## Destination stories — tích hợp local

71 bài draft liên kết ID gốc, reader bài dài và mục lục động; không thay Planner release/API. [Chi tiết dữ liệu, kiến trúc và QA](../testing/week4/r2/destination-stories.md). MySQL chưa đối chiếu được do ECONNREFUSED; browser local chưa khả dụng.
