import { useRouter } from 'expo-router';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/ui/V5Primitives';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
import { DiscoveryPhotoCredits } from '../features/discovery/DiscoveryMedia';
import { semanticTheme as t } from '../theme';
import { useComponentTypography } from '../components/ui/ComponentTypography';

export default function Credits() {
  const router = useRouter();
  const typography = useComponentTypography();
  return (
    <PrototypeLayout
      title="Về AI Travel"
      subtitle="Thông tin ứng dụng, nguồn ảnh & giấy phép"
      onBack={() => router.replace('/personal')}
    >
      {/* Visual Brand Banner */}
      <View
        style={{
          borderRadius: t.radius.readingSurface,
          overflow: 'hidden',
          backgroundColor: t.color.text.primary,
        }}
      >
        <ImageBackground
          source={require('../assets/r2/chua-cau.png')}
          resizeMode="cover"
          style={{ padding: t.spacing.lg, gap: t.spacing.xs }}
        >
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: t.color.text.primary, opacity: 0.62 },
            ]}
          />
          <View
            style={{
              alignSelf: 'flex-start',
              paddingHorizontal: t.spacing.sm,
              paddingVertical: t.spacing.xs,
              borderRadius: t.radius.readingSurface,
              backgroundColor: t.color.action.accent,
            }}
          >
            <Text style={{ ...typography.caption, color: t.color.action.onAccent }}>
              ✦ AI TRAVEL · SMART TRIP PLANNER
            </Text>
          </View>
          <Text style={{ ...typography.section, color: t.color.surface.default }}>
            Lập lịch theo cách của bạn
          </Text>
          <Text style={{ ...typography.label, color: t.color.border.subtle }}>
            Phạm vi thử nghiệm: Đà Nẵng – Hội An · 1–3 ngày
          </Text>
        </ImageBackground>
      </View>

      <Card>
        <SectionHeading
          title="Giới hạn & Nguồn dữ liệu"
          subtitle="AI có thể tạo đề xuất lịch trình; khi dịch vụ không khả dụng, thuật toán dự phòng sẽ được ghi rõ. Giờ mở cửa, thời lượng và giá vé mang tính ước lượng tham khảo; chưa hỗ trợ đặt chỗ (booking)."
        />
      </Card>

      <SectionHeading
        title="Nguồn hình ảnh"
        subtitle="Danh sách dưới đây ghi nguồn cho các ảnh có thông tin tác giả và giấy phép. Một số ảnh được cắt khung hoặc đổi kích thước."
      />
      <DiscoveryPhotoCredits photos={['hoi-an', 'hoi-an-explore', 'my-khe', 'cau-rong']} />

      <Card>
        <View style={{ gap: t.spacing.xs }}>
          <Text style={{ ...typography.bodyStrong, color: t.color.text.primary }}>
            Bộ chữ & Giấy phép
          </Text>
          <Text style={{ ...typography.caption, color: t.color.text.secondary }}>
            Noto Serif, Be Vietnam Pro và JetBrains Mono dùng theo SIL Open Font License 1.1.
            Cormorant Garamond, Outfit và Plus Jakarta Sans được phân phối kèm giấy phép SIL Open
            Font License 1.1.
          </Text>
          <Text style={{ ...typography.caption, color: t.color.text.secondary }}>
            Nguồn ảnh không phải bằng chứng giá, giờ mở cửa hoặc chất lượng lịch trình thực tế.
          </Text>
        </View>
      </Card>
    </PrototypeLayout>
  );
}
