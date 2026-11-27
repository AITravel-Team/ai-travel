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

// Official DS v2.1 (PO-2026-11-25-02). System fonts, one light theme.
export const theme = {
  color: {
    surface: { canvas: '#FFFFFF', default: '#FFFFFF', raised: '#FFFFFF', subtle: '#F3FAFB' },
    text: { primary: '#0B2B36', secondary: '#4A6670', inverse: '#FFFFFF', link: '#086B7C' },
    action: {
      primary: '#086B7C',
      primaryPressed: '#064E5C',
      onPrimary: '#FFFFFF',
      secondarySurface: '#F3FAFB',
      secondaryPressed: '#CDEDF3',
      onSecondary: '#086B7C',
      disabled: '#DCE7EA',
      onDisabled: '#435E67',
      selectedSurface: '#E3F6FA',
      selectedText: '#0B4F5C',
    },
    border: { default: '#0A8CA3', subtle: '#CFE7EB', error: '#B3261E', focus: '#064E5C' },
    feedback: {
      error: '#B3261E',
      onError: '#8C1D18',
      errorSurface: '#FDECEA',
      warning: '#714300',
      onWarning: '#714300',
      warningSurface: '#FFF4DC',
      success: '#14532D',
      onSuccess: '#14532D',
      successSurface: '#E6F4EA',
      info: '#0B4F5C',
      onInfo: '#0B4F5C',
      infoSurface: '#E3F6FA',
      unknown: '#334B55',
      onUnknown: '#334B55',
      unknownSurface: '#EDF2F4',
    },
    diff: {
      removed: '#8C1D18',
      removedSurface: '#FDECEA',
      added: '#14532D',
      addedSurface: '#E6F4EA',
    },
    decoration: {
      sea: '#22D3EE',
      lantern: '#FFB703',
      lanternSurface: '#FFF0CC',
      onLantern: '#7A4300',
    },
  },
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { control: 12, card: 16, panel: 20, pill: 999 },
  layout: { screenInset: 24, contentGap: 16, controlMinTarget: 48, controlMinHeight: 48 },
  typography: {
    title: { fontSize: 28, lineHeight: 36, fontWeight: '700' as const },
    day: { fontSize: 22, lineHeight: 28, fontWeight: '700' as const },
    body: { fontSize: 16, lineHeight: 24, fontWeight: '400' as const },
    bodyStrong: { fontSize: 16, lineHeight: 24, fontWeight: '700' as const },
    label: { fontSize: 14, lineHeight: 20, fontWeight: '500' as const },
    time: { fontSize: 16, lineHeight: 24, fontWeight: '700' as const },
    button: { fontSize: 16, lineHeight: 24, fontWeight: '700' as const },
    caption: { fontSize: 12, lineHeight: 16, fontWeight: '400' as const },
  },
} as const;
export type Theme = typeof theme;
