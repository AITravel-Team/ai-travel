import { createContext, useContext } from 'react';
import type { PropsWithChildren } from 'react';
import type { TextStyle } from 'react-native';
import { Platform } from 'react-native';
import { semanticTheme } from '../../theme';

// M09 supplies registered faces only AFTER its font loader succeeds. No font loading here.
export interface ComponentFonts {
  displaySemiBold: string;
  numeric?: string;
  numericSmall?: string;
  bodyMedium?: string;
  bodyRegular: string;
  bodySemiBold: string;
  bodyBold: string;
}
const FontContext = createContext<ComponentFonts | undefined>(undefined);
export function ComponentFontProvider({
  fonts,
  children,
}: PropsWithChildren<{ fonts?: ComponentFonts }>) {
  return <FontContext.Provider value={fonts}>{children}</FontContext.Provider>;
}
export function useComponentTypography() {
  const fonts = useContext(FontContext);
  return Object.fromEntries(
    Object.entries(semanticTheme.typography).map(([role, token]) => {
      const { fontFamily: _family, fontFamilyFallback: _fallback, ...metrics } = token;
      const face = !fonts
        ? undefined
        : role === 'numericSmall' ? fonts.numericSmall ?? fonts.bodyRegular
        : role === 'numeric'
          ? fonts.numeric ?? fonts.bodySemiBold
          : token.fontWeight === '500'
            ? fonts.bodyMedium ?? fonts.bodyRegular
          : ['display', 'title', 'section'].includes(role)
          ? fonts.displaySemiBold
          : token.fontWeight === '700'
            ? fonts.bodyBold
            : token.fontWeight === '600'
              ? fonts.bodySemiBold
              : fonts.bodyRegular;
      // Registered static faces already encode weight; avoid synthetic native font variants.
      return [
        role,
        face
          ? { ...metrics, fontFamily: face, fontWeight: '400' }
          : Platform.OS === 'web'
            ? { ...metrics, fontFamily: 'system-ui' }
            : metrics,
      ];
    }),
  ) as Record<keyof typeof semanticTheme.typography, TextStyle>;
}
