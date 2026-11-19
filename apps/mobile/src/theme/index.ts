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
