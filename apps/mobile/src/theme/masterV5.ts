// MASTER V5. Approved semantic surfaces take precedence over Stitch's generic containers.
const colors = {
  primary: '#193D38', primaryInk: '#102925', brand: '#A63232', brandInk: '#6E1D1D',
  background: '#FAF7F0', surface: '#FFFFFF', accent: '#C59A53', accentInk: '#5A4218',
  text: '#1C1A17', secondary: '#59554E', outline: '#77736C', divider: '#DDD5C7',
  low: '#F3EFE4', muted: '#EAE3D3', high: '#DFD6C3',
  successSurface: '#E3EFEC', errorSurface: '#F9E6E6', warningSurface: '#F6EFE0',
  warning: '#854D0E', overlay: 'rgba(28,26,23,0.76)',
} as const;

const scale = (fontSize: number, lineHeight: number, letterSpacing = 0) =>
  ({ fontSize, lineHeight, letterSpacing });

export const v5 = {
  colors,
  families: { editorial: 'Noto Serif', body: 'Be Vietnam Pro', numeric: 'JetBrains Mono' },
  type: {
    displayLarge: scale(34,42,-0.5), displayMobile: scale(28,35,-0.35),
    headlineLarge: scale(24,31,-0.25), headlineMedium: scale(20,26,-0.2),
    headlineSmall: scale(17,23,-0.1), titleMedium: scale(15,21),
    bodyLarge: scale(15,22), bodyMedium: scale(14,21), bodySmall: scale(12,18,0.1),
    labelLarge: scale(14,18,0.1), labelMedium: scale(13,18,0.1), labelSmall: scale(12,16,0.1),
    monoMedium: scale(13,18), monoSmall: scale(12,16),
  },
  space: { xs:4, sm:8, md:12, lg:16, xl:20, page:20, section:24, xxl:32, xxxl:48 },
  radius: { sm:8, control:12, card:16, hero:20, full:9999 },
  icon: { small:16, inline:20, nav:24, large:32 },
  touch:48,
  layout: { edges:['top','bottom'], maxWidth:600, webMaxWidth:1280, destinationTileMaxWidth:320, destinationTileDetailsHeight:168, webTop:24, heroMediaHeight:198 },
  shadow: { shadowColor:colors.text, shadowOpacity:0.08, shadowOffset:{width:0,height:2}, shadowRadius:4, elevation:2 },
  motion: { state:120, enter:220, exit:150 },
} as const;
