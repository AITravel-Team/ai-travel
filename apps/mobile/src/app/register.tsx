import { useRouter } from 'expo-router';
import { AuthFormScreen } from '../features/auth/AuthFormScreen';

export default function Register() {
  const router = useRouter();
  return (
    <AuthFormScreen
      mode="register"
      onDone={() => router.replace('/personal')}
      onBack={() => router.replace('/personal')}
      onSwitchMode={() => router.replace('/login')}
    />
  );
}
