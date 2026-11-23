// Temporary foundation values; not the approved product Design Tokens Contract.
const primitives = {
  white: '#FFFFFF',
  ink: '#17202A',
  muted: '#414D5C',
  space4: 16,
  space6: 24,
} as const;

export const foundationTheme = {
  color: {
    surface: primitives.white,
    text: primitives.ink,
    secondaryText: primitives.muted,
  },
  spacing: { contentGap: primitives.space4, screenInset: primitives.space6 },
  typography: { title: { fontSize: 28, lineHeight: 36 }, body: { fontSize: 16, lineHeight: 24 } },
} as const;

// W2-04 (Issue #15) -- theme dùng chung, M04 sở hữu.
// CHỈ chứa phạm vi đã approved by PO (PO-2026-11-20-01):
//   T-02 hướng chàm-vàng nghệ / nền trắng, T-03 font hệ thống, T-04 spacing + radius (có điều kiện mobile).
// Font hệ thống = không đặt fontFamily tùy chỉnh và không tải font.
// BLOCKED, chưa đưa vào đây vì còn Proposed/TBD, chờ M01 duyệt (xem design-system.md#tokens):
//   HEX màu (text/action/border/feedback/diff/evidence), typography scale, elevation,
//   layout.screenInset/contentGap/controlMinTarget/controlMinHeight, tabular numbers.
// Một theme duy nhất, không dark theme. Component chỉ đọc `theme` (semantic), không đọc `palette`.
const palette = {
  white: '#FFFFFF',
} as const;

const scale = {
  space1: 4,
  space2: 8,
  space4: 16,
  space6: 24,
  space8: 32,
  radius12: 12,
  radius16: 16,
  radius20: 20,
  radiusPill: 999,
} as const;

export const theme = {
  color: {
    // Hướng nền trắng đã approved (T-02); alias raised/elevation còn review.
    surface: { canvas: palette.white, default: palette.white },
  },
  spacing: {
    xs: scale.space1,
    sm: scale.space2,
    md: scale.space4,
    lg: scale.space6,
    xl: scale.space8,
  },
  radius: {
    control: scale.radius12,
    card: scale.radius16,
    panel: scale.radius20,
    pill: scale.radiusPill,
  },
} as const;

export type Theme = typeof theme;
