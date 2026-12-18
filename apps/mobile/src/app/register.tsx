import { useRouter } from 'expo-router';
import { AuthFormScreen } from '../features/auth/AuthFormScreen';

export default function Register() {
  const router = useRouter();
  return (
    <AuthFormScreen
      mode="register"
      onDone={() => router.replace({ pathname: '/login', params: { registered: '1' } })}
      onBack={() => router.replace('/personal')}
      onSwitchMode={() => router.replace('/login')}
    />
  );
}
