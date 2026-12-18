import { useRef, useState, type ComponentRef } from 'react';
import {
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { TextField } from '../../components/ui/TextField';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { IconButton } from '../../components/ui/IconButton';
import { BottomNavigation } from '../../components/ui/BottomNavigation';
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
  onBack?: () => void;
  onSwitchMode: () => void;
  onContinueGuest?: () => void;
  hideNavigation?: boolean;
  successMessage?: string;
}

const FEATURED_DESTINATIONS = [
  { name: 'Mỹ Khê', tag: 'Biển', source: require('../../assets/figma/my-khe.png') },
  { name: 'Hội An', tag: 'Phố cổ', source: require('../../assets/figma/hoi-an.png') },
  { name: 'Cầu Rồng', tag: 'Đà Nẵng', source: require('../../assets/r2/dragon-bridge.png') },
] as const;

export function AuthFormScreen({
  mode,
  onDone,
  onBack,
  onSwitchMode,
  onContinueGuest,
  hideNavigation = false,
  successMessage,
}: AuthFormScreenProps) {
  const auth = useAuth();
  const type = useComponentTypography();
  const register = mode === 'register';
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState<CredentialErrors>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const inFlight = useRef(false);
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const confirmRef = useRef<ComponentRef<typeof TextInput>>(null);

  const lengthOk = password.length >= PASSWORD_MIN && password.length <= PASSWORD_MAX;
  const confirmOk = password.length > 0 && confirm === password;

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

  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={{ flex: 1, backgroundColor: t.color.surface.canvas }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ paddingBottom: t.spacing.xl }}
        >
          {/* Full-bleed Hero Photography Header */}
          <ImageBackground
            source={require('../../assets/figma/destination-hero.png')}
            resizeMode="cover"
            style={{
              position: 'relative',
              minHeight: 256,
              backgroundColor: t.color.text.primary,
              overflow: 'hidden',
              justifyContent: 'space-between',
              paddingHorizontal: t.spacing.screenInset,
              paddingTop: t.spacing.lg,
              paddingBottom: t.spacing['2xl'],
            }}
          >
            <View
              pointerEvents="none"
              style={[
                StyleSheet.absoluteFill,
                {
                  backgroundColor: t.color.text.primary,
                  opacity: 0.58,
                },
              ]}
            />

            {/* Top Brand & Region Row */}
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: t.spacing.sm,
              }}
            >
              {onBack ? (
                <IconButton
                  label="Quay lại"
                  onPress={onBack}
                  source={require('../../assets/figma/back.png')}
                />
              ) : (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.sm }}>
                  <View
                    style={{
                      width: 40,
                      height: 40,
                      borderRadius: t.radius.control,
                      backgroundColor: t.color.action.accent,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <Text style={{ ...type.bodyStrong, color: t.color.action.onAccent }}>✦</Text>
                  </View>
                  <View>
                    <Text style={{ ...type.bodyStrong, color: t.color.surface.default }}>
                      AI TRAVEL
                    </Text>
                    <Text style={{ ...type.caption, color: t.color.border.subtle }}>
                      Smart Trip Planner
                    </Text>
                  </View>
                </View>
              )}
              <View
                style={{
                  paddingHorizontal: t.spacing.md,
                  paddingVertical: t.spacing.xs,
                  borderRadius: t.radius.readingSurface,
                  backgroundColor: t.color.surface.default,
                }}
              >
                <Text style={{ ...type.label, color: t.color.text.primary }}>
                  Đà Nẵng – Hội An
                </Text>
              </View>
            </View>

            {/* Hero Copy */}
            <View style={{ gap: t.spacing.xs, marginTop: t.spacing.lg }}>
              <Text accessibilityRole="header" style={{ ...type.title, color: t.color.surface.default }}>
                {register ? 'Bắt đầu hành trình.' : 'Chào mừng trở lại.'}
              </Text>
              <Text style={{ ...type.body, color: t.color.surface.default }}>
                {register
                  ? 'Tạo tài khoản miễn phí để dùng trợ lý AI và lưu lịch trình.'
                  : 'Đăng nhập để trò chuyện cùng trợ lý du lịch thông minh.'}
              </Text>
            </View>
          </ImageBackground>

          {/* Overlapping Main Container */}
          <View
            style={{
              marginTop: -t.spacing.xl,
              paddingHorizontal: t.spacing.lg,
              width: '100%',
              maxWidth: 520,
              alignSelf: 'center',
              gap: t.spacing.lg,
            }}
          >
            {/* Floating Auth Card */}
            <View
              style={{
                padding: t.spacing.xl,
                gap: t.spacing.lg,
                borderRadius: t.radius.readingSurface,
                borderWidth: 1,
                borderColor: t.color.border.subtle,
                backgroundColor: t.color.surface.default,
                shadowColor: t.color.text.primary,
                shadowOpacity: 0.1,
                shadowRadius: 16,
                shadowOffset: { width: 0, height: 8 },
                elevation: 4,
              }}
            >
              {successMessage && <FeedbackBanner severity="success" message={successMessage} />}
              {/* Segmented Mode Switcher */}
              <View
                style={{
                  flexDirection: 'row',
                  gap: t.spacing.xs,
                  padding: t.spacing.xs,
                  borderRadius: t.radius.control,
                  backgroundColor: t.color.surface.canvas,
                }}
              >
                {(
                  [
                    ['login', 'Đăng nhập'],
                    ['register', 'Đăng ký'],
                  ] as const
                ).map(([tabMode, tabLabel]) => {
                  const active = mode === tabMode;
                  return (
                    <Pressable
                      key={tabMode}
                      accessibilityRole="tab"
                      accessibilityState={{ selected: active }}
                      accessibilityLabel={tabLabel}
                      disabled={busy || active}
                      onPress={() => {
                        if (!active) onSwitchMode();
                      }}
                      style={{
                        flex: 1,
                        minHeight: t.layout.controlMinHeight,
                        borderRadius: t.radius.control,
                        backgroundColor: active ? t.color.action.primary : 'transparent',
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingHorizontal: t.spacing.md,
                      }}
                    >
                      <Text
                        style={{
                          ...type.action,
                          color: active ? t.color.surface.default : t.color.text.secondary,
                        }}
                      >
                        {tabLabel}
                      </Text>
                    </Pressable>
                  );
                })}
              </View>

              {!auth.apiConfigured && (
                <FeedbackBanner
                  severity="info"
                  message="Cần kết nối API"
                  detail="Bản này đang chạy dữ liệu mẫu, chưa kết nối máy chủ nên chưa đăng nhập được. Bạn vẫn dùng được chế độ khách."
                />
              )}
              {submitError && <FeedbackBanner severity="error" message={submitError} />}

              <View style={{ gap: t.spacing.md }}>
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
                  helperText={
                    register
                      ? '3–32 ký tự: chữ không dấu, số, dấu chấm hoặc gạch dưới.'
                      : undefined
                  }
                  onSubmitEditing={() => passwordRef.current?.focus()}
                />
                <TextField
                  ref={passwordRef}
                  label="Mật khẩu"
                  required
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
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
                    secureTextEntry={!showPassword}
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

                {/* Live Password Checklist in Register Mode */}
                {register && (
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.sm }}>
                    <View
                      style={{
                        paddingHorizontal: t.spacing.md,
                        paddingVertical: t.spacing.xs,
                        borderRadius: t.radius.readingSurface,
                        backgroundColor: lengthOk
                          ? t.color.feedback.success.surface
                          : t.color.surface.canvas,
                      }}
                    >
                      <Text
                        style={{
                          ...type.label,
                          color: lengthOk
                            ? t.color.feedback.success.foreground
                            : t.color.text.secondary,
                        }}
                      >
                        {lengthOk ? '✓' : '○'} {PASSWORD_MIN}–{PASSWORD_MAX} ký tự
                      </Text>
                    </View>
                    <View
                      style={{
                        paddingHorizontal: t.spacing.md,
                        paddingVertical: t.spacing.xs,
                        borderRadius: t.radius.readingSurface,
                        backgroundColor: confirmOk
                          ? t.color.feedback.success.surface
                          : t.color.surface.canvas,
                      }}
                    >
                      <Text
                        style={{
                          ...type.label,
                          color: confirmOk
                            ? t.color.feedback.success.foreground
                            : t.color.text.secondary,
                        }}
                      >
                        {confirmOk ? '✓' : '○'} Khớp mật khẩu
                      </Text>
                    </View>
                  </View>
                )}

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={{
                    minHeight: t.layout.controlMinHeight,
                    alignSelf: 'flex-start',
                    justifyContent: 'center',
                    paddingHorizontal: t.spacing.xs,
                  }}
                >
                  <Text style={{ ...type.label, color: t.color.action.primary }}>
                    {showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  </Text>
                </Pressable>
              </View>

              <View style={{ gap: t.spacing.sm }}>
                <ActionButton
                  label={register ? 'Tạo tài khoản' : 'Đăng nhập'}
                  busy={busy}
                  disabled={!auth.apiConfigured}
                  onPress={() => void submit()}
                />
                {onContinueGuest && (
                  <ActionButton
                    label="Tiếp tục với tư cách khách"
                    variant="secondary"
                    disabled={busy}
                    onPress={onContinueGuest}
                  />
                )}
              </View>
            </View>

            {/* Visual Destination Preview Strip */}
            <View
              style={{
                padding: t.spacing.lg,
                gap: t.spacing.md,
                borderRadius: t.radius.media,
                borderWidth: 1,
                borderColor: t.color.border.subtle,
                backgroundColor: t.color.surface.default,
              }}
            >
              <View
                style={{
                  flexDirection: 'row',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: t.spacing.sm,
                }}
              >
                <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
                  Điểm đến nổi bật
                </Text>
                <Text style={{ ...type.label, color: t.color.action.primary }}>
                  Đà Nẵng – Hội An
                </Text>
              </View>
              <View style={{ flexDirection: 'row', gap: t.spacing.sm }}>
                {FEATURED_DESTINATIONS.map((spot) => (
                  <View
                    key={spot.name}
                    style={{
                      flex: 1,
                      borderRadius: t.radius.control,
                      overflow: 'hidden',
                      borderWidth: 1,
                      borderColor: t.color.border.subtle,
                      backgroundColor: t.color.surface.canvas,
                    }}
                  >
                    <Image
                      source={spot.source}
                      resizeMode="cover"
                      style={{ width: '100%', height: 72 }}
                    />
                    <View style={{ padding: t.spacing.sm, gap: t.spacing.xs }}>
                      <Text style={{ ...type.label, color: t.color.text.primary }} numberOfLines={1}>
                        {spot.name}
                      </Text>
                      <Text style={{ ...type.caption, color: t.color.text.secondary }} numberOfLines={1}>
                        {spot.tag}
                      </Text>
                    </View>
                  </View>
                ))}
              </View>
            </View>

            {/* 2-Column Feature Cards */}
            <View style={{ flexDirection: 'row', gap: t.spacing.sm }}>
              <View
                style={{
                  flex: 1,
                  padding: t.spacing.md,
                  gap: t.spacing.xs,
                  borderRadius: t.radius.media,
                  backgroundColor: t.color.surface.selected,
                }}
              >
                <Text style={{ ...type.label, color: t.color.action.primary }}>✦ Trợ lý AI</Text>
                <Text style={{ ...type.caption, color: t.color.text.primary }}>
                  Hỏi đáp địa điểm, giờ mở cửa và gợi ý lịch trình.
                </Text>
              </View>
              <View
                style={{
                  flex: 1,
                  padding: t.spacing.md,
                  gap: t.spacing.xs,
                  borderRadius: t.radius.media,
                  backgroundColor: t.color.feedback.success.surface,
                }}
              >
                <Text style={{ ...type.label, color: t.color.feedback.success.foreground }}>
                  ✓ Lưu offline
                </Text>
                <Text style={{ ...type.caption, color: t.color.text.primary }}>
                  Xem lại lịch trình đã lưu ngay cả khi mất mạng.
                </Text>
              </View>
            </View>

            <Text style={{ ...type.caption, color: t.color.text.secondary }}>
              {register
                ? 'Lịch trình đã lưu ở chế độ khách vẫn nằm trên máy này và không tự tải lên tài khoản. Chưa hỗ trợ khôi phục mật khẩu, hãy ghi nhớ mật khẩu của bạn.'
                : 'Đăng nhập để dùng trợ lý du lịch. Lịch trình đã lưu trên máy vẫn giữ nguyên.'}
            </Text>

            <TextAction
              label={register ? 'Đã có tài khoản? Đăng nhập' : 'Chưa có tài khoản? Tạo tài khoản'}
              onPress={onSwitchMode}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {!hideNavigation && <BottomNavigation />}
    </SafeAreaView>
  );
}
