import { useRouter } from 'expo-router';
import { AuthFormScreen } from '../features/auth/AuthFormScreen';

export default function Register() {
  const router = useRouter();
  // Return to whichever screen asked for sign-up (Personal, Assistant...).
  const back = () => (router.canGoBack() ? router.back() : router.replace('/personal'));
  return (
    <AuthFormScreen
      mode="register"
      hideNavigation
      onDone={back}
      onBack={back}
      onSwitchMode={() => router.replace('/login')}
    />
  );
}
