import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import type { PropsWithChildren } from 'react';
import { ComponentFontProvider } from '../components/ui/ComponentTypography';
const fonts = {
  Editorial700: require('../assets/fonts/NotoSerif-Bold.ttf'),
  Vietnam400: require('../assets/fonts/BeVietnamPro-Regular.ttf'),
  Vietnam500: require('../assets/fonts/BeVietnamPro-Medium.ttf'),
  Vietnam600: require('../assets/fonts/BeVietnamPro-SemiBold.ttf'),
  Vietnam700: require('../assets/fonts/BeVietnamPro-Bold.ttf'),
  Numeric500: require('../assets/fonts/JetBrainsMono-Medium.ttf'),
  Numeric600: require('../assets/fonts/JetBrainsMono-SemiBold.ttf'),
};
export function BrandFontProvider({ children }: PropsWithChildren) {
  const [loaded, error] = useFonts(fonts);
  useEffect(() => {
    if (error && __DEV__) console.warn('MASTER V5 fonts could not load; using system fallback.');
  }, [error]);
  return (
    <ComponentFontProvider
      fonts={
        loaded
          ? {
              displaySemiBold: 'Editorial700',
              numeric: 'Numeric600',
              numericSmall: 'Numeric500',
              bodyMedium: 'Vietnam500',
              bodyRegular: 'Vietnam400',
              bodySemiBold: 'Vietnam600',
              bodyBold: 'Vietnam700',
            }
          : undefined
      }
    >
      {children}
    </ComponentFontProvider>
  );
}
