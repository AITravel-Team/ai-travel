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

Đã đối chiếu các thay đổi từ điểm phân nhánh `47372adf4ade85849b8b60d5f462f8cb47de7dc2` đến `origin/main` tại commit `4341008cba863e34d7e9ba50292947225a091750` (fetch ngày 03/12/2026). [PO-2026-12-02-01](https://github.com/AITravel-Team/ai-travel/blob/4341008cba863e34d7e9ba50292947225a091750/docs/product/decision-log.md#po-2026-12-02-01) cấp quyền triển khai Week4 theo phạm vi và dependencies; quyết định này không phê duyệt các technical contract/schema đang pending.

## Truy vết và cơ sở nguồn

Hành vi sản phẩm được ràng buộc bởi D09/D13, PO-2026-11-21-01 và PO-2026-11-30-01/02. Các yêu cầu liên quan gồm FR-017 đến FR-021, US-014 đến US-017 và AC-056 đến AC-073. Yêu cầu nghiệp vụ được phê duyệt trong đúng phạm vi đã nêu; cách biểu diễn kỹ thuật chi tiết vẫn PENDING.

Các xác nhận và đề xuất M06/M07/M08/M09 được ghi riêng theo trạng thái trong bản này. Các nội dung **CONFIRMED** phản ánh phản hồi review mới nhất được cung cấp cho lần cập nhật này; chúng không làm toàn bộ contract thành đã duyệt và không xác nhận PR #50. Các đề xuất về wrapper, mapping liên module, lifecycle và request vẫn **PENDING** như được nêu tại các mục tương ứng.

## 1. Tóm tắt

- **CONFIRMED:** Kết quả Candidate của M08 nhóm hoạt động trong `days[]`; mỗi ngày có `dayNumber` và `activities[]`.
- **CONFIRMED:** `dayNumber` là số nguyên bắt đầu từ 1 và không vượt quá số ngày người dùng đã nhập; MVP hỗ trợ 1–3 ngày.
- **CONFIRMED:** `poiId` do model trả về được giữ nguyên; Adapter chỉ kiểm tra đó là chuỗi không rỗng, không tra catalog, không tạo hoặc thay ID.
- **CONFIRMED (M09):** M09 phụ trách orchestration và POI Catalog; `FOREIGN_POI_ID` thuộc phạm vi M09/orchestration. Adapter không tra catalog hoặc quyết định/thực hiện mapping POI.
- **CONFIRMED (M08):** Adapter giữ nguyên `poiId` nhận được; không tra cứu catalog, thay đổi hoặc diễn giải giá trị này.
- **CONFIRMED:** `Activity.id` do hệ thống cấp và định danh Activity; `poiId` định danh POI được Activity tham chiếu. Đây là hai danh tính khác nhau.
- **CONFIRMED (M09):** Apply Boundary kiểm tra Draft, revision và check result; batch apply phải nguyên tử, không áp dụng một phần.
- **CONFIRMED (M08):** Ba nhánh là `CANDIDATE`, `REFUSAL` và `ADAPTER_FAILURE`. `REFUSAL` có `reason`, không kèm Candidate; các mã lỗi Adapter gồm `PARSE_ERROR`, `SCHEMA_MISMATCH`, `PROVIDER_FAILURE`.
- **CONFIRMED (M08):** Adapter kiểm tra `dayNumber` là số nguyên trong khoảng từ 1 đến tổng số ngày yêu cầu; giá trị không hợp lệ dẫn đến `SCHEMA_MISMATCH`.
- **CONFIRMED (M06):** Persistence lưu LocalRecord schema 0.2 và serialize trực tiếp itinerary; không chuyển Candidate sang Domain.
- **PENDING:** Cấu trúc wrapper, phối hợp mapping Candidate → Domain, biểu diễn/vòng đời Soft Acknowledgment và chính sách Request Lifecycle chưa được chốt đầy đủ.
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
| `CANDIDATE` | Adapter trả dữ liệu Candidate hợp lệ về cấu trúc; Candidate vẫn phải qua validation tiếp theo trước khi sử dụng. | Nội dung Candidate chưa phải Domain object; wrapper chính thức vẫn PENDING. |
| `REFUSAL` | Model từ chối tạo Candidate; nhánh này có `reason`, không kèm Candidate và không phải lỗi kỹ thuật. | Ý nghĩa hai trường hợp đã xác nhận; cấu trúc wrapper vẫn PENDING. |
| `ADAPTER_FAILURE` | Lỗi kỹ thuật trong quá trình xử lý tại Adapter. | Các mã đã xác nhận: `PARSE_ERROR`, `SCHEMA_MISMATCH`, `PROVIDER_FAILURE`. `FOREIGN_POI_ID` không thuộc Adapter. |

### 2.3. Danh tính POI tại Adapter

**CONFIRMED**

- Giữ nguyên `poiId` nhận từ dữ liệu đầu vào; không thay đổi hoặc diễn giải giá trị này.
- Adapter không tra cứu POI Catalog và không quyết định/thực hiện mapping POI.
- M09/orchestration phụ trách các nghiệp vụ POI Catalog, bao gồm `FOREIGN_POI_ID`.
- Không bổ sung quy tắc chi tiết về cách nhận diện hoặc xử lý `FOREIGN_POI_ID` ngoài ranh giới trách nhiệm đã xác nhận.

### 2.4. `description` và `reason`

**CONFIRMED:** `description` và `reason` trên Candidate chỉ phục vụ hiển thị. Không dùng các trường này làm dữ liệu quyết định nghiệp vụ, làm căn cứ cho giá, giờ mở cửa hay tính khả thi di chuyển, hoặc thay thế kết quả Validation.

**CONFIRMED (M08):** Nhánh `REFUSAL` phải có `reason` và không kèm Candidate. Đây là nội dung nhánh đã xác nhận, không chốt tên trường/wrapper tổng thể. Không đồng nhất `reason` hiển thị trên Candidate với `reason` của `REFUSAL`.

## 3. Ranh giới trách nhiệm M09 và các module

### 3.1. M09 — Orchestration và POI Catalog

**CONFIRMED (M09):** M09 phụ trách orchestration và POI Catalog. `FOREIGN_POI_ID` thuộc phạm vi M09/orchestration. Không bổ sung quy tắc nhận diện, phản hồi hoặc phục hồi cụ thể vì review chưa chốt các chi tiết đó.

| Module | Trách nhiệm |
|---|---|
| M08 | Adapter, prompt, parse và kiểm tra đầu ra có cấu trúc theo phần đã xác nhận |
| M03 | Các kiểu dữ liệu Domain, quy tắc nghiệp vụ và validator thuần |
| M09 | Orchestration và POI Catalog, bao gồm trách nhiệm xử lý `FOREIGN_POI_ID` |
| M06 | Lưu trữ LocalRecord schema 0.2 theo Persistence Contract |

Candidate từ Adapter chưa phải Domain object. Candidate phải qua bước kiểm tra catalog do orchestration điều phối và kiểm tra Domain trước khi đi vào proposal/draft/check; việc ánh xạ phải hoàn tất trước khi lưu trữ. M09 phụ trách orchestration/catalog, còn validator Domain của M03 không gọi model, API, lưu trữ hoặc điều hướng. M03 không tự tạo POI ID.

**PENDING:** Không tạo `packages/domain/**` và tiếp tục dùng cầu nối tương thích hiện có vẫn là hướng cần xác nhận kỹ thuật riêng; nội dung này không nằm trong xác nhận M09 được ghi ở trên.

**PENDING:** M02 cần xác nhận nguồn catalog và độ ổn định của ID. `origin/main` thêm [POI Data Inventory](https://github.com/AITravel-Team/ai-travel/blob/4341008cba863e34d7e9ba50292947225a091750/data/poi/README.md), [M02 handoff](https://github.com/AITravel-Team/ai-travel/blob/4341008cba863e34d7e9ba50292947225a091750/data/poi/handoff.md) và [Provenance Register](https://github.com/AITravel-Team/ai-travel/blob/4341008cba863e34d7e9ba50292947225a091750/data/poi/provenance-register.md): các tài liệu ở trạng thái `READY-PREP`, không phải contract hoặc dataset được duyệt; research ID và fixture ID chưa có mapping được duyệt, chưa có record POI vận hành được xác minh, và quyền sử dụng chưa được đánh giá. Fixture hiện tại là dữ liệu giả lập, không chứng minh ID tương thích với catalog trong môi trường phát hành.

### 3.2. Ranh giới Adapter và `poiId`

| Module | Ranh giới |
|---|---|
| M08/Adapter | Giữ nguyên `poiId` nhận được; chỉ kiểm tra chuỗi không rỗng; không tra cứu catalog, thay đổi hoặc diễn giải `poiId`, và không tự quyết định/thực hiện mapping POI |
| M09/orchestration | Xử lý các nghiệp vụ POI Catalog, gồm `FOREIGN_POI_ID`; không suy diễn thêm quy tắc xử lý |
| M03 | Validation Domain theo dữ liệu đầu vào và thông tin catalog đã được xác minh ở ranh giới phụ trách |
| M02 | Xác nhận nguồn catalog, ID ổn định, quyền/siêu dữ liệu nguồn, độ mới dữ liệu và phạm vi bao phủ |

Chính sách sản phẩm yêu cầu catalog đã xác minh, ID ổn định và có bằng chứng về nguồn/phiên bản; tuy nhiên, nguồn cụ thể, độ mới dữ liệu và phạm vi bao phủ thực tế vẫn PENDING ([decision-log.md](../product/decision-log.md#L530)). Dữ liệu mẫu giả lập không chứng minh ID sẽ ổn định trong bản phát hành ([fixtures.ts](../../apps/mobile/src/mocks/fixtures.ts#L3)). Trách nhiệm M09 đã xác nhận; khả năng tương thích catalog vẫn **BLOCKED** cho đến khi có bằng chứng M02.

### 3.3. Danh tính `Activity.id` và `poiId`

**CONFIRMED:** Hệ thống cấp `Activity.id`, dùng để định danh một Activity trong itinerary. `poiId` định danh địa điểm mà Activity tham chiếu; hai trường có mục đích khác nhau.

- Không dùng `poiId` thay `Activity.id`.
- Candidate không nhận `Activity.id` do model tự sinh; hệ thống phải cấp ID khi mapping sang Domain.
- Domain `Activity` và Persistence Contract giữ riêng cả `id` và `poiId`.

### 3.4. Apply Boundary và tính nguyên tử của batch

**CONFIRMED (M09):** Apply Boundary phải kiểm tra Draft, Draft revision và check result trước khi áp dụng. Batch apply có tính nguyên tử: áp dụng toàn bộ hoặc không áp dụng phần nào; không ghi nhận trạng thái một phần.

Quy định này mô tả kết quả bắt buộc ở Apply Boundary, không chỉ định transaction, database implementation hoặc payload cụ thể.

## 4. Đối chiếu `days[]` với `Draft.proposedDays`

Kiểu dữ liệu Domain hiện tại là `Draft.proposedDays: Day[]`. `Day` có `dayIndex`, `date` và `activities`; `Itinerary.days` cũng dùng `Day[]` ([types.ts](../../apps/mobile/src/contracts/types.ts#L58), [types.ts](../../apps/mobile/src/contracts/types.ts#L76)). Khái niệm nhóm ngày tương thích, nhưng hai cấu trúc chưa thể thay thế trực tiếp cho nhau.

| Candidate M08 | Domain hiện tại | Trạng thái |
|---|---|---|
| `days[]` | `Day[]` | Cùng khái niệm nhóm ngày |
| `dayNumber` | `Day.dayIndex` | Quy ước M03: cả hai bắt đầu từ 1; mapping là `dayIndex = dayNumber`, không trừ 1. Phối hợp M03/M07/M09 và cập nhật implementation vẫn **PENDING REVIEW** |
| `activities[]` | `Day.activities: Activity[]` | Cùng dạng nhóm; cấu trúc Activity trong Candidate chưa chốt |
| Nhóm ngày Candidate có `dayNumber`, không có `date` | `Day.date: string` | Ngày dạng ISO `YYYY-MM-DD` do orchestration/mapping tạo từ ngày bắt đầu chuyến đi; phối hợp và implementation **PENDING REVIEW** |

Đây là quyết định quy ước Domain của M03, không phải xác nhận rằng các module đã hoàn tất ánh xạ. Không ép kiểu Candidate thành `Day[]`; ánh xạ và kiểm tra phải hoàn tất trước khi lưu trữ. Adapter không tự tạo `Domain.Day[]` hoặc `Day.date`; Storage không tự ánh xạ Candidate sang Domain.

`TripInput.startDate` hiện là chuỗi ([types.ts](../../apps/mobile/src/contracts/types.ts#L13-L27)). Fixture hiện dùng `dayIndex = i + 1` và tạo `date` theo dạng `YYYY-MM-DD` ([fixtures.ts](../../apps/mobile/src/mocks/fixtures.ts#L45-L56)); tuy nhiên, `tripStorageCore.ts` chỉ kiểm tra `dayIndex` là số hữu hạn và `date` là chuỗi, không thực thi quy ước 1-based hoặc định dạng ISO ([tripStorageCore.ts](../../apps/mobile/src/services/storage/tripStorageCore.ts#L111-L120)). Chưa có Candidate → Domain mapper trong mobile source; Adapter skeleton PR #50 nằm trên nhánh riêng và không tự tạo các trường Domain này.

**PENDING REVIEW:** Hoàn tất xác nhận phối hợp M03/M07/M09 và triển khai mapping. Kiểm thử phải bao phủ ngày đầu (`dayNumber = 1`) và ngày cuối (`dayNumber = totalDays`). Tính đầy đủ/thứ tự nhóm ngày và cách xử lý ngày trùng, thiếu hoặc rỗng chưa được chốt ở đây.

Nếu đổi cấu trúc Domain, reducer, validator, màn hình sửa draft, các thành phần sử dụng itinerary và schema bản ghi cục bộ sẽ bị ảnh hưởng. Reducer hiện sao chép `currentItinerary.days` vào draft rồi áp dụng `proposedDays` về `Itinerary.days` ([itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L62), [itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L212)). Màn hình sửa draft và lưu trữ đang sử dụng `Day.dayIndex`/`Day.date` ([SC04_DraftEditingView.tsx](../../apps/mobile/src/features/itinerary/SC04_DraftEditingView.tsx#L27), [tripStorageCore.ts](../../apps/mobile/src/services/storage/tripStorageCore.ts#L113)).

## 5. Candidate Activity và khả năng tương thích

Contract `Activity` hiện tại có các trường bắt buộc `id`, `name`, `poiId`, `start`, `end`, `duration`, `travelEstimate` và `priceEstimate` ([types.ts](../../apps/mobile/src/contracts/types.ts#L47)). `start`, `end` và các estimate có thể là `null`. Tên trường domain hiện tại được giữ nguyên.

| Trường/khái niệm | Contract hiện tại và nội dung M08 | Trạng thái |
|---|---|---|
| `Activity.id` | Hệ thống cấp ID để định danh Activity trong itinerary; khác với `poiId`. | **CONFIRMED**; cách gắn ID cụ thể tại mapping chưa được quy định |
| `Activity.poiId` | Tham chiếu POI của Activity. Adapter giữ nguyên `poiId` nhận được; không tra catalog hoặc tự diễn giải. | **CONFIRMED**; nghiệp vụ POI Catalog thuộc M09/orchestration |
| `name` | Trường nhãn Activity bắt buộc và có thể chỉnh sửa trong Domain. | Ánh xạ từ Candidate sang Domain chưa được M08 xác nhận, **PENDING** |
| `start`, `end` | Trường Domain hiện có là chuỗi có thể nhận `null`. M08 đề xuất Candidate bắt buộc có cả hai, theo định dạng `HH:mm`; Adapter kiểm tra hình thức/định dạng, M03 kiểm tra hợp lệ nghiệp vụ. | Đề xuất; tính bắt buộc và ánh xạ **PENDING**. Không thay đổi kiểu dữ liệu hoặc logic Validation M03 hiện tại |
| `duration`, `travelEstimate`, `priceEstimate` | Các trường ước tính hiện có trong Domain, có thể nhận `null` và có kiểu số. M08 đề xuất Candidate không chứa các trường này; giá trị được lấy từ catalog hoặc validator. | Nguồn, đơn vị, phương pháp, đơn vị tiền tệ và bên phụ trách cụ thể **PENDING** |
| `description`, `reason` | Trên Candidate, chỉ phục vụ hiển thị; không phải trường của `Activity` Domain hiện tại. `reason` của `REFUSAL` là lý do từ chối, không kèm Candidate. | Ý nghĩa từng nhánh **CONFIRMED**; các trường hiển thị có thuộc Candidate chính thức và cấu trúc wrapper **PENDING** |
| `date` | Trường thuộc `Day`; Candidate theo đề xuất chỉ có `dayNumber`. Quy ước Domain của M03 là tạo `Day.date` dạng `YYYY-MM-DD` từ ngày bắt đầu chuyến đi. | Quy ước M03 đã ghi nhận; phối hợp và triển khai **PENDING REVIEW** |
| `dayNumber` | Thuộc nhóm ngày Candidate; Domain dùng `Day.dayIndex`. M03 chọn quy ước bắt đầu từ 1, `dayIndex = dayNumber`. | Quy ước M03 đã xác định; phối hợp M03/M07/M09 và triển khai **PENDING REVIEW** |

M08 đề xuất `start` và `end` bắt buộc trong Candidate, nhưng Domain hiện vẫn cho phép `null`. Chưa được tự đổi tính bắt buộc trong `Activity` hoặc suy ra quy tắc dữ liệu Domain mới. M03 hiện giữ kiểm tra `HH:mm` nghiêm ngặt; không thay đổi logic Validation hiện tại.

Không dùng `poiId` thay `Activity.id`; không đổi `start`/`end` thành tên khác; không tự thêm/bỏ trường bắt buộc khi chưa được các bên phụ trách đánh giá. Không ánh xạ `description`/`reason` thành giá trị ước tính, dữ liệu nghiệp vụ hoặc bằng chứng Validation.

### 5.2. Persistence Contract theo M06

**CONFIRMED (M06):** Storage lưu LocalRecord schema 0.2 và serialize trực tiếp `itinerary`; Storage không chuyển Candidate sang Domain.

| Thực thể | Trường và kiểu hiện hành |
|---|---|
| `Day` | `dayIndex: number`, `date: string` |
| `Activity` | `id: string`, `name: string`, `poiId: string`, `start: string \| null`, `end: string \| null`, `duration: number \| null`, `travelEstimate: number \| null`, `priceEstimate: number \| null` |
| `LocalRecord` | `schemaVersion: "0.2"`, `itinerary`, `savedAt`, `saveStatus` |

`Activity.id` và `poiId` tiếp tục là hai trường riêng. Giá trị chưa xác định được biểu diễn bằng `null`, không tự đổi thành `0`. Mapping Candidate → Domain phải hoàn tất trước khi gọi Storage. Theo kết quả M06, schema 0.1 không tương thích; không tự thiết kế migration hoặc ghi đè dữ liệu. Kiểu Domain hiện tại khớp các trường nêu trên ([types.ts](../../apps/mobile/src/contracts/types.ts#L47-L83), [tripStorageCore.ts](../../apps/mobile/src/services/storage/tripStorageCore.ts#L15-L16), [tripStorageCore.ts](../../apps/mobile/src/services/storage/tripStorageCore.ts#L99-L133)).

## 6. Kết quả Adapter: Candidate, lỗi và `REFUSAL`

### 6.1. Đầu ra có cấu trúc của Candidate

**CONFIRMED:** Candidate được nhóm bằng `days[]`; mỗi nhóm có `dayNumber` và `activities[]`. Adapter kiểm tra `dayNumber` là số nguyên từ 1 đến tổng số ngày người dùng yêu cầu; nếu không hợp lệ, Adapter trả `SCHEMA_MISMATCH`.

Adapter không tự tạo `Domain.Day[]` hoặc `Day.date`. Việc ánh xạ `dayNumber` sang `Day.dayIndex` theo quy ước M03 và tạo `Day.date` thuộc bước mapping/orchestration đang **PENDING REVIEW**; xem mục 4. Adapter không tự tạo `Activity.id`.

**PENDING:** Bộ trường đầy đủ của Activity trong Candidate và cấu trúc wrapper. Không tạo schema wrapper chính thức trong bản nháp này.

### 6.2. `ADAPTER_FAILURE`

**CONFIRMED:** `ADAPTER_FAILURE` là nhánh lỗi kỹ thuật của Adapter. Các mã đã xác nhận là `PARSE_ERROR`, `SCHEMA_MISMATCH` và `PROVIDER_FAILURE`. Không thêm error code mới. `FOREIGN_POI_ID` thuộc M09/orchestration, không thuộc Adapter.

### 6.3. `REFUSAL`

**CONFIRMED (M08):** `REFUSAL` từ chối tạo Candidate, phải có `reason`, không kèm Candidate và không phải lỗi kỹ thuật.

**PENDING:** Tên field/cấu trúc wrapper chính thức cho `CANDIDATE`, `REFUSAL` và `ADAPTER_FAILURE` vẫn cần M03/M08/M09 thống nhất. Nội dung nhánh và ý nghĩa `reason` nêu trên không tự quyết định cấu trúc payload.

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
- `itineraryReducer.ts` tăng revision khi trường có thể chỉnh sửa thực sự thay đổi, xóa kết quả check trước đó, từ chối áp dụng nếu gate không đạt và cập nhật toàn bộ `proposedDays` trong một lần chuyển trạng thái của Reducer ([itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L82-L163), [itineraryReducer.ts](../../apps/mobile/src/features/itinerary/itineraryReducer.ts#L192-L212)).
- Đây là cập nhật nguyên khối trong state của Reducer, không chứng minh tính nguyên tử tại Persistence/Storage. Contract Apply Boundary yêu cầu batch apply toàn bộ hoặc không áp dụng phần nào; implementation ở ranh giới lưu trữ chưa được xác minh.
- Kiểm thử hiện có bao gồm revision và trường hợp không có thay đổi, check đã cũ, trạng thái check, mức `hard`/`soft`, xác nhận hàng loạt, bỏ bản nháp và tiếp tục chỉnh sửa ([itineraryReducer.test.mjs](../../apps/mobile/tests/itinerary/itineraryReducer.test.mjs#L55), [confirmationGate.test.mjs](../../apps/mobile/tests/itinerary/confirmationGate.test.mjs#L50)). Kiểm thử hồi quy tại ranh giới Reducer cho trường hợp check `ready` thuộc draft khác cũng đã được thêm vào `itineraryReducer.test.mjs`. Các kiểm thử này không chứng minh cơ chế xác nhận đã được thực thi hoặc toàn bộ contract Issue #37 đã hoàn tất.

### 7.3. Xác nhận rõ ràng và vòng đời

Nguyên tắc cần giữ là xác nhận ban đầu cho proposal ở SC-03 khác với Draft Soft Acknowledgment ở SC-05; Save không đồng nghĩa với acknowledgment. Draft acknowledgment phải gắn với `draftId`, `draftRevision` và `checkResult`; khi Draft hoặc kết quả check thay đổi, acknowledgment cũ mất hiệu lực. Chỉ soft warning đã được xác nhận mới có thể tiếp tục qua Apply Boundary. Không được bỏ qua hard conflict, lỗi, trạng thái unknown hoặc check chưa hoàn tất.

Gate hiện tại có thể cho phép check `ready` chỉ có xung đột mức `soft` mà không có trường ghi nhận xác nhận. Vì vậy, hành vi trên chưa được thực thi đầy đủ.

**PENDING:** Tên field, enum, state machine, payload và phân công trách nhiệm chính thức; các chi tiết vòng đời khác ngoài nguyên tắc nêu trên. Không tự chốt cách biểu diễn hoặc triển khai acknowledgment.

### 7.4. Request Lifecycle

**Ranh giới trách nhiệm đã được M08 xác nhận:** Adapter không tự tạo `requestId`, không tự quyết định retry, nhận `requestId` từ M09 và trả lại nguyên vẹn. M09 tạo `requestId` tại API/orchestration boundary. Adapter trả `PROVIDER_FAILURE` khi timeout hoặc có lỗi provider.

M09 đề xuất tối đa một lần tự động thử lại theo P02 với cùng idempotency key cho cùng một logical request. Đây là đề xuất, không phải chính sách đã chốt.

**PENDING:** Thời lượng timeout, chiến lược giãn thời gian giữa các lần thử, thời gian lưu idempotency key, cách loại trùng yêu cầu, xử lý response trễ, phân biệt logical request với từng attempt, và quyết định có áp dụng đề xuất tự động thử lại hay không. Không tự đặt giá trị hoặc chính sách.

## 8. Các đề xuất và nội dung còn chờ thống nhất

| Chủ đề | Nội dung đã đề xuất/xác định | Điều còn chưa thống nhất | Trạng thái |
|---|---|---|---|
| `date` | Candidate chỉ có `dayNumber`; model không tự sinh `date`. Theo quy ước Domain của M03, `Day.date` là `YYYY-MM-DD`, được tạo từ ngày bắt đầu chuyến đi. | M03/M07/M09 phối hợp về ánh xạ và triển khai; định dạng đầu vào, múi giờ và quy tắc tạo ngày cần được bảo đảm. | **PENDING REVIEW** |
| `Activity.id` | Hệ thống cấp `Activity.id`; model không tự sinh và không dùng `poiId` thay thế. | Cách gắn ID cụ thể khi ánh xạ Candidate sang Domain. | Quy tắc **CONFIRMED**; ánh xạ **PENDING** |
| Giá trị ước tính | M08 đề xuất Candidate không chứa `duration`, `travelEstimate`, `priceEstimate`; giá trị lấy từ catalog hoặc validator. | Nguồn xác thực, bên phụ trách, đơn vị, độ mới và trường hợp thiếu dữ liệu; cần M02/M03/M09 thống nhất. | **PENDING** |
| `start`, `end` | M08 đề xuất Candidate bắt buộc có cả hai theo định dạng `HH:mm`; Adapter kiểm tra hình thức/định dạng, M03 kiểm tra hợp lệ nghiệp vụ. | Tính bắt buộc và mapping vào Domain hiện có thể nhận `null`; không thay đổi Validation M03 hiện tại trước khi thống nhất. | **PENDING** |
| `dayNumber` → `dayIndex` | M03 chọn quy ước 1-based: `dayNumber` bắt đầu từ 1 và `dayIndex = dayNumber`; không trừ 1. | M03/M07/M09 xác nhận phối hợp và cập nhật triển khai; kiểm tra biên ngày đầu/ngày cuối. | Quy ước M03 đã xác định; ánh xạ **PENDING REVIEW** |
| `REFUSAL` và wrapper | `REFUSAL` phải có `reason`, không kèm Candidate; đây không phải lỗi kỹ thuật. | Tên field và cấu trúc wrapper chính thức cho `CANDIDATE`, `REFUSAL`, `ADAPTER_FAILURE`. | Nội dung nhánh **CONFIRMED**; wrapper **PENDING** |
| Soft Acknowledgment và Draft Lifecycle | SC-03 acknowledgment khác SC-05 Draft Soft Acknowledgment; Save không đồng nghĩa acknowledgment; acknowledgment gắn `draftId`, `draftRevision`, `checkResult`, mất hiệu lực khi Draft/check đổi. Chỉ soft warning đã xác nhận mới qua Apply Boundary; hard/error/unknown/chưa check vẫn bị chặn. | Tên field, enum, state machine, payload và phối hợp M03/M09/M01; không tự chốt lifecycle. | **PENDING** |
| Request Lifecycle | M09 tạo `requestId`; Adapter nhận và trả lại nguyên vẹn, không tự retry. M09 đề xuất tối đa một lần tự động thử lại theo P02 với cùng idempotency key cho cùng logical request. | Quyết định thử lại; thời lượng timeout, giãn thời gian giữa các lần thử, thời gian lưu idempotency key, loại trùng yêu cầu, response trễ và logical request so với attempt. | **PENDING** |
| POI Catalog | M09 phụ trách orchestration/catalog và `FOREIGN_POI_ID`; Adapter giữ nguyên `poiId`, không tra catalog. [M02 inventory](https://github.com/AITravel-Team/ai-travel/blob/4341008cba863e34d7e9ba50292947225a091750/data/poi/README.md) và [Provenance Register](https://github.com/AITravel-Team/ai-travel/blob/4341008cba863e34d7e9ba50292947225a091750/data/poi/provenance-register.md) ghi nhận research ID và fixture ID tách biệt, chưa có mapping được duyệt hoặc record vận hành đã xác minh. | M02 xác nhận nguồn catalog, mapping ID, quyền/siêu dữ liệu, độ mới và phạm vi bao phủ; M09 xác nhận quy tắc xử lý chi tiết cho `FOREIGN_POI_ID`. | Phân vai **CONFIRMED**; bằng chứng catalog/quy tắc chi tiết **PENDING** |

Không tạo schema wrapper hoặc payload chính thức từ các nội dung còn chờ trên. Trạng thái xác nhận của một nguyên tắc không tự xác nhận các chi tiết triển khai liên quan.

## 9. Bảng trạng thái tổng hợp

| Nội dung | Trạng thái | Ghi chú |
|---|---|---|
| M09 phụ trách orchestration, POI Catalog và `FOREIGN_POI_ID` | **CONFIRMED** | Không đồng nghĩa đã xác định quy tắc xử lý chi tiết hoặc chứng minh catalog tương thích |
| Adapter giữ nguyên `poiId`, không tra catalog hoặc mapping POI | **CONFIRMED** | Adapter chỉ kiểm tra `poiId` là chuỗi không rỗng |
| `Activity.id` do hệ thống cấp, khác `poiId` | **CONFIRMED** | Hai trường giữ riêng trong Domain và Persistence |
| Apply Boundary kiểm tra Draft/revision/check result; batch apply nguyên tử | **CONFIRMED** | Hiện mới thấy cập nhật nguyên khối trong bộ nhớ của Reducer; tính nguyên tử qua Storage chưa được xác minh |
| Ba nhánh `CANDIDATE`, `REFUSAL`, `ADAPTER_FAILURE` | **CONFIRMED** | Cấu trúc wrapper chính thức vẫn PENDING |
| Adapter validate `dayNumber` và trả `SCHEMA_MISMATCH` nếu sai | **CONFIRMED** | Kiểu Candidate và đầu vào liên quan phải được thống nhất trước khi triển khai độc lập |
| Wrapper và cấu trúc `REFUSAL` | **PENDING** | Nội dung nhánh đã xác nhận; tên field/cấu trúc payload chưa chốt |
| Quy ước Domain `dayIndex` 1-based và `dayIndex = dayNumber` | **CONFIRMED (M03)** | Xác nhận phối hợp và triển khai ánh xạ vẫn **PENDING REVIEW** |
| Mapping ngày và tạo `Day.date` | **PENDING REVIEW** | Không cast trực tiếp Candidate sang Domain |
| Soft Acknowledgment và Draft Lifecycle | **PENDING** | Nguyên tắc hành vi được ghi nhận; representation/lifecycle chưa chốt |
| `requestId`, idempotency, timeout/retry và xử lý response trễ | **PENDING** | Ranh giới trách nhiệm một phần đã xác nhận; chính sách vận hành chưa chốt |
| Nguồn và tính tương thích POI Catalog | **PENDING** | Chờ M02 cung cấp bằng chứng; không suy từ fixtures |
| Các trường Activity Candidate và estimate | **PENDING** | Không thay thế Domain Activity hiện tại |

## 10. Mức độ sẵn sàng triển khai

| Phạm vi | Mức độ | Ghi chú |
|---|---|---|
| Quy tắc thuần `HH:mm` nghiêm ngặt, `start < end` và chồng lấn trong ngày | **READY** | Có thể giữ và kiểm thử hồi quy hành vi hiện có; không cần bổ sung hệ phân loại |
| Draft/check ID, revision guard và kiểm tra điều kiện hiện có tại Reducer | **READY WITH CONDITIONS** | Có thể tái sử dụng kiểm tra hiện tại; chưa chứng minh atomic batch qua Persistence/Storage |
| Validation độc lập `dayNumber` của Candidate | **READY WITH CONDITIONS** | Chỉ cho phép khi kiểu dữ liệu Candidate và đầu vào liên quan (bao gồm số ngày người dùng nhập) đã được thống nhất. Không có nghĩa toàn bộ Candidate sẵn sàng ánh xạ sang Domain; không ép kiểu trực tiếp thành `Day[]`. |
| Ánh xạ Candidate Activity sang Domain | **BLOCKED** | Các trường Candidate, cơ chế gắn `Activity.id`, ngày Domain và phối hợp mapping còn chờ |
| Tương thích POI Catalog và xác minh `FOREIGN_POI_ID` | **BLOCKED** | Ranh giới M09 đã xác nhận; phụ thuộc bằng chứng catalog từ M02 và quy tắc chi tiết chưa chốt |
| Apply Boundary và atomic batch tại Persistence | **BLOCKED** | Yêu cầu nguyên tử đã xác nhận; implementation Storage/transaction chưa được xác minh hoặc chỉ định |
| Soft Acknowledgment và Draft Lifecycle | **BLOCKED** | Chờ thống nhất representation và lifecycle; không tự tạo trạng thái |
| Request Lifecycle và chính sách retry/idempotency | **BLOCKED** | Chỉ xác nhận ranh giới trách nhiệm; chính sách vận hành còn PENDING |
| Đầy đủ các bước kiểm tra bắt buộc, tích hợp dữ liệu/AI và nghiệm thu | **BLOCKED** | Hệ phân loại, phạm vi bao phủ dữ liệu và các phụ thuộc tích hợp còn chờ |

### Các điểm chưa khớp hoặc chưa được chứng minh trong implementation

- `validation.ts` của mobile nhận `Draft`, chưa kiểm tra Candidate `dayNumber`; Adapter skeleton PR #50 tại HEAD `ae34e7dd4d737510169a10e5b657e820a0737b13` có kiểm tra `dayNumber` nhưng dùng nhánh `FAILURE`, không phải `ADAPTER_FAILURE`.
- Adapter skeleton PR #50 dùng `startTime`/`endTime`, trong khi Domain hiện tại dùng `start`/`end`; Candidate contract và ánh xạ tương ứng vẫn PENDING, không tự đổi tên trường để khớp skeleton.
- Mobile chưa có Candidate → Domain mapper. Reducer chỉ cập nhật nguyên khối trong bộ nhớ; tính nguyên tử qua Storage chưa được chứng minh. `tripStorageCore.ts` cũng chưa thực thi quy ước `dayIndex` 1-based hoặc định dạng ISO cho `date`.
- `confirmationGate.ts` hiện cho phép một số check `ready` chỉ có cảnh báo `soft` mà không ghi nhận acknowledgment; Request Lifecycle thực tế/API chưa được tích hợp hoặc xác minh.
- [M06 implementation status](https://github.com/AITravel-Team/ai-travel/blob/4341008cba863e34d7e9ba50292947225a091750/docs/testing/week4/m06-status.md) trên `origin/main` ghi nhận thay đổi kiểm tra đầu vào M06, nhưng nêu rõ shared contract/schema chưa được quyết định và Storage còn phụ thuộc contract review; tài liệu này không bổ sung bằng chứng thay đổi LocalRecord schema hoặc Candidate mapping.

Bảng này chỉ đánh giá mức độ sẵn sàng theo từng phạm vi. Không đánh dấu danh sách kiểm tra Issue #37 hoặc tiêu chí chấp nhận là DONE, không phê duyệt contract và không chuyển trạng thái tổng thể khỏi **DRAFT — PENDING REVIEW**.
