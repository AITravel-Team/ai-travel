import { router } from 'expo-router';
import { Pressable, Text, View } from 'react-native';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
import { FeedbackBanner } from '../components/ui/FeedbackBanner';
import { theme as t } from '../theme';
export default function Personal() {
  const rows = [{ title: 'Dữ liệu của tôi', sub: 'Hiểu cách lưu lịch trên thiết bị', route: '/privacy' as const }, { title: 'Trợ giúp', sub: 'Lập lịch, chỉnh sửa và lưu', route: '/help' as const }, { title: 'Về AI Travel', sub: 'Prototype, giới hạn và nguồn ảnh', route: '/credits' as const }];
  return <PrototypeLayout title={'Đi theo cách\ncủa bạn.'}>
    <SectionHeading title="Bạn đang dùng chế độ khách" subtitle="Không cần tài khoản để bắt đầu." />
    <FeedbackBanner severity="info" message="Lịch trình trên thiết bị" detail="Lịch đã lưu có thể mở lại khi không có mạng. Chưa có đồng bộ tài khoản." />
    {rows.map(row => <Pressable key={row.route} accessibilityRole="button" accessibilityLabel={row.title} onPress={() => router.push(row.route)} style={({ pressed }) => ({ borderWidth: 1, borderColor: t.color.border.default, borderRadius: t.radius.card, padding: t.spacing.lg, minHeight: t.layout.controlMinHeight, backgroundColor: pressed ? t.color.action.selectedSurface : t.color.surface.canvas })}>
      <View style={{ gap: t.spacing.md }}><Text style={{ ...t.typography.bodyStrong, color: t.color.text.primary }}>{row.title}</Text><Text style={{ ...t.typography.label, color: t.color.text.secondary }}>{row.sub}</Text></View>
    </Pressable>)}
    <Text style={{ ...t.typography.caption, color: t.color.text.secondary }}>Không cần đăng nhập trong bản prototype.</Text>
  </PrototypeLayout>;
}
