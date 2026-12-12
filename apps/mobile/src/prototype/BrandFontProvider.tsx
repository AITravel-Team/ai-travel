import { useFonts } from 'expo-font';
import { useEffect } from 'react';
import type { PropsWithChildren } from 'react';
import { ComponentFontProvider } from '../components/ui/ComponentTypography';
const fonts = {
  AITravelHeritage600: require('../assets/fonts/CormorantGaramond_600SemiBold.ttf'),
  AITravelOutfit600: require('../assets/fonts/Outfit_600SemiBold.ttf'),
  AITravelJakarta400: require('../assets/fonts/PlusJakartaSans_400Regular.ttf'),
  AITravelJakarta600: require('../assets/fonts/PlusJakartaSans_600SemiBold.ttf'),
  AITravelJakarta700: require('../assets/fonts/PlusJakartaSans_700Bold.ttf'),
};
export function BrandFontProvider({ children }: PropsWithChildren) {
  const [loaded, error] = useFonts(fonts);
  useEffect(() => {
    if (error && __DEV__) console.warn('DS3 fonts could not load; using system fallback.');
  }, [error]);
  return (
    <ComponentFontProvider
      fonts={
        loaded
          ? {
              displaySemiBold: 'AITravelHeritage600',
              bodyRegular: 'AITravelJakarta400',
              bodySemiBold: 'AITravelJakarta600',
              bodyBold: 'AITravelJakarta700',
            }
          : undefined
      }
    >
      {children}
    </ComponentFontProvider>
  );
}
