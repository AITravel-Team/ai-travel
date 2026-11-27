import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { PrototypeProvider } from '../prototype/PrototypeProvider';
export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <PrototypeProvider>
        <Stack screenOptions={{ headerShown: false, gestureEnabled: false }} />
        <StatusBar style="dark" />
      </PrototypeProvider>
    </SafeAreaProvider>
  );
}
