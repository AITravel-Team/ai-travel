import { useState } from 'react';
import { Card } from '../components/ui/V5Primitives';
import { useComponentTypography } from '../components/ui/ComponentTypography';
import { useRouter } from 'expo-router';
import { ActivityIndicator, Pressable, Text, View } from 'react-native';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
import { FeedbackBanner } from '../components/ui/FeedbackBanner';
import { ActionButton } from '../components/ui/ActionButton';
import { useAuth } from '../prototype/AuthProvider';
import { semanticTheme as t, v5 } from '../theme';
export default function Personal() {
  const router = useRouter();
  const typography = useComponentTypography();
  const auth = useAuth();
  const [signingOut, setSigningOut] = useState(false);
  const rows = [
    {
      title: 'Trợ lý du lịch',
      sub: 'Hỏi về giá, giờ mở cửa và địa điểm',
      route: '/assistant' as const,
    },
    {
      title: 'Dữ liệu của tôi',
      sub: 'Hiểu cách lưu lịch trên thiết bị',
      route: '/privacy' as const,
    },
    { title: 'Trợ giúp', sub: 'Lập lịch, chỉnh sửa và lưu', route: '/help' as const },
    { title: 'Về AI Travel', sub: 'Giới hạn, nguồn ảnh và bản quyền', route: '/credits' as const },
  ];
  const account = auth.state.status === 'signedIn' ? auth.state : null;
  return (
    <PrototypeLayout title={'Đi theo cách\ncủa bạn.'}>
      <Card>
        {auth.state.status === 'restoring' ? (
          <View accessibilityLabel="Đang kiểm tra đăng nhập" style={{ alignItems: 'center', padding: t.spacing.md }}>
            <ActivityIndicator color={v5.colors.primary} />
          </View>
        ) : account ? (
          <>
            <SectionHeading
              title={`Xin chào, ${account.username}`}
              subtitle="Bạn đã đăng nhập. Lịch trình vẫn được lưu trên thiết bị này."
            />
            {!account.verified && (
              <FeedbackBanner
                severity="warning"
                message="Chưa xác minh được phiên đăng nhập"
                detail="Không kết nối được máy chủ. Thông tin sẽ được kiểm tra lại khi có mạng."
              />
            )}
            <ActionButton
              variant="secondary"
              label="Đăng xuất"
              busy={signingOut}
              onPress={() => {
                setSigningOut(true);
                void auth.logout().finally(() => setSigningOut(false));
              }}
            />
          </>
        ) : (
          <>
            <SectionHeading
              title="Bạn đang dùng chế độ khách"
              subtitle="Không cần tài khoản để khám phá và lập lịch."
            />
            {auth.apiConfigured ? (
              <View style={{ gap: t.spacing.sm }}>
                <ActionButton label="Đăng nhập" onPress={() => router.push('/login')} />
                <ActionButton
                  variant="outline"
                  label="Tạo tài khoản"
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
          </>
        )}
        <FeedbackBanner
          severity="info"
          message="Lịch trình trên thiết bị"
          detail="Lịch đã lưu có thể mở lại khi không có mạng. Chưa có đồng bộ tài khoản."
        />
      </Card>
      {rows.map((row) => (
        <Pressable
          key={row.route}
          accessibilityRole="button"
          accessibilityLabel={row.title}
          onPress={() => router.push(row.route)}
          style={({ pressed }) => ({
            borderRadius: v5.radius.control,
            paddingHorizontal: v5.space.lg,

            paddingVertical: t.spacing.md,
            minHeight: t.layout.controlMinHeight,
            backgroundColor: pressed ? t.color.surface.selected : v5.colors.surface,
          })}
        >
          <View style={{ gap: t.spacing.xs }}>
            <Text style={{ ...typography.bodyStrong, color: t.color.text.primary }}>
              {row.title}  ›
            </Text>
            <Text style={{ ...typography.label, color: t.color.text.secondary }}>{row.sub}</Text>
          </View>
        </Pressable>
      ))}
      <Text style={{ ...typography.caption, color: t.color.text.secondary }}>
        AI Travel · Đà Nẵng và Hội An
      </Text>
    </PrototypeLayout>
  );
}
