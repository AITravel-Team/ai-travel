import { useState } from 'react';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { HeritageHomeScreen as HomeScreen } from '../features/discovery/HeritageHomeScreen';
import { AuthFormScreen } from '../features/auth/AuthFormScreen';
import { useAuth } from '../prototype/AuthProvider';
import { useDiscoveryCatalog } from '../prototype/useDiscoveryCatalog';
import { semanticTheme as t } from '../theme';
import { useComponentTypography } from '../components/ui/ComponentTypography';

export default function Home() {
  const router = useRouter();
  const auth = useAuth();
  const type = useComponentTypography();
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [registered, setRegistered] = useState(false);
  const { state, reload } = useDiscoveryCatalog();

  if (auth.state.status === 'restoring') {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: t.color.surface.canvas,
          alignItems: 'center',
          justifyContent: 'center',
          gap: t.spacing.md,
          padding: t.spacing.xl,
        }}
      >
        <Text style={{ ...type.title, color: t.color.action.primary }}>AI TRAVEL</Text>
        <ActivityIndicator color={t.color.action.primary} />
      </View>
    );
  }

  if (auth.state.status !== 'signedIn' && !auth.guestEntered) {
    return (
      <AuthFormScreen
        mode={authMode}
        hideNavigation
        onDone={() => {
          if (authMode === 'register') {
            setRegistered(true);
            setAuthMode('login');
          }
        }}
        onSwitchMode={() => {
          setRegistered(false);
          setAuthMode((m) => (m === 'login' ? 'register' : 'login'));
        }}
        onContinueGuest={auth.enterGuestMode}
        successMessage={authMode === 'login' && registered ? 'Tạo tài khoản thành công. Hãy đăng nhập để tiếp tục.' : undefined}
      />
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <HomeScreen
        state={state}
        onRetry={reload}
        onOpenExplore={() => router.replace('/explore')}
        onOpenDestination={(id) => router.push({ pathname: '/destination', params: { id } })}
        onOpenPlanner={() => router.replace('/trip-input')}
        onOpenAssistant={() => router.push('/assistant')}
      />
      <View
        pointerEvents="box-none"
        style={{
          position: 'absolute',
          bottom: 84,
          width: '100%',
          paddingHorizontal: t.spacing.lg,
          alignItems: 'flex-end',
        }}
      >
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Mở bong bóng chat Trợ lý AI"
          onPress={() => router.push('/assistant')}
          style={({ pressed }) => ({
            width: 56,
            height: 56,
            borderRadius: 28,
            backgroundColor: pressed ? t.color.action.primaryPressed : t.color.action.primary,
            borderWidth: 2,
            borderColor: t.color.surface.default,
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: t.color.text.primary,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.28,
            shadowRadius: 16,
            elevation: 8,
          })}
        >
          <Text style={{ ...type.bodyStrong, color: t.color.action.accent }}>✦</Text>
          <Text style={{ ...type.caption, color: t.color.surface.default }}>AI</Text>
        </Pressable>
      </View>
    </View>
  );
}
