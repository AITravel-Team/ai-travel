import { useEffect, useRef, useState, type ComponentRef } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { TextField } from '../../components/ui/TextField';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { IconButton } from '../../components/ui/IconButton';
import { BottomNavigation } from '../../components/ui/BottomNavigation';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t, v5 } from '../../theme';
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
  const [hoveredMode, setHoveredMode] = useState<'login' | 'register' | null>(null);
  const [reduceMotion, setReduceMotion] = useState(false);
  const inFlight = useRef(false);
  const formTransition = useRef(new Animated.Value(1)).current;
  const passwordRef = useRef<ComponentRef<typeof TextInput>>(null);
  const confirmRef = useRef<ComponentRef<typeof TextInput>>(null);
  const { width } = useWindowDimensions();
  const wide = width >= 760;

  useEffect(() => {
    let active = true;
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (active) setReduceMotion(enabled);
    });
    return () => {
      active = false;
      subscription.remove();
    };
  }, []);

  useEffect(() => {
    formTransition.stopAnimation();
    if (reduceMotion) {
      formTransition.setValue(1);
      return;
    }

    formTransition.setValue(0);
    const animation = Animated.timing(formTransition, {
      toValue: 1,
      duration: v5.motion.enter,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: Platform.OS !== 'web',
    });
    animation.start();
    return () => animation.stop();
  }, [formTransition, mode, reduceMotion]);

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
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: wide ? 'center' : 'flex-start',
            padding: wide ? t.spacing['2xl'] : 0,
            paddingBottom: wide ? t.spacing['2xl'] : t.spacing.xl,
          }}
        >
          <View
            style={{
              width: '100%',
              maxWidth: wide ? 1120 : 520,
              minHeight: wide ? 640 : undefined,
              alignSelf: 'center',
              alignItems: 'stretch',
              flexDirection: wide ? 'row' : 'column',
              borderRadius: wide ? t.radius.readingSurface : 0,
              overflow: 'hidden',
              backgroundColor: t.color.surface.default,
              borderWidth: wide ? 1 : 0,
              borderColor: t.color.border.subtle,
            }}
          >
            <View
              style={{
                position: 'relative',
                flex: wide ? 1.05 : undefined,
                width: wide ? undefined : '100%',
                minWidth: 0,
                minHeight: wide ? 640 : 210,
                padding: wide ? t.spacing['2xl'] : t.spacing.lg,
                justifyContent: 'space-between',
                overflow: 'hidden',
              }}
            >
              <Image
                accessible={false}
                source={require('../../assets/r2/dragon-bridge.png')}
                resizeMode="cover"
                style={[StyleSheet.absoluteFill, { width: '100%', height: '100%' }]}
              />
              <View
                pointerEvents="none"
                style={[
                  StyleSheet.absoluteFill,
                  {
                    backgroundColor: t.color.text.primary,
                    opacity: 0.42,
                  },
                ]}
              />
              <View
                style={{
                  zIndex: 1,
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
                        width: 36,
                        height: 36,
                        borderRadius: t.radius.control,
                        backgroundColor: t.color.action.accent,
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <Text style={{ ...type.bodyStrong, color: t.color.action.onAccent }}>✦</Text>
                    </View>
                    <View>
                      <Text style={{ ...type.bodyStrong, color: t.color.surface.default }}>AI TRAVEL</Text>
                      <Text style={{ ...type.caption, color: t.color.surface.default }}>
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
                    backgroundColor: 'rgba(255,255,255,0.94)',
                  }}
                >
                  <Text style={{ ...type.label, color: t.color.text.primary }}>
                    Đà Nẵng – Hội An
                  </Text>
                </View>
              </View>

              <View style={{ zIndex: 1, gap: t.spacing.sm, maxWidth: 416 }}>
                <Text
                  accessibilityRole="header"
                  style={{
                    ...type.title,
                    color: t.color.surface.default,
                    fontSize: wide ? 38 : type.title.fontSize,
                    lineHeight: wide ? 46 : type.title.lineHeight,
                  }}
                >
                  {register ? 'Một hành trình,\nngàn trải nghiệm.' : 'Chào mừng\ntrở lại.'}
                </Text>
                <Text style={{ ...type.body, color: t.color.surface.default }}>
                  {register
                    ? 'Lưu hành trình của bạn và khám phá Đà Nẵng – Hội An.'
                    : 'Lên kế hoạch cho chuyến đi tiếp theo của bạn.'}
                </Text>
              </View>
            </View>

            <View
              style={{
                flex: wide ? 0.95 : undefined,
                width: wide ? undefined : '100%',
                alignSelf: 'stretch',
                minWidth: 0,
                justifyContent: 'center',
                padding: wide ? t.spacing['2xl'] : t.spacing.lg,
                paddingTop: wide ? t.spacing['2xl'] : t.spacing.xl,
                backgroundColor: t.color.surface.canvas,
              }}
            >
              <Animated.View
                style={{
                  justifyContent: 'center',
                  gap: t.spacing.lg,
                  opacity: formTransition,
                  transform: [
                    {
                      translateY: reduceMotion
                        ? 0
                        : formTransition.interpolate({
                            inputRange: [0, 1],
                            outputRange: [t.spacing.sm, 0],
                          }),
                    },
                  ],
                }}
              >
                {successMessage && <FeedbackBanner severity="success" message={successMessage} />}
                <View style={{ gap: t.spacing.xs }}>
                  <Text
                    accessibilityRole="header"
                    style={{ ...type.section, color: t.color.text.primary }}
                  >
                    {register ? 'Tạo tài khoản' : 'Đăng nhập'}
                  </Text>
                  <Text style={{ ...type.caption, color: t.color.text.secondary }}>
                    {register ? 'Chỉ vài bước để bắt đầu hành trình.' : 'Nhập thông tin để tiếp tục.'}
                  </Text>
                </View>

                {/* Segmented Mode Switcher */}
              <View
                style={{
                  flexDirection: 'row',
                  gap: t.spacing.xs,
                  padding: t.spacing.xs,
                  borderRadius: t.radius.media,
                  backgroundColor: v5.colors.low,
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
                      onHoverIn={() => setHoveredMode(tabMode)}
                      onHoverOut={() => setHoveredMode(null)}
                      onPress={() => {
                        if (!active) onSwitchMode();
                      }}
                      style={{
                        flex: 1,
                        minHeight: t.layout.controlMinHeight,
                        borderRadius: t.radius.control,
                        backgroundColor: active
                          ? t.color.surface.default
                          : hoveredMode === tabMode
                            ? t.color.surface.selected
                            : 'transparent',
                        alignItems: 'center',
                        justifyContent: 'center',
                        paddingHorizontal: t.spacing.md,
                        ...(active
                          ? {
                              shadowColor: t.color.text.primary,
                              shadowOpacity: 0.08,
                              shadowRadius: 4,
                              shadowOffset: { width: 0, height: 1 },
                              elevation: 1,
                            }
                          : {}),
                      }}
                    >
                      <Text
                        style={{
                          ...type.action,
                          color: active ? t.color.action.primary : t.color.text.secondary,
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
                  message="Máy chủ chưa kết nối"
                  detail="Đăng nhập tạm thời chưa khả dụng. Bạn vẫn có thể tiếp tục ở chế độ khách."
                />
              )}
              {submitError && <FeedbackBanner severity="error" message={submitError} />}

              <View style={{ gap: t.spacing.md }}>
                <TextField
                  label="Tên tài khoản"
                  labelPlacement="above"
                  required
                  value={username}
                  placeholder="Nhập tên tài khoản"
                  onChangeText={setUsername}
                  autoCapitalize="none"
                  autoCorrect={false}
                  autoComplete="username"
                  textContentType="username"
                  keyboardType="default"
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
                  labelPlacement="above"
                  required
                  value={password}
                  placeholder="Nhập mật khẩu"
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
                    labelPlacement="above"
                    required
                    value={confirm}
                    placeholder="Nhập lại mật khẩu"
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

                {register && (
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.sm }}>
                    {[
                      {
                        ok: lengthOk,
                        text: `${PASSWORD_MIN}–${PASSWORD_MAX} ký tự`,
                      },
                      {
                        ok: confirmOk,
                        text: 'Khớp mật khẩu',
                      },
                    ].map((item) => (
                      <View
                        key={item.text}
                        style={{
                          paddingHorizontal: t.spacing.md,
                          paddingVertical: t.spacing.xs,
                          borderRadius: t.radius.readingSurface,
                          backgroundColor: item.ok ? t.color.feedback.success.surface : t.color.surface.default,
                          borderWidth: 1,
                          borderColor: item.ok ? t.color.feedback.success.foreground : t.color.border.subtle,
                        }}
                      >
                        <Text
                          style={{
                            ...type.label,
                            color: item.ok ? t.color.feedback.success.foreground : t.color.text.secondary,
                          }}
                        >
                          {item.ok ? '✓ ' : '○ '}{item.text}
                        </Text>
                      </View>
                    ))}
                  </View>
                )}

                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  accessibilityState={{ selected: showPassword }}
                  onPress={() => setShowPassword((prev) => !prev)}
                  style={{
                    minHeight: t.layout.controlMinHeight,
                    alignSelf: 'flex-start',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ ...type.label, color: t.color.action.primary }}>
                    {showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                  </Text>
                </Pressable>
              </View>

              <View style={{ gap: t.spacing.sm }}>
                {auth.apiConfigured ? (
                  <>
                    <ActionButton
                      label={register ? 'Tạo tài khoản' : 'Đăng nhập'}
                      busy={busy}
                      disabled={busy}
                      onPress={() => void submit()}
                    />
                    {onContinueGuest && (
                      <ActionButton
                        label="Tiếp tục ở chế độ khách"
                        variant="secondary"
                        disabled={busy}
                        onPress={onContinueGuest}
                      />
                    )}
                  </>
                ) : (
                  <>
                    {onContinueGuest && (
                      <ActionButton
                        label="Tiếp tục ở chế độ khách"
                        disabled={busy}
                        onPress={onContinueGuest}
                      />
                    )}
                    <ActionButton
                      label={register ? 'Tạo tài khoản' : 'Đăng nhập'}
                      variant="secondary"
                      disabled
                      accessibilityHint="Đăng nhập sẽ khả dụng khi máy chủ được cấu hình."
                      onPress={() => void submit()}
                    />
                  </>
                )}
              </View>

              <TextAction
                label={register ? 'Đã có tài khoản? Đăng nhập' : 'Chưa có tài khoản? Tạo tài khoản'}
                onPress={onSwitchMode}
              />

              <Text style={{ ...type.caption, color: t.color.text.secondary, textAlign: 'center' }}>
                {register
                  ? 'Lịch trình của khách lưu trên thiết bị và không tự tải lên tài khoản.'
                  : 'Lịch trình đã lưu trên máy sẽ được giữ nguyên.'}
              </Text>
              </Animated.View>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {!hideNavigation && <BottomNavigation />}
    </SafeAreaView>
  );
}
