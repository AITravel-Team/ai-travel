---
status: reference
note: "nội dung đề xuất không phải yêu cầu đã duyệt; khi mâu thuẫn ưu tiên decision-log.md"
---

# Nghiên cứu AI và công nghệ

Trạng thái: nghiên cứu và đề xuất, chưa mặc định được phê duyệt.

Nguồn chuyển đổi: bản biên tập ngày 14/11/2026; chuyển sang Markdown ngày 17/11/2026.

[Chỉ mục nghiên cứu](README.md)

## 08 – AI & TECHNOLOGY RESEARCH

Mục tiêu: xác định ứng dụng AI khả thi cho MVP du lịch thông minh, lựa chọn công nghệ ở mức tổng quan và nhận diện rủi ro. Phạm vi: khám phá địa điểm và lập lịch trình; chưa đặt chỗ/thanh toán trực tiếp.

### 1. AI Use-case Map

| Use case | Input → Processing → Output | Data needed | Risk |
| --- | --- | --- | --- |
| Recommendation | Sở thích, ngân sách → lọc & xếp hạng theo tag/khoảng cách → địa điểm | POI, tag, tọa độ, chi phí | Gợi ý lệch sở thích |
| Itinerary | Ngày đi, địa điểm, ngân sách → chọn điểm, tối ưu tuyến, kiểm tra ràng buộc → lịch trình | POI, giờ mở cửa, di chuyển, giá | Lịch trình bất khả thi |
| Chatbot | Câu hỏi → truy xuất + LLM → câu trả lời có nguồn | FAQ, địa điểm, dịch vụ | AI bịa thông tin |
| Translation | Văn bản, ngôn ngữ → mô hình dịch/LLM → bản dịch | Văn bản, ngôn ngữ | Sai tên riêng/ngữ cảnh |
| Personalization | Tag, phản hồi → cập nhật sở thích và xếp hạng | Sở thích, lịch sử có đồng ý | Rò rỉ dữ liệu, cold start |
| Summarization | Review → lọc, nhóm, LLM tóm tắt | Review được phép, nguồn, ngày | Thiên lệch |

Ưu tiên MVP: Cốt lõi: Itinerary, Recommendation. Bổ trợ: Chatbot dựa trên dữ liệu có nguồn. Giai đoạn sau: Translation, Summarization và Personalization nâng cao.

### 2. Technology Comparison

| Công nghệ | Vai trò / điểm mạnh | Hạn chế | Khuyến nghị MVP |
| --- | --- | --- | --- |
| LLM (GPT, Gemini, …) | Hiểu tiếng Việt, hội thoại, diễn giải lịch trình | Sai lệch, chi phí API | Có – API |
| RAG | Truy xuất trước khi LLM trả lời, dẫn nguồn | Phụ thuộc nguồn và retrieval | Có – đơn giản |
| Embeddings | Tìm kiếm ngữ nghĩa và sở thích | Cần đánh giá chất lượng | Tùy chọn |
| Vector DB (pgvector, Qdrant) | Lưu/tìm vector quy mô lớn | Phức tạp vận hành | Chưa bắt buộc |
| Recommendation System | Xếp hạng tag, chi phí, khoảng cách | Trọng số, thiên lệch | Có – content-based |
| Rule/Constraint Engine | Kiểm tra giờ, ngân sách, di chuyển | Cần dữ liệu cập nhật | Bắt buộc |

Công nghệ đề xuất: Backend và CSDL quan hệ lưu POI/tags/giá; content-based ranking; LLM API kết hợp truy xuất nguồn; bộ kiểm tra thời gian, chi phí, khoảng cách.

### 3. High-level Architecture

User (Web/Mobile) → Backend API → AI Orchestrator → Travel Database / Maps & Weather APIs → Recommendation + Itinerary Constraint Engine → LLM trình bày → Người dùng.

Quy trình: (1) Nhận thời gian, ngân sách, sở thích. (2) Truy vấn địa điểm có nguồn. (3) Sắp xếp theo khoảng cách và khung giờ. (4) Kiểm tra giờ mở cửa, chi phí, thời gian di chuyển. (5) Trả lịch trình, lý do gợi ý, cảnh báo chưa chắc chắn.

Dữ liệu tối thiểu: destination_id, name, category/tags, latitude, longitude, opening_hours, estimated_cost, source, updated_at. Phối hợp Member 07 về taxonomy và Member 09 về nguồn/schema.

### 4. Risks & Limitations

| Rủi ro | Tác động | Giảm thiểu |
| --- | --- | --- |
| Hallucination | Giá/giờ/địa điểm sai | RAG có nguồn, POI hợp lệ, đánh dấu chưa xác minh |
| Dữ liệu cũ/thiếu | Lịch trình, chi phí lệch | updated_at, kiểm tra độ mới, fallback |
| Lịch trình không khả thi | Trùng giờ, đi xa | Rule engine, giờ mở cửa, buffer |
| Chi phí/độ trễ API | Chậm, vượt ngân sách | Cache, token, quota, latency |
| Quyền riêng tư | Lộ sở thích/lịch sử | Tối thiểu dữ liệu, phân quyền, hạn chế PII |
| Prompt injection/bias | Thao túng, thiếu đa dạng | Coi dữ liệu ngoài là không tin cậy, lọc và đa dạng hóa |

### 5. MVP Recommendation & Kết luận

MVP: (1) Gợi ý theo sở thích/ngân sách; (2) lịch trình 1–3 ngày có kiểm tra ràng buộc; (3) chatbot dựa trên dữ liệu đã xác minh. Đánh giá bằng mức phù hợp, khả thi, độ chính xác, độ trễ, chi phí API.

LLM hiểu ngôn ngữ và diễn giải; hệ thống quản lý dữ liệu và kiểm tra tính khả thi. Cách tiếp cận dễ triển khai, kiểm chứng và mở rộng.

Tài liệu: https://platform.openai.com/docs ; https://ai.google.dev/gemini-api/docs ; https://qdrant.tech/documentation ; https://genai.owasp.org

