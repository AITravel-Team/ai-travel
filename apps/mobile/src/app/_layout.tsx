import { BrandFontProvider } from '../prototype/BrandFontProvider';
import { Stack, usePathname } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PrototypeProvider } from '../prototype/PrototypeProvider';
import { AuthProvider } from '../prototype/AuthProvider';
export default function RootLayout() {
  const path = usePathname();
  return (
    <SafeAreaProvider>
      <BrandFontProvider>
        <AuthProvider>
          <PrototypeProvider>
            <Stack screenOptions={{ headerShown: false, gestureEnabled: false }} />
            <StatusBar style={path === '/' ? 'light' : 'dark'} />
          </PrototypeProvider>
        </AuthProvider>
      </BrandFontProvider>
    </SafeAreaProvider>
  );
}
