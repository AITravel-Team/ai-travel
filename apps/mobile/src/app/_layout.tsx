import { BrandFontProvider } from '../prototype/BrandFontProvider';
import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PrototypeProvider } from '../prototype/PrototypeProvider';
export default function RootLayout() {
  const path = usePathname();
  return (
    <SafeAreaProvider>
      <BrandFontProvider>
        <PrototypeProvider>
          <Stack screenOptions={{ headerShown: false, gestureEnabled: false }} />
          <StatusBar style={path === '/' ? 'light' : 'dark'} />
        </PrototypeProvider>
      </BrandFontProvider>
    </SafeAreaProvider>
  );
}
