---
status: draft
owner: M03
issue: "#37"
version: "0.2"
updated: 2026-12-03
---

# Issue #37 — Bản nháp Contract v0.2

**Trạng thái: DRAFT — PENDING REVIEW**
**Phụ trách:** M03
**Issue:** #37 — W4-03: Domain Logic, Shared Types, State Contracts & Validation
**Phiên bản:** 0.2

Bản nháp này ghi nhận các ranh giới đã được xác nhận qua đánh giá và các phát hiện về khả năng tương thích. Đây không phải contract kỹ thuật đã được phê duyệt, không thay thế contract `Activity` hiện có và không cấp quyền triển khai các trường hoặc hành vi vòng đời đang PENDING.

Mốc nguồn được xem xét: branch `feat/week4-m03-domain-logic`, commit `47372adf4ade85849b8b60d5f462f8cb47de7dc2`.

## Truy vết và cơ sở nguồn

Hành vi sản phẩm được ràng buộc bởi D09/D13, PO-2026-11-21-01 và PO-2026-11-30-01/02. Các yêu cầu liên quan gồm FR-017 đến FR-021, US-014 đến US-017 và AC-056 đến AC-073. Yêu cầu nghiệp vụ được phê duyệt trong đúng phạm vi đã nêu; cách biểu diễn kỹ thuật chi tiết vẫn PENDING.

Các xác nhận và đề xuất M08/M09 được ghi riêng theo trạng thái trong bản này. Nội dung được xác nhận tại một mục không đồng nghĩa toàn bộ contract đã được duyệt. Các đợt đánh giá M08 cũ trong kho mã chủ yếu về giao diện/dữ liệu mẫu; phần bổ sung theo phản hồi M08 hiện tại chỉ xác nhận đúng các mục được ghi **CONFIRMED**. Tài liệu và lịch sử đánh giá hiện có chưa cung cấp xác nhận trực tiếp của M09 về phân vai kỹ thuật tổng thể; các nội dung này được giữ **PENDING** để M09 xác nhận. Các đề xuất mới của M08 về Candidate Activity và cách ánh xạ vẫn **PENDING** cho đến khi M03/M09/M02 thống nhất.

## 1. Tóm tắt

- **CONFIRMED:** Kết quả Candidate của M08 nhóm hoạt động trong `days[]`; mỗi ngày có `dayNumber` và `activities[]`.
- **CONFIRMED:** `dayNumber` là số nguyên bắt đầu từ 1 và không vượt quá số ngày người dùng đã nhập; MVP hỗ trợ 1–3 ngày.
- **CONFIRMED:** `poiId` do model trả về được giữ nguyên; Adapter chỉ kiểm tra đó là chuỗi không rỗng, không tra catalog, không tạo hoặc thay ID.
- **CONFIRMED (M08):** Adapter không xử lý `FOREIGN_POI_ID`; M08 xác nhận việc đối chiếu catalog và xử lý mã này thuộc ranh giới của M09.
- **PENDING:** Phân vai kỹ thuật tổng thể giữa M08, M03, M09 và M06, bao gồm điều phối, chuyển trạng thái, validation catalog, Apply Boundary và lưu trữ; cần M09 xác nhận trong đánh giá kỹ thuật.
- **CONFIRMED:** Quá trình tạo kết quả phân biệt ba nhánh: `candidate`, `REFUSAL` và `adapter failure`. Các nhánh này không được gộp thành một kết quả chung.
- **PENDING:** Các trường Candidate Activity, cách tạo `date`, nguồn cấp `Activity.id`, giá trị ước tính, yêu cầu `start`/`end`, wrapper kết quả và biểu diễn `REFUSAL` chưa được thống nhất đầy đủ.
- **BLOCKED:** Không thể ép kiểu trực tiếp Candidate `days[]` thành `Day[]`/`Draft.proposedDays` cho đến khi thống nhất ánh xạ và dữ liệu domain còn thiếu.

Các kiểm tra thuần hiện có (`HH:mm` nghiêm ngặt, `start < end`, chồng lấn và định danh giữa draft/check) có thể được giữ và kiểm thử độc lập. Điều này không có nghĩa contract, toàn bộ Issue #37 hoặc các tiêu chí chấp nhận đã READY/DONE.

## 2. Nội dung M08 đã xác nhận

### 2.1. Nhóm ngày trong kết quả tạo lịch

**CONFIRMED**

```text
days[]
  └── dayNumber: integer
      activities[]
```

Kết quả tạo lịch dùng `days[]`. Mỗi phần tử ngày có `dayNumber` bắt đầu từ 1 và không vượt quá số ngày người dùng đã nhập (MVP: 1–3 ngày). `dayNumber` nằm trên nhóm ngày, không lặp lại trên từng Activity.

### 2.2. Ba nhánh kết quả tạo lịch

**CONFIRMED:** Phân biệt ba nhánh sau; không gộp chúng thành một kết quả:

| Nhánh | Ý nghĩa đã xác nhận | Ranh giới |
|---|---|---|
| `candidate` | Quá trình tạo lịch trả về kết quả đề xuất. Candidate chưa đáng tin cậy và cần qua các bước validation phù hợp trước khi sử dụng. | Cấu trúc nhóm ngày `days[]` và giới hạn `dayNumber` đã xác nhận; các trường Candidate Activity và wrapper vẫn PENDING. |
| `REFUSAL` | Theo xác nhận trước của M08, model từ chối tạo kết quả khi không đủ dữ liệu; đây là nhánh riêng, không phải lỗi kỹ thuật thông thường. | Cấu trúc payload, tính bắt buộc và dạng văn bản của `reason`, cùng việc có/không kèm `candidate`, vẫn PENDING; xem mục 6. |
| `adapter failure` | Lỗi phát sinh trong quá trình xử lý tại Adapter. | Các mã đã xác nhận: `PARSE_ERROR`, `SCHEMA_MISMATCH`, `PROVIDER_FAILURE`. Không đưa `FOREIGN_POI_ID` vào nhánh lỗi Adapter. |

### 2.3. Danh tính POI tại Adapter

**CONFIRMED**

- Giữ nguyên `poiId` do model trả về.
- Adapter chỉ kiểm tra `poiId` là chuỗi không rỗng.
- Adapter không tra catalog, không tạo ID và không thay thế ID.
- `FOREIGN_POI_ID` không thuộc Adapter; M09 xử lý tại ranh giới điều phối (orchestration)/validation catalog.

### 2.4. `description` và `reason`

**CONFIRMED:** `description` và `reason` trên Candidate chỉ phục vụ hiển thị. Không dùng các trường này làm dữ liệu quyết định nghiệp vụ, làm căn cứ cho giá, giờ mở cửa hay tính khả thi di chuyển, hoặc thay thế kết quả Validation.

Việc `reason` trên một nhánh `REFUSAL` có bắt buộc hay không và cách biểu diễn trường này là câu hỏi riêng, đang **PENDING** tại mục 6. Không đồng nhất `reason` hiển thị của Candidate với `reason` tiềm năng của `REFUSAL`.

## 3. Ranh giới trách nhiệm M09 và các module

### 3.1. Phân vai module — chờ M09 xác nhận

**PENDING:** Phân vai dưới đây được ghi nhận như ranh giới kỹ thuật đề xuất. Tài liệu và lịch sử đánh giá hiện có không có phản hồi trực tiếp xác nhận các trách nhiệm này từ M09; cần M09 xác nhận trong đánh giá kỹ thuật. Báo cáo rà soát Issue #37 cũng ghi nhận chưa có ý kiến đánh giá trực tiếp từ M09 ([issue-37-m03-review-analysis.md](../reviews/issue-37-m03-review-analysis.md)).

| Module | Trách nhiệm |
|---|---|
| M08 | Gọi model, prompt, parse và kiểm tra đầu ra có cấu trúc |
| M03 | Các kiểu dữ liệu Domain, quy tắc nghiệp vụ và validator thuần |
| M09 | Đề xuất: điều phối (orchestration), chuyển trạng thái, validation catalog và Apply Boundary |
| M06 | Triển khai lưu trữ và lưu dữ liệu |

Phân chia trách nhiệm và các ranh giới kỹ thuật trong bảng chưa được xác nhận đầy đủ. Theo đề xuất đang chờ M09 xác nhận, đầu ra AI là Candidate chưa đáng tin cậy; Candidate cần qua validation đối chiếu catalog và validation Domain trước khi đi vào luồng đề xuất/bản nháp/kiểm tra. Validator M03 không gọi model, API, lưu trữ hoặc điều hướng; M03 không tự tạo POI ID.

**PENDING:** Chưa có căn cứ đánh giá hiện tại để ghi nhận quyết định không tạo `packages/domain/**` và tiếp tục dùng cầu nối tương thích hiện có; cần M09 xác nhận hướng kỹ thuật này.

**PENDING:** M02 cần xác nhận nguồn catalog và độ ổn định của ID. Fixture hiện tại là dữ liệu giả lập, không chứng minh ID tương thích với catalog trong môi trường phát hành.

### 3.2. Ranh giới catalog POI

| Module | Ranh giới |
|---|---|
| M08 | Giữ nguyên `poiId`; Adapter chỉ kiểm tra chuỗi không rỗng |
| M09 | Theo xác nhận của M08, đối chiếu với catalog và xử lý `FOREIGN_POI_ID` trong điều phối (orchestration) |
| M03 | Validation Domain dựa trên đầu vào/kết quả catalog do ranh giới phụ trách xác lập; chi tiết phân vai chờ M09 xác nhận |
| M02 | Xác nhận nguồn catalog, ID ổn định, quyền/siêu dữ liệu nguồn, độ mới dữ liệu và phạm vi bao phủ |

Chính sách sản phẩm yêu cầu catalog đã xác minh, ID ổn định và có bằng chứng về nguồn/phiên bản; tuy nhiên, nguồn cụ thể, độ mới dữ liệu và phạm vi bao phủ thực tế vẫn PENDING ([decision-log.md](../product/decision-log.md#L530)). Dữ liệu mẫu giả lập không chứng minh ID sẽ ổn định trong bản phát hành ([fixtures.ts](../../apps/mobile/src/mocks/fixtures.ts#L3)). Khả năng tương thích catalog do đó vẫn **BLOCKED** cho đến khi có bằng chứng M02 và M09 xác nhận ranh giới tích hợp.

## 4. Đối chiếu `days[]` với `Draft.proposedDays`

Kiểu dữ liệu Domain hiện tại là `Draft.proposedDays: Day[]`. `Day` có `dayIndex`, `date` và `activities`; `Itinerary.days` cũng dùng `Day[]` ([types.ts](../../apps/mobile/src/contracts/types.ts#L58), [types.ts](../../apps/mobile/src/contracts/types.ts#L76)). Khái niệm nhóm ngày tương thích, nhưng hai cấu trúc chưa thể thay thế trực tiếp cho nhau.

| Candidate M08 | Domain hiện tại | Trạng thái |
|---|---|---|
| `days[]` | `Day[]` | Cùng khái niệm nhóm ngày |
| `dayNumber` | `Day.dayIndex` | Ánh xạ được đề xuất nhưng **PENDING**; chưa thống nhất `dayIndex` bắt đầu từ 0 hay 1 |
| `activities[]` | `Day.activities: Activity[]` | Cùng dạng nhóm; cấu trúc Activity trong Candidate chưa chốt |
| Nhóm ngày Candidate có `dayNumber`, không có `date` | `Day.date: string` | M08 đề xuất hệ thống gắn `date` từ `startDate` và `dayNumber`; **PENDING** |

Không ép kiểu Candidate thành `Day[]`. M08 đề xuất model không tự sinh `date`; hệ thống sẽ gắn `date` dựa trên `startDate` và `dayNumber` để tránh sai lệch múi giờ/định dạng. Đây chưa phải quy tắc ánh xạ đã được thống nhất: công thức ngày, múi giờ và định dạng cụ thể vẫn **PENDING**. `TripInput.startDate` hiện là chuỗi; định dạng/múi giờ còn chờ đánh giá ([types.ts](../../apps/mobile/src/contracts/types.ts#L13-L27)).

**PENDING:** Ánh xạ `dayNumber` sang `dayIndex`; `dayIndex` bắt đầu từ 0 hay 1; nhóm ngày trùng, thiếu, sai thứ tự hoặc rỗng; có bắt buộc đủ mọi ngày chuyến đi không; và cách xác định `date`. Không có thay đổi schema nào được phê duyệt tại đây.

Nếu đổi cấu trúc Domain, reducer, validator, màn hình sửa draft, các thành phần sử dụng itinerary và schema bản ghi cục bộ sẽ bị ảnh hưởng. Reducer hiện sao chép `currentItinerary.days` vào draft rồi áp dụng `proposedDays` về `Itinerary.days` ([itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L62), [itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L212)). Màn hình sửa draft và lưu trữ đang sử dụng `Day.dayIndex`/`Day.date` ([SC04_DraftEditingView.tsx](../../apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx#L27), [tripStorageCore.ts](../../apps/mobile/src/services/storage/tripStorageCore.ts#L113)).

## 5. Candidate Activity và khả năng tương thích

Contract `Activity` hiện tại có các trường bắt buộc `id`, `name`, `poiId`, `start`, `end`, `duration`, `travelEstimate` và `priceEstimate` ([types.ts](../../apps/mobile/src/contracts/types.ts#L47)). `start`, `end` và các estimate có thể là `null`. Tên trường domain hiện tại được giữ nguyên.

| Trường/khái niệm | Contract hiện tại và nội dung M08 | Trạng thái |
|---|---|---|
| `Activity.id` | Trường định danh Activity bắt buộc trong Domain, tách biệt với tham chiếu POI. M08 đề xuất hệ thống cấp ID, model không tự sinh. | Phân biệt `Activity.id` với `poiId` đã xác nhận; nguồn cấp/phân công trách nhiệm trong Candidate **PENDING** |
| `Activity.poiId` | Trường tham chiếu POI bắt buộc trong Domain. M08 xác nhận giữ nguyên chuỗi model trả về và chỉ kiểm tra không rỗng ở Adapter. | Quy tắc Adapter **CONFIRMED**; việc ID có thuộc catalog hay không do M09 xử lý |
| `name` | Trường nhãn Activity bắt buộc và có thể chỉnh sửa trong Domain. | Ánh xạ từ Candidate sang Domain chưa được M08 xác nhận, **PENDING** |
| `start`, `end` | Trường Domain hiện có là chuỗi có thể nhận `null`. M08 đề xuất Candidate bắt buộc có cả hai, theo định dạng `HH:mm`; Adapter kiểm tra hình thức/định dạng, M03 kiểm tra hợp lệ nghiệp vụ. | Đề xuất; tính bắt buộc và ánh xạ **PENDING**. Không thay đổi kiểu dữ liệu hoặc logic Validation M03 hiện tại |
| `duration`, `travelEstimate`, `priceEstimate` | Các trường ước tính hiện có trong Domain, có thể nhận `null` và có kiểu số. M08 đề xuất Candidate không chứa các trường này; giá trị được lấy từ catalog hoặc validator. | Nguồn, đơn vị, phương pháp, đơn vị tiền tệ và bên phụ trách cụ thể **PENDING** |
| `description`, `reason` | M08 xác nhận chỉ phục vụ hiển thị; không phải trường của `Activity` hiện tại. | Candidate có các trường này hay không, kiểu dữ liệu, tính bắt buộc và vị trí lưu trong Domain **PENDING** |
| `date` | Trường thuộc `Day`; Candidate theo đề xuất chỉ có `dayNumber`. M08 đề xuất hệ thống gắn `date` từ `startDate` và `dayNumber`. | **PENDING** |
| `dayNumber` | Thuộc nhóm ngày Candidate; domain hiện dùng `Day.dayIndex`. | Quy tắc ánh xạ và offset **PENDING** |

M08 đề xuất `start` và `end` bắt buộc trong Candidate, nhưng Domain hiện vẫn cho phép `null`. Chưa được tự đổi tính bắt buộc trong `Activity` hoặc suy ra quy tắc dữ liệu Domain mới. M03 hiện giữ kiểm tra `HH:mm` nghiêm ngặt; không thay đổi logic Validation hiện tại.

Không dùng `poiId` thay `Activity.id`; không đổi `start`/`end` thành tên khác; không tự thêm/bỏ trường bắt buộc khi chưa được các bên phụ trách đánh giá. Không ánh xạ `description`/`reason` thành giá trị ước tính, dữ liệu nghiệp vụ hoặc bằng chứng Validation.

## 6. Kết quả Adapter: Candidate, lỗi và `REFUSAL`

### 6.1. Đầu ra có cấu trúc của Candidate

**CONFIRMED:** Candidate được nhóm bằng `days[]`, mỗi ngày có `dayNumber` và `activities[]`; `dayNumber` bắt đầu từ 1 và không vượt số ngày người dùng đã nhập.

**PENDING:** Bộ trường đầy đủ của Activity trong Candidate, wrapper kết quả, cách ánh xạ sang Domain hiện tại và dữ liệu do hệ thống bổ sung. Không tạo schema wrapper chính thức trong bản nháp này.

### 6.2. `adapter failure`

**CONFIRMED:** Ba mã lỗi Adapter đã được M08 nêu là `PARSE_ERROR`, `SCHEMA_MISMATCH` và `PROVIDER_FAILURE`. Không thêm error code mới. `FOREIGN_POI_ID` thuộc M09, không thuộc Adapter.

### 6.3. `REFUSAL`

**CONFIRMED:** `REFUSAL` là nhánh riêng với Candidate và `adapter failure`; không gộp thành lỗi kỹ thuật.

**PENDING:** Đánh giá trước đó của M08 mô tả `REFUSAL` là từ chối khi thiếu dữ liệu và cần có lý do. Phản hồi mới của M08 đề xuất `reason` có thể là văn bản và `REFUSAL` không kèm `candidate`, nhưng đề xuất này chưa được xác nhận. Vì vậy, tính bắt buộc của `reason`, dạng văn bản, việc có/không kèm `candidate` và cấu trúc wrapper cần M03/M08/M09 thống nhất. Bản nháp ghi nhận khác biệt giữa phản hồi trước và đề xuất mới, không tự chọn schema hoặc chuyển đề xuất thành quy định.

## 7. Validation Domain và vòng đời

### 7.1. Phần đã triển khai

[`validation.ts`](../../apps/mobile/src/features/itinerary/validation.ts#L7-L33) hiện:

- Phân tích `HH:mm` nghiêm ngặt; giá trị null hoặc sai định dạng trở thành xung đột mức cứng về thời gian.
- Xem `start >= end` là xung đột mức cứng ([validation.ts](../../apps/mobile/src/features/itinerary/validation.ts#L60)).
- Phát hiện khoảng thời gian chồng lấn trong cùng một ngày; hai khoảng kề nhau không bị xem là chồng lấn theo phép so sánh hiện tại ([validation.ts](../../apps/mobile/src/features/itinerary/validation.ts#L81)).
- Trả về check gắn với draft ID và revision được truyền vào ([validation.ts](../../apps/mobile/src/features/itinerary/validation.ts#L111-L120)).
- Không gọi AI, API, lưu trữ hoặc điều hướng.

Đây là validator phạm vi hẹp hiện có từ Tuần 2. Validator chưa kiểm tra schema Candidate, cấu trúc `dayNumber`, việc ID có thuộc catalog hay không, giờ mở cửa, bảng theo dõi ngân sách hoặc thời gian di chuyển. Validator hiện xem `start`/`end` thiếu là không hợp lệ; ngữ nghĩa bắt buộc/không xác định rộng hơn vẫn phụ thuộc contract về các bước kiểm tra bắt buộc đã được phê duyệt.

### 7.2. Confirmation gate và Reducer hiện có

- `confirmationGate.ts` kiểm tra draft ID/revision, chặn `notChecked`, `checking`, `error`, `unknown` và xung đột mức `hard` ([confirmationGate.ts](../../apps/mobile/src/features/itinerary/confirmationGate.ts#L68-L160)).
- `itineraryReducer.ts` tăng revision khi trường có thể chỉnh sửa thực sự thay đổi, xóa kết quả check trước đó, từ chối áp dụng nếu gate không đạt và áp dụng toàn bộ `proposedDays` trong một lần chuyển trạng thái của Reducer ([itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L82-L163), [itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L192-L212)).
- Kiểm thử hiện có bao gồm revision và trường hợp không có thay đổi, check đã cũ, trạng thái check, mức `hard`/`soft`, xác nhận hàng loạt, bỏ bản nháp và tiếp tục chỉnh sửa ([itineraryReducer.test.mjs](../../apps/mobile/tests/itinerary/itineraryReducer.test.mjs#L55), [confirmationGate.test.mjs](../../apps/mobile/tests/itinerary/confirmationGate.test.mjs#L50)). Kiểm thử hồi quy tại ranh giới Reducer cho trường hợp check `ready` thuộc draft khác cũng đã được thêm vào `itineraryReducer.test.mjs`. Các kiểm thử này không chứng minh cơ chế xác nhận đã được thực thi hoặc toàn bộ contract Issue #37 đã hoàn tất.

### 7.3. Xác nhận rõ ràng và vòng đời

Chính sách sản phẩm yêu cầu người dùng xác nhận rõ ràng cho cảnh báo mức `soft`, gắn với check/draft/revision hiện hành và bị vô hiệu khi dữ liệu hoặc check thay đổi. Gate hiện tại có thể cho phép check `ready` chỉ có xung đột mức `soft` mà không có trường ghi nhận xác nhận.

**BLOCKED:** Không tự thêm trường/trạng thái xác nhận hoặc tuyên bố đã triển khai yêu cầu này trước khi M03/M09/M01 thống nhất cách biểu diễn và vòng đời. Việc xác nhận cho đề xuất ban đầu tách biệt với xác nhận cho draft; Save không đồng nghĩa với việc người dùng đã xác nhận.

**PENDING:** Phân công trách nhiệm/định danh chính xác của đề xuất ban đầu; vòng đời draft ngoài các hành vi người dùng đã xác nhận; cách biểu diễn trạng thái xác nhận; hệ phân loại các bước kiểm tra bắt buộc; định danh phản hồi đến trễ ngoài kiểm tra draft/revision hiện có; và hành vi khi bỏ bản nháp/hủy chưa xác nhận. Bản nháp này không chọn các hành vi đó.

## 8. Các đề xuất chờ M03/M09/M02 thống nhất

Các nội dung dưới đây là đề xuất mới được M08 nêu, không phải quy tắc đã xác nhận:

| Chủ đề | Đề xuất M08 | Điều còn chưa thống nhất | Trạng thái |
|---|---|---|---|
| `date` | Candidate không chứa trường `date`; mỗi nhóm ngày chỉ có `dayNumber`. Hệ thống gắn `date` dựa trên `startDate` và `dayNumber`; model không tự sinh ngày để tránh sai lệch múi giờ/định dạng. | Công thức ánh xạ, múi giờ và định dạng ngày; M03/M09/M02 cần thống nhất theo trách nhiệm liên quan. | **PENDING** |
| `Activity.id` | Hệ thống cấp `Activity.id`; model không tự sinh ID. | Nguồn cấp ID và phân công trách nhiệm cụ thể giữa M03/M08/M09. | **PENDING** |
| Giá trị ước tính | Candidate không chứa `duration`, `travelEstimate`, `priceEstimate`; các giá trị lấy từ catalog hoặc validator. | Nguồn xác thực, bên phụ trách, đơn vị và trường hợp thiếu dữ liệu; cần M02/M03/M09 thống nhất. | **PENDING** |
| `start`, `end` | Candidate bắt buộc có cả hai theo định dạng `HH:mm`; Adapter kiểm tra hình thức/định dạng, M03 kiểm tra hợp lệ nghiệp vụ. | Tính bắt buộc/ánh xạ vào Domain hiện có thể nhận `null`; phân chia kiểm tra chính xác giữa Adapter và Domain cần M03/M08/M09 thống nhất. | **PENDING** |
| `dayNumber` → `dayIndex` | `dayNumber` bắt đầu từ 1. | Chưa thống nhất `dayIndex` bắt đầu từ 0 hay 1; không tự chọn offset hoặc ánh xạ chính thức. | **PENDING** |
| `REFUSAL` và wrapper | `REFUSAL` có thể chứa `reason` dạng văn bản, không kèm `candidate`; wrapper cần M03/M08/M09 cùng thống nhất. | Tính bắt buộc/cấu trúc của `reason`, nội dung payload và wrapper. Phản hồi trước của M08 nói cần có lý do; đề xuất mới chưa xác nhận thay đổi đó. | **PENDING** |

Không tạo schema wrapper hoặc schema `REFUSAL` chính thức từ các đề xuất trên. Nội dung đã xác nhận về ba nhánh tạo kết quả và ranh giới `FOREIGN_POI_ID` vẫn giữ nguyên.

## 9. Các quyết định còn mở

| Quyết định | Bên cần xác nhận | Trạng thái |
|---|---|---|
| Các trường Activity trong Candidate và tính bắt buộc | M08 / M03 / M09 | **PENDING** |
| Nguồn cấp `Activity.id` và cách Candidate được gắn định danh | M03 / M08 / M09 | **PENDING** |
| `dayNumber` → `dayIndex`, offset, tính đầy đủ và thứ tự danh sách ngày | M03 / M08 / M09 | **PENDING** |
| Nguồn và quy tắc gắn `Day.date` từ `startDate` | M02 / M03 / M09 | **PENDING** |
| Nguồn giá trị ước tính, đơn vị, độ mới dữ liệu và phạm vi bao phủ | M02 / M03 / M09 | **PENDING** |
| Nguồn catalog, độ ổn định ID, độ mới dữ liệu và phạm vi bao phủ | M02 | **PENDING** |
| Tra cứu catalog và ranh giới kết quả `FOREIGN_POI_ID` | M09 | **PENDING** |
| Tính bắt buộc của `start`/`end`, kiểm tra định dạng ở Adapter và validation nghiệp vụ ở Domain | M03 / M08 / M09 | **PENDING** |
| Wrapper kết quả Adapter và cấu trúc `REFUSAL.reason`/Candidate | M03 / M08 / M09 | **PENDING** |
| Xác nhận cho đề xuất/draft và biểu diễn vòng đời | M03 / M09 / M01 | **PENDING** |
| Hệ phân loại/cách biểu diễn các bước kiểm tra bắt buộc và phạm vi bao phủ | M03 / M08 / M09 / M10 | **PENDING** |

## 10. Mức độ sẵn sàng triển khai

| Phạm vi | Mức độ | Ghi chú |
|---|---|---|
| Quy tắc thuần `HH:mm` nghiêm ngặt, `start < end` và chồng lấn trong ngày | **READY** | Có thể giữ và kiểm thử hồi quy hành vi hiện có; không cần bổ sung hệ phân loại |
| Draft/check ID, revision guard, bất biến về revision khi không có thay đổi, revision và apply | **READY** | Có thể tái sử dụng phần triển khai hiện có; đã có kiểm thử hồi quy tại ranh giới Reducer cho check thuộc draft khác |
| Validation `dayNumber` của Candidate | **READY WITH CONDITIONS** | Chỉ cho phép kiểm tra độc lập `dayNumber` khi kiểu dữ liệu Candidate và đầu vào liên quan (bao gồm số ngày người dùng nhập) đã được thống nhất. Không hàm ý đã sẵn sàng ánh xạ toàn bộ Candidate sang Domain; không ép kiểu trực tiếp thành `Day[]`. |
| Ánh xạ Candidate Activity sang Domain | **BLOCKED** | Các trường Candidate và phân công trách nhiệm cấp `Activity.id` còn PENDING |
| Tương thích catalog và xử lý POI ngoài catalog | **BLOCKED** | Phụ thuộc bằng chứng catalog từ M02 và xác nhận ranh giới từ M09 |
| Thực thi xác nhận rõ ràng cho cảnh báo mức `soft` và vòng đời đề xuất | **BLOCKED** | Chờ M03/M09/M01 thống nhất cách biểu diễn/vòng đời; không tự tạo trạng thái |
| Đầy đủ các bước kiểm tra bắt buộc, tích hợp dữ liệu/AI và nghiệm thu | **BLOCKED** | Hệ phân loại, phạm vi bao phủ dữ liệu và các phụ thuộc tích hợp còn chờ |

Bảng này chỉ đánh giá mức độ sẵn sàng theo từng phạm vi. Không đánh dấu danh sách kiểm tra Issue #37 hoặc tiêu chí chấp nhận là DONE, không phê duyệt contract và không chuyển trạng thái tổng thể khỏi **DRAFT — PENDING REVIEW**.
