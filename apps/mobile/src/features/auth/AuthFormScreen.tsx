import { useRef, useState, type ComponentRef } from 'react';
import { Text, TextInput } from 'react-native';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { TextField } from '../../components/ui/TextField';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { Card } from '../../components/ui/V5Primitives';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t } from '../../theme';
import { useAuth } from '../../prototype/AuthProvider';
import {
  authErrorMessage,
  validateCredentials,
  PASSWORD_MAX,
  PASSWORD_MIN,
  type CredentialErrors,
} from '../../services/authApi';

export interface AuthFormScreenProps {
  mode: 'login' | 'register';
  onDone: () => void;
  onBack: () => void;
  onSwitchMode: () => void;
}

export function AuthFormScreen({ mode, onDone, onBack, onSwitchMode }: AuthFormScreenProps) {
  const auth = useAuth();
  const type = useComponentTypography();
  const register = mode === 'register';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<CredentialErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const inFlight = useRef(false);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const confirmRef = useRef<ComponentRef<typeof TextInput>>(null);

  const submit = async () => {
    if (inFlight.current) return;
    const nextErrors = validateCredentials(username, password, register ? confirm : undefined);
    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length) return;
    inFlight.current = true;
    setBusy(true);
    try {
      await (register ? auth.register(username, password) : auth.login(username, password));
      onDone();
    } catch (error) {
      setSubmitError(authErrorMessage(error));
      setPassword('');
      setConfirm('');
    } finally {
      inFlight.current = false;
      setBusy(false);
    }
  };

  const title = register ? 'Tạo tài khoản\nAI Travel.' : 'Chào mừng\nbạn trở lại.';
  return (
    <PrototypeLayout
      title={title}
      onBack={onBack}
      actions={
        <ActionButton
          label={register ? 'Tạo tài khoản' : 'Đăng nhập'}
          busy={busy}
          disabled={!auth.apiConfigured}
          onPress={() => void submit()}
        />
      }
    >
      {!auth.apiConfigured && (
        <FeedbackBanner
          severity="info"
          message="Cần kết nối API"
          detail="Bản này đang chạy dữ liệu mẫu, chưa kết nối máy chủ nên chưa đăng nhập được. Bạn vẫn dùng được chế độ khách."
        />
      )}
      {submitError && <FeedbackBanner severity="error" message={submitError} />}
      <Card>
        <TextField
          label="Tên tài khoản"
          required
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete="username"
          textContentType="username"
          returnKeyType="next"
          maxLength={32}
          editable={!busy}
          errorText={errors.username}
          helperText={register ? '3–32 ký tự: chữ không dấu, số, dấu chấm hoặc gạch dưới.' : undefined}
          onSubmitEditing={() => passwordRef.current?.focus()}
        />
        <TextField
          ref={passwordRef}
          label="Mật khẩu"
          required
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          autoCapitalize="none"
          autoCorrect={false}
          autoComplete={register ? 'new-password' : 'current-password'}
          textContentType={register ? 'newPassword' : 'password'}
          returnKeyType={register ? 'next' : 'done'}
          maxLength={PASSWORD_MAX}
          editable={!busy}
          errorText={errors.password}
          helperText={register ? `${PASSWORD_MIN}–${PASSWORD_MAX} ký tự.` : undefined}
          onSubmitEditing={() => (register ? confirmRef.current?.focus() : void submit())}
        />
        {register && (
          <TextField
            ref={confirmRef}
            label="Nhập lại mật khẩu"
            required
            value={confirm}
            onChangeText={setConfirm}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="new-password"
            textContentType="newPassword"
            returnKeyType="done"
            maxLength={PASSWORD_MAX}
            editable={!busy}
            errorText={errors.confirm}
            onSubmitEditing={() => void submit()}
          />
        )}
      </Card>
      <Text style={{ ...type.caption, color: t.color.text.secondary }}>
        {register
          ? 'Lịch trình đã lưu ở chế độ khách vẫn nằm trên máy này và không tự tải lên tài khoản. Chưa hỗ trợ khôi phục mật khẩu, hãy ghi nhớ mật khẩu của bạn.'
          : 'Đăng nhập để dùng trợ lý du lịch. Lịch trình đã lưu trên máy vẫn giữ nguyên.'}
      </Text>
      <TextAction
        label={register ? 'Đã có tài khoản? Đăng nhập' : 'Chưa có tài khoản? Tạo tài khoản'}
        onPress={onSwitchMode}
      />
    </PrototypeLayout>
  );
}
