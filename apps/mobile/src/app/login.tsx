import { useRouter } from 'expo-router';
import { AuthFormScreen } from '../features/auth/AuthFormScreen';

export default function Login() {
  const router = useRouter();
  return (
    <AuthFormScreen
      mode="login"
      onDone={() => router.replace('/personal')}
      onBack={() => router.replace('/personal')}
      onSwitchMode={() => router.replace('/register')}
    />
  );
}
