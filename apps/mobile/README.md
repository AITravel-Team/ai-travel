# AI Travel Mobile

Nền Expo SDK 58 + React Native + TypeScript, dùng Expo Router tại `src/app/`.
Yêu cầu người dùng hiện tại cho phép dựng nền frontend; không phê duyệt thêm OQ hoặc hành vi sản phẩm.
Nguồn: D03/D05/D10 và task nền W2-09 trong [kế hoạch](../../docs/planning/week-02-plan.md).

## Chạy từ gốc repository

```sh
pnpm install --frozen-lockfile
pnpm --filter @ai-travel/mobile dev
pnpm --filter @ai-travel/mobile android
pnpm --filter @ai-travel/mobile web
pnpm --filter @ai-travel/mobile typecheck
pnpm --filter @ai-travel/mobile build
```

Android cần emulator đang chạy hoặc thiết bị có Expo Go tương thích SDK; iOS Simulator cần macOS.
Web export/compile không thay thế kiểm thử thiết bị native. Node/pnpm theo package.json gốc.

## Cấu trúc và ownership

| Thư mục | Trách nhiệm / owner dự kiến |
| --- | --- |
| src/app | Route wrappers/navigation, M09 |
| src/components/ui | UI dùng chung, M05 |
| src/theme | Tokens/theme, M04 |
| src/features | Màn hình; M06 Part A, M07 Part B |
| src/mocks | Fixtures/scenarios mock M02/M08, dùng cho generation/tests |
| src/prototype | Provider giữ current/draft reducer, generation và storage orchestration M09 |

Prototype tích hợp local có Input → Mock Generation → Timeline → Draft → Check → Review/Confirm → Save/Reopen; không gọi API AI/backend/MySQL. Bản frontend hiện tại dùng Design System v2.1, font hệ thống, light theme và Bottom Navigation năm mục theo phạm vi PO đã duyệt. Bản nháp không lưu lâu dài. Save/Reopen chỉ hỗ trợ schema 0.2, dữ liệu cũ bị báo lỗi và giữ nguyên.

Đọc [AGENTS](AGENTS.md), [AI Context](../../docs/product/ai-context.md), [Decision Log](../../docs/product/decision-log.md),
[Agent Guide](../../docs/planning/agent-guide.md) và [Design System](../../docs/design/design-system.md) trước task tiếp theo.
Không tự thêm dependency/shared files ngoài phạm vi task; không chứa secret server.

## Kiểm tra lần dựng nền

- Typecheck trực tiếp và qua Turborepo: đạt.
- Expo dependency compatibility check: đạt.
- Metro export Android/iOS/web: đạt; đây là bundle export, không phải native binary build hoặc kiểm thử thiết bị.
- Validator mobile-uiux-pro-max: chưa đạt (20/100). Báo ba màu literal tại nơi định nghĩa primitives trong theme và cảnh báo states trên shell/layout tĩnh. Consumers dùng semantic tokens; không sửa validator hoặc thêm states nghiệp vụ giả để nâng điểm. Contrast/target PASS của script không chứng minh a11y runtime.
- Chưa kiểm tra hiển thị, screen reader, text scaling hoặc điều hướng trên thiết bị/emulator.

Cài Router và dependencies theo [hướng dẫn Expo](https://docs.expo.dev/router/installation/); không thêm Metro override khi chưa cần theo [hướng dẫn monorepo](https://docs.expo.dev/guides/monorepos/).

## Kiểm tra bản tích hợp Week 2 local

```sh
pnpm typecheck
pnpm --filter @ai-travel/mobile test:week2
pnpm --filter @ai-travel/mobile exec expo start --web --port 8085
```

Node tests không thay thế kiểm thử ứng dụng. Panel kịch bản generation chỉ có ở bản __DEV__. Sau error có thể đổi kịch bản ở form rồi thử lại; unknown quay về form giữ input.

E2E scripts tại tests/e2e dùng Playwright cài riêng, không là dependency runtime. Cài tool ngoài repo, đặt PLAYWRIGHT_MODULE tới module playwright và EVIDENCE_DIR tới thư mục bằng chứng, sau đó chạy `node --experimental-strip-types apps/mobile/tests/e2e/week2.cjs` và `.../recovery-and-layout.cjs` từ root. Chrome cần có sẵn.

Kết quả và giới hạn: [Local Week 2 review](../../docs/testing/w2-10/frontend-v21/README.md). Native Android đang kẹt spinner Expo Go trong môi trường kiểm thử; iOS/thiết bị thật/cold-start offline và Figma pixel parity chưa được nghiệm thu. Không coi bundle export hoặc web tests là native PASS.

## Bản gửi review DS v2.1

Frontend được gửi dưới dạng Draft PR. Xem báo cáo kiểm thử và ma trận nghiệm thu phía trên; iOS runtime chưa nghiệm thu và cần kiểm thử lại trên thiết bị. Không coi export hoặc web tests là native PASS. Chạy `node apps/mobile/tests/e2e/v21.cjs` với PLAYWRIGHT_MODULE, EVIDENCE_DIR và BASE_URL đã thiết lập để kiểm tra các luồng năm tab.
