import { v5 } from './masterV5';
export { v5 };
const c = v5.colors;
export const primitiveTokens = {
  color: {
    navy:c.text, cobalt:c.primary, cobaltPressed:c.primaryInk, lime:c.successSurface,
    canvas:c.background, surface:c.surface, secondaryText:c.secondary,
    controlBorder:c.outline, subtleBorder:c.divider, selectedSurface:c.successSurface,
    disabledSurface:c.muted, disabledText:c.secondary, error:c.brand, errorSurface:c.errorSurface,
    warning:c.warning, warningSurface:c.warningSurface, success:c.primary, successSurface:c.successSurface,
    info:c.primaryInk, infoSurface:c.successSurface, unknown:c.accentInk, unknownSurface:c.warningSurface,
  },
  spacing: { 1:v5.space.xs, 2:v5.space.sm, 3:v5.space.md, 4:v5.space.lg,
    6:v5.space.section, 8:v5.space.xxl, 12:v5.space.xxxl },
  radius: { control:v5.radius.control, media:v5.radius.card, readingSurface:v5.radius.card },
  typography: {
    family: { display:v5.families.editorial, body:v5.families.body, fallback:'system' },
    weight: { regular:'400', medium:'500', semiBold:'600', bold:'700' },
    size: { display:v5.type.displayLarge, title:v5.type.displayMobile, section:v5.type.headlineMedium,
      body:v5.type.bodyMedium, action:v5.type.labelLarge, label:v5.type.labelMedium, navigation:v5.type.labelSmall },
  },
  focus: {
    button: { gap: 2 },
    field: { borderWidth: 2 },
  },
  controlMinHeight: v5.touch,
} as const;

// Tên semantic do M04 đề xuất, chờ M05 xác nhận.
export const semanticTheme = {
  color: {
    text: {
      primary: primitiveTokens.color.navy,
      secondary: primitiveTokens.color.secondaryText,
      disabled: primitiveTokens.color.disabledText,
    },
    surface: {
      canvas: primitiveTokens.color.canvas,
      default: primitiveTokens.color.surface,
      selected: primitiveTokens.color.selectedSurface,
      disabled: primitiveTokens.color.disabledSurface,
    },
    action: {
      primary: primitiveTokens.color.cobalt,
      primaryPressed: primitiveTokens.color.cobaltPressed,
      accent: primitiveTokens.color.lime,
      onAccent: primitiveTokens.color.navy,
      selectedSurface: primitiveTokens.color.selectedSurface,
      disabledSurface: primitiveTokens.color.disabledSurface,
    },
    border: {
      control: primitiveTokens.color.controlBorder,
      subtle: primitiveTokens.color.subtleBorder,
      focus: primitiveTokens.color.cobalt,
    },
    feedback: {
      error: { foreground: primitiveTokens.color.error, surface: primitiveTokens.color.errorSurface },
      warning: {
        foreground: primitiveTokens.color.warning,
        surface: primitiveTokens.color.warningSurface,
      },
      success: {
        foreground: primitiveTokens.color.success,
        surface: primitiveTokens.color.successSurface,
      },
      info: { foreground: primitiveTokens.color.info, surface: primitiveTokens.color.infoSurface },
      unknown: {
        foreground: primitiveTokens.color.unknown,
        surface: primitiveTokens.color.unknownSurface,
        borderStyle: 'dashed',
        requiresLabel: true,
      },
    },
  },
  spacing: {
    xs: primitiveTokens.spacing[1],
    sm: primitiveTokens.spacing[2],
    md: primitiveTokens.spacing[3],
    lg: primitiveTokens.spacing[4],
    xl: primitiveTokens.spacing[6],
    '2xl': primitiveTokens.spacing[8],
    '3xl': primitiveTokens.spacing[12],
    screenInset: v5.space.page,
  },
  radius: primitiveTokens.radius,
  layout: { controlMinHeight: primitiveTokens.controlMinHeight },
  focus: {
    button: {
      ringColor: primitiveTokens.color.navy,
      gapColor: primitiveTokens.color.surface,
      gap: primitiveTokens.focus.button.gap,
    },
    field: {
      borderColor: primitiveTokens.color.cobalt,
      borderWidth: primitiveTokens.focus.field.borderWidth,
      borderPlacement: 'inside',
      outerBuffer: true,
    },
  },
  typography: {
    display: {
      ...primitiveTokens.typography.size.display,
      fontFamily: primitiveTokens.typography.family.display,
      fontFamilyFallback: primitiveTokens.typography.family.fallback,
      fontWeight: primitiveTokens.typography.weight.bold,
    },
    title: {
      ...primitiveTokens.typography.size.title,
      fontFamily: primitiveTokens.typography.family.display,
      fontFamilyFallback: primitiveTokens.typography.family.fallback,
      fontWeight: primitiveTokens.typography.weight.bold,
    },
    section: {
      ...primitiveTokens.typography.size.section,
      fontFamily: primitiveTokens.typography.family.display,
      fontFamilyFallback: primitiveTokens.typography.family.fallback,
      fontWeight: primitiveTokens.typography.weight.bold,
    },
    body: {
      ...primitiveTokens.typography.size.body,
      fontFamily: primitiveTokens.typography.family.body,
      fontFamilyFallback: primitiveTokens.typography.family.fallback,
      fontWeight: primitiveTokens.typography.weight.regular,
    },
    bodyStrong: {
      ...v5.type.titleMedium,
      fontFamily: primitiveTokens.typography.family.body,
      fontFamilyFallback: primitiveTokens.typography.family.fallback,
      fontWeight: primitiveTokens.typography.weight.semiBold,
    },
    action: {
      ...primitiveTokens.typography.size.action,
      fontFamily: primitiveTokens.typography.family.body,
      fontFamilyFallback: primitiveTokens.typography.family.fallback,
      fontWeight: primitiveTokens.typography.weight.semiBold,
    },
    label: {
      ...primitiveTokens.typography.size.label,
      fontFamily: primitiveTokens.typography.family.body,
      fontFamilyFallback: primitiveTokens.typography.family.fallback,
      fontWeight: primitiveTokens.typography.weight.semiBold,
    },
    caption: {
      ...v5.type.bodySmall,
      fontFamily: primitiveTokens.typography.family.body,
      fontFamilyFallback: primitiveTokens.typography.family.fallback,
      fontWeight: primitiveTokens.typography.weight.regular,
    },
    numericSmall: {
      ...v5.type.monoSmall, fontFamily:v5.families.numeric,
      fontFamilyFallback:'monospace', fontWeight:primitiveTokens.typography.weight.medium,
    },
    numeric: {
      ...v5.type.monoMedium, fontFamily:v5.families.numeric,
      fontFamilyFallback:'monospace', fontWeight:primitiveTokens.typography.weight.semiBold,
    },
    navigation: {
      ...primitiveTokens.typography.size.navigation,
      fontFamily: primitiveTokens.typography.family.body,
      fontFamilyFallback: primitiveTokens.typography.family.fallback,
      fontWeight: primitiveTokens.typography.weight.medium,
    },
  },
} as const;

export const foundationTheme = {
  color: {
    surface: semanticTheme.color.surface.default,
    text: semanticTheme.color.text.primary,
    secondaryText: semanticTheme.color.text.secondary,
  },
  spacing: {
    contentGap: semanticTheme.spacing.lg,
    screenInset: semanticTheme.spacing.screenInset,
  },
  typography: {
    title: {
      fontSize: semanticTheme.typography.title.fontSize,
      lineHeight: semanticTheme.typography.title.lineHeight,
    },
    body: {
      fontSize: semanticTheme.typography.body.fontSize,
      lineHeight: semanticTheme.typography.body.lineHeight,
    },
  },
} as const;

// Compatibility export. Field LEGACY giữ giá trị cũ; field derived chờ M05 xác nhận.
export const theme = {
  color: {
    surface: {
      canvas: semanticTheme.color.surface.canvas,
      default: semanticTheme.color.surface.default,
      // M04-proposed, derived, chờ M05 xác nhận
      raised: semanticTheme.color.surface.default,
      // LEGACY, giá trị cũ, chưa có mapping DS3, chờ M05 xác nhận
      subtle: '#F3FAFB',
    },
    text: {
      primary: semanticTheme.color.text.primary,
      secondary: semanticTheme.color.text.secondary,
      // LEGACY, giá trị cũ, chưa có mapping DS3, chờ M05 xác nhận
      inverse: '#FFFFFF',
      // M04-proposed, derived, chờ M05 xác nhận
      link: semanticTheme.color.action.primary,
    },
    action: {
      primary: semanticTheme.color.action.primary,
      primaryPressed: semanticTheme.color.action.primaryPressed,
      // LEGACY, giá trị cũ, chưa có mapping DS3, chờ M05 xác nhận
      onPrimary: '#FFFFFF',
      // LEGACY, giá trị cũ, chưa có mapping DS3, chờ M05 xác nhận
      secondarySurface: '#F3FAFB',
      // LEGACY, giá trị cũ, chưa có mapping DS3, chờ M05 xác nhận
      secondaryPressed: '#CDEDF3',
      // LEGACY, giá trị cũ, chưa có mapping DS3, chờ M05 xác nhận
      onSecondary: '#086B7C',
      disabled: semanticTheme.color.action.disabledSurface,
      onDisabled: semanticTheme.color.text.disabled,
      selectedSurface: semanticTheme.color.action.selectedSurface,
      // M04-proposed, derived, chờ M05 xác nhận
      selectedText: semanticTheme.color.text.primary,
    },
    border: {
      default: semanticTheme.color.border.control,
      subtle: semanticTheme.color.border.subtle,
      error: semanticTheme.color.feedback.error.foreground,
      focus: semanticTheme.color.border.focus,
    },
    feedback: {
      error: semanticTheme.color.feedback.error.foreground,
      // M04-proposed, derived, chờ M05 xác nhận
      onError: semanticTheme.color.feedback.error.foreground,
      errorSurface: semanticTheme.color.feedback.error.surface,
      warning: semanticTheme.color.feedback.warning.foreground,
      // M04-proposed, derived, chờ M05 xác nhận
      onWarning: semanticTheme.color.feedback.warning.foreground,
      warningSurface: semanticTheme.color.feedback.warning.surface,
      success: semanticTheme.color.feedback.success.foreground,
      // M04-proposed, derived, chờ M05 xác nhận
      onSuccess: semanticTheme.color.feedback.success.foreground,
      successSurface: semanticTheme.color.feedback.success.surface,
      info: semanticTheme.color.feedback.info.foreground,
      // M04-proposed, derived, chờ M05 xác nhận
      onInfo: semanticTheme.color.feedback.info.foreground,
      infoSurface: semanticTheme.color.feedback.info.surface,
      unknown: semanticTheme.color.feedback.unknown.foreground,
      // M04-proposed, derived, chờ M05 xác nhận
      onUnknown: semanticTheme.color.feedback.unknown.foreground,
      unknownSurface: semanticTheme.color.feedback.unknown.surface,
    },
    // M04-proposed, derived, chờ M05 xác nhận
    diff: {
      // M04-proposed, derived, chờ M05 xác nhận
      removed: semanticTheme.color.feedback.error.foreground,
      // M04-proposed, derived, chờ M05 xác nhận
      removedSurface: semanticTheme.color.feedback.error.surface,
      // M04-proposed, derived, chờ M05 xác nhận
      added: semanticTheme.color.feedback.success.foreground,
      // M04-proposed, derived, chờ M05 xác nhận
      addedSurface: semanticTheme.color.feedback.success.surface,
    },
    // LEGACY, không thuộc DS3, giữ để DayHeader không vỡ, chờ M05 xác nhận mapping
    decoration: {
      sea: '#22D3EE',
      lantern: '#FFB703',
      lanternSurface: '#FFF0CC',
      onLantern: '#7A4300',
    },
  },
  spacing: {
    xs: semanticTheme.spacing.xs,
    sm: semanticTheme.spacing.sm,
    md: semanticTheme.spacing.lg,
    lg: semanticTheme.spacing.xl,
    xl: semanticTheme.spacing['2xl'],
  },
  radius: {
    control: primitiveTokens.radius.control,
    // LEGACY, giá trị cũ, chưa có mapping DS3, chờ M05 xác nhận
    card: 16,
    // LEGACY, giá trị cũ, chưa có mapping DS3, chờ M05 xác nhận
    panel: 20,
    // LEGACY, giá trị cũ, chưa có mapping DS3, chờ M05 xác nhận
    pill: 999,
  },
  layout: {
    screenInset: semanticTheme.spacing.screenInset,
    contentGap: semanticTheme.spacing.lg,
    controlMinTarget: semanticTheme.layout.controlMinHeight,
    controlMinHeight: semanticTheme.layout.controlMinHeight,
  },
  typography: {
    title: {
      fontSize: semanticTheme.typography.title.fontSize,
      lineHeight: semanticTheme.typography.title.lineHeight,
      fontWeight: semanticTheme.typography.title.fontWeight,
    },
    day: {
      fontSize: semanticTheme.typography.section.fontSize,
      lineHeight: semanticTheme.typography.section.lineHeight,
      fontWeight: semanticTheme.typography.section.fontWeight,
    },
    body: {
      fontSize: semanticTheme.typography.body.fontSize,
      lineHeight: semanticTheme.typography.body.lineHeight,
      fontWeight: semanticTheme.typography.body.fontWeight,
    },
    bodyStrong: {
      fontSize: semanticTheme.typography.bodyStrong.fontSize,
      lineHeight: semanticTheme.typography.bodyStrong.lineHeight,
      fontWeight: semanticTheme.typography.bodyStrong.fontWeight,
    },
    label: {
      fontSize: semanticTheme.typography.label.fontSize,
      lineHeight: semanticTheme.typography.label.lineHeight,
      fontWeight: semanticTheme.typography.label.fontWeight,
    },
    time: {
      fontSize: semanticTheme.typography.bodyStrong.fontSize,
      lineHeight: semanticTheme.typography.bodyStrong.lineHeight,
      fontWeight: semanticTheme.typography.bodyStrong.fontWeight,
    },
    button: {
      fontSize: semanticTheme.typography.action.fontSize,
      lineHeight: semanticTheme.typography.action.lineHeight,
      fontWeight: semanticTheme.typography.action.fontWeight,
    },
    caption: {
      fontSize: semanticTheme.typography.caption.fontSize,
      lineHeight: semanticTheme.typography.caption.lineHeight,
      fontWeight: semanticTheme.typography.caption.fontWeight,
    },
  },
} as const;

export type Theme = typeof theme;
