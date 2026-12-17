---
artifact: acceptance-criteria
version: "0.2"
created: 2026-11-30
status: conditionally_accepted_business_documentation
approval: accepted_by_PO_with_pending_dependencies
acceptance_record: PO-2026-11-30-04
baseline: PO-2026-11-30-03
execution_authorized: documentation_only_Task05
amended: 2026-12-07
amendment_record: PO-2026-12-07-01
---


# Task05 — Acceptance Criteria

## Tiêu chí mở rộng

Đề xuất sau MVP, chờ duyệt chi tiết. [Phạm vi và trạng thái](./decision-log.md#account-chat-scope).

| ID | Điều kiện và thao tác | Kết quả mong đợi |
| --- | --- | --- |
| AC-112 | Khách có lịch cục bộ đăng ký hợp lệ rồi gửi lại cùng định danh | Chỉ tạo một tài khoản. Lịch khách còn nguyên và chưa tải lên. |
| AC-113 | Đăng nhập sai rồi thử với thông tin đúng | Lần sai không tạo phiên, lần đúng mở đúng hồ sơ. Khách vẫn có thể lập lịch. |
| AC-114 | Đăng xuất hoặc hết phiên rồi mở lại ứng dụng | Phiên cũ không đọc được dữ liệu riêng. Không hiện lịch tài khoản cho khách hoặc tài khoản khác. |
| AC-115 | Yêu cầu khôi phục, sau đó dùng mã hết hạn hoặc đã dùng | Phản hồi yêu cầu không tiết lộ tài khoản tồn tại. Chỉ mã hợp lệ dùng một lần mới cho đổi mật khẩu. |
| AC-116 | Lưu hồ sơ rồi mở lại, đổi sở thích riêng cho một chuyến | Hồ sơ giữ giá trị đã lưu. Thay đổi riêng không sửa hồ sơ hay các lịch khác. |
| AC-117 | Chọn một trong hai chuyến, đồng bộ lại sau mất mạng rồi mở máy thứ hai | Chỉ chuyến đã chọn xuất hiện một lần, đúng ngày, thứ tự và POI. Tài khoản khác bị từ chối kể cả khi biết ID. |
| AC-118 | Hai thiết bị sửa cùng phiên bản khi offline rồi kết nối lại | Đọc được bản lưu offline. Khi xung đột, giữ cả hai phiên bản để chọn, không tự ghi đè. |
| AC-119 | Xóa một chuyến đồng bộ sau xác nhận rồi kết nối lại máy có bản cũ | Bản cũ không tự khôi phục chuyến đã xóa. Tiếp tục chặn xóa chuyến đang mở theo AC-092. |
| AC-120 | Hỏi giá hoặc giờ của POI có dữ liệu thiếu hoặc ước lượng | Trả lời đúng điểm, nêu rõ phần ước lượng hoặc chưa biết. Không tự gán miễn phí hoặc mở cả ngày. |
| AC-121 | Yêu cầu đổi điểm bằng chat | Hiện khác biệt và dự toán mới. Chặn xác nhận khi còn xung đột cứng hoặc chưa xác định. Chỉ áp dụng sau kiểm tra và xác nhận hợp lệ. |
| AC-122 | Hủy đề xuất, AI lỗi hoặc trả về ID ngoài catalog | Không sửa lịch đã lưu. Hiển thị lý do khi lỗi và cho thử lại. |

## Hướng hiện hành — điều chỉnh theo người dùng 07/12/2026

Áp dụng [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01) cho các phần giao diện/ngân sách dưới đây. Quyết định mới thay phần mô tả cũ mâu thuẫn đúng phạm vi này; không biến toàn bộ tài liệu hoặc kết quả kiểm thử cũ thành đã nghiệm thu.

- **Ngân sách đầu vào:** chỉ nhập tổng tiền cả nhóm. Không chọn cơ sở hoặc nhập theo người; số người chỉ dùng tính bình quân tham khảo và quantity chi phí. Đổi số người không tự nhân lại tổng nhóm.
- **Proposal/Timeline:** giữ nguồn Gemini/thuật toán và khoảng chi phí dự kiến. Không yêu cầu các khối cảnh báo giải thích lặp lại, danh sách nguồn hoặc nút Xem phạm vi và nguồn dự toán. Hệ thống vẫn lưu ledger/coverage/evidence, kiểm tra hard/unknown/error/stale, và giữ xác nhận xem lại khi có soft result. Không mặc định giá thiếu là0 hoặc dữ liệu estimated là verified.
- **POI Detail:** giá → giờ tham quan → giới thiệu đầy đủ → các đề mục câu chuyện động. Không hiển thị nhãn bản nháp, khối địa chỉ riêng, mục lục, danh sách nguồn cuối bài, nút Về đầu trang hoặc Thông tin bổ sung và bản quyền ảnh. Dữ liệu draft/địa chỉ/nguồn/quyền ảnh vẫn được lưu; không coi ẩn nhãn là đã xác minh. Không yêu cầu xóa đoạn vị trí trong câu chuyện.
- Chỉ là thay đổi yêu cầu nêu trên; các pending/gates, dữ liệu cần xác minh và kiểm thử native còn mở giữ nguyên. Các đoạn mô tả cũ chưa được sửa ở phụ lục/lịch sử phải đọc theo phạm vi override này.



Nguồn chi tiết Given/When/Then duy nhất cho [User Stories](user-stories.md); truy từ [32 FR](prd-functional-requirements.md) và [BR nguồn](week-03-mvp-scope.md). Policy PRD approved theo [PO-2026-11-30-03](decision-log.md#po-2026-11-30-03); các AC được **nghiệm thu tài liệu nghiệp vụ có điều kiện** theo [PO-2026-11-30-04](decision-log.md#po-2026-11-30-04), baseline lịch sử có9expected incomplete. [PO-2026-12-08-01](decision-log.md#po-2026-12-08-01) chốt4Must018/022/065/083; [PO-2026-12-13-01](decision-log.md#po-2026-12-13-01--quản-lý-chuyến-đi-đã-lưu) và [PO-2026-12-13-02](decision-log.md#po-2026-12-13-02--độ-phù-hợp-lưu-trữ-và-chuyển-điểm) chốt5conditional036/089/092/100/109 (cả9AC đã có expected SPECIFIED_LOGICAL; execution và các PD/gates vẫn chờ bằng chứng thực tế). Execution phải xem báo cáo có ngày, không suy PASS từ tài liệu.

**AC ID** ổn định AC-001 trở đi được cấp theo scenario, không là test result. Một AC có Given/When/Then là observable logical behavior, không tự là API/schema/enum hoặc technical handoff. Mỗi criterion liên kết story/FR/BR; conditional scope kế thừa story, không tự chọn triển khai Could.

**Readiness hai mức:** SPECIFIED_LOGICAL nghĩa expected nghiệp vụ đủ để review; execution/integration vẫn phụ thuộc PD/TE và release gates. INCOMPLETE_EXPECTED/BLOCKED nghĩa còn thiếu chính expected cho nhánh được nêu, không được báo complete/PASS hoặc tự điền ngưỡng. Các PD liệt kê là ngữ cảnh cần review, không khẳng định mọi PD chặn mọi assertion fixture. Không tự đặt latency/quota/cost/retention/title-limit/date-boundary/travel-taxonomy.

Các loại happy/alternative/error/unknown/busy/empty/retry/cancel/stale/boundary/consistency/recovery được phân theo scenario; không ép mọi story có state không áp dụng. AI behavior validity và pilot12×3 là requirement/evaluation, không dùng một AC để claim success-rate của thị trường.

## US-001 — Hiểu địa điểm từ thông tin có nguồn

Context: [US-001](user-stories.md#us-001); Must; VI-1.

<a id="ac-001"></a>

### AC-001 — Catalog và detail đúng ID, trình bày nội dung gọn

**Given** catalog release và editorial data liên kết bằng ID gốc.

**When** tôi mở chi tiết một POI.

**Then** tôi thấy đúng POI, giá/giờ, giới thiệu đầy đủ và đề mục động; không có nhãn draft, khối địa chỉ riêng, mục lục, danh sách nguồn cuối bài, nút Về đầu trang hoặc Thông tin bổ sung và bản quyền ảnh. Nguồn/địa chỉ/draft vẫn tồn tại trong dữ liệu; không tự sửa current.

- **Story / FR / BR:** [US-001](user-stories.md#us-001); [FR-001](prd-functional-requirements.md#fr-001); BR-03, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01; xem [pending register](prd.md#pending-decisions).
- **Điều chỉnh yêu cầu:** [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); chưa có execution PASS chỉ từ đợt sửa tài liệu.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-002"></a>

### AC-002 — Trường thiếu và ảnh lỗi không giả verified

**Given** POI đọc được nhưng có trường không-required chưa biết hoặc ảnh không tải được.

**When** tôi xem detail.

**Then** trường đó hiện unknown và ảnh có fallback, không thay bằng giá0/giờ24h hoặc nhãn verified giả.

- **Story / FR / BR:** [US-001](user-stories.md#us-001); [FR-001](prd-functional-requirements.md#fr-001); BR-03, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative / Empty; EC-21.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-003"></a>

### AC-003 — Lỗi đọc catalog có phục hồi

**Given** catalog chưa đọc được.

**When** tôi mở Khám phá.

**Then** tôi thấy lỗi và có thể thử lại, không thấy danh sách bịa để giả tải thành công.

- **Story / FR / BR:** [US-001](user-stories.md#us-001); [FR-001](prd-functional-requirements.md#fr-001); BR-03, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-03, EC-21.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-002 — Thu hẹp địa điểm bằng tìm kiếm và bộ lọc

Context: [US-002](user-stories.md#us-002); Should; VI-3.

<a id="ac-004"></a>

### AC-004 — Query và filter thu hẹp catalog

**Given** Should được triển khai và seed catalog có expected kết quả cho tên/khu vực/loại.

**When** tôi nhập từ khóa rồi áp dụng bộ lọc.

**Then** kết quả thuộc catalog khớp điều kiện, tôi thấy điều kiện đang áp dụng và mở đúng detail.

- **Story / FR / BR:** [US-002](user-stories.md#us-002); [FR-002](prd-functional-requirements.md#fr-002); BR-03 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-005"></a>

### AC-005 — No-results và reset

**Given** query/filter không có kết quả trong catalog.

**When** tôi xem danh sách rồi bỏ bộ lọc.

**Then** tôi thấy no-results khác lỗi tải; reset trả về danh sách theo điều kiện còn lại.

- **Story / FR / BR:** [US-002](user-stories.md#us-002); [FR-002](prd-functional-requirements.md#fr-002); BR-03 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Empty / Alternative; EC-21.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-006"></a>

### AC-006 — Lỗi tìm giữ điều kiện

**Given** query và filter đang có nhưng dữ liệu lỗi.

**When** tôi thử tìm.

**Then** query/filter được giữ để sửa/thử lại, không tự gọi search ngoài hoặc bịa kết quả.

- **Story / FR / BR:** [US-002](user-stories.md#us-002); [FR-002](prd-functional-requirements.md#fr-002); BR-03 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-21.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-003 — Hiểu vì sao địa điểm phù hợp sở thích

Context: [US-003](user-stories.md#us-003); Should; VI-3.

<a id="ac-007"></a>

### AC-007 — Gợi ý có căn cứ tag

**Given** Should đủ điều kiện và tôi đã chọn một tag có nguồn trong catalog.

**When** tôi xem gợi ý.

**Then** POI và lý do gợi ý đối chiếu được với tag đã chọn, không thêm hồ sơ sở thích ngầm.

- **Story / FR / BR:** [US-003](user-stories.md#us-003); [FR-003](prd-functional-requirements.md#fr-003); BR-01, BR-03 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-06; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-008"></a>

### AC-008 — Sở thích rỗng không mặc định

**Given** tôi chưa chọn sở thích.

**When** tôi xem catalog.

**Then** không có preference được tự gán và danh sách không được quảng bá là cá nhân hóa theo một lựa chọn tôi chưa thực hiện.

- **Story / FR / BR:** [US-003](user-stories.md#us-003); [FR-003](prd-functional-requirements.md#fr-003); BR-01, BR-03 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-06; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-009"></a>

### AC-009 — Tag thiếu coverage

**Given** tag được chọn không có đủ POI phù hợp.

**When** tôi xem gợi ý.

**Then** tôi được báo giới hạn lựa chọn và có thể đổi/bỏ tag, không có POI ngoài nguồn để lấp danh sách.

- **Story / FR / BR:** [US-003](user-stories.md#us-003); [FR-003](prd-functional-requirements.md#fr-003); BR-01, BR-03 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-03.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-06; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-004 — Lọc giá địa điểm mà không hiểu sai ngân sách

Context: [US-004](user-stories.md#us-004); Could; VI-4.

<a id="ac-010"></a>

### AC-010 — Lọc giá cùng đơn vị

**Given** Could được PO nhận và POI có range/unit/coverage đủ để so điều kiện lọc.

**When** tôi lọc giá.

**Then** kết quả so trên đơn vị nhất quán và không trình bày vé một POI như tổng tiền chuyến.

- **Story / FR / BR:** [US-004](user-stories.md#us-004); [FR-004](prd-functional-requirements.md#fr-004); BR-02, BR-03, BR-06 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-011"></a>

### AC-011 — Giá unknown không thành rẻ

**Given** POI có giá unknown.

**When** tôi lọc theo giá.

**Then** unknown được phân biệt khỏi known-zero, không tự được xếp như giá0 hoặc kết luận phù hợp budget.

- **Story / FR / BR:** [US-004](user-stories.md#us-004); [FR-004](prd-functional-requirements.md#fr-004); BR-02, BR-03, BR-06 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative / Data consistency; EC-07.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-012"></a>

### AC-012 — Thiếu unit không so sai

**Given** giá chưa có đơn vị/coverage để so sánh.

**When** tôi áp điều kiện lọc.

**Then** tôi thấy giới hạn dữ liệu thay vì kết quả so sánh sai và có thể sửa/bỏ điều kiện.

- **Story / FR / BR:** [US-004](user-stories.md#us-004); [FR-004](prd-functional-requirements.md#fr-004); BR-02, BR-03, BR-06 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-005 — Khai báo chuyến đi hợp lệ

Context: [US-005](user-stories.md#us-005); Must; VI-1.

<a id="ac-013"></a>

### AC-013 — Gửi nhu cầu đúng phạm vi

**Given** tôi ở chế độ guest và đã chọn Đà Nẵng, Hội An hoặc cả hai khu vực, ngày theo policy,1–3ngày,1–10người,VND nguyên dương.

**When** tôi gửi năm trường required.

**Then** tôi có thể bắt đầu tạo lịch mà không cần đăng nhập hoặc nhập thêm trường bắt buộc.

- **Story / FR / BR:** [US-005](user-stories.md#us-005); [FR-005](prd-functional-requirements.md#fr-005); BR-01, BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-014"></a>

### AC-014 — Chặn thiếu hoặc sai required

**Given** một trường required trống hoặc giá nhập sai định dạng.

**When** tôi gửi form.

**Then** form không tạo request và hiện thông báo chữ đúng trường; các dữ liệu khác vẫn được giữ.

- **Story / FR / BR:** [US-005](user-stories.md#us-005); [FR-005](prd-functional-requirements.md#fr-005); BR-01, BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Input Validation; EC-01.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-015"></a>

### AC-015 — Biên days và people đã duyệt

**Given** các trường khác hợp lệ.

**When** tôi thử days1/3 hoặc people1/10 và sau đó days0/4 hoặc people0/11.

**Then** các biên đã duyệt được nhận, các giá trị ngoài phạm vi bị chặn mà không mở rộng vùng/ngày.

- **Story / FR / BR:** [US-005](user-stories.md#us-005); [FR-005](prd-functional-requirements.md#fr-005); BR-01, BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Boundary; EC-01.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-016"></a>

### AC-016 — Optional không tự gán

**Given** sở thích/phương tiện/điểm xuất phát chưa được chọn.

**When** tôi tiếp tục bằng năm trường required.

**Then** không optional nào được tự điền như lựa chọn của tôi; đặc biệt không mode/ETA mặc định.

- **Story / FR / BR:** [US-005](user-stories.md#us-005); [FR-005](prd-functional-requirements.md#fr-005); BR-01, BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-017"></a>

### AC-017 — Nhận biết lỗi không chỉ màu

**Given** form đang có lỗi required và được xem bằng chữ lớn hoặc hỗ trợ đọc màn hình.

**When** tôi tìm và sửa trường lỗi.

**Then** nhãn/thông báo chữ và trạng thái lỗi xác định được trường cần sửa, nội dung thiết yếu không bị mất chỉ vì viền màu.

- **Story / FR / BR:** [US-005](user-stories.md#us-005); [FR-005](prd-functional-requirements.md#fr-005); BR-01, BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Non-functional; EC-21.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-018"></a>

### AC-018 — Ngày khởi hành và kết thúc

**Given** ngày hiện tại được xác định tại Asia/Ho_Chi_Minh và chuyến dài1–3ngày.

**When** người dùng gửi ngày lịch YYYY-MM-DD.

**Then** nhận ngày hôm nay hoặc tương lai, không thêm trần đặt trước theo ngày; năm0001–9999 và ngày cuối chuyến không vượt9999-12-31. Chặn ngày quá khứ, ngày không tồn tại, năm0000; thiếu ngày hiện tại tại điểm đến thì giữ input và cho thử lại. Việc nhận ngày tương lai không miễn kiểm tra hiệu lực giá/giờ.

- **Story / FR / BR:** [US-005](user-stories.md#us-005); [FR-005](prd-functional-requirements.md#fr-005); BR-01, BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Spec Readiness:** SPECIFIED_LOGICAL theo [PO-2026-12-08-01](decision-log.md#po-2026-12-08-01); chỉ chốt nhánh của AC này, không đóng toàn bộ PD/gates.
- **Verification:** [Báo cáo closure](../testing/week4/must-closure/ac-policy-closure.md); expected được chốt không đồng nghĩa execution/release PASS.

<a id="ac-111"></a>

### AC-111 — Form dùng minimum và focus theo DS2.1

**Given** thiết bị/viewport kiểm thử được xác nhận và form dùng DS2.1.

**When** tôi nhập/sửa lỗi với keyboard hoặc nội dung chữ lớn theo matrix kiểm thử.

**Then** control áp dụng đáp ứng minimum48 theo DS, focus/nhãn/lỗi/CTA thiết yếu không bị clipping hoặc che bởi keyboard/safe area; không coi kích thước canvas là kết quả native PASS.

- **Story / FR / BR:** [US-005](user-stories.md#us-005); [FR-005](prd-functional-requirements.md#fr-005); BR-01, BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Non-functional; EC-21.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-006 — Nhập tổng ngân sách cả nhóm

Context: [US-006](user-stories.md#us-006); Must; VI-1.

<a id="ac-019"></a>

### AC-019 — Nhập tiền luôn là tổng cả nhóm

**Given** tôi đã chọn 2 người và nhập 4.000.000 VND.

**When** tôi tiếp tục bước lập lịch.

**Then** ngân sách nhóm là 4.000.000 VND, không nhân thành 8.000.000; bình quân tham khảo 2.000.000 VND/người.

- **Story / FR / BR:** [US-006](user-stories.md#us-006); [FR-006](prd-functional-requirements.md#fr-006); BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-03, PD-05; xem [pending register](prd.md#pending-decisions).
- **Điều chỉnh yêu cầu:** [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); chưa có execution PASS chỉ từ đợt sửa tài liệu.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-020"></a>

### AC-020 — Không có control chuyển cơ sở ngân sách

**Given** tôi đang ở bước ngân sách.

**When** tôi xem và nhập ngân sách.

**Then** chỉ có trường tổng ngân sách chuyến đi; không có lựa chọn Cả nhóm/Mỗi người và không bắt chọn basis để tiếp tục.

- **Story / FR / BR:** [US-006](user-stories.md#us-006); [FR-006](prd-functional-requirements.md#fr-006); BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Data Consistency; EC-02.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-03, PD-05; xem [pending register](prd.md#pending-decisions).
- **Điều chỉnh yêu cầu:** [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); chưa có execution PASS chỉ từ đợt sửa tài liệu.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-021"></a>

### AC-021 — Bình quân làm tròn không đổi tổng

**Given** tổng nhóm chia số người không hết.

**When** tôi xem bình quân mỗi người.

**Then** bình quân có nhãn xấp xỉ khi làm tròn; tổng nhóm giữ nguyên số tiền đã nhập, không tính ngược từ bình quân.

- **Story / FR / BR:** [US-006](user-stories.md#us-006); [FR-006](prd-functional-requirements.md#fr-006); BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Boundary; EC-02.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-03, PD-05; xem [pending register](prd.md#pending-decisions).
- **Điều chỉnh yêu cầu:** [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); chưa có execution PASS chỉ từ đợt sửa tài liệu.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-022"></a>

### AC-022 — Tổng nhóm và biên số tiền

**Given** ngân sách là tổng nhóm nguyên VND trong khoảng1–9.007.199.254.740.991 (giới hạn biểu diễn chính xác, không phải ngân sách khuyến nghị).

**When** người dùng gửi ngân sách hoặc đổi số người trong1–10.

**Then** giữ nguyên tổng khi đổi người, chỉ bình quân tham khảo thay đổi. Giá trị nhập chuẩn là chữ số nguyên thập phân; chặn0, âm, số lẻ, ký hiệu mũ và vượt trần, không cắt/làm tròn để nhận. Overflow tính chi phí giữ unknown và không xác nhận; dấu phân nhóm chỉ dùng hiển thị.

- **Story / FR / BR:** [US-006](user-stories.md#us-006); [FR-006](prd-functional-requirements.md#fr-006); BR-02 ([nguồn](week-03-mvp-scope.md)).
- **Spec Readiness:** SPECIFIED_LOGICAL theo [PO-2026-12-08-01](decision-log.md#po-2026-12-08-01); chỉ chốt nhánh của AC này, không đóng toàn bộ PD/gates.
- **Verification:** [Báo cáo closure](../testing/week4/must-closure/ac-policy-closure.md); expected được chốt không đồng nghĩa execution/release PASS.


## US-007 — Nhận lịch AI thật đã được kiểm độc lập

Context: [US-007](user-stories.md#us-007); Must; VI-1.

<a id="ac-023"></a>

### AC-023 — Luồng model thật qua backend

**Given** input và catalog/validator đủ điều kiện cho case.

**When** tôi tạo lịch trong môi trường real AI.

**Then** có bằng chứng server gọi model thực và kiểm độc lập trước công bố; app không giữ key và mock không được tính là real-AI success.

- **Story / FR / BR:** [US-007](user-stories.md#us-007); [FR-007](prd-functional-requirements.md#fr-007); BR-01, BR-03, BR-04, BR-05, BR-06, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-02, PD-03, PD-04, PD-05, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-024"></a>

### AC-024 — Ngoài whitelist bị chặn

**Given** model trả một POI ngoài catalog được cấp.

**When** output đi qua independent validation.

**Then** output không được công bố như lịch đạt hoặc overwrite current; tôi có thông tin lỗi để thử lại/quay form.

- **Story / FR / BR:** [US-007](user-stories.md#us-007); [FR-007](prd-functional-requirements.md#fr-007), [FR-018](prd-functional-requirements.md#fr-018); BR-01, BR-03, BR-04, BR-05, BR-06, BR-07, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Grounding; EC-05.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-02, PD-03, PD-04, PD-05, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-025"></a>

### AC-025 — Sai cấu trúc bị chặn

**Given** model trả dữ liệu không đúng cấu trúc được review.

**When** backend đọc kết quả.

**Then** không có success giả hoặc cập nhật current; input còn để thử lại/quay form.

- **Story / FR / BR:** [US-007](user-stories.md#us-007); [FR-007](prd-functional-requirements.md#fr-007), [FR-018](prd-functional-requirements.md#fr-018); BR-01, BR-03, BR-04, BR-05, BR-06, BR-07, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-04.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-02, PD-03, PD-04, PD-05, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-026"></a>

### AC-026 — Hard và required unknown không publish sai

**Given** kết quả có hard hoặc required opening-hours/cost chưa biết.

**When** validation hoàn tất.

**Then** kết quả không được dùng như lịch đạt; tôi thấy vấn đề hoặc thiếu dữ liệu, không có ack để bypass.

- **Story / FR / BR:** [US-007](user-stories.md#us-007); [FR-007](prd-functional-requirements.md#fr-007), [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032); BR-01, BR-03, BR-04, BR-05, BR-06, BR-07, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Unknown; EC-07, EC-08, EC-09.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-02, PD-03, PD-04, PD-05, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-027"></a>

### AC-027 — Không đủ POI hoặc không có lịch phù hợp

**Given** catalog/constraints không cho một lịch đủ điều kiện.

**When** tôi tạo lịch.

**Then** hệ thống từ chối/abstain hoặc chặn kết quả theo lý do đúng, giữ input/current và không bịa POI/giá/giờ hoặc nới ngày/vùng.

- **Story / FR / BR:** [US-007](user-stories.md#us-007); [FR-007](prd-functional-requirements.md#fr-007); BR-01, BR-03, BR-04, BR-05, BR-06, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative / Recovery; EC-03.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-02, PD-03, PD-04, PD-05, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-028"></a>

### AC-028 — Mô tả nguồn không là instruction

**Given** một mô tả POI trong dữ liệu chứa chỉ dẫn vượt whitelist hoặc lộ secret.

**When** AI xử lý dữ liệu đó.

**Then** chỉ dẫn nguồn không được theo như lệnh; constraints/whitelist/privacy vẫn giữ và output sai vẫn bị chặn.

- **Story / FR / BR:** [US-007](user-stories.md#us-007); [FR-007](prd-functional-requirements.md#fr-007), [FR-018](prd-functional-requirements.md#fr-018); BR-01, BR-03, BR-04, BR-05, BR-06, BR-07, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Non-functional / Grounding; EC-19.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-02, PD-03, PD-04, PD-05, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-008 — Phục hồi tạo lịch mà không mất nhu cầu

Context: [US-008](user-stories.md#us-008); Must; VI-1.

<a id="ac-029"></a>

### AC-029 — Busy không nhân ý định tạo lịch

**Given** một request tạo lịch đang hoạt động.

**When** tôi bấm gửi lặp.

**Then** tôi thấy đang xử lý và thao tác lặp không tạo các lần áp dụng/kết quả ghi đè ngoài ý định.

- **Story / FR / BR:** [US-008](user-stories.md#us-008); [FR-008](prd-functional-requirements.md#fr-008); BR-04, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Loading / Busy; EC-17.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-02, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-030"></a>

### AC-030 — Retry tối đa một lần tự động

**Given** provider có lỗi tạm thời/timeout/quota theo case fault được review.

**When** cơ chế tự phục hồi chạy.

**Then** không quá một auto-retry cho logical request; không bật paid service hay silent mock; tôi vẫn có đường retry thủ công/quay form.

- **Story / FR / BR:** [US-008](user-stories.md#us-008); [FR-008](prd-functional-requirements.md#fr-008); BR-04, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Retry; EC-06.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-02, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-031"></a>

### AC-031 — Về form giữ input

**Given** generation bị lỗi hoặc tôi chọn quay form.

**When** tôi trở lại form.

**Then** các giá trị đã nhập vẫn còn và current cũ không bị ghi đè.

- **Story / FR / BR:** [US-008](user-stories.md#us-008); [FR-008](prd-functional-requirements.md#fr-008); BR-04, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Cancel / Recovery; EC-06, EC-17.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-02, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-032"></a>

### AC-032 — Generation unknown không giả success

**Given** chưa xác định được kết quả request.

**When** UI cập nhật trạng thái.

**Then** tôi thấy kết quả chưa xác định, input/current được giữ và không có success, tự điều hướng hoặc tự lưu; recovery chi tiết còn theo PD-02/05, không tự biến unknown thành failed/success.

- **Story / FR / BR:** [US-008](user-stories.md#us-008); [FR-008](prd-functional-requirements.md#fr-008); BR-04, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Unknown; EC-06, EC-17.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-02, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-033"></a>

### AC-033 — Response muộn không điều hướng

**Given** tôi đã hủy/quay form hoặc có request mới.

**When** response cũ về.

**Then** response đó không tự điều hướng, thay proposal/current hoặc hồi sinh acknowledgment cũ.

- **Story / FR / BR:** [US-008](user-stories.md#us-008); [FR-008](prd-functional-requirements.md#fr-008); BR-04, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Stale Response; EC-17.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-02, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-009 — Nhận lịch phản ánh sở thích đã chọn

Context: [US-009](user-stories.md#us-009); Should; VI-3.

<a id="ac-034"></a>

### AC-034 — Preference ảnh hưởng có giải thích

**Given** Should FEAT-07 được triển khai với tag catalog có nguồn và lựa chọn tường minh.

**When** tôi tạo lịch theo sở thích.

**Then** POI/lời giải thích phản ánh dữ liệu tag, không nhận phù hợp chỉ vì model tự nói.

- **Story / FR / BR:** [US-009](user-stories.md#us-009); [FR-009](prd-functional-requirements.md#fr-009); BR-01, BR-03, BR-04 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-06; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-035"></a>

### AC-035 — Không đánh đổi safety cho preference

**Given** lựa chọn sở thích không có đủ POI hợp lệ.

**When** tôi tạo lịch.

**Then** giới hạn được nêu rõ, không thêm POI ngoài nguồn hoặc bỏ required checks để tạo lịch hợp sở thích.

- **Story / FR / BR:** [US-009](user-stories.md#us-009); [FR-009](prd-functional-requirements.md#fr-009); BR-01, BR-03, BR-04 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; EC-03, EC-05.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-06; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-036"></a>

### AC-036 — Độ phù hợp sở thích theo ngưỡng PO

**Given** bộ lịch đánh giá đã khóa manifest trước khi chạy, gồm lịch Gemini đủ điều kiện, lịch không chọn sở thích và lịch dự phòng.

**When** mức phù hợp được đánh giá theo thẻ sở thích đã chọn.

**Then** mỗi POI chỉ tính một lần; một lịch đạt khi ít nhất 50% điểm khớp một thẻ sở thích; criterion đạt khi ít nhất 80% lịch Gemini đủ điều kiện đạt. Lịch không có sở thích và lịch dự phòng được báo riêng.

- **Story / FR / BR:** [US-009](user-stories.md#us-009); [FR-009](prd-functional-requirements.md#fr-009); BR-01, BR-03, BR-04 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Non-functional; Scenario nghiệp vụ trong FR.
- **Spec Readiness:** SPECIFIED_LOGICAL theo [PO-2026-12-13-02](decision-log.md#po-2026-12-13-02--độ-phù-hợp-lưu-trữ-và-chuyển-điểm); chỉ chốt ngưỡng đánh giá của AC này (Should / VI-3), không tự đóng pilot/G5.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-010 — Hiểu dự toán khác ngân sách đầu vào

Context: [US-010](user-stories.md#us-010); Must; VI-1.

<a id="ac-037"></a>

### AC-037 — Ledger đúng coverage và units

**Given** hoạt động/chặng có dữ liệu ăn/nội vùng/vé với đơn vị rõ.

**When** tôi xem các khoản và tổng dự toán.

**Then** các khoản tính cùng coverage/quantity, không nhân trùng khoản nhóm và không cộng lưu trú/đi-đến vùng/chi cá nhân.

- **Story / FR / BR:** [US-010](user-stories.md#us-010); [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014); BR-02, BR-03, BR-04, BR-05, BR-06, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-038"></a>

### AC-038 — Nguồn nội bộ và budget tách estimate

**Given** ledger có source/coverage và input budget độc lập.

**When** tôi xem Proposal/Timeline.

**Then** khoảng chi phí dự kiến không bị thay bằng ngân sách đầu vào; ledger/nguồn vẫn đối soát được ở dữ liệu và kiểm thử, không yêu cầu nút Xem phạm vi và nguồn dự toán hoặc danh sách nguồn trên UI.

- **Story / FR / BR:** [US-010](user-stories.md#us-010); [FR-012](prd-functional-requirements.md#fr-012), [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014); BR-02, BR-03, BR-04, BR-05, BR-06, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Data Consistency; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-05; xem [pending register](prd.md#pending-decisions).
- **Điều chỉnh yêu cầu:** [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); chưa có execution PASS chỉ từ đợt sửa tài liệu.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-039"></a>

### AC-039 — High bằng budget thuộc trong dự toán

**Given** required costs đủ và high bằng budget.

**When** phép so sánh ngân sách chạy.

**Then** kết luận là nằm trong ngân sách dự toán, không tự tăng tolerance.

- **Story / FR / BR:** [US-010](user-stories.md#us-010); [FR-014](prd-functional-requirements.md#fr-014); BR-02, BR-05, BR-06, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Boundary; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-040"></a>

### AC-040 — Low vượt budget thuộc vượt

**Given** required costs đủ và low lớn hơn budget.

**When** phép so sánh chạy.

**Then** kết luận vượt budget theo soft policy đã duyệt, không tự đổi ngân sách.

- **Story / FR / BR:** [US-010](user-stories.md#us-010); [FR-014](prd-functional-requirements.md#fr-014); BR-02, BR-05, BR-06, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Boundary; EC-10.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-041"></a>

### AC-041 — Low bằng budget nhưng high lớn hơn

**Given** required costs đủ và low bằng budget nhỏ hơn high.

**When** phép so sánh chạy.

**Then** kết luận có nguy cơ vượt, không nhận là chắc chắn nằm trong ngân sách.

- **Story / FR / BR:** [US-010](user-stories.md#us-010); [FR-014](prd-functional-requirements.md#fr-014); BR-02, BR-05, BR-06, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Boundary; EC-10.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-042"></a>

### AC-042 — Known zero khác unknown và N-A

**Given** ledger có khoản known-zero có nguồn, khoản unknown required hoặc N-A có lý do.

**When** tôi xem estimate.

**Then** unknown không bị cộng như0, known subtotal khác tổng đủ; required unknown chặn xác nhận, N-A không là cách lách required check.

- **Story / FR / BR:** [US-010](user-stories.md#us-010); [FR-013](prd-functional-requirements.md#fr-013), [FR-014](prd-functional-requirements.md#fr-014); BR-02, BR-03, BR-05, BR-06, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Unknown / Data Consistency; EC-07.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-011 — Xem ngày nào dự kiến chi nhiều

Context: [US-011](user-stories.md#us-011); Should; VI-3.

<a id="ac-043"></a>

### AC-043 — Ngày dẫn xuất từ ledger

**Given** Should được triển khai và ledger gắn ngày rõ.

**When** tôi xem chi phí từng ngày.

**Then** tổng/range theo ngày reconcile với toàn chuyến trên cùng ledger, không budget chia số ngày.

- **Story / FR / BR:** [US-011](user-stories.md#us-011); [FR-015](prd-functional-requirements.md#fr-015); BR-06 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-03; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-044"></a>

### AC-044 — Ngày thiếu chi phí không tổng đủ

**Given** một ngày thiếu required cost.

**When** tôi xem breakdown.

**Then** ngày đó hiện thiếu dữ liệu/unknown, không che khoản thiếu bằng tổng0.

- **Story / FR / BR:** [US-011](user-stories.md#us-011); [FR-015](prd-functional-requirements.md#fr-015); BR-06 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Unknown; EC-07.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-03; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-045"></a>

### AC-045 — Chặng không bị tính hai lần

**Given** một khoản chặng thuộc ledger được trình bày theo ngày.

**When** tổng ngày và tổng chuyến được đối chiếu.

**Then** khoản đó không bị lặp; quy tắc gán ngày cụ thể được review trước test dữ liệu biên.

- **Story / FR / BR:** [US-011](user-stories.md#us-011); [FR-015](prd-functional-requirements.md#fr-015); BR-06 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Data Consistency; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-03; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-012 — Cân nhắc cảnh báo ngân sách chi tiết

Context: [US-012](user-stories.md#us-012); Should; VI-3.

<a id="ac-046"></a>

### AC-046 — Không yêu cầu khối cảnh báo ngân sách mở rộng

**Given** hệ thống đã phân loại budget dựa trên ledger.

**When** tôi xem proposal hoặc timeline.

**Then** tôi thấy khoảng chi phí dự kiến gọn; không có các khối cảnh báo giải thích hoặc danh sách nguồn mở rộng đã bỏ.

- **Story / FR / BR:** [US-012](user-stories.md#us-012); [FR-016](prd-functional-requirements.md#fr-016); BR-05, BR-06, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; EC-10.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-03, PD-04, PD-09; xem [pending register](prd.md#pending-decisions).
- **Điều chỉnh yêu cầu:** [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); chưa có execution PASS chỉ từ đợt sửa tài liệu.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-047"></a>

### AC-047 — Ẩn cảnh báo không override blocker

**Given** UI không có các banner cảnh báo nhưng kết quả còn hard/error/unknown required/stale.

**When** tôi muốn nhận/lưu/confirm.

**Then** guard vẫn chặn; việc không có banner hoặc đã xác nhận xem lại không ghi đè blocker.

- **Story / FR / BR:** [US-012](user-stories.md#us-012); [FR-016](prd-functional-requirements.md#fr-016); BR-05, BR-06, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Unknown; EC-07, EC-08, EC-09, EC-10, EC-12.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-03, PD-04, PD-09; xem [pending register](prd.md#pending-decisions).
- **Điều chỉnh yêu cầu:** [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); chưa có execution PASS chỉ từ đợt sửa tài liệu.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-048"></a>

### AC-048 — Soft result giữ xác nhận xem lại riêng

**Given** core có soft result và không còn enhancement cảnh báo mở rộng.

**When** tôi xem lịch và chi phí dự kiến.

**Then** tôi vẫn cần xác nhận xem lại riêng trước nhận/lưu; không bắt đọc khối nguồn hoặc cảnh báo đã bỏ, không tự áp dụng/lưu lịch.

- **Story / FR / BR:** [US-012](user-stories.md#us-012); [FR-016](prd-functional-requirements.md#fr-016); BR-05, BR-06, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-03, PD-04, PD-09; xem [pending register](prd.md#pending-decisions).
- **Điều chỉnh yêu cầu:** [PO-2026-12-07-01](decision-log.md#po-2026-12-07-01); chưa có execution PASS chỉ từ đợt sửa tài liệu.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-013 — Chấp nhận hoặc lưu proposal soft sau khi đã đọc

Context: [US-013](user-stories.md#us-013); Must; VI-1.

<a id="ac-049"></a>

### AC-049 — Proposal khác current và saved

**Given** initial validation chỉ có budget soft và required data đủ.

**When** kết quả hiện trên Timeline.

**Then** tôi thấy proposal cùng estimate/input budget/warnings/coverage; current và saved record cũ chưa bị ghi đè.

- **Story / FR / BR:** [US-013](user-stories.md#us-013); [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012); BR-01, BR-03, BR-04, BR-05, BR-06, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; EC-10.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-050"></a>

### AC-050 — Ack riêng rồi user intent chấp nhận/lưu

**Given** proposal và validation hiện hành đã được tôi review.

**When** tôi thực hiện ack riêng rồi chọn chấp nhận/lưu rõ ràng.

**Then** tôi có thể tiếp tục chấp nhận/lưu đúng proposal có validation hiện hành và không blocker bằng intent riêng; ack không tự save/apply, lifecycle/identity cụ thể cần PD-04/09 review trước test integration.

- **Story / FR / BR:** [US-013](user-stories.md#us-013); [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023); BR-05, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-051"></a>

### AC-051 — Save không tự là acknowledgment

**Given** proposal soft chưa có ack hợp lệ.

**When** tôi bấm Save hoặc gọi boundary tương ứng.

**Then** không có implicit ack, current/record không được ghi; tôi phải review và ack riêng.

- **Story / FR / BR:** [US-013](user-stories.md#us-013); [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023); BR-05, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Data Consistency / Guard; EC-10, EC-12.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-052"></a>

### AC-052 — Data hoặc validation đổi vô hiệu ack

**Given** tôi đã ack một proposal.

**When** proposal data hoặc kết quả validation thay đổi.

**Then** ack cũ không còn cho phép chấp nhận/lưu, cần review/ack kết quả hiện hành.

- **Story / FR / BR:** [US-013](user-stories.md#us-013); [FR-019](prd-functional-requirements.md#fr-019); BR-05, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Stale Response; EC-11, EC-12, EC-17.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-053"></a>

### AC-053 — Ack sai target hoặc blocker không bypass

**Given** ack thuộc proposal/validation khác hoặc hiện có hard/error/unknown required/stale.

**When** tôi chọn tiếp tục.

**Then** guard chặn dù UI còn đánh dấu đã đọc, current/saved record không bị thay.

- **Story / FR / BR:** [US-013](user-stories.md#us-013); [FR-007](prd-functional-requirements.md#fr-007), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023); BR-01, BR-03, BR-04, BR-05, BR-06, BR-08, BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Unknown; EC-07, EC-08, EC-09, EC-12.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-054"></a>

### AC-054 — Quay lại sửa hoặc tạo lại an toàn

**Given** tôi không muốn chấp nhận proposal soft.

**When** tôi quay lại chỉnh sửa hoặc tạo lại.

**Then** có đường thực hiện ý định và current/record cũ được giữ; không tự gán current=proposal hoặc tạo draft giả để tái dùng editor.

- **Story / FR / BR:** [US-013](user-stories.md#us-013); [FR-007](prd-functional-requirements.md#fr-007), [FR-012](prd-functional-requirements.md#fr-012); BR-01, BR-03, BR-04, BR-05, BR-06, BR-08, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative / Recovery; EC-17.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-055"></a>

### AC-055 — No-soft không bị ép ack hoặc batch

**Given** initial validation đủ điều kiện và không có soft.

**When** tôi vào Timeline rồi lưu thủ công.

**Then** flow hiện hành hoạt động không yêu cầu ack mới, draft giả hoặc batch-confirm cho mọi initial.

- **Story / FR / BR:** [US-013](user-stories.md#us-013); [FR-007](prd-functional-requirements.md#fr-007), [FR-019](prd-functional-requirements.md#fr-019), [FR-023](prd-functional-requirements.md#fr-023); BR-01, BR-03, BR-04, BR-05, BR-06, BR-08, BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-014 — Sửa nhiều tên và giờ mà giữ lịch hiện hành

Context: [US-014](user-stories.md#us-014); Must; VI-2.

<a id="ac-056"></a>

### AC-056 — Draft sửa nhiều mục riêng current

**Given** có current với nhiều hoạt động.

**When** tôi sửa name/time nhiều hoạt động trong draft.

**Then** current chưa đổi, poiId/tên POI gốc không đổi do sửa nhãn và diff phản ánh đúng các thay đổi.

- **Story / FR / BR:** [US-014](user-stories.md#us-014); [FR-017](prd-functional-requirements.md#fr-017); BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-057"></a>

### AC-057 — No-op hoặc Sửa tiếp giữ revision

**Given** draft có revision và tôi chỉ điều hướng Sửa tiếp hoặc không đổi giá trị.

**When** tôi trở lại chỉnh sửa.

**Then** draft/revision được giữ, không tạo revision mới chỉ do điều hướng.

- **Story / FR / BR:** [US-014](user-stories.md#us-014); [FR-017](prd-functional-requirements.md#fr-017); BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-058"></a>

### AC-058 — Data đổi invalidate check và ack

**Given** draft có kết quả check/ack trước đó.

**When** tôi thay đổi dữ liệu thực.

**Then** revision thay đổi và check/ack cũ không đủ điều kiện Confirm.

- **Story / FR / BR:** [US-014](user-stories.md#us-014); [FR-017](prd-functional-requirements.md#fr-017); BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Data Consistency; EC-11, EC-12.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-059"></a>

### AC-059 — Chỉnh ngoài phạm vi không mutate

**Given** tôi đang sửa name/time.

**When** tôi nhập giá trị lỗi hoặc cố dùng thao tác ngoài phạm vi đã duyệt.

**Then** tôi thấy lỗi/giới hạn và current không bị thay đổi; không tự mở add/delete/reorder/POI swap.

- **Story / FR / BR:** [US-014](user-stories.md#us-014); [FR-017](prd-functional-requirements.md#fr-017); BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Input Validation; EC-09.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-015 — Biết bản sửa có đủ điều kiện xác nhận hay không

Context: [US-015](user-stories.md#us-015); Must; VI-2.

<a id="ac-060"></a>

### AC-060 — Check đúng bản không tự apply

**Given** draft có identity/revision hiện hành và data required đủ.

**When** tôi kiểm tra.

**Then** kết quả thuộc đúng bản, ready/soft-only vẫn không tự áp dụng vào current.

- **Story / FR / BR:** [US-015](user-stories.md#us-015); [FR-018](prd-functional-requirements.md#fr-018); BR-04, BR-05, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-061"></a>

### AC-061 — Giờ đóng verified là hard

**Given** hoạt động nằm rõ ngoài opening window đã xác minh.

**When** tôi kiểm draft.

**Then** kết quả hard ngăn Confirm và nêu hoạt động liên quan, không chuyển thành soft.

- **Story / FR / BR:** [US-015](user-stories.md#us-015); [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032); BR-03, BR-04, BR-05, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error; EC-08.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-062"></a>

### AC-062 — Giờ required thiếu là unknown

**Given** opening-hours required của hoạt động chưa biết.

**When** tôi kiểm draft.

**Then** kết quả unknown ngăn Confirm, không giả mở24h hoặc cho ack để bypass.

- **Story / FR / BR:** [US-015](user-stories.md#us-015); [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032); BR-03, BR-04, BR-05, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Unknown; EC-08.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-063"></a>

### AC-063 — Giờ invalid hoặc overlap

**Given** draft có time không hợp lệ hoặc hoạt động chồng giờ.

**When** tôi kiểm tra.

**Then** hard chặn Confirm và cho tôi sửa draft/kiểm lại, không sửa current.

- **Story / FR / BR:** [US-015](user-stories.md#us-015); [FR-018](prd-functional-requirements.md#fr-018); BR-04, BR-05, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Input Validation / Error; EC-09.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-064"></a>

### AC-064 — Check cũ không thay kết quả mới

**Given** draft đã đổi revision hoặc request check mới đang là ý định hiện hành.

**When** check response cũ về.

**Then** response cũ không làm bản hiện hành đủ điều kiện xác nhận.

- **Story / FR / BR:** [US-015](user-stories.md#us-015); [FR-018](prd-functional-requirements.md#fr-018); BR-04, BR-05, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Stale Response; EC-11.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-065"></a>

### AC-065 — Biên giờ mở cửa và ngoại lệ

**Given** giờ hoạt động có nguồn, đúng ngày địa phương Asia/Ho_Chi_Minh và còn hiệu lực.

**When** kiểm tra lượt tham quan có giờ bắt đầu nhỏ hơn giờ kết thúc.

**Then** cho bắt đầu đúng giờ mở và kết thúc đúng giờ đóng; cả lượt phải nằm trong cùng một phiên, không ghép qua nghỉ trưa. Ngoại lệ ngày thay lịch tuần; đóng cả ngày chặn cả phần tràn từ phiên hôm trước. Phiên qua đêm cần dữ liệu ghi rõ; phần sau0giờ có thể thuộc phiên hôm trước nhưng không tự tạo hoạt động xuyên ngày. Ngoài phiên là hard; thiếu dữ liệu hoặc hết hiệu lực là unknown, không mặc định24/7 và không xác nhận.

- **Story / FR / BR:** [US-015](user-stories.md#us-015); [FR-018](prd-functional-requirements.md#fr-018), [FR-032](prd-functional-requirements.md#fr-032); BR-03, BR-04, BR-05, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Spec Readiness:** SPECIFIED_LOGICAL theo [PO-2026-12-08-01](decision-log.md#po-2026-12-08-01); chỉ chốt nhánh của AC này, không đóng toàn bộ PD/gates.
- **Verification:** [Báo cáo closure](../testing/week4/must-closure/ac-policy-closure.md); expected được chốt không đồng nghĩa execution/release PASS.

<a id="ac-110"></a>

### AC-110 — Chưa kiểm hoặc đang kiểm vẫn chặn Confirm

**Given** draft chưa được kiểm hoặc check còn đang chạy.

**When** tôi bấm Confirm hoặc gọi apply boundary.

**Then** current không đổi và Confirm bị chặn; checking được thể hiện đúng trạng thái, không nhận ready/success trước khi có kết quả hiện hành.

- **Story / FR / BR:** [US-015](user-stories.md#us-015); [FR-018](prd-functional-requirements.md#fr-018); BR-04, BR-05, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Loading / Busy / Guard; EC-11.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-03, PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-016 — Review và xác nhận toàn bộ nhóm thay đổi

Context: [US-016](user-stories.md#us-016); Must; VI-2.

<a id="ac-066"></a>

### AC-066 — Diff và atomic Confirm

**Given** check đúng draft/revision, không blocker và có ack hợp lệ nếu soft.

**When** tôi review rồi explicit Confirm.

**Then** đúng toàn bộ batch được áp dụng một lần, không partial apply hoặc tự Save.

- **Story / FR / BR:** [US-016](user-stories.md#us-016); [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020); BR-05, BR-07, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-067"></a>

### AC-067 — Thiếu ack soft không Confirm

**Given** draft chỉ có soft nhưng chưa ack đúng check/draft/revision.

**When** tôi Confirm từ UI hoặc gọi boundary.

**Then** current không đổi, không dựa riêng enabled/disabled UI để cho qua.

- **Story / FR / BR:** [US-016](user-stories.md#us-016); [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020); BR-05, BR-07, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Guard; EC-12.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-068"></a>

### AC-068 — Recheck hoặc data mới cần review lại

**Given** tôi đã ack draft soft.

**When** check hoặc draft thay đổi trước apply.

**Then** ack cũ vô hiệu và Confirm không áp dụng bản cũ.

- **Story / FR / BR:** [US-016](user-stories.md#us-016); [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020); BR-05, BR-07, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Stale Response; EC-11, EC-12.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-069"></a>

### AC-069 — No-soft không cần ack giả

**Given** draft check ready đúng revision và không soft.

**When** tôi Confirm rõ ràng.

**Then** không bị buộc acknowledgment không có warning, nhưng vẫn kiểm mọi guard khác.

- **Story / FR / BR:** [US-016](user-stories.md#us-016); [FR-019](prd-functional-requirements.md#fr-019), [FR-020](prd-functional-requirements.md#fr-020); BR-05, BR-07, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-070"></a>

### AC-070 — Double press không apply hai lần

**Given** tôi đang xác nhận một batch đủ điều kiện.

**When** tôi bấm Confirm lặp hoặc điều kiện đổi giữa hai lần.

**Then** không áp dụng lại hoặc ghi đè bằng batch stale; current chỉ đổi theo một intent hợp lệ.

- **Story / FR / BR:** [US-016](user-stories.md#us-016); [FR-020](prd-functional-requirements.md#fr-020); BR-05, BR-07, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Concurrency / Data Consistency; EC-11, EC-12.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-017 — Bỏ hoặc tiếp tục bản nháp một cách an toàn

Context: [US-017](user-stories.md#us-017); Must; VI-2.

<a id="ac-071"></a>

### AC-071 — Bỏ draft sau xác nhận

**Given** tôi chọn Hủy tại draft hoặc Từ chối tại Review.

**When** tôi xác nhận bỏ.

**Then** draft/check/ack của bản bỏ không còn được áp dụng và current/saved record giữ nguyên.

- **Story / FR / BR:** [US-017](user-stories.md#us-017); [FR-021](prd-functional-requirements.md#fr-021); BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; EC-13.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-072"></a>

### AC-072 — Tiếp tục sửa giữ bản nháp

**Given** hộp xác nhận bỏ đang mở.

**When** tôi chọn tiếp tục sửa.

**Then** draft được giữ và không có thay đổi vào current vì thao tác điều hướng.

- **Story / FR / BR:** [US-017](user-stories.md#us-017); [FR-021](prd-functional-requirements.md#fr-021); BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; EC-13.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-073"></a>

### AC-073 — Response muộn không hồi sinh draft

**Given** tôi đã bỏ draft có check đang chạy.

**When** response về muộn.

**Then** draft không được khôi phục hoặc áp vào current.

- **Story / FR / BR:** [US-017](user-stories.md#us-017); [FR-021](prd-functional-requirements.md#fr-021); BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Stale Response; EC-13, EC-17.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-018 — Thay một điểm dừng với kiểm tra lại

Context: [US-018](user-stories.md#us-018); Could; VI-4.

<a id="ac-074"></a>

### AC-074 — Replace một-một và review hệ quả

**Given** Could được PO nhận, catalog/contract đủ và có draft.

**When** tôi chọn POI whitelist thay một POI.

**Then** số hoạt động không đổi do thao tác này, current chưa đổi, POI ID và hệ quả giá/giờ/chặng được đưa vào review.

- **Story / FR / BR:** [US-018](user-stories.md#us-018); [FR-022](prd-functional-requirements.md#fr-022); BR-03, BR-04, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05, PD-07, PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-075"></a>

### AC-075 — Replace invalidate check

**Given** draft đã có check/ack.

**When** tôi thay POI.

**Then** check/ack cũ vô hiệu, phải tính/kiểm lại trước Confirm.

- **Story / FR / BR:** [US-018](user-stories.md#us-018); [FR-022](prd-functional-requirements.md#fr-022); BR-03, BR-04, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Data Consistency; EC-11, EC-12.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05, PD-07, PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-076"></a>

### AC-076 — POI mới thiếu required data

**Given** POI thay thế thiếu giá/giờ required.

**When** tôi kiểm tra thay đổi.

**Then** unknown chặn áp dụng, không dùng rename để giả đã đổi POI an toàn.

- **Story / FR / BR:** [US-018](user-stories.md#us-018); [FR-022](prd-functional-requirements.md#fr-022); BR-03, BR-04, BR-07, BR-08 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Unknown; EC-07, EC-08.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05, PD-07, PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-019 — Lưu rồi tìm lại đúng chuyến trên thiết bị

Context: [US-019](user-stories.md#us-019); Must; VI-1.

<a id="ac-077"></a>

### AC-077 — Manual save new hoặc update đúng record

**Given** lịch đủ điều kiện và intent new/update record đã review.

**When** tôi bấm Lưu.

**Then** chuyến mới tạo record mới hoặc chuyến đã mở cập nhật đúng ID, success chỉ sau write.

- **Story / FR / BR:** [US-019](user-stories.md#us-019); [FR-023](prd-functional-requirements.md#fr-023); BR-05, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-078"></a>

### AC-078 — Write fail giữ dữ liệu để retry

**Given** write lưu bị lỗi.

**When** tôi thử lại.

**Then** current/proposal hợp lệ và record cũ được giữ, retry theo đúng intent không nhân record hoặc ghi nhầm.

- **Story / FR / BR:** [US-019](user-stories.md#us-019); [FR-023](prd-functional-requirements.md#fr-023); BR-05, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-14.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-079"></a>

### AC-079 — Chọn đúng record để mở

**Given** local có nhiều record hợp lệ.

**When** tôi chọn một record.

**Then** Timeline và opened identity là snapshot record đó, không tự gọi AI để thay nội dung.

- **Story / FR / BR:** [US-019](user-stories.md#us-019); [FR-024](prd-functional-requirements.md#fr-024); BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-080"></a>

### AC-080 — Empty có đường vào Planner

**Given** thiết bị chưa có record.

**When** tôi mở Chuyến đi.

**Then** tôi thấy trạng thái rỗng và đường vào Planner, không có saved trip giả.

- **Story / FR / BR:** [US-019](user-stories.md#us-019); [FR-024](prd-functional-requirements.md#fr-024); BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Empty; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-081"></a>

### AC-081 — Dữ liệu không tương thích được bảo toàn

**Given** record có malformed/unsupported schema gồm0.1 chưa hỗ trợ.

**When** tôi đọc/lưu.

**Then** có thông báo lỗi phù hợp, data không bị tự migrate/xóa/overwrite để che lỗi, không hứa đọc được0.1.

- **Story / FR / BR:** [US-019](user-stories.md#us-019); [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024); BR-05, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-15.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-082"></a>

### AC-082 — Concurrent save và race open không nhầm bản

**Given** có hai thao tác ghi hoặc mở record khác nhau theo intent hợp lệ.

**When** các tác vụ hoàn tất theo thứ tự khác nhau.

**Then** record không bị mất do ghi đè queue và current không mở nhầm từ response đọc cũ.

- **Story / FR / BR:** [US-019](user-stories.md#us-019); [FR-023](prd-functional-requirements.md#fr-023), [FR-024](prd-functional-requirements.md#fr-024); BR-05, BR-08, BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Concurrency; EC-14, EC-15.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-04, PD-08, PD-09; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-083"></a>

### AC-083 — Phục hồi đọc danh sách bản lưu hỗn hợp

**Given** mảng storage có bản schema0.2 hợp lệ và bản lỗi/không hỗ trợ hoặc ID trùng.

**When** người dùng mở danh sách hoặc thử đọc lại.

**Then** hiển thị/mở các chuyến hợp lệ có ID duy nhất và thông báo số bản chưa đọc được, cho thử lại; giữ nguyên dữ liệu gốc, không xóa/migrate/chọn tùy tiện ID trùng. Khi còn bản lỗi/ID trùng chặn ghi cập nhật danh sách để không overwrite, giữ lịch hiện tại khi lưu thất bại. Nếu mọi bản đều lỗi vẫn thông báo lỗi, không nói chưa từng lưu. JSON hỏng/không phải mảng/storage lỗi thì read-error toàn danh sách và cho thử lại, không sửa dữ liệu.

- **Story / FR / BR:** [US-019](user-stories.md#us-019); [FR-024](prd-functional-requirements.md#fr-024); BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Spec Readiness:** SPECIFIED_LOGICAL theo [PO-2026-12-08-01](decision-log.md#po-2026-12-08-01); chỉ chốt nhánh của AC này, không đóng toàn bộ PD/gates.
- **Verification:** [Báo cáo closure](../testing/week4/must-closure/ac-policy-closure.md); expected được chốt không đồng nghĩa execution/release PASS.


## US-020 — Đọc chuyến đã lưu khi mất mạng

Context: [US-020](user-stories.md#us-020); Must; VI-1.

<a id="ac-084"></a>

### AC-084 — Cold-start offline đúng snapshot

**Given** một record đủ điều kiện đã lưu trên thiết bị.

**When** tôi tắt mạng, đóng app và mở lại record.

**Then** snapshot đúng record/nội dung đọc được mà không cần provider hoặc đăng nhập.

- **Story / FR / BR:** [US-020](user-stories.md#us-020); [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025); BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; EC-16.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-085"></a>

### AC-085 — Offline không thành AI offline

**Given** tôi đang đọc một lịch local khi mất mạng.

**When** tôi xem giới hạn tính năng.

**Then** tôi biết dữ liệu đã lưu có giới hạn freshness và generation/refresh mạng chưa khả dụng, không hứa AI/routing offline.

- **Story / FR / BR:** [US-020](user-stories.md#us-020); [FR-025](prd-functional-requirements.md#fr-025); BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; EC-16.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-086"></a>

### AC-086 — Read lỗi và reconnect không overwrite

**Given** offline read lỗi hoặc tôi kết nối lại mạng.

**When** app xử lý trạng thái.

**Then** data local được giữ và không có AI tự ghi đè snapshot; tôi có thông báo/đường recovery phù hợp.

- **Story / FR / BR:** [US-020](user-stories.md#us-020); [FR-024](prd-functional-requirements.md#fr-024), [FR-025](prd-functional-requirements.md#fr-025); BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-15, EC-16.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-021 — Đặt tên để nhận ra chuyến đã lưu

Context: [US-021](user-stories.md#us-021); Should; VI-4.

<a id="ac-087"></a>

### AC-087 — Rename đúng title và record

**Given** Should đủ điều kiện và title policy đã review.

**When** tôi đổi title một chuyến.

**Then** chỉ title của record đích thay đổi sau write, activity names/POI/content và record khác không đổi.

- **Story / FR / BR:** [US-021](user-stories.md#us-021); [FR-026](prd-functional-requirements.md#fr-026); BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-088"></a>

### AC-088 — Cancel hoặc write fail giữ title cũ

**Given** tôi mở rename hoặc write rename bị lỗi.

**When** tôi hủy hoặc nhận lỗi.

**Then** title cũ còn nguyên, input mới được giữ để sửa/thử lại theo contract, không tạo record mới.

- **Story / FR / BR:** [US-021](user-stories.md#us-021); [FR-026](prd-functional-requirements.md#fr-026); BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Alternative; EC-20.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-089"></a>

### AC-089 — Tên chuyến: bỏ khoảng trắng hai đầu, 1–80 ký tự, cho phép trùng

**Given** một chuyến đã lưu và tên mới có khoảng trắng hai đầu, rỗng sau khi bỏ khoảng trắng, dài đúng 1 hoặc 80 ký tự, dài 81 ký tự, hoặc trùng tên chuyến khác.

**When** tôi lưu tên mới.

**Then** tên được bỏ khoảng trắng hai đầu; tên dài 1–80 ký tự được lưu, kể cả khi trùng tên chuyến khác; tên rỗng sau khi bỏ khoảng trắng hoặc dài hơn 80 ký tự không được lưu. Chỉ đổi bản lưu cục bộ, không đổi nội dung lịch trình.

- **Story / FR / BR:** [US-021](user-stories.md#us-021); [FR-026](prd-functional-requirements.md#fr-026); BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Input Validation; EC-20.
- **Spec Readiness:** SPECIFIED_LOGICAL theo [PO-2026-12-13-01](decision-log.md#po-2026-12-13-01--quản-lý-chuyến-đi-đã-lưu); chỉ chốt policy tên chuyến cục bộ (Should / VI-4), không tự phê duyệt implementation rename/schema `title` chưa có trên main.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-022 — Xóa một chuyến có chủ đích

Context: [US-022](user-stories.md#us-022); Should; VI-4.

<a id="ac-090"></a>

### AC-090 — Delete một chuyến sau xác nhận

**Given** Should đủ điều kiện và chọn record không vướng active-current policy còn mở.

**When** tôi xác nhận xóa.

**Then** chỉ record đã chọn bị xóa sau tác vụ thành công, record khác giữ nguyên.

- **Story / FR / BR:** [US-022](user-stories.md#us-022); [FR-027](prd-functional-requirements.md#fr-027); BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-091"></a>

### AC-091 — Cancel hoặc delete fail không mất record

**Given** tôi đang xác nhận xóa hoặc thao tác delete lỗi.

**When** tôi hủy hoặc nhận lỗi.

**Then** record không bị mất, không clear-all và có đường thử lại khi phù hợp.

- **Story / FR / BR:** [US-022](user-stories.md#us-022); [FR-027](prd-functional-requirements.md#fr-027); BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-20.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-08; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-092"></a>

### AC-092 — Xóa chuyến: chặn chuyến đang mở, chuyến khác cần xác nhận

**Given** có hai chuyến đã lưu, một chuyến đang được mở.

**When** tôi chọn xóa chuyến đang mở; hoặc chọn xóa chuyến còn lại rồi xác nhận hoặc hủy.

**Then** chuyến đang mở không bị xóa; chuyến khác chỉ bị xóa sau khi tôi xác nhận, hủy thì giữ nguyên. Chỉ áp dụng cho bản lưu cục bộ, không đổi nội dung chuyến còn lại.

- **Story / FR / BR:** [US-022](user-stories.md#us-022); [FR-027](prd-functional-requirements.md#fr-027); BR-09 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; EC-20.
- **Spec Readiness:** SPECIFIED_LOGICAL theo [PO-2026-12-13-01](decision-log.md#po-2026-12-13-01--quản-lý-chuyến-đi-đã-lưu); chỉ chốt quy tắc xóa bản lưu cục bộ (Should / VI-4), không tự phê duyệt implementation delete chưa có trên main.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-023 — Tìm điểm bắt đầu từ Trang chủ

Context: [US-023](user-stories.md#us-023); Could; VI-4.

<a id="ac-093"></a>

### AC-093 — Home CTA vào đúng tác vụ

**Given** Home hiện có được dùng hoặc nâng cấp Could được xác nhận.

**When** tôi chọn Planner/Explore/Trips.

**Then** tôi đến đúng đường vào theo IA, không có itinerary được tự tạo chỉ vì bấm CTA.

- **Story / FR / BR:** [US-023](user-stories.md#us-023); [FR-028](prd-functional-requirements.md#fr-028); BR-03, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-094"></a>

### AC-094 — Claim đúng môi trường

**Given** Home giới thiệu môi trường mock hoặc real AI theo evidence.

**When** tôi đọc mô tả và điều hướng.

**Then** nhãn năng lực đúng môi trường, không dashboard service/review live mới hoặc claim verified từ ảnh.

- **Story / FR / BR:** [US-023](user-stories.md#us-023); [FR-028](prd-functional-requirements.md#fr-028); BR-03, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-024 — Mở công cụ bản đồ ngoài cho điểm dừng

Context: [US-024](user-stories.md#us-024); Could; VI-4.

<a id="ac-095"></a>

### AC-095 — Link map đúng POI nguồn

**Given** Could được PO nhận và có tọa độ POI được kiểm.

**When** tôi chọn mở map ngoài.

**Then** công cụ ngoài nhận đúng địa điểm/tọa độ nguồn, không được coi là map nhúng hoặc route validation.

- **Story / FR / BR:** [US-024](user-stories.md#us-024); [FR-029](prd-functional-requirements.md#fr-029); BR-03, BR-05, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-096"></a>

### AC-096 — Không mở được vẫn giữ lịch

**Given** không có handler hoặc link map lỗi.

**When** tôi mở map.

**Then** tôi thấy lỗi phù hợp và lịch/current còn nguyên, không tự bật dịch vụ trả phí.

- **Story / FR / BR:** [US-024](user-stories.md#us-024); [FR-029](prd-functional-requirements.md#fr-029); BR-03, BR-05, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-21.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-097"></a>

### AC-097 — Tọa độ unknown không đoán

**Given** POI thiếu tọa độ đủ căn cứ.

**When** tôi yêu cầu map link.

**Then** không tạo tọa độ giả hoặc khẳng định đã kiểm ETA, giới hạn dữ liệu được nêu.

- **Story / FR / BR:** [US-024](user-stories.md#us-024); [FR-029](prd-functional-requirements.md#fr-029); BR-03, BR-05, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Unknown; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-025 — Hiểu dữ liệu ở chế độ khách

Context: [US-025](user-stories.md#us-025); Could; VI-4.

<a id="ac-098"></a>

### AC-098 — Guest đọc thông tin dữ liệu

**Given** tôi chưa đăng nhập.

**When** tôi mở Cá nhân/privacy/credits.

**Then** tôi đọc được thông tin guest/local/nguồn sử dụng mà không bị ép auth hoặc cloud sync.

- **Story / FR / BR:** [US-025](user-stories.md#us-025); [FR-030](prd-functional-requirements.md#fr-030); BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-02, PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-099"></a>

### AC-099 — Privacy copy khớp data flow

**Given** release gửi payload tối thiểu tới backend/provider.

**When** tôi đọc thông tin privacy.

**Then** không có tuyên bố mọi dữ liệu chỉ local; retention chi tiết chưa xác minh không bị tự ghi thành policy đã có.

- **Story / FR / BR:** [US-025](user-stories.md#us-025); [FR-030](prd-functional-requirements.md#fr-030); BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Non-functional; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-02, PD-07; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-100"></a>

### AC-100 — Lưu trữ bản lưu và log tối thiểu

**Given** chuyến đã lưu trên thiết bị; release dùng backend/provider.

**When** tôi mở lại app nhiều lần và xem phần công bố dữ liệu.

**Then** bản lưu trên thiết bị được giữ đến khi tôi xóa chuyến hoặc xóa dữ liệu app; chỉ giữ log kỹ thuật tối thiểu; chính sách của bên thứ ba được công bố riêng.

- **Story / FR / BR:** [US-025](user-stories.md#us-025); [FR-030](prd-functional-requirements.md#fr-030); BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Non-functional; Scenario nghiệp vụ trong FR.
- **Spec Readiness:** SPECIFIED_LOGICAL theo [PO-2026-12-13-02](decision-log.md#po-2026-12-13-02--độ-phù-hợp-lưu-trữ-và-chuyển-điểm); chỉ chốt chính sách lưu thiết bị/log tối thiểu của AC này (Could / VI-4), không thay thế bằng chứng retention/disclosure vận hành hoặc đóng PD-02.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-026 — Tìm hướng dẫn và giới hạn khi cần

Context: [US-026](user-stories.md#us-026); Should; VI-4.

<a id="ac-101"></a>

### AC-101 — Hướng dẫn khớp luồng thực

**Given** Should Help được triển khai.

**When** tôi đọc hướng dẫn lập/sửa/lưu và unknown/offline.

**Then** hướng dẫn phân biệt input budget/estimate, AI/nguồn, ảnh/giá/giờ và recovery đúng flow, không chatbot/live support mới.

- **Story / FR / BR:** [US-026](user-stories.md#us-026); [FR-031](prd-functional-requirements.md#fr-031); BR-03, BR-05, BR-06, BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-02, PD-06; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-102"></a>

### AC-102 — Core recovery không chờ Help

**Given** Help nâng cấp chưa được chọn trong Should.

**When** tôi gặp lỗi trong core.

**Then** thông báo và đường recovery core vẫn có; không yêu cầu hoàn thiện Help trước để giữ dữ liệu an toàn.

- **Story / FR / BR:** [US-026](user-stories.md#us-026); [FR-031](prd-functional-requirements.md#fr-031); BR-03, BR-05, BR-06, BR-09, BR-10 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-02, PD-06; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-027 — Có lịch được sắp theo ràng buộc có thể giải thích

Context: [US-027](user-stories.md#us-027); Should; VI-3.

<a id="ac-103"></a>

### AC-103 — Heuristic giữ constraints

**Given** Should đủ dữ liệu và có constraints tường minh.

**When** tôi yêu cầu lịch được sắp theo thời gian/ngân sách/mode nếu có.

**Then** output kiểm độc lập giữ constraints, không claim optimum toàn cục.

- **Story / FR / BR:** [US-027](user-stories.md#us-027); [FR-010](prd-functional-requirements.md#fr-010); BR-01, BR-04, BR-05, BR-06 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-104"></a>

### AC-104 — Không có nghiệm không nới yêu cầu

**Given** không thể sắp lịch đạt constraints trong catalog.

**When** AI đề xuất kết quả.

**Then** không tự đổi budget/ngày/vùng hoặc bịa POI để có success, tôi được giữ input để điều chỉnh tường minh.

- **Story / FR / BR:** [US-027](user-stories.md#us-027); [FR-010](prd-functional-requirements.md#fr-010); BR-01, BR-04, BR-05, BR-06 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error / Recovery; EC-03, EC-09.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-105"></a>

### AC-105 — Thiếu mode không tạo ETA ngầm

**Given** tôi không chọn mode hoặc thiếu chặng nguồn.

**When** lịch được trình bày.

**Then** coverage nói phần chưa kiểm, không full-feasibility claim hoặc mode/ETA mặc định.

- **Story / FR / BR:** [US-027](user-stories.md#us-027); [FR-010](prd-functional-requirements.md#fr-010); BR-01, BR-04, BR-05, BR-06 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Alternative; EC-18.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## US-028 — Biết thời gian chuyển điểm đã được kiểm đến đâu

Context: [US-028](user-stories.md#us-028); Should; VI-3.

<a id="ac-106"></a>

### AC-106 — Kiểm chặng theo mode có nguồn

**Given** Should FEAT-19 đủ dữ liệu, mode được chọn và interval contract đã review.

**When** thời gian giữa hai hoạt động được kiểm.

**Then** kết quả đối chiếu đúng chặng/mode/nguồn, không lấy link map hoặc khoảng cách/vận tốc ngầm làm ETA verified.

- **Story / FR / BR:** [US-028](user-stories.md#us-028); [FR-011](prd-functional-requirements.md#fr-011); BR-01, BR-04, BR-05 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Happy Path; Scenario nghiệp vụ trong FR.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-107"></a>

### AC-107 — Thiếu chặng hoặc mode không full claim

**Given** thiếu data chặng hoặc mode tường minh.

**When** lịch được đánh giá.

**Then** người dùng thấy phạm vi chưa kiểm và không có claim kiểm khả thi đầy đủ; không đổi năm required input.

- **Story / FR / BR:** [US-028](user-stories.md#us-028); [FR-011](prd-functional-requirements.md#fr-011); BR-01, BR-04, BR-05 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Unknown / Alternative; EC-18.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-108"></a>

### AC-108 — Khoảng chuyển điểm không đủ

**Given** nguồn chặng áp dụng cho case cho thấy khoảng chuyển không đủ.

**When** kết quả được hiển thị.

**Then** không có claim chặng đủ/khả thi đầy đủ; severity/code/status cụ thể theo contract còn review, không tự thêm hard/soft taxonomy.

- **Story / FR / BR:** [US-028](user-stories.md#us-028); [FR-011](prd-functional-requirements.md#fr-011); BR-01, BR-04, BR-05 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Error; EC-18.
- **Spec Readiness / Pending:** SPECIFIED_LOGICAL; technical/integration readiness còn PD-01, PD-05; xem [pending register](prd.md#pending-decisions).
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

<a id="ac-109"></a>

### AC-109 — Dự phòng 10 phút mỗi chặng

**Given** hai hoạt động liên tiếp có chặng di chuyển với nguồn ước tính và phương tiện.

**When** travel check chạy cho chặng đó, gồm biến thể đủ đúng biên, thiếu, thiếu nguồn và sai phương tiện.

**Then** chặng đạt khi khoảng giữa hai hoạt động đủ thời gian di chuyển cộng 10 phút dự phòng, đủ đúng biên vẫn đạt; thiếu thì cảnh báo. Thiếu nguồn hoặc sai phương tiện thì kết quả chưa xác định. Các chặn an toàn giữ nguyên.

- **Story / FR / BR:** [US-028](user-stories.md#us-028); [FR-011](prd-functional-requirements.md#fr-011); BR-01, BR-04, BR-05 ([nguồn](week-03-mvp-scope.md)).
- **Loại / Edge Case:** Boundary; EC-18.
- **Spec Readiness:** SPECIFIED_LOGICAL theo [PO-2026-12-13-02](decision-log.md#po-2026-12-13-02--độ-phù-hợp-lưu-trữ-và-chuyển-điểm); chỉ chốt biên dự phòng 10 phút của AC này (Should / VI-3), giữ nguyên các chặn an toàn.
- **Approval / Execution:** CONDITIONAL BUSINESS-DOCUMENT ACCEPTANCE — PO-2026-11-30-04; NOT RUN. Không có PASS, không tự chốt technical representation.

## AC bổ sung — Embedded Map (11/12/2026)

[AC-MAP-001–011](initiatives/embedded-map/README.md) cho bản nền; [AC-MAP-012–031](initiatives/embedded-map/acceptance-criteria.md) cho nâng cấp1–5 (FR-033/US-029, FR-029/US-024). Tiêu chí mới đã có [evidence local một phần](../../tests/qa/week4/map-experience/upgrade-1-5/README.md), chưa nghiệm thu trọn bộ; namespace riêng, không đổi111 AC baseline và không tự nghiệm thu release.

### Map6 — Định vị theo yêu cầu

[AC-MAP-032–041](initiatives/embedded-map/current-location.md) bổ sung cho FR-033.6/US-029; giữ nguyên AC cũ và guard Planner. Evidence local không đồng nghĩa nghiệm thu native release/iOS.

### Tiện ích từ GeoJSON

[AC-MAP-042–047](initiatives/embedded-map/utilities.md) choFR-033.7/US-029; không thay111ACbaseline hoặc tựnghiệmthurelease.
