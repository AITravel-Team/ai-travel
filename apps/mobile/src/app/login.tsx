import { useLocalSearchParams, useRouter } from 'expo-router';
import { AuthFormScreen } from '../features/auth/AuthFormScreen';

export default function Login() {
  const router = useRouter();
  const { registered } = useLocalSearchParams<{ registered?: string }>();
  return (
    <AuthFormScreen
      mode="login"
      successMessage={registered === '1' ? 'Tạo tài khoản thành công. Hãy đăng nhập để tiếp tục.' : undefined}
      onDone={() => router.replace('/personal')}
      onBack={() => router.replace('/personal')}
      onSwitchMode={() => router.replace('/register')}
    />
  );
}
