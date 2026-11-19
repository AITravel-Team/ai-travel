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
| src/mocks | Fixture content M02, AI review M08; hiện trống |
| src/prototype | State demo/orchestration M09; hiện trống |

Chỉ có shell kỹ thuật `features/foundation`. Theme tạm dùng kiểm tra nền, không phải values đã duyệt của Design System.
Không có provider AI/API/MySQL, store, form, itinerary, local persistence hoặc fixture nghiệp vụ.
OQ-01–04 và contracts vẫn chưa được chốt; không lấy shell này làm bằng chứng hoàn thành MVP.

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
