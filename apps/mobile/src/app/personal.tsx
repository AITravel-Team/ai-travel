import { useEffect, useState } from 'react';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import {
  ActivityIndicator,
  Image,
  ImageBackground,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Card } from '../components/ui/V5Primitives';
import { useComponentTypography } from '../components/ui/ComponentTypography';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { FeedbackBanner } from '../components/ui/FeedbackBanner';
import { ActionButton } from '../components/ui/ActionButton';
import { TextField } from '../components/ui/TextField';
import { useAuth } from '../prototype/AuthProvider';
import { usePrototype } from '../prototype/PrototypeProvider';
import {
  loadProfilePrefs,
  saveProfilePrefs,
  type LocalProfilePrefs,
} from '../features/personal/profilePrefs';
import { semanticTheme as t, v5 } from '../theme';

const UTILITY_ROWS = [
  {
    icon: '🗂️',
    title: 'Chuyến đi đã lưu',
    sub: 'Xem lại lịch trình đã lưu trên thiết bị',
    route: '/saved-trips' as const,
  },
  {
    icon: '🛡️',
    title: 'Dữ liệu của tôi',
    sub: 'Hiểu cách lưu lịch trình & quyền riêng tư',
    route: '/privacy' as const,
  },
  {
    icon: '📖',
    title: 'Trợ giúp & Hướng dẫn',
    sub: 'Cách lập lịch, chỉnh sửa và lưu offline',
    route: '/help' as const,
  },
  {
    icon: 'ℹ️',
    title: 'Về AI Travel',
    sub: 'Giới hạn tính năng, nguồn ảnh và bản quyền',
    route: '/credits' as const,
  },
] as const;

export default function Personal() {
  const { state } = useAuth();
  if (state.status === 'restoring') return <ActivityIndicator accessibilityLabel="Đang kiểm tra đăng nhập" />;
  const profileKey = state.status === 'signedIn' ? 'user:' + state.username : 'guest';
  // Changing owner discards the editor, drafts and pending UI updates together.
  return <PersonalProfile key={profileKey} profileKey={profileKey} />;
}

function PersonalProfile({ profileKey }: { profileKey: string }) {
  const router = useRouter();
  const typography = useComponentTypography();
  const auth = useAuth();
  const { records, itinerary } = usePrototype();
  const [signingOut, setSigningOut] = useState(false);

  const account = auth.state.status === 'signedIn' ? auth.state : null;
  const [profileReady, setProfileReady] = useState(false);

  const [prefs, setPrefs] = useState<LocalProfilePrefs>({
    displayName: '',
    tagline: '',
    avatarUri: null,
  });
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [draftTagline, setDraftTagline] = useState('');
  const [draftAvatarUri, setDraftAvatarUri] = useState<string | null>(null);
  const [pickerError, setPickerError] = useState<string | null>(null);
  const [savingProfile, setSavingProfile] = useState(false);
  const [profileNotice, setProfileNotice] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void loadProfilePrefs(profileKey).then((loaded) => {
      if (active) {
        setPrefs(loaded);
        setProfileReady(true);
      }
    });
    return () => {
      active = false;
    };
  }, [profileKey]);

  const effectiveName =
    prefs.displayName.trim() || (account ? account.username : 'Khách trải nghiệm');
  const effectiveTagline =
    prefs.tagline.trim() ||
    (account
      ? `@${account.username} · Dữ liệu lưu trên thiết bị`
      : 'Khám phá tự do · Không bắt buộc đăng nhập');
  const avatarInitial = effectiveName.slice(0, 1).toUpperCase();

  const openEditor = () => {
    setDraftName(prefs.displayName);
    setDraftTagline(prefs.tagline);
    setDraftAvatarUri(prefs.avatarUri);
    setPickerError(null);
    setProfileNotice(null);
    setEditing(true);
  };

  const handlePickDeviceImage = async () => {
    setPickerError(null);
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) {
      setPickerError('Cần cấp quyền truy cập thư viện ảnh trên thiết bị để đổi ảnh đại diện.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      aspect: [1, 1],
      quality: 0.7,
    });
    if (!result.canceled && result.assets[0]?.uri) {
      setDraftAvatarUri(result.assets[0].uri);
    }
  };

  const handleSaveProfile = async () => {
    setSavingProfile(true);
    const next: LocalProfilePrefs = {
      displayName: draftName.trim().slice(0, 40),
      tagline: draftTagline.trim().slice(0, 60),
      avatarUri: draftAvatarUri,
    };
    try {
      await saveProfilePrefs(profileKey, next);
      setPrefs(next);
      setEditing(false);
      setProfileNotice('Đã cập nhật ảnh đại diện và tên hiển thị trên thiết bị.');
    } catch {
      setPickerError('Chưa lưu được hồ sơ. Vui lòng thử lại.');
    } finally {
      setSavingProfile(false);
    }
  };

  return (
    <PrototypeLayout title="Cá nhân">
      {/* Profile Hero Banner */}
      <View
        style={{
          borderRadius: t.radius.readingSurface,
          overflow: 'hidden',
          backgroundColor: t.color.text.primary,
          shadowColor: t.color.text.primary,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.12,
          shadowRadius: 16,
          elevation: 4,
        }}
      >
        <ImageBackground
          source={require('../assets/figma/hoi-an.png')}
          resizeMode="cover"
          style={{
            padding: t.spacing.lg,
            gap: t.spacing.md,
          }}
        >
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: t.color.text.primary, opacity: 0.62 },
            ]}
          />

          <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.md }}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Đổi ảnh đại diện và sửa tên"
              disabled={!profileReady}
                onPress={openEditor}
              style={{
                width: 68,
                alignItems: 'center',
              }}
            >
              <View
                style={{
                  width: 64,
                  height: 64,
                  borderRadius: 32,
                  backgroundColor: account ? t.color.action.accent : t.color.surface.default,
                  alignItems: 'center',
                  justifyContent: 'center',
                  overflow: 'hidden',
                  borderWidth: 2,
                  borderColor: t.color.surface.default,
                }}
              >
                {prefs.avatarUri ? (
                  <Image
                    source={{ uri: prefs.avatarUri }}
                    resizeMode="cover"
                    style={{ width: '100%', height: '100%' }}
                  />
                ) : (
                  <Text
                    style={{
                      ...typography.title,
                      color: account ? t.color.action.onAccent : t.color.text.primary,
                    }}
                  >
                    {avatarInitial}
                  </Text>
                )}
              </View>
              <View
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: 12,
                  marginTop: -20,
                  alignSelf: 'flex-end',
                  backgroundColor: t.color.action.accent,
                  borderWidth: 2,
                  borderColor: t.color.surface.default,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ ...typography.caption, color: t.color.action.onAccent }}>✎</Text>
              </View>
            </Pressable>

            <View style={{ flex: 1, gap: t.spacing.xs }}>
              <View
                style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: t.spacing.xs,
                }}
              >
                <Text
                  numberOfLines={1}
                  style={{ ...typography.section, color: t.color.surface.default, flexShrink: 1 }}
                >
                  {effectiveName}
                </Text>
                <View
                  style={{
                    paddingHorizontal: t.spacing.sm,
                    paddingVertical: t.spacing.xs,
                    borderRadius: t.radius.readingSurface,
                    backgroundColor: account ? t.color.action.accent : t.color.surface.default,
                  }}
                >
                  <Text
                    style={{
                      ...typography.caption,
                      color: account ? t.color.action.onAccent : t.color.text.primary,
                    }}
                  >
                    {account ? 'Thành viên' : 'Khách'}
                  </Text>
                </View>
              </View>
              <Text numberOfLines={2} style={{ ...typography.label, color: t.color.border.subtle }}>
                {effectiveTagline}
              </Text>
            </View>
          </View>

          {/* Unified Quick Stats Bar */}
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'stretch',
              borderRadius: t.radius.control,
              backgroundColor: t.color.surface.default,
              overflow: 'hidden',
            }}
          >
            <Pressable
              accessibilityRole="button"
              accessibilityLabel={`Chuyến đã lưu: ${records.length}`}
              onPress={() => router.push('/saved-trips')}
              style={({ pressed }) => ({
                flex: 1,
                minHeight: t.layout.controlMinHeight,
                backgroundColor: pressed ? t.color.surface.selected : t.color.surface.default,
                paddingHorizontal: t.spacing.md,
                paddingVertical: t.spacing.sm,
                alignItems: 'center',
                justifyContent: 'center',
                gap: t.spacing.xs,
              })}
            >
              <Text style={{ ...typography.bodyStrong, color: t.color.text.primary }}>
                {records.length} chuyến
              </Text>
              <Text style={{ ...typography.caption, color: t.color.text.secondary }}>
                Đã lưu offline
              </Text>
            </Pressable>

            <View
              style={{
                width: 1,
                backgroundColor: t.color.border.subtle,
                marginVertical: t.spacing.sm,
              }}
            />

            <Pressable
              accessibilityRole="button"
              accessibilityLabel={
                itinerary
                  ? `Lịch trình hiện tại: ${itinerary.days.length} ngày`
                  : 'Tạo lịch trình mới'
              }
              onPress={() => router.push(itinerary ? '/timeline' : '/trip-input')}
              style={({ pressed }) => ({
                flex: 1,
                minHeight: t.layout.controlMinHeight,
                backgroundColor: pressed ? t.color.surface.selected : t.color.surface.default,
                paddingHorizontal: t.spacing.md,
                paddingVertical: t.spacing.sm,
                alignItems: 'center',
                justifyContent: 'center',
                gap: t.spacing.xs,
              })}
            >
              <Text style={{ ...typography.bodyStrong, color: t.color.text.primary }}>
                {itinerary ? `${itinerary.days.length} ngày` : 'Chưa tạo'}
              </Text>
              <Text style={{ ...typography.caption, color: t.color.text.secondary }}>
                Lịch trình hiện tại
              </Text>
            </Pressable>
          </View>
        </ImageBackground>
      </View>

      {profileNotice && (
        <FeedbackBanner severity="success" message={profileNotice} />
      )}

      {/* Account Management Card */}
      <Card>
        {auth.state.status === 'restoring' ? (
          <View
            accessibilityLabel="Đang kiểm tra đăng nhập"
            style={{ alignItems: 'center', padding: t.spacing.md }}
          >
            <ActivityIndicator color={v5.colors.primary} />
          </View>
        ) : account ? (
          <View style={{ gap: t.spacing.md }}>
            {!account.verified && (
              <FeedbackBanner
                severity="warning"
                message="Chưa xác minh được phiên đăng nhập"
                detail="Không kết nối được máy chủ. Thông tin sẽ được kiểm tra lại khi có mạng."
              />
            )}
            <ActionButton
              variant="secondary"
              label="Đăng xuất tài khoản"
              busy={signingOut}
              onPress={() => {
                setSigningOut(true);
                void auth.logout().finally(() => setSigningOut(false));
              }}
            />
          </View>
        ) : auth.apiConfigured ? (
          <View style={{ gap: t.spacing.sm }}>
            <Text style={{ ...typography.bodyStrong, color: t.color.text.primary }}>
              Đồng bộ trải nghiệm với tài khoản
            </Text>
            <Text style={{ ...typography.label, color: t.color.text.secondary }}>
              Đăng nhập hoặc tạo tài khoản để dùng Trợ lý du lịch AI đầy đủ.
            </Text>
            <ActionButton label="Đăng nhập" onPress={() => router.push('/login')} />
            <ActionButton
              variant="outline"
              label="Tạo tài khoản mới"
              onPress={() => router.push('/register')}
            />
          </View>
        ) : (
          <FeedbackBanner
            severity="info"
            message="Đăng nhập cần kết nối API"
            detail="Bản này đang chạy dữ liệu mẫu nên chưa dùng được tài khoản."
          />
        )}
      </Card>

      {/* Featured AI Travel Assistant Card */}
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Mở Trợ lý du lịch AI"
        onPress={() => router.push('/assistant')}
        style={({ pressed }) => ({
          flexDirection: 'row',
          alignItems: 'center',
          gap: t.spacing.md,
          borderRadius: t.radius.readingSurface,
          padding: t.spacing.md,
          minHeight: t.layout.controlMinHeight,
          backgroundColor: pressed ? t.color.surface.selected : t.color.surface.default,
          borderWidth: 1,
          borderColor: t.color.border.subtle,
        })}
      >
        <Image
          source={require('../assets/r2/dragon-bridge.png')}
          resizeMode="cover"
          style={{
            width: 56,
            height: 56,
            borderRadius: t.radius.control,
          }}
        />
        <View style={{ flex: 1, gap: t.spacing.xs }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: t.spacing.xs }}>
            <View
              style={{
                paddingHorizontal: t.spacing.sm,
                paddingVertical: t.spacing.xs,
                borderRadius: t.radius.readingSurface,
                backgroundColor: t.color.action.accent,
              }}
            >
              <Text style={{ ...typography.caption, color: t.color.action.onAccent }}>AI</Text>
            </View>
            <Text style={{ ...typography.bodyStrong, color: t.color.text.primary }}>
              Trợ lý du lịch thông minh
            </Text>
          </View>
          <Text style={{ ...typography.label, color: t.color.text.secondary }}>
            Hỏi nhanh giá vé, giờ mở cửa & gợi ý điểm đến
          </Text>
        </View>
        <Text style={{ ...typography.section, color: t.color.text.secondary }}>›</Text>
      </Pressable>

      {/* Grouped Utilities & Settings Card */}
      <View
        style={{
          borderRadius: t.radius.readingSurface,
          backgroundColor: t.color.surface.default,
          borderWidth: 1,
          borderColor: t.color.border.subtle,
          overflow: 'hidden',
        }}
      >
        {UTILITY_ROWS.map((row, index) => (
          <Pressable
            key={row.route}
            accessibilityRole="button"
            accessibilityLabel={row.title}
            onPress={() => router.push(row.route)}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: t.spacing.md,
              paddingHorizontal: t.spacing.md,
              paddingVertical: t.spacing.md,
              minHeight: t.layout.controlMinHeight,
              backgroundColor: pressed ? t.color.surface.selected : t.color.surface.default,
              borderTopWidth: index === 0 ? 0 : 1,
              borderTopColor: t.color.border.subtle,
            })}
          >
            <View
              style={{
                width: 40,
                height: 40,
                borderRadius: t.radius.control,
                backgroundColor: t.color.surface.canvas,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ ...typography.body }}>{row.icon}</Text>
            </View>
            <View style={{ flex: 1, gap: t.spacing.xs }}>
              <Text style={{ ...typography.bodyStrong, color: t.color.text.primary }}>
                {row.title}
              </Text>
              <Text style={{ ...typography.label, color: t.color.text.secondary }}>
                {row.sub}
              </Text>
            </View>
            <Text style={{ ...typography.section, color: t.color.text.secondary }}>›</Text>
          </Pressable>
        ))}
      </View>

      <Text
        style={{
          ...typography.caption,
          color: t.color.text.secondary,
          textAlign: 'center',
        }}
      >
        AI Travel · Đà Nẵng – Hội An · Lưu trữ offline trên thiết bị
      </Text>

      {/* Edit Profile Modal */}
      <Modal
        visible={editing}
        transparent
        animationType="slide"
        onRequestClose={() => setEditing(false)}
      >
        <View
          style={{
            flex: 1,
            backgroundColor: 'rgba(15, 23, 42, 0.55)',
            justifyContent: 'flex-end',
          }}
        >
          <View
            style={{
              backgroundColor: t.color.surface.default,
              borderTopLeftRadius: 24,
              borderTopRightRadius: 24,
              padding: t.spacing.lg,
              gap: t.spacing.md,
              maxHeight: '85%',
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <Text style={{ ...typography.section, color: t.color.text.primary }}>
                Chỉnh sửa hồ sơ
              </Text>
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Đóng chỉnh sửa hồ sơ"
                onPress={() => setEditing(false)}
                style={{
                  minHeight: t.layout.controlMinHeight,
                  minWidth: t.layout.controlMinHeight,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Text style={{ ...typography.bodyStrong, color: t.color.text.secondary }}>✕</Text>
              </Pressable>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ gap: t.spacing.md }}>
              <View style={{ alignItems: 'center', gap: t.spacing.sm }}>
                <Pressable
                  accessibilityRole="button"
                  accessibilityLabel="Chọn ảnh đại diện từ thiết bị"
                  onPress={() => void handlePickDeviceImage()}
                  style={{
                    width: 88,
                    height: 88,
                    borderRadius: 44,
                    overflow: 'hidden',
                    backgroundColor: t.color.action.accent,
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderWidth: 2,
                    borderColor: t.color.action.primary,
                  }}
                >
                  {draftAvatarUri ? (
                    <Image
                      source={{ uri: draftAvatarUri }}
                      resizeMode="cover"
                      style={{ width: '100%', height: '100%' }}
                    />
                  ) : (
                    <Text style={{ ...typography.title, color: t.color.action.onAccent }}>
                      {(draftName.trim() || effectiveName).slice(0, 1).toUpperCase()}
                    </Text>
                  )}
                </Pressable>
                <View style={{ flexDirection: 'row', gap: t.spacing.sm, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <ActionButton
                    variant="outline"
                    label="Chọn ảnh từ thiết bị"
                    onPress={() => void handlePickDeviceImage()}
                  />
                  {draftAvatarUri && (
                    <ActionButton
                      variant="secondary"
                      label="Xóa ảnh"
                      onPress={() => setDraftAvatarUri(null)}
                    />
                  )}
                </View>
                {pickerError && <FeedbackBanner severity="error" message={pickerError} />}
              </View>

              <TextField
                label="Tên hiển thị"
                value={draftName}
                onChangeText={setDraftName}
                placeholder={account ? account.username : 'Ví dụ: Minh Anh'}
                maxLength={40}
              />

              <TextField
                label="Giới thiệu ngắn"
                value={draftTagline}
                onChangeText={setDraftTagline}
                placeholder="Ví dụ: Thích khám phá phố cổ & ẩm thực"
                maxLength={60}
              />
            </ScrollView>

            <View style={{ gap: t.spacing.sm }}>
              <ActionButton
                label="Lưu hồ sơ"
                busy={savingProfile}
                onPress={() => void handleSaveProfile()}
              />
              <ActionButton
                variant="secondary"
                label="Hủy"
                disabled={savingProfile}
                onPress={() => setEditing(false)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </PrototypeLayout>
  );
}
