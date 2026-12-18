# AI Travel · Hồ sơ SDLC sáu tuần

[Bản demo](https://ai-travel-demo-alpha.vercel.app) · [Trình bày 7 phút](PRESENTATION.md) · [Hướng dẫn](GUIDE.md) · [Kết quả kiểm thử](TEST_REPORT.md)

Mốc phần mềm [adbdc97](https://github.com/AITravel-Team/ai-travel/commit/adbdc97), 18/12/2026. Bảng dưới đây chỉ dẫn tới bằng chứng và phần còn chờ. Có tài liệu không đồng nghĩa với đã nghiệm thu. Tên tuần theo syllabus môn học, có thể khác tên thư mục lịch sử.

## Tuần 1 · Khám phá và kiểm chứng

| STT | Hạng mục | Bằng chứng |
|---|---|---|
| 01 | Opportunity Backlog | [Ba vấn đề và phép thử](../../product/opportunity-canvas.md) |
| 02 | Problem Statement | [Khó khăn và tác động](../../product/problem-statement.md) |
| 03 | Target User / Persona | [Chân dung đề xuất](../../research/personas.md) |
| 04 | Problem validation | [Khảo sát](../../research/user-research.md) và [giới hạn mẫu](../../research/survey-methodology.md) |
| 05 | Business Goal & Expected Outcome | [PRD mục 1 và 9](../../product/prd.md), [cách đo](VALUE.md) |
| 06 | Initial Product Opportunity Canvas | [Bản dựng lại từ nghiên cứu](../../product/opportunity-canvas.md) |

## Tuần 2 · Xác định và thiết kế

| STT | Hạng mục | Bằng chứng |
|---|---|---|
| 07 | Product Vision | [PRD mục 1.1](../../product/prd.md) |
| 08 | Value Proposition | [PRD mục 1.2](../../product/prd.md) |
| 09 | PRD | [Yêu cầu chức năng](../../product/prd-functional-requirements.md) |
| 10 | User Journey Map | [Hành trình](../../research/user-journey.md) và [luồng](../../design/assets/user-flow.png) |
| 11 | Product Backlog | [Backlog](../../product/backlog.md) và [MoSCoW](../../product/week-03-mvp-scope.md) |
| 12 | User Stories và AC | [Stories](../../product/user-stories.md), [AC](../../product/acceptance-criteria.md), [quyết định](../../product/decision-log.md) |
| 13 | UI/UX Prototype | [Tổng quan DS3](../../design/evidence/ds3-2026-12-01/overview.png) và [quy chuẩn](../../design/design-system.md) |
| 14 | Solution Architecture và Database Design | [Sơ đồ, ERD và SQL](SYSTEM.md) |

## Tuần 3 · Phát triển nền tảng

| STT | Hạng mục | Bằng chứng |
|---|---|---|
| 15 | Development Environment | [Công cụ và scripts](../../../package.json), [API](../../../apps/api/README.md) |
| 16 | Repository and project structure | [Repo](../../../README.md), [workspace](../../../pnpm-workspace.yaml) |
| 17 | Database and API foundation | [Migrations](../../../apps/api/migrations), [NestJS](../../../apps/api/src) |
| 18 | Initial working application | [Expo Router](../../../apps/mobile/src/app), [web](https://ai-travel-demo-alpha.vercel.app) |
| 19 | PR và code review | [Review #61](https://github.com/AITravel-Team/ai-travel/pull/61), [PR #90](https://github.com/AITravel-Team/ai-travel/pull/90) |

## Tuần 4 · Tích hợp

| STT | Hạng mục | Bằng chứng |
|---|---|---|
| 20 | Core MVP features | [Chức năng](../../../apps/mobile/src/features) · chờ kết luận từng gate |
| 21 | Integrated frontend and backend | [Kiểm tra Cloud](TEST_REPORT.md) · còn thiếu E2E toàn luồng |
| 22 | Test Cases and Test Data | [Ca thử](../../../tests/qa/week4/test-cases), [bộ AI](../../../tests/ai-evaluation) |
| 23 | Unit and Integration Test Results | [480 bài kiểm thử](TEST_REPORT.md) |
| 24 | Updated technical documentation | [Kiến trúc](SYSTEM.md), [triển khai](../../../deploy/README.md) |

## Tuần 5 · Kiểm thử và phát hành

| STT | Hạng mục | Bằng chứng |
|---|---|---|
| 25 | Test Execution Report | [Theo từng môi trường và mốc](TEST_REPORT.md) |
| 26 | Defect Log | [Sổ gốc](../../../tests/qa/week4/issues/issues-and-retest-log.md), [việc cần thử lại](TEST_REPORT.md) |
| 27 | UAT Results | [Tám tác vụ](UAT.md), [phiếu CSV](uat-results.csv) · chờ người dùng thật |
| 28 | Deployed MVP | [Web](https://ai-travel-demo-alpha.vercel.app), [API](https://api-production-0462a32d.up.railway.app/health), [CI/CD](https://github.com/AITravel-Team/ai-travel/actions/runs/50323117277) |
| 29 | Release Notes | [Bản demo 18/12](RELEASE_NOTES.md) |
| 30 | Product Usage Guide | [Hướng dẫn và xử lý sự cố](GUIDE.md) |

## Tuần 6 · Đánh giá và trình bày

| STT | Hạng mục | Bằng chứng |
|---|---|---|
| 31 | Final Working Product | [Demo](https://ai-travel-demo-alpha.vercel.app) · chờ xác nhận cuối |
| 32 | Complete SDLC Artifact Repository | Mục lục này · bổ sung biên bản khi có |
| 33 | AI Skills Kit | [Kỹ năng, mẫu lệnh và cách kiểm tra](AI_SKILLS_KIT.md) |
| 34 | Product Value Assessment | [Bằng chứng và chỉ số](VALUE.md) · chờ đo người dùng |
| 35 | Final Presentation | [Chín phần Markdown](PRESENTATION.md) · chưa có tệp PowerPoint |
| 36 | Team Retrospective | [Khung 20 phút](RETRO.md) · chờ nhóm họp |

## Trước khi báo cáo

1. Kiểm tra link demo trên mạng trình bày. Dùng tài khoản thử, ngày tương lai, không chiếu thông tin đăng nhập.
2. Chạy U01–U08, ghi cả lần thất bại và lưu bản ghi đã ẩn danh. Cập nhật kết quả và cách tính vào VALUE.
3. Họp nhóm, ghi người nhận việc và thời hạn. PO ghi rõ phạm vi đồng ý và phần chưa đạt.
4. Nếu code đổi sau mốc này, cập nhật commit, lần CI và kiểm tra lại luồng bị ảnh hưởng. Chỉ dùng kết quả của phiên bản tương ứng.
