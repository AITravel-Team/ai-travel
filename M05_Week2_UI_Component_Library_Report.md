# Báo cáo Tuần 2 -- Vai trò M05

## UI Component Library -- Component Contracts v0.1

**Dự án:** AI Travel\
**Tuần:** Week 2\
**Vai trò:** M05 -- UI Component Library\
**Ngày báo cáo:** 20/11/2026\
**Phiên bản:** v0.1 -- Draft, chờ review\
**Trạng thái:** Hoàn thành phân tích và đề xuất tài liệu; chưa triển
khai source code, chưa chạy test.

------------------------------------------------------------------------

## 1. Tổng quan

M05 phụ trách phân tích nhu cầu giao diện từ các vai trò liên quan và đề
xuất thư viện UI Component dùng chung cho ứng dụng AI Travel. Mục tiêu
của tuần 2 là xác định các component cần thiết, chuẩn hóa Props/API, quy
ước sử dụng và phạm vi trách nhiệm giữa component với từng màn hình.

Tài liệu này là bản đề xuất v0.1 để M06, M07, M04, M03, M09 và M10 cùng
rà soát. Các nội dung đang chờ xác nhận được ghi rõ là pending, không
được xem là quyết định đã phê duyệt.

## 2. Phạm vi phối hợp

### 2.1. Nhu cầu từ M06 -- Mobile UI Part A

M06 phụ trách các màn hình: - **SC-01 -- Trip Input:** nhập thông tin
chuyến đi. - **SC-02 -- Mock Generation:** trạng thái tạo lịch trình. -
**SC-06 -- Save/Reopen:** lưu và mở lại chuyến đi.

Các component M05 đề xuất hỗ trợ M06: `AppTextInput`,
`AppNumberStepper`, `AppDatePicker`, `AppChoiceGroup`, `AppChip`,
`AppLoading`, `AppToast`, `SavedTripCard` và `ActionButton`.

Một số yêu cầu giao diện được cung cấp: - SC-01 có các trường bắt buộc:
điểm đến/khu vực, ngày khởi hành, thời lượng, tổng số người và ngân
sách. - Thời lượng được nêu trong phạm vi 1--3 ngày. - Trạng thái lỗi
cần có viền lỗi và thông báo bằng chữ rõ ràng; không chỉ dựa vào màu
sắc. - Khi đang tải, các trường cần bị vô hiệu hóa và có chỉ báo
loading. - SC-02 sử dụng thông báo "Đang phân tích và tạo lịch
trình..."; khi lỗi có thao tác Retry. - SC-06 cần hiển thị danh sách
chuyến đi đã lưu và trạng thái danh sách rỗng/lỗi. Thông báo lỗi lưu
được đề xuất: "Lỗi lưu. Vui lòng thử lại".

Các quy tắc về giới hạn số người, ngân sách, lưu bản nháp, vị trí nút
lưu và hành vi offline vẫn cần PO/các vai trò liên quan xác nhận.

### 2.2. Nhu cầu từ M07 -- Mobile UI Part B

M07 phụ trách các màn hình liên quan đến lịch trình, chỉnh sửa và xác
nhận. M05 đề xuất: - `TimelineItem` để hiển thị từng hoạt động trong
timeline. - `DraftChangeItem` để hiển thị thay đổi bản nháp, trạng thái
cảnh báo hoặc xung đột. - `AppChip`, `ActionButton`, `AppToast` và
`AppLoading` khi phù hợp với Screen Contract.

Component chỉ hiển thị dữ liệu và phát callback. Việc áp dụng thay đổi,
xử lý xung đột, xác nhận lịch trình và quản lý trạng thái thuộc trách
nhiệm của màn hình/luồng nghiệp vụ.

## 3. Danh sách component đề xuất

Bản v0.1 đề xuất 11 component. Số lượng này cần được rà soát để phù hợp
mục tiêu khoảng 10 component của tuần 2.

  ------------------------------------------------------------------------
                           STT Component             Mục đích
  ---------------------------- --------------------- ---------------------
                             1 `ActionButton`        Nút hành động dùng
                                                     chung, có trạng thái
                                                     loading/disabled

                             2 `AppTextInput`        Trường nhập văn bản
                                                     hoặc số

                             3 `AppNumberStepper`    Tăng/giảm giá trị số
                                                     trong giới hạn

                             4 `AppDatePicker`       Chọn ngày

                             5 `AppChoiceGroup`      Chọn một phương án
                                                     trong nhóm

                             6 `AppChip`             Hiển thị/lựa chọn
                                                     nhãn hoặc sở thích

                             7 `AppLoading`          Hiển thị trạng thái
                                                     đang tải

                             8 `AppToast`            Thông báo ngắn
                                                     success/error/info

                             9 `TimelineItem`        Một mục hoạt động
                                                     trong lịch trình

                            10 `DraftChangeItem`     Một thay đổi trong
                                                     bản nháp

                            11 `SavedTripCard`       Thẻ chuyến đi đã lưu
  ------------------------------------------------------------------------

## 4. Props/API đề xuất

Các định nghĩa dưới đây là hợp đồng giao diện ở mức đề xuất. Kiểu dữ
liệu và tên Props có thể được điều chỉnh sau khi M06/M07/M09 review.

### 4.1. ActionButton

``` ts
type ActionButtonProps = {
  label: string;
  variant?: "primary" | "secondary" | "outline" | "danger";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  busy?: boolean;
  accessibilityLabel?: string;
  onPress: () => void;
};
```

Quy ước approved PO-2026-11-21-01: `busy` hiển thị spinner và chặn bấm lặp, kể cả khi disabled chưa bật. Props chuẩn: label/busy/disabled/variant/onPress/accessibilityLabel; variants giữ primary/secondary/outline/danger. `size` trong đề xuất cũ chưa phải prop baseline đã duyệt. Nguồn chính: [Component Contracts](docs/design/design-system.md#components); báo cáo không tạo interface song song. Component source chưa triển khai.

### 4.2. AppTextInput

``` ts
type AppTextInputProps = {
  label: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  helperText?: string;
  errorText?: string;
  keyboardType?: "default" | "numeric" | "decimal-pad" | "email-address";
  editable?: boolean;
  maxLength?: number;
  onChangeText: (value: string) => void;
  onBlur?: () => void;
};
```

Các trạng thái cần hỗ trợ: default, focused, filled, error và disabled.
Khi có lỗi, cần hiển thị nội dung lỗi rõ ràng.

### 4.3. AppNumberStepper

``` ts
type AppNumberStepperProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  disabled?: boolean;
  helperText?: string;
  errorText?: string;
  onChange: (value: number) => void;
};
```

Component cần ngăn thao tác vượt quá min/max. Giá trị giới hạn cụ thể
cho số người phải chờ PO xác nhận; thời lượng 1--3 ngày được nêu trong
tài liệu yêu cầu M06.

### 4.4. AppDatePicker

``` ts
type AppDatePickerProps = {
  label: string;
  value: string | null;
  placeholder?: string;
  required?: boolean;
  minimumDate?: string;
  maximumDate?: string;
  disabled?: boolean;
  errorText?: string;
  onChange: (date: string | null) => void;
};
```

Đề xuất định dạng ngày thống nhất `YYYY-MM-DD`. Quy tắc ngày tối
thiểu/tối đa và thư viện triển khai cần M03/M09 xác nhận.

### 4.5. AppChoiceGroup

``` ts
type ChoiceOption = {
  label: string;
  value: string;
  description?: string;
  disabled?: boolean;
};

type AppChoiceGroupProps = {
  label: string;
  options: ChoiceOption[];
  value: string | null;
  direction?: "vertical" | "horizontal";
  disabled?: boolean;
  errorText?: string;
  onChange: (value: string) => void;
};
```

Dùng cho trường hợp người dùng cần chọn một phương án, ví dụ lựa chọn cơ
sở ngân sách nếu Screen Contract yêu cầu.

### 4.6. AppChip

``` ts
type AppChipProps = {
  label: string;
  selected?: boolean;
  disabled?: boolean;
  onPress?: () => void;
};
```

Có thể dùng để hiển thị hoặc lựa chọn sở thích như ẩm thực, biển/đảo,
văn hóa. Trạng thái lựa chọn do màn hình cha quản lý.

### 4.7. AppLoading

``` ts
type AppLoadingProps = {
  visible: boolean;
  message?: string;
  size?: "small" | "large";
};
```

Component chỉ hiển thị trạng thái loading; không tự gọi API hoặc điều
khiển luồng nghiệp vụ.

### 4.8. AppToast

``` ts
type AppToastProps = {
  visible: boolean;
  message: string;
  variant?: "success" | "error" | "info";
  onDismiss: () => void;
};
```

Thời gian tự đóng và cơ chế xếp hàng nhiều toast cần được thống nhất
trong quá trình review.

### 4.9. TimelineItem

``` ts
type TimelineItemProps = {
  timeLabel: string;
  label: string;
  description?: string;
  locationLabel?: string;
  statusLabel?: string;
  isFirst?: boolean;
  isLast?: boolean;
  onPress?: () => void;
  onEdit?: () => void;
};
```

Dùng để hiển thị một hoạt động trong lịch trình. Dữ liệu và hành vi
chỉnh sửa do màn hình M07 quản lý.

### 4.10. DraftChangeItem

``` ts
type DraftChangeItemProps = {
  label: string;
  description?: string;
  changeType: "add" | "update" | "remove";
  status?: "pending" | "warning" | "conflict" | "unverified";
  reason?: string;
  onPress?: () => void;
  onRemove?: () => void;
};
```

`onRemove` chỉ gửi yêu cầu để màn hình cha xử lý việc xóa mục thay đổi;
component không tự thay đổi dữ liệu bản nháp.

### 4.11. SavedTripCard

``` ts
type SavedTripCardProps = {
  label: string;
  departureDate: string;
  durationDays: number;
  peopleCount?: number;
  budgetLabel?: string;
  onPress: () => void;
};
```

Dùng để hiển thị thông tin tóm tắt chuyến đi đã lưu và phát sự kiện khi
người dùng chọn mở chuyến đi.

## 5. Mapping component theo màn hình

  -----------------------------------------------------------------------
  Màn hình                            Component đề xuất
  ----------------------------------- -----------------------------------
  M06 -- SC-01 Trip Input             `AppTextInput`, `AppNumberStepper`,
                                      `AppDatePicker`, `AppChoiceGroup`,
                                      `AppChip`, `ActionButton`

  M06 -- SC-02 Mock Generation        `AppLoading`, `ActionButton`
                                      (Retry), `AppToast`

  M06 -- SC-06 Save/Reopen            `SavedTripCard`, `ActionButton`,
                                      `AppToast`

  M07 -- SC-03                        `TimelineItem`, `ActionButton`,
                                      `AppLoading` nếu cần

  M07 -- SC-04                        `TimelineItem`, `DraftChangeItem`,
                                      `AppChip`, `AppToast`

  M07 -- SC-05                        `DraftChangeItem`, `ActionButton`,
                                      `AppLoading` nếu cần, `AppToast`
  -----------------------------------------------------------------------

Mapping cuối cùng cần đối chiếu Screen Contract của M03 và M07.

## 6. Phân định trách nhiệm và quyền sở hữu state

  -----------------------------------------------------------------------
  Nội dung                            Chủ sở hữu đề xuất
  ----------------------------------- -----------------------------------
  Giá trị form, validation và trạng   M06/screen
  thái loading của SC-01              

  Luồng tạo lịch trình và Retry của   M06/screen
  SC-02                               

  Lưu/mở lại chuyến đi của SC-06      M06 và phần kỹ thuật liên quan

  Timeline hiện tại và trạng thái     M07/screen
  chỉnh sửa                           

  Danh sách thay đổi bản nháp và      M07/screen
  trạng thái review                   

  Hiển thị giao diện, nhận Props và   UI Component M05
  phát callback                       
  -----------------------------------------------------------------------

Các component không tự thực hiện API, storage, navigation, auto-save, áp
dụng thay đổi bản nháp, sắp xếp dữ liệu hoặc giải quyết xung đột.

## 7. Quy ước kỹ thuật và thiết kế

-   Tên component dùng `PascalCase`.
-   Tên Props dùng `camelCase` và hậu tố `Props`.
-   Callback dùng tiền tố `on`, ví dụ `onPress`, `onChange`,
    `onDismiss`.
-   Input ưu tiên controlled component: giá trị do màn hình cha truyền
    xuống, thay đổi được gửi qua callback.
-   Tên Props loading đề xuất thống nhất là `loading`.
-   Component sử dụng Design Tokens từ M04; không hard-code mã HEX.
-   Các token cần có gồm màu primary, màu chữ, `color-border-default`,
    `color-border-error`, màu nền, typography, spacing, radius và chiều
    cao component.
-   Thông báo lỗi cần có nội dung bằng chữ, không chỉ biểu đạt bằng màu
    sắc.

## 8. Các quyết định đang chờ xác nhận

  --------------------------------------------------------------------------------
  Mã                      Nội dung cần xác nhận            Vai trò liên quan
  ----------------------- -------------------------------- -----------------------
  C-01                    Chuẩn hóa tên Props loading      M05, M06, M07
                          (`loading`/`busy`/`isLoading`)   

  C-02                    Quy tắc ngày hợp lệ và giới hạn  M03, PO
                          ngày                             

  C-03                    Giới hạn số người trong chuyến   PO
                          đi                               

  C-04                    Đơn vị, phạm vi và giới hạn ngân PO, M06
                          sách                             

  C-05                    Quy tắc lưu/mở lại, lưu bản nháp PO, M06, M09
                          và offline                       

  C-06                    Vị trí nút lưu trên giao diện    M03, M06, M07

  C-07                    Chính sách xử lý xung đột thay   PO, M03, M07
                          đổi lịch trình                   

  C-08                    Điều kiện xác nhận/áp dụng thay  PO, M07
                          đổi bản nháp                     

  C-09                    Design Tokens chính thức         M04

  C-10                    Thư viện DatePicker và cấu hình  M09
                          kỹ thuật                         
  --------------------------------------------------------------------------------

Các nội dung trong bảng là câu hỏi mở, không phải quyết định đã được phê
duyệt.

## 9. Kế hoạch kiểm thử component

Các test case dưới đây mới là kế hoạch; chưa được thực thi.

  --------------------------------------------------------------------------
  Mã                Component            Nội dung kiểm thử Trạng thái
  ----------------- -------------------- ----------------- -----------------
  CT-01             `ActionButton`       Variant, size,    NOT RUN
                                         disabled, loading 
                                         và callback       

  CT-02             `AppTextInput`       Nhập liệu,        NOT RUN
                                         required, error,  
                                         editable và       
                                         keyboard type     

  CT-03             `AppNumberStepper`   Tăng/giảm,        NOT RUN
                                         min/max, step và  
                                         disabled          

  CT-04             `AppDatePicker`      Chọn/xóa ngày,    NOT RUN
                                         định dạng và giới 
                                         hạn ngày          

  CT-05             `AppChoiceGroup`     Chọn option,      NOT RUN
                                         disabled và       
                                         callback          

  CT-06             `AppChip`            Selected,         NOT RUN
                                         disabled và       
                                         onPress           

  CT-07             `AppLoading`         Hiển thị/ẩn,      NOT RUN
                                         message và size   

  CT-08             `AppToast`           Variant, message  NOT RUN
                                         và dismiss        

  CT-09             `TimelineItem`       Hiển thị nội      NOT RUN
                                         dung, trạng thái  
                                         và callback       

  CT-10             `DraftChangeItem`    Loại thay đổi,    NOT RUN
                                         trạng thái và     
                                         callback          

  CT-11             `SavedTripCard`      Thông tin chuyến  NOT RUN
                                         đi và onPress     
  --------------------------------------------------------------------------

## 10. Trạng thái deliverables

  Hạng mục                          Trạng thái
  --------------------------------- ---------------------------
  Phân tích nhu cầu M06/M07         Đã chuẩn bị bản phân tích
  Danh sách component               Đã đề xuất
  Props/API contracts               Đã soạn bản nháp
  Mapping component theo màn hình   Đã soạn bản nháp
  Phân định state ownership         Đã đề xuất
  Design Tokens từ M04              Chờ xác nhận/tích hợp
  Review từ M06/M07/M09             Chưa hoàn tất
  Source code component             Chưa triển khai
  Test component                    Chưa chạy

## 11. Kế hoạch tiếp theo

1.  Gửi danh sách component và Props cho M06/M07 để rà soát mức độ đáp
    ứng Screen Contract.
2.  Làm việc với M04 để ánh xạ đầy đủ Design Tokens, đặc biệt là token
    lỗi `color-border-error`.
3.  Đối chiếu M03 để xác nhận hành vi, trạng thái và vị trí component
    trên từng màn hình.
4.  Nhờ M09 đánh giá tính khả thi kỹ thuật, thư viện DatePicker và cấu
    trúc thư mục.
5.  Phối hợp M10 để rà soát accessibility và chuẩn bị kiểm thử.
6.  Chốt số lượng component, xử lý các quyết định đang chờ và chỉ triển
    khai source code sau khi được duyệt phạm vi.

## 12. Kết luận

Trong tuần 2, M05 đã chuẩn bị bản phân tích nhu cầu, đề xuất danh sách
11 UI Components, xây dựng Props/API contracts ở mức v0.1, mapping
component theo các màn hình M06/M07 và xác định ranh giới trách nhiệm
giữa component với màn hình.

Đây là tài liệu thiết kế đề xuất, chưa phải bản triển khai hoàn chỉnh.
Source code chưa được tạo, test chưa chạy và các quyết định liên quan
đến PO, M03, M04, M06, M07, M09 vẫn cần được xác nhận trước khi chuyển
sang triển khai.


Ghi nhận 21/11/2026: ActionButton baseline approved; trạng thái các component/visual khác không đổi. Kết quả runtime/a11y cũ không được nâng thành PASS từ việc cập nhật contract.
