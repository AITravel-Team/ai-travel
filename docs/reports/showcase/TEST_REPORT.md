# Báo cáo thực thi và lỗi còn theo dõi

**Ngày tổng hợp 18/12/2026 · Mốc demo adbdc97 · Kết luận kỹ thuật có điều kiện**

[CI/CD #50323117277](https://github.com/AITravel-Team/ai-travel/actions/runs/50323117277) đã chạy thành công trên main. Đây là báo cáo tổng hợp log và lần kiểm tra trước đó. Chưa có biên bản nghiệm thu người dùng trên mốc này.

## Kết quả theo môi trường

| Lớp kiểm tra | Kết quả | Phạm vi |
|---|---|---|
| Domain | 19/19 PASS | Quy tắc miền |
| API | 128/128 PASS | Bộ kiểm thử phía máy chủ, gồm kiểm tra tích hợp HTTP |
| Mobile | 333/333 PASS | Bộ regression mobile |
| Tổng | 480 PASS, 0 FAIL, 0 SKIP | Ba bộ trên. Không cộng pilot hoặc lần thao tác tay |
| Build | PASS | Typecheck, NestJS và Expo export Android, iOS, web. Chưa chứng minh cài APK hoặc chạy iPhone |
| CD | PASS | Cấu hình, Railway API, Vercel Web và kiểm tra trong [workflow](../../../.github/workflows/ci.yml) |

### Quan sát trên Cloud ngày 18/12

| Kiểm tra | Quan sát | Giới hạn |
|---|---|---|
| Mở /trip-input và GET /health | HTTP 200 và trạng thái ok | Không xác nhận hiển thị từng nút |
| GET /v1/catalog theo nextCursor và /v1/content/utilities | 71 địa điểm và 186 tiện ích | Đếm dữ liệu trả về, chưa kiểm chứng từng tọa độ |
| POST /v1/itineraries/proposals | 22/12/2026, kết hợp hai vùng, 2 ngày, 2 khách, 5 triệu VND, xe máy → proposal 2 ngày, soft-warning | Có ESTIMATED_PLANNING_DATA, ESTIMATED_TRIP_COST và TRAVEL_ESTIMATED. Chưa xác định nguồn tạo trong lần này. Không ghi nhận bước nhận hoặc lưu |

Đây là ghi chép kiểm tra thủ công từ phiên đánh giá, không đính kèm phản hồi thô. Khi kiểm tra lại hãy dùng ngày tương lai, lưu mã commit và thời điểm, tránh dùng lại ngày đã qua.

### Bằng chứng lịch sử

- [Pilot 17/12](../../../tests/ai-evaluation/pilot-runs/run-20261217-live/summary.json) có 36 lượt hoàn thành, 34 đề xuất Gemini, 2 lỗi, 28 trường hợp có thể nhận sau xác nhận cảnh báo, 0 vi phạm an toàn được ghi nhận. Trường formalAcceptance chưa đánh giá. Chưa dùng để chốt AC-036 của mốc demo.
- [Ma trận 03/12](../../../tests/qa/week4/traceability/coverage-report.md) có 41/44 nhóm Android đạt, một lỗi tại bước kiểm tra bàn phím và hai nhóm chưa chạy. 111 AC cấp cha ở trạng thái NOT RUN trong bản tổng hợp đó.
- [Lần chạy 16/12](../../../tests/qa/week4/executions/W4-20261216-001.md) trên 5e6e141 đã lặp lại thành công một phần thao tác lưu trữ bằng Expo Go và dữ liệu mô phỏng. Chưa xác nhận khởi động ngoại tuyến bằng APK độc lập.

## Sổ theo dõi cho buổi demo

Giữ [sổ gốc của M10](../../../tests/qa/week4/issues/issues-and-retest-log.md). Các mã dưới đây chỉ dùng trong báo cáo. Mức ưu tiên và đầu mối là đề xuất.

| Mã | Loại và trạng thái | Cách kiểm tra lại | Điều kiện kết thúc | Đề xuất |
|---|---|---|---|---|
| D1 | Pilot có 2 lỗi lịch sử, chưa xác định nguyên nhân | Đối chiếu từng tệp run với manifest, phân loại lỗi rồi chạy lại ca tương ứng khi có hạn mức | Có kết quả theo từng ca, nguồn tạo và trạng thái validation | M08, trước khi công bố chất lượng AI |
| D2 | Bàn phím Android, chưa phân biệt lỗi công cụ và ứng dụng | Nhập sai khi bàn phím mở, kiểm tra lỗi và CTA bằng tay rồi đối chiếu Appium | Có ảnh, build, hành vi thực và kết quả retest | M10 và M06, trước nghiệm thu native |
| D3 | Thiếu bằng chứng TalkBack và cỡ chữ lớn | Bật TalkBack, tăng chữ 200%, đi hết biểu mẫu và kích hoạt lỗi | Đọc được nhãn, lỗi, nút và chuyển bước không bị che | M10, trước nghiệm thu native |
| D4 | Thiếu bằng chứng ngoại tuyến | Lưu trên APK độc lập, tắt mạng, đóng hẳn, mở lại | Đúng chuyến, ngày và hoạt động sau khởi động lại | M06 và M10, trước cam kết offline |
| D5 | Thiếu E2E bản Cloud | Chạy [UAT](UAT.md) và thử hủy bản nháp, từ chối vị trí, tải lại trang | Có kết quả từng bước, kể cả lỗi và trường hợp bị chặn | M10, ưu tiên trước demo |

## Tái kiểm tra

Đối chiếu [test case](../../../tests/qa/week4/test-cases/test-cases.md), [ánh xạ AC](../../../tests/qa/week4/traceability/ac-traceability-matrix.md) và lệnh thật trong workflow. Dùng đúng phiên bản Node và pnpm của repository. Lưu kết quả mới riêng theo commit. Chỉ ghi PASS khi quan sát đúng kỳ vọng, FAIL khi thực tế khác, BLOCKED khi thiếu điều kiện và NOT RUN khi chưa chạy.
