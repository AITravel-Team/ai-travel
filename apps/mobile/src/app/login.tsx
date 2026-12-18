import { useRouter } from 'expo-router';
import { AuthFormScreen } from '../features/auth/AuthFormScreen';

export default function Login() {
  const router = useRouter();
  // Return to whichever screen asked for sign-in (Personal, Assistant...).
  const back = () => (router.canGoBack() ? router.back() : router.replace('/personal'));
  return (
    <AuthFormScreen
      mode="login"
      hideNavigation
      onDone={back}
      onBack={back}
      onSwitchMode={() => router.replace('/register')}
    />
  );
}
