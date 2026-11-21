# BÁO CÁO TUẦN 2 — VAI TRÒ M02 (UX CONTENT & SCENARIOS)

**Dự án:** AI Travel
**Tuần:** Week 2
**Vai trò:** M02 — UX Content & Scenarios
**Thành viên phụ trách:** Ngô Võ Phương Hiền
**Nhiệm vụ:** W2-02 — Research Synthesis, UI Copy, Fixture và Mock Data Schema
**Ngày báo cáo:** 20/11/2026
**Phiên bản:** v0.1 — Draft, chờ review
**Trạng thái:** Đã chuẩn bị nội dung và đề xuất tài liệu; chưa xác nhận hoàn thành deliverables, chưa thực hiện QA và chưa tích hợp vào file dùng chung.

---

## PHẦN 1. TỔNG QUAN NHIỆM VỤ

### 1.1. Mục tiêu

M02 phụ trách chuyển hóa kết quả nghiên cứu người dùng và các quyết định sản phẩm đã được phê duyệt thành nội dung giao diện, kịch bản sử dụng và dữ liệu giả lập phục vụ phát triển prototype AI Travel.

Trong Week 2, nhiệm vụ tập trung vào các nội dung:

- Tổng hợp bằng chứng nghiên cứu và xác định các vấn đề người dùng cần giải quyết.
- Xây dựng UI Copy cho các luồng giao diện chính.
- Xác định các kịch bản sử dụng và dữ liệu giả lập tương ứng.
- Đề xuất Mock Data Schema v0.1 để các thành viên có thể sử dụng thống nhất.
- Phối hợp với M08, M09, M06, M07 và M10 để rà soát nội dung, cấu trúc dữ liệu và khả năng sử dụng.

### 1.2. Phạm vi nhiệm vụ

| Mã nhiệm vụ | Nội dung | Deliverable |
|---|---|---|
| W2-02-D1 | Tổng hợp nghiên cứu và xây dựng danh sách nội dung/kịch bản giao diện | Research Synthesis, UI Content/Scenario Inventory, Fixture Source List |
| W2-02-D2 | Chuyển phản hồi nghiên cứu thành Mock Data Schema và fixture cho 5 kịch bản | Mock Data Schema v0.1, Fixture Labels cho 5 Scenarios |

Các mã quyết định liên quan: D01, D02, D03, D05, D11 và D12.

---

## PHẦN 2. KẾT QUẢ DAY 1 — RESEARCH SYNTHESIS (W2-02-D1)

### 2.1. Tổng hợp vấn đề từ nghiên cứu người dùng

Theo tài liệu `docs/research/evidence-register.md`, khảo sát được báo cáo có 64 người tham gia và ghi nhận một số vấn đề trong quá trình lập kế hoạch du lịch.

| Mã bằng chứng | Kết quả được báo cáo | Ý nghĩa đối với thiết kế |
|---|---|---|
| INS-01 | 40/64 gặp khó khăn khi tìm địa điểm phù hợp | Cần hỗ trợ người dùng lựa chọn khu vực và địa điểm |
| INS-02 | 34/64 gặp khó khăn khi sắp xếp lịch trình | Cần hỗ trợ tổ chức các hoạt động theo trình tự |
| INS-03 | 34/64 gặp khó khăn khi dự trù chi phí | Cần thu thập thông tin ngân sách rõ ràng |
| INS-04 | 28/64 cần nhiều ngày để chuẩn bị chuyến đi | Có cơ hội giảm công sức lập kế hoạch |
| INS-05 | 46/64 đánh giá cao hình ảnh/video và 46/64 đánh giá cao đánh giá từ người dùng khác | Nội dung địa điểm cần có thông tin hỗ trợ đánh giá và lựa chọn |

**Lưu ý về độ tin cậy:** Các số liệu trên là kết quả được ghi nhận trong tài liệu nghiên cứu, chưa được đối chiếu trực tiếp với dữ liệu khảo sát gốc. Vì vậy, không sử dụng các số liệu này để khẳng định hiệu quả của AI hoặc mức độ sẵn sàng sử dụng sản phẩm.

### 2.2. Đối chiếu với các quyết định sản phẩm

M02 sử dụng `docs/product/decision-log.md` làm nguồn ưu tiên khi xác định phạm vi nội dung và kịch bản.

| Mã quyết định | Nội dung đã được phê duyệt | Ảnh hưởng đến M02 |
|---|---|---|
| D01 | Người dùng ưu tiên là người trẻ 18–25 tuổi, du lịch tự túc | Nội dung giao diện cần dễ hiểu, hỗ trợ người dùng tự lập kế hoạch |
| D02 | Phạm vi thử nghiệm Đà Nẵng – Hội An, thời lượng 1–3 ngày | Fixture sử dụng đúng khu vực và thời lượng này |
| D03 | Luồng chính: nhập thông tin → tạo lịch trình → chỉnh sửa | Xây dựng nội dung theo luồng sử dụng chính |
| D04 | Không bắt buộc đăng nhập; lưu trên thiết bị và mở lại | Có kịch bản lưu và mở lại lịch trình |
| D05 | POI do nhóm kiểm chứng; AI xử lý thông qua Backend | Không gắn nhãn verified cho dữ liệu giả lập |
| D06 | Ưu tiên tính khả thi, sau đó phù hợp và tốc độ | Không tuyên bố lịch trình khả thi khi chưa có bằng chứng |
| D09 | Người dùng phải xác nhận trước khi áp dụng thay đổi | Nội dung xác nhận phải rõ ràng |
| D10 | Timeline bắt buộc, bản đồ không bắt buộc | Ưu tiên nội dung timeline |
| D11 | Có 5 trường bắt buộc và 3 trường tùy chọn | Xây dựng UI Copy theo đúng nhóm trường |
| D12 | Ngân sách tổng chuyến đi, theo người hoặc cả nhóm | Nội dung nhập ngân sách phải thể hiện rõ cơ sở tính |
| D13 | Chỉnh sửa nhiều mục trong Draft và xác nhận toàn bộ một lần | Fixture cần thể hiện quá trình chỉnh sửa và xác nhận theo nhóm |

### 2.3. Kết luận nghiên cứu phục vụ thiết kế

Từ kết quả nghiên cứu và các quyết định đã phê duyệt, M02 xác định các định hướng nội dung:

- Hỗ trợ người dùng nhập thông tin chuyến đi một cách có cấu trúc.
- Giảm thao tác lập lịch trình thủ công thông qua luồng tạo lịch trình.
- Trình bày các hoạt động theo timeline dễ theo dõi.
- Phân biệt rõ dữ liệu đã xác minh và dữ liệu chưa xác minh.
- Hiển thị các thay đổi dưới dạng bản nháp trước khi người dùng xác nhận.
- Thông báo rõ ràng khi thiếu dữ liệu hoặc xảy ra lỗi.

Hiện tại chưa có bộ dữ liệu pilot được xác minh đầy đủ. Các thông tin về giờ mở cửa, giá, thời gian tham quan và thời gian di chuyển cần được kiểm chứng trước khi sử dụng như dữ liệu thực tế.

---

## PHẦN 3. KẾT QUẢ DAY 1 — UI COPY VÀ SCENARIO INVENTORY

### 3.1. UI Copy cho SC-01 — Trip Input

| Thành phần | Nội dung đề xuất |
|---|---|
| Tiêu đề | Lên kế hoạch chuyến đi |
| Điểm đến/khu vực | Bạn muốn khám phá khu vực nào? |
| Ngày đi | Chọn ngày khởi hành |
| Số ngày | Bạn sẽ đi trong bao nhiêu ngày? |
| Số người | Có bao nhiêu người tham gia? |
| Ngân sách | Tổng ngân sách dự kiến |
| Cơ sở ngân sách | Theo mỗi người / Cả nhóm |
| Sở thích | Bạn yêu thích hoạt động nào? |
| Phương tiện | Bạn dự định di chuyển bằng gì? |
| Điểm xuất phát | Bạn muốn bắt đầu từ đâu? |
| Nút chính | Tạo lịch trình |

Các trường bắt buộc và tùy chọn phải tuân theo D11. Không tự chuyển trường tùy chọn thành trường bắt buộc.

### 3.2. UI Copy cho SC-02 — Mock Generation

| Trạng thái | Nội dung đề xuất |
|---|---|
| Loading | Đang tạo lịch trình mẫu... |
| Ghi chú dữ liệu | Kết quả hiển thị là dữ liệu mẫu, chưa phải kết quả AI thực tế. |
| Success | Đã tạo lịch trình mẫu thành công (Mock Engine). |
| Error | Chưa thể tạo lịch trình mẫu. Vui lòng thử lại. |
| Unknown | Chưa xác định được kết quả tạo lịch trình mẫu. Vui lòng thử lại hoặc quay lại. |
| Retry | Thử lại |
| Back | Quay lại |

Nội dung success chỉ được sử dụng khi luồng tạo mock thực sự trả về thành công. Không mô tả mock generation là AI thật. Trạng thái unknown không được xem là thành công hoặc thất bại đã xác định.

### 3.3. UI Copy cho SC-03 đến SC-05

| Màn hình | Thành phần | Nội dung đề xuất |
|---|---|---|
| SC-03 | Tiêu đề | Lịch trình mẫu |
| SC-03 | Chỉnh sửa | Chỉnh sửa lịch trình |
| SC-04 | Tiêu đề | Bản nháp đang được chỉnh sửa |
| SC-04 | Kiểm tra | Kiểm tra thay đổi |
| SC-05 | Tiêu đề | Xem lại thay đổi |
| SC-05 | Loading | Đang kiểm tra các thay đổi trong dữ liệu mẫu... |
| SC-05 | Không có xung đột | Không phát hiện xung đột trong dữ liệu kiểm tra. |
| SC-05 | Xác nhận | Xác nhận áp dụng tất cả |
| SC-05 | Từ chối | Giữ nguyên lịch trình hiện tại |

Việc xác nhận phải áp dụng cho toàn bộ nhóm thay đổi theo D13. Không hiển thị trạng thái đã cập nhật trước khi người dùng xác nhận. Trạng thái không có xung đột trong dữ liệu mẫu không đồng nghĩa với lịch trình đã được xác minh thực tế.

### 3.4. UI Copy cho SC-06 — Save/Reopen

| Trạng thái | Nội dung đề xuất |
|---|---|
| Tiêu đề | Lịch trình đã lưu |
| Danh sách rỗng | Chưa có lịch trình nào được lưu |
| Lưu thành công | Đã lưu lịch trình trên thiết bị |
| Lỗi lưu | Không thể lưu lịch trình. Vui lòng thử lại. |
| Lỗi đọc | Không thể đọc lịch trình đã lưu. Vui lòng thử lại. |
| Thao tác mở | Mở lịch trình |

Cơ chế lưu tự động hay thủ công, vị trí nút lưu và chính sách lưu Draft vẫn phụ thuộc OQ-04, chưa được xem là quyết định cuối cùng.

### 3.5. Quy ước nội dung và thông báo

M02 đề xuất các nguyên tắc:

- Không chỉ sử dụng màu sắc để truyền đạt lỗi; cần có nội dung thông báo bằng chữ.
- Không hiển thị dữ liệu giả lập dưới nhãn verified.
- Không thông báo lịch trình đã khả thi khi dữ liệu POI chưa được xác minh.
- Không thông báo lưu thành công nếu thao tác lưu thực tế chưa thành công.
- Không tự động áp dụng thay đổi trước khi người dùng xác nhận.

---

## PHẦN 4. SCENARIO INVENTORY VÀ FIXTURE SOURCE LIST

### 4.1. Danh sách 5 kịch bản

M02 sử dụng các mã QA-W2-01 đến QA-W2-05 để liên kết fixture với kế hoạch kiểm thử trong `week-02-plan.md`.

| Mã | Kịch bản | Mục tiêu |
|---|---|---|
| QA-W2-01 | Valid Trip Input | Kiểm tra dữ liệu đầu vào hợp lệ và tạo lịch trình mock |
| QA-W2-02 | Multiple Draft Changes | Kiểm tra chỉnh sửa nhiều hoạt động trong bản nháp |
| QA-W2-03 | Reject/Unconfirmed Changes | Kiểm tra việc từ chối hoặc chưa xác nhận thay đổi |
| QA-W2-04 | Missing Data/Error | Kiểm tra trường hợp thiếu dữ liệu, dữ liệu chưa xác minh hoặc lỗi |
| QA-W2-05 | Save and Reopen | Kiểm tra luồng lưu và mở lại lịch trình |

Các mã QA trên là kịch bản được chuẩn bị theo kế hoạch, chưa phải kết quả kiểm thử đã thực hiện.

### 4.2. Fixture Source List

| Nguồn | Nội dung sử dụng | Trạng thái |
|---|---|---|
| D01 | Persona người dùng ưu tiên | Approved decision |
| D02 | Khu vực và thời lượng chuyến đi | Approved decision |
| D03 | Luồng tạo và chỉnh sửa lịch trình | Approved decision |
| D04 | Lưu trên thiết bị và mở lại | Approved decision; chi tiết cơ chế còn TBD |
| D05 | Định hướng xác minh POI và xử lý AI qua Backend | Approved decision; dữ liệu thực tế chưa xác minh |
| D11 | Trường đầu vào bắt buộc và tùy chọn | Approved decision |
| D12 | Cơ sở tính ngân sách | Approved decision; chi tiết tiền tệ/phạm vi còn TBD |
| Destination Preferences | Tên địa điểm minh họa | Reference; không mặc định verified |
| Evidence Register | Số liệu nghiên cứu | Reported evidence; chưa đối chiếu dữ liệu gốc |
| Mock Generation | Kết quả tạo lịch trình minh họa | Mock |
| LocalRecord | Dữ liệu lưu và mở lại | Mock; chính sách triển khai còn TBD |

---

## PHẦN 5. ĐỀ XUẤT FIXTURE CHO 5 KỊCH BẢN

### 5.1. FX-01 — Valid Trip Input

**Mã QA:** QA-W2-01
**Mục tiêu:** Minh họa người dùng nhập đủ các trường bắt buộc và tạo lịch trình mock.

Dữ liệu đầu vào minh họa:

| Trường | Giá trị | Trạng thái |
|---|---|---|
| region | Đà Nẵng – Hội An | Mock |
| startDate | 2026-12-20 | Mock |
| numberOfDays | 3 | Mock |
| travelerCount | 2 | Mock |
| budget.rawAmount | 5000000 | Mock |
| budget.basis | group | Mock |
| budget.currency | TBD | Chờ quyết định |
| budget.coverage | TBD | Chờ quyết định |
| optionalPreferences | Ẩm thực, Văn hóa | Mock |
| transport | null | Unknown |
| startAnchor | null | Unknown |

**Expected behavior:**

- Nhận đủ năm trường bắt buộc theo D11.
- Cho phép để trống các trường tùy chọn.
- Không tự suy đoán phương tiện và điểm xuất phát.
- Không tự xác định tiền tệ hoặc phạm vi chi tiêu khi chưa được duyệt.
- Kết quả tạo lịch trình chỉ là dữ liệu mock.

### 5.2. FX-02 — Multiple Draft Changes

**Mã QA:** QA-W2-02
**Mục tiêu:** Minh họa việc chỉnh sửa nhiều hoạt động trong một bản nháp.

Các thay đổi giả lập:

| Change ID | Loại thay đổi | Target ID |
|---|---|---|
| CHANGE-01 | Update | ACT-MOCK-01 |
| CHANGE-02 | Remove | ACT-MOCK-02 |
| CHANGE-03 | Add | ACT-MOCK-03 |

**Expected behavior:**

- Các thay đổi được lưu trong Draft.
- Mỗi thay đổi có định danh ổn định.
- Có thể hiển thị dữ liệu trước và sau chỉnh sửa.
- Itinerary hiện hành không bị thay đổi trước khi xác nhận.
- Kiểm tra các thay đổi theo nhóm trước khi áp dụng.

### 5.3. FX-03 — Reject/Unconfirmed Changes

**Mã QA:** QA-W2-03
**Mục tiêu:** Minh họa trường hợp người dùng từ chối hoặc chưa xác nhận thay đổi.

Dữ liệu minh họa:

- Base itinerary: ITIN-MOCK-01.
- Draft: DRAFT-MOCK-01.
- Confirmation: rejected.

**Expected behavior:**

- Không áp dụng thay đổi vào itinerary hiện hành.
- Không thông báo cập nhật thành công.
- Giữ sự phân biệt giữa Draft và itinerary đã xác nhận.

**Nội dung chờ quyết định:**

- Draft có được giữ lại sau khi người dùng từ chối hay không.
- Chính sách lưu Draft và thời điểm lưu theo OQ-04.

### 5.4. FX-04 — Missing Data/Error

**Mã QA:** QA-W2-04
**Mục tiêu:** Minh họa trường hợp dữ liệu địa điểm còn thiếu hoặc chưa xác minh.

Dữ liệu minh họa:

| Trường POI | Giá trị |
|---|---|
| id | POI-MOCK-01 |
| name | Địa điểm minh họa |
| coordinates | null |
| openingHours | null |
| visitDuration | null |
| estimatedPrice | null |
| evidence.status | unknown |
| evidence.source | null |
| evidence.checkedAt | null |

**Expected behavior:**

- Không tự tạo giờ mở cửa, giá hoặc thời lượng tham quan.
- Không hiển thị địa điểm là verified.
- Không khẳng định lịch trình đã được kiểm chứng.
- Phân biệt trạng thái tạo lịch trình mock với trạng thái kiểm tra dữ liệu.

Chính sách chặn, cảnh báo và xử lý xung đột vẫn chờ quyết định theo OQ-03.

### 5.5. FX-05 — Save and Reopen

**Mã QA:** QA-W2-05
**Mục tiêu:** Minh họa dữ liệu lịch trình được lưu trên thiết bị và mở lại.

Cấu trúc dữ liệu minh họa:

| Trường | Giá trị minh họa |
|---|---|
| schemaVersion | 0.1 |
| itinerary.id | ITIN-MOCK-01 |
| savedAt | Synthetic timestamp |
| saveStatus | saved |

**Expected behavior:**

- Phân biệt thao tác lưu và thao tác đọc dữ liệu.
- Có trạng thái lỗi ghi và lỗi đọc riêng biệt.
- Không hiển thị lưu thành công nếu thao tác lưu thất bại.
- Không khẳng định khả năng đọc offline đã được kiểm chứng chỉ dựa trên fixture.

Thời điểm lưu, cách lưu Draft, recovery và hành vi khi mất mạng tiếp tục chờ quyết định theo OQ-04.

---

## PHẦN 6. ĐỀ XUẤT MOCK DATA SCHEMA v0.1

### 6.1. Phạm vi

M02 phụ trách nội dung và fixture của phần Mock Data Schema trong `docs/design/design-system.md`.

Schema hiện tại được sử dụng làm cơ sở, không tạo thêm một cấu trúc entity độc lập gây trùng lặp.

Các entity hiện có:

| Entity | Mục đích |
|---|---|
| TripInput | Thông tin đầu vào chuyến đi |
| MoneyInput | Dữ liệu ngân sách và cơ sở tính |
| POI | Thông tin địa điểm |
| Itinerary | Lịch trình hiện hành |
| Day | Ngày trong lịch trình |
| Activity | Hoạt động trong từng ngày |
| Draft | Bản nháp chứa các thay đổi |
| MockCheck | Kết quả kiểm tra giả lập |
| MockGeneration | Kết quả tạo lịch trình giả lập |
| LocalRecord | Dữ liệu lịch trình lưu trên thiết bị |

### 6.2. Quy ước dữ liệu

**Định danh (ID):**

- Sử dụng ID dạng chuỗi ổn định.
- Không sử dụng lẫn mã quyết định Dxx và mã POI để làm định danh entity.
- Các tham chiếu giữa Activity, POI, Draft và Itinerary phải nhất quán.

**Ngày và thời gian:**

- Ngày lịch sử dụng định dạng ngày ISO.
- Thời gian địa phương cần xác định timezone khi có yêu cầu.
- Không tự suy luận timezone hoặc chuyển đổi UTC khi chưa có quy ước.

**Dữ liệu thiếu:**

- Dữ liệu không có phải được biểu diễn rõ ràng bằng null hoặc trạng thái unknown phù hợp.
- Không thay dữ liệu thiếu bằng số 0.
- Không tự tạo giờ mở cửa, giá và thời lượng tham quan.

**Ngân sách:**

- Giữ cấu trúc MoneyInput hiện tại.
- Phân biệt rawAmount, basis, currency và coverage.
- Không tự chốt tiền tệ, phạm vi chi tiêu, giới hạn và quy tắc làm tròn khi OQ-01 chưa được duyệt.

### 6.3. Quy ước trạng thái dữ liệu

| Nhãn | Ý nghĩa | Cách sử dụng |
|---|---|---|
| mock | Dữ liệu giả lập | Dùng trong fixture và prototype |
| verified | Dữ liệu đã được kiểm chứng | Chỉ sử dụng khi có bằng chứng nguồn thực tế |
| unknown | Chưa có dữ liệu hoặc chưa xác minh | Dùng cho thông tin POI còn thiếu |
| TBD | Nội dung hoặc chính sách chưa được quyết định | Dùng cho các nội dung chờ PO/phụ trách duyệt |

`unknown` và `TBD` không thay thế cho nhau. `unknown` mô tả tình trạng dữ liệu; `TBD` mô tả vấn đề thiết kế hoặc chính sách chưa được quyết định.

### 6.4. Quan hệ và tính nhất quán

M02 đề xuất duy trì các nguyên tắc sau:

- `Itinerary` chứa các ngày và hoạt động tương ứng.
- `Activity.poiId` phải tham chiếu đến POI phù hợp.
- Các ID trong một fixture phải nhất quán.
- `Draft` phải tách biệt với itinerary hiện hành.
- `pendingChanges` cần thể hiện đối tượng và nội dung thay đổi.
- `MockCheck` phải gắn với đúng bản nháp được kiểm tra.
- Việc xác nhận toàn bộ thay đổi mới được phép cập nhật itinerary hiện hành theo D13.

Các nội dung về cấu trúc kỹ thuật, đơn vị, nullable và cách tích hợp cần M09 review.

### 6.5. Các điểm cần review schema

| Nội dung | Người phối hợp | Trạng thái |
|---|---|---|
| Nội dung fixture và trạng thái mock | M08 | Pending review |
| Kiểu dữ liệu và nullable | M09 | Pending review |
| Quan hệ giữa các entity | M09 | Pending review |
| Đơn vị thời lượng và giá | M09 | Pending review |
| Cấu trúc thay đổi Draft | M07, M09 | Pending review |
| Khả năng sử dụng fixture | M06, M07, M10 | Pending review |
### 6.6. Đối chiếu Field, Type, Nullability và Unit

M02 đối chiếu các entity trong báo cáo với Mock Data Schema v0.1 tại `docs/design/design-system.md`. Bảng dưới đây tóm tắt cấu trúc hiện có để phục vụ việc chuẩn bị fixture. Các kiểu dữ liệu và quy tắc chưa được xác định cụ thể tiếp tục giữ trạng thái đề xuất hoặc TBD, không tự chuyển thành contract đã được phê duyệt.

| Entity / Field | Type/Shape theo schema hiện tại | Required / Nullability | Unit / Quy ước |
|---|---|---|---|
| TripInput.region | Region ID/label | Required | Khu vực theo D02 |
| TripInput.startDate | Date string | Required | ISO calendar date đề xuất; validation TBD |
| TripInput.numberOfDays | Integer | Required | 1–3 ngày theo D02 |
| TripInput.travelerCount | Integer | Required | Giới hạn và thành phần người tham gia TBD |
| TripInput.budget | MoneyInput | Required | Theo người hoặc cả nhóm; currency/coverage TBD |
| TripInput.optionalPreferences | Optional values | Optional | Không tự đặt giá trị mặc định |
| TripInput.transport | Optional value | Optional | Không tự suy đoán khi thiếu |
| TripInput.startAnchor | Optional value | Optional | Không tự suy đoán khi thiếu |
| MoneyInput.rawAmount | Raw numeric text | Required trong dữ liệu ngân sách | Không tự chuyển giá trị không hợp lệ thành 0 |
| MoneyInput.basis | Person/group | Required theo cơ sở tính được chọn | Theo D12 |
| MoneyInput.currency | Currency reference | Chưa chốt | TBD theo OQ-01 |
| MoneyInput.coverage | Coverage reference | Chưa chốt | TBD theo OQ-01 |
| POI.id / name / region | String | Cần có trong fixture POI | ID ổn định |
| POI.tags | List | Có thể rỗng | Không áp đặt đơn vị |
| POI.coordinates | Nullable structured field | Có thể thiếu | Cấu trúc tọa độ cần M09 review |
| POI.openingHours | Nullable structured field | Có thể thiếu | Cần nguồn xác minh và quy ước giờ |
| POI.visitDuration | Nullable estimate | Có thể thiếu | Đơn vị cần được xác định |
| POI.estimatedPrice | Nullable estimate | Có thể thiếu | Currency và phạm vi giá cần xác định |
| POI.evidence | Status, source URL/note, checkedAt | Trạng thái cần thể hiện rõ | Chỉ dùng verified khi có bằng chứng thực tế |
| Itinerary.id | Stable string ID | Required | Không trùng ID |
| Itinerary.inputSnapshot | TripInput snapshot | Required theo cấu trúc mock | Giữ dữ liệu đầu vào tại thời điểm tạo |
| Itinerary.days | List of Day | Có thể rỗng tùy trạng thái dữ liệu | Thứ tự ngày nhất quán |
| Day.dayIndex | Integer | Required trong Day | Chỉ số ngày trong chuyến đi |
| Day.date | Date | Required theo ngày tương ứng | Format/timezone cần review |
| Day.activities | List of Activity | Có thể rỗng | Theo thứ tự hoạt động |
| Activity.id | Stable string ID | Required | Không trùng ID |
| Activity.poiId | POI reference | Cần tham chiếu hợp lệ nếu có POI | Phải khớp POI.id |
| Activity.start / end | Local time values | Có thể thiếu | Timezone/format cần review |
| Activity.duration | Optional estimate | Có thể thiếu | Đơn vị cần M09 xác nhận |
| Activity.travelEstimate | Optional estimate | Có thể thiếu | Phương pháp và đơn vị TBD |
| Activity.priceEstimate | Optional estimate | Có thể thiếu | Currency và coverage TBD |
| Draft.baseItineraryId | Itinerary reference | Required cho draft dựa trên itinerary | Phải tham chiếu đúng itinerary |
| Draft.pendingChanges | List of changes | Có thể rỗng | Mỗi change cần target ID và nội dung before/after |
| Draft.proposedDays | List of Day | Theo cấu trúc draft | Không tự cập nhật itinerary hiện hành |
| MockCheck.status | Proposed status enum | Required khi có kết quả kiểm tra | notChecked/checking/ready/conflict/error/unknown |
| MockCheck.conflicts | List | Có thể rỗng | Chính sách hard/soft conflict TBD theo OQ-03 |
| MockCheck.consequences | List | Có thể rỗng | Nội dung tác động cần mô tả rõ |
| MockGeneration.scenarioId | String ID | Required cho fixture có kịch bản | Dùng mã FX-01 đến FX-05; không dùng mã màn hình SC-01 đến SC-06 |
| MockGeneration.status | Proposed status enum | Required | idle/loading/success/error |
| MockGeneration.result / error | Result hoặc error object | Phụ thuộc status | Không đồng thời giả định thành công và lỗi |
| LocalRecord.schemaVersion | Version string | Required | Phiên bản schema |
| LocalRecord.itinerary | Itinerary | Required với bản ghi lịch trình | Tham chiếu dữ liệu được lưu |
| LocalRecord.savedAt | Timestamp | Theo trạng thái lưu | Timestamp demo phải ghi rõ synthetic |
| LocalRecord.saveStatus | Proposed status | Required khi mô tả kết quả lưu | Cần phân biệt thành công và lỗi |

**Quy tắc áp dụng cho fixture:**

- `Required` thể hiện yêu cầu của cấu trúc dữ liệu đề xuất, không tự động đồng nghĩa với quy tắc validation đã được PO phê duyệt.
- Các trường nullable hoặc chưa có dữ liệu phải giữ trạng thái thiếu phù hợp; không thay bằng số 0 hoặc dữ liệu tự tạo.
- Những trường estimate cần ghi rõ đơn vị và nguồn trước khi sử dụng như dữ liệu thực tế.
- `unknown` mô tả tình trạng dữ liệu; `TBD` mô tả chính sách hoặc quyết định chưa được chốt.
- Các status enum và cấu trúc change trong Draft vẫn là đề xuất kỹ thuật, cần M09 review và đối chiếu với OQ-03.
- Bảng này phục vụ đối chiếu tài liệu và chuẩn bị fixture; không phải TypeScript interface, API contract, database schema hoặc bằng chứng đã triển khai.

**Trạng thái:** Draft — Pending M09 review và phối hợp M08, M06, M07, M10.
---

## PHẦN 7. CÁC VẤN ĐỀ CÒN CHỜ QUYẾT ĐỊNH

M02 không tự đóng các vấn đề đang mở trong tài liệu nghiên cứu.

| Mã | Nội dung | Người/nhóm cần phối hợp |
|---|---|---|
| OQ-01 | Tiền tệ, phạm vi ngân sách, chuyển đổi và giới hạn | M01/PO |
| OQ-02 | Giá trị mặc định và quy tắc xác thực đầu vào | M01/PO, M06 |
| OQ-03 | Xung đột cứng/mềm và điều kiện xác nhận thay đổi | M01/PO, M03, M07 |
| OQ-04 | Thời điểm lưu, lưu Draft, mở lại và hành vi offline | M01/PO, M03, M06, M07, M09 |

Các đề xuất hoặc giá trị minh họa trong tài liệu nghiên cứu cũ không được sử dụng như quy tắc vận hành nếu chưa có quyết định phê duyệt.

---

## PHẦN 8. MA TRẬN PHỐI HỢP VÀ REVIEW

| Vai trò | Phạm vi phối hợp | Nội dung cần review |
|---|---|---|
| M01 | Điều phối và phê duyệt sản phẩm | Phạm vi và các quyết định còn mở |
| M03 | Screen Contracts | Luồng sử dụng, trạng thái và nội dung xác nhận |
| M05 | UI Component Library | Khả năng đáp ứng UI Copy và component |
| M06 | Mobile UI Part A | SC-01, SC-02, SC-06 và nội dung giao diện |
| M07 | Mobile UI Part B | SC-03, SC-04, SC-05 và dữ liệu Draft |
| M08 | AI | Mock Generation, trạng thái và nội dung phản hồi |
| M09 | Technical/Data | Schema, kiểu dữ liệu, quan hệ và tích hợp |
| M10 | QA | Khả năng kiểm thử của 5 kịch bản |

M02 chịu trách nhiệm chuẩn bị nội dung và fixture. Việc tích hợp vào file dùng chung cần tuân thủ quy trình điều phối và nguyên tắc một người chỉnh sửa tại một thời điểm.

---

## PHẦN 9. TRẠNG THÁI DELIVERABLES VÀ KIỂM THỬ

### 9.1. Trạng thái deliverables

| Hạng mục | Trạng thái |
|---|---|
| Research Synthesis | Draft |
| UI Copy | Draft |
| Scenario Inventory | Draft |
| Fixture Source List | Draft |
| FX-01 đến FX-05 | Draft |
| Mock Data Schema v0.1 | Đã có nội dung nền, chờ review |
| Review từ M08 | Pending |
| Review từ M09 | Pending |
| Review từ M06/M07 | Pending |
| Review từ M10 | Pending |
| Repository integration | Pending M01 coordination |

### 9.2. Kế hoạch kiểm thử

Năm kịch bản QA-W2-01 đến QA-W2-05 được chuẩn bị để hỗ trợ kiểm thử sau khi prototype và dữ liệu mock được tích hợp.

| Mã | Nội dung kiểm thử | Trạng thái |
|---|---|---|
| QA-W2-01 | Nhập dữ liệu hợp lệ và tạo lịch trình mock | NOT RUN |
| QA-W2-02 | Chỉnh sửa nhiều hoạt động trong Draft | NOT RUN |
| QA-W2-03 | Từ chối hoặc chưa xác nhận thay đổi | NOT RUN |
| QA-W2-04 | Thiếu dữ liệu hoặc lỗi kiểm tra | NOT RUN |
| QA-W2-05 | Lưu và mở lại lịch trình | NOT RUN |

Việc chuẩn bị fixture không đồng nghĩa với việc các test case đã được thực thi hoặc đã đạt kết quả.

---

## PHẦN 10. KẾ HOẠCH TIẾP THEO

1. Hoàn thiện Research Synthesis và kiểm tra tính nhất quán với Evidence Register và Decision Log.
2. Rà soát UI Copy theo Screen Contracts của M03.
3. Hoàn thiện năm fixture và bảo đảm các dữ liệu minh họa đều được gắn nhãn mock hoặc unknown phù hợp.
4. Gửi nội dung Mock Data Schema cho M08 và M09 review.
5. Phối hợp M06/M07 để kiểm tra tính phù hợp của UI Copy và fixture với các màn hình.
6. Phối hợp M10 để chuẩn bị kiểm thử theo năm kịch bản.
7. Chờ M01 điều phối lượt tích hợp vào `docs/design/design-system.md`.
8. Chỉ cập nhật trạng thái hoàn thành khi deliverables được review và xác nhận thực tế.

---

## PHẦN 11. KẾT LUẬN

Trong Week 2, M02 đã chuẩn bị bản tổng hợp nghiên cứu, đề xuất nội dung giao diện cho các luồng chính, xác định năm kịch bản sử dụng và xây dựng fixture minh họa tương ứng. Đồng thời, M02 đã rà soát cấu trúc Mock Data Schema v0.1 hiện có và đề xuất các quy ước về định danh, dữ liệu thiếu, trạng thái xác minh và tính nhất quán giữa các entity.

Các nội dung trên là tài liệu draft phục vụ phối hợp giữa các vai trò. Chúng chưa được xem là deliverables đã hoàn tất sau review. Các vấn đề liên quan đến ngân sách, validation, xung đột, lưu cục bộ và dữ liệu thực tế vẫn cần được xác nhận theo các quyết định sản phẩm và câu hỏi mở tương ứng.

**Trạng thái cuối báo cáo:** Draft — Pending review; chưa chạy QA, chưa triển khai source code và chưa tích hợp vào tài liệu dùng chung.


## Đồng bộ baseline kỹ thuật ngày 21/11/2026

Nguồn hiện hành: [PO-2026-11-21-01](../product/decision-log.md#po-2026-11-21-01) và [Mock Schema v0.3](../design/design-system.md#mock); types duy nhất tại apps/mobile/src/contracts/types.ts. Các bảng v0.1 phía trên giữ lịch sử; không dùng làm schema song song.

Fixture tích hợp phải có Activity.name riêng poiId/tên POI; budget.currency VND và groupTotalVnd chuẩn nguyên VND. Conflict dùng code/severity/message/activityIds; GenerationStatus có unknown, tách check; check gắn draftId/draftRevision. Fixture storage test đã cập nhật; FX-01–05 trong báo cáo vẫn là draft minh họa, chưa tuyên bố bộ fixture ứng dụng đã tích hợp/kiểm thử.

M02 bổ sung fixture cho check stale sau sửa, generation unknown, hard/soft theo taxonomy được PO duyệt; không bịa code taxonomy soft. Storage schema "0.2" khác version tài liệu; dữ liệu "0.1" không được migrate hay xóa ngầm.
