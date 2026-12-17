---
artifact: acceptance-criteria
version: "0.2"
updated: 2026-12-11
status: partially_verified_local
---

# Map 1–5 — tiêu chí nghiệm thu nâng cấp

## Story Context

[Đặc tả](upgrade-1-5.md): FR-033/US-029 và FR-029/US-024; bổ sung AC-MAP-012–031, giữ AC nền001–011 và111 AC lịch sử. Phạm vi được người dùng giao; trạng thái ban đầu là NOT RUN; evidence triển khai mới được dẫn cuối file, không suy PASS từ evidence nền.

## Happy Path

### AC-MAP-012 — Ngày và màu đồng bộ

Trace: US-029 / FR-033.1.

**Given** lịch có ít nhất hai ngày.

**When** chọn một ngày rồi Tất cả ngày.

**Then** ghim, danh sách và tuyến chỉ chứa tập đã chọn; số thứ tự bắt đầu1 mỗi ngày, màu ngày đồng nhất kèm nhãn ngày; không nối xuyên ngày.

### AC-MAP-013 — Thẻ và chi tiết đúng POI

Trace: US-029 / FR-033.2.

**Given** ghim có ID và nội dung trong catalog.

**When** chọn ghim rồi mở Chi tiết.

**Then** thẻ dùng ảnh/tên/giá/giờ của đúng ID và Detail mở cùng ID; quay lại giữ ngày, bộ lọc và điểm chọn trong phiên.

### AC-MAP-014 — Phân biệt hai loại giờ

Trace: US-029 / FR-033.2.

**Given** POI có giờ mở cửa và điểm dừng có start/end.

**When** mở thẻ trong lịch.

**Then** hai khung giờ có nhãn Giờ mở cửa và Giờ tham quan dự kiến riêng; Explore không tự tạo giờ tham quan.

### AC-MAP-015 — Giá và đơn vị

Trace: US-029 / FR-033.2.

**Given** POI có giá, đơn vị và điều kiện áp dụng.

**When** mở thẻ.

**Then** giá/khoảng giá, đơn vị và điều kiện quan trọng hiển thị đúng dữ liệu; estimated vẫn là ước lượng.

### AC-MAP-016 — Ba mức danh sách

Trace: US-029 / FR-033.3.

**Given** map đang mở trên mobile.

**When** kéo bảng tới thu gọn, một phần và mở rộng hoặc dùng nút tương đương.

**Then** bảng dừng đúng mức; thu gọn giữ điểm chọn, mở rộng cuộn được hết danh sách, không che navigation/copyright.

### AC-MAP-017 — Đồng bộ ghim và hàng

Trace: US-029 / FR-033.3.

**Given** có ghim và danh sách dài.

**When** chọn ghim rồi chọn một hàng khác.

**Then** hàng của ghim đầu nổi và được cuộn tới; ghim của hàng sau nổi và nằm trong vùng map không bị bảng che.

### AC-MAP-018 — Route theo phương tiện

Trace: US-029 / FR-033.4.

**Given** provider hợp lệ hỗ trợ phương tiện và trả route cho mọi chặng.

**When** mở tuyến ngày đã chọn.

**Then** geometry theo thứ tự điểm, khoảng cách và thời lượng từng chặng cùng tổng ngày lấy từ provider; hiển thị phương tiện, nguồn và thời điểm lấy.

### AC-MAP-019 — Mở ứng dụng chỉ đường

Trace: US-024 / FR-029.

**Given** POI có GPS hợp lệ và thiết bị có app bản đồ hỗ trợ.

**When** bấm Chỉ đường.

**Then** app ngoài mở đích GPS đúng POI; quay lại giữ lịch, ngày và điểm chọn, không tự nhận/lưu chuyến.

## Edge Cases

### AC-MAP-020 — Dữ liệu thiếu và vé miễn phí

Trace: US-029 / FR-033.2.

**Given** có POI thiếu giá/giờ/ảnh và POI xác định rõ vé0.

**When** mở từng thẻ.

**Then** chỉ POI vé0 ghi Miễn phí; giá/giờ thiếu có thông báo, ảnh thiếu có placeholder; không dùng dữ liệu POI khác.

### AC-MAP-021 — Thiếu GPS và một điểm

Trace: US-029 / FR-033.4.

**Given** ngày có điểm thiếu GPS hoặc chỉ một điểm dừng.

**When** xem tuyến.

**Then** điểm thiếu vẫn có trong danh sách, không dựng ghim hay nối qua nó; ngày một điểm không gọi routing và không có tuyến giả.

### AC-MAP-022 — Phương tiện chưa hỗ trợ

Trace: US-029 / FR-033.4.

**Given** phương tiện trống hoặc profile không hỗ trợ Xe máy.

**When** yêu cầu xem route.

**Then** có lựa chọn phương tiện được hỗ trợ hoặc minh họa có nhãn; không âm thầm dùng Ô tô hay sửa phương tiện/chi phí đã lưu.

### AC-MAP-023 — Chặng không có tuyến

Trace: US-029 / FR-033.4.

**Given** provider trả không có route cho một chặng kể cả biển/đảo.

**When** xem ngày đó.

**Then** chặng được ghi chưa có tuyến, không vẽ đường bộ giả; tổng ngày không trình bày là đầy đủ và chặng thiếu không tính0.

## Error States

### AC-MAP-024 — Routing lỗi và retry giới hạn

Trace: US-029 / FR-033.4.

**Given** routing timeout/rate limit/lỗi mạng.

**When** yêu cầu xem tuyến.

**Then** có loading rồi thông báo phục hồi, tự retry không quá1 lần cho lỗi tạm thời, sau đó cho Thử lại; danh sách dùng được, minh họa không mang nhãn route thực tế.

### AC-MAP-025 — Phản hồi cũ không ghi đè

Trace: US-029 / FR-033.4.

**Given** request ngày1 đang chờ.

**When** đổi ngày/phương tiện/lịch trước khi response cũ về.

**Then** response cũ không hiển thị cho đầu vào mới, tuyến cũ không giả làm tuyến đang xem.

### AC-MAP-026 — Fallback web chỉ đường

Trace: US-024 / FR-029.

**Given** không có app hỗ trợ nhưng có web handler.

**When** bấm Chỉ đường.

**Then** web bản đồ mở đúng đích; nếu web cũng lỗi thì báo và cho Thử lại, giữ lịch.

### AC-MAP-027 — Chỉ đường thiếu tọa độ

Trace: US-024 / FR-029.

**Given** POI không có GPS hợp lệ.

**When** xem thẻ.

**Then** Chỉ đường disabled có lý do; không tạo URL0,0 hoặc đoán địa chỉ, vẫn đọc thẻ/Detail được.

## Non-Functional Criteria

### AC-MAP-028 — Trợ năng và chữ lớn

Trace: US-029 / FR-033.3.

**Given** Android TalkBack bật hoặc chữ150% và200%.

**When** đổi ngày, mở/thu bảng bằng nút, chọn hàng và mở Chi tiết.

**Then** control có tên/trạng thái, vùng chạm tối thiểu48dp, không cắt nội dung quan trọng; chức năng không bắt buộc kéo hoặc phân biệt màu.

### AC-MAP-029 — Không sửa lịch và validation

Trace: US-029 / FR-033.

**Given** có đề xuất, lịch đã lưu hoặc draft chưa áp dụng.

**When** xem map, đổi phương tiện để xem route, mở ngoài và quay lại.

**Then** ID/thứ tự/giờ/chi phí/validation/ack/storage không thay đổi; route thành công không tự gỡ hard/unknown hoặc áp dụng draft.

### AC-MAP-030 — Dữ liệu gửi ngoài

Trace: US-029 / FR-033.4; US-024 / FR-029.

**Given** routing hoặc link ngoài được dùng.

**When** kiểm tra payload và link.

**Then** chỉ có tọa độ/thứ tự/profile/thông số cần thiết, không ngân sách/bài viết/thông tin tài khoản/key trong mobile; URL encode và chỉ scheme/host được cho phép, không bắt buộc quyền vị trí AI Travel.

### AC-MAP-031 — Attribution và thông tin ước tính

Trace: US-029 / FR-033.4.

**Given** route provider được cấu hình và có kết quả.

**When** mở map và thông tin tuyến.

**Then** attribution còn thấy; có nguồn/thời điểm/phương tiện, duration mang tính ước tính; không gắn giao thông trực tiếp hoặc dự báo ngày đi nếu provider không hỗ trợ.

## Dependencies / Notes

Routing provider, profile, quota miễn phí, quyền sử dụng và cache/retention chưa được chọn/kiểm chứng. Không gọi trả phí. Chưa đặt latency SLA khi chưa có provider và đo đạc. Kiểm thử web390×844, Android/emulator, failure và accessibility; dữ liệu giá/giờ không được nâng verified. Kết quả native restart catalog còn cần xác minh lại.

## Evidence triển khai11/12/2026

[Báo cáo Map1–5](../../../../tests/qa/week4/map-experience/upgrade-1-5/README.md) ghi277tests, web live và Android smoke theo phạm vi. Chưa nghiệm thu trọn từng AC; đặc biệt AC-MAP-028/TalkBack150%+200% và native routing/iOS/production chưa đủ evidence. Không nâng đồng loạt tiêu chí thành PASS.
