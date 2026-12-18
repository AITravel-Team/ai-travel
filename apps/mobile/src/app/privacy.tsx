import { useRouter } from 'expo-router';
import { ImageBackground, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/ui/V5Primitives';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { FeedbackBanner } from '../components/ui/FeedbackBanner';
import { useComponentTypography } from '../components/ui/ComponentTypography';
import { semanticTheme as t } from '../theme';

const PRIVACY_SECTIONS = [
  {
    icon: '📱',
    title: 'Lưu trữ trên thiết bị',
    body: 'Không cần đăng nhập để lập lịch. Lịch đã lưu nằm trên máy cho đến khi bạn xóa chuyến đi hoặc xóa dữ liệu ứng dụng. Chỉ lưu lịch đã xác nhận từ Timeline.',
  },
  {
    icon: '✨',
    title: 'Khi tạo lịch trình bằng AI',
    body: 'Trong chế độ kết nối API, nhu cầu chuyến đi, ngân sách và lựa chọn được gửi tới máy chủ và dịch vụ AI để tạo đề xuất. Không nhập tên, số điện thoại hoặc thông tin nhạy cảm.',
  },
  {
    icon: '🗺️',
    title: 'Bản đồ, định vị & chỉ đường',
    body: 'Nền bản đồ tải từ OpenStreetMap; thư viện bản đồ từ unpkg; tuyến đường qua FOSSGIS. Nút Vị trí của tôi chỉ xin quyền khi bạn bấm, lấy một lần và không theo dõi nền.',
  },
  {
    icon: '🔒',
    title: 'Log kỹ thuật & ngoại tuyến',
    body: 'Máy chủ chỉ ghi log kỹ thuật tối thiểu phục vụ chẩn đoán, không ghi API key hay thông tin nhạy cảm. Khi mất mạng, bạn vẫn mở lại được lịch đã lưu trên máy.',
  },
] as const;

export default function Privacy() {
  const router = useRouter();
  const type = useComponentTypography();
  return (
    <PrototypeLayout
      title="Dữ liệu của tôi"
      subtitle="Minh bạch cách lưu trữ & bảo vệ quyền riêng tư"
      onBack={() => router.replace('/personal')}
    >
      {/* Visual Hero Card */}
      <View
        style={{
          borderRadius: t.radius.readingSurface,
          overflow: 'hidden',
          backgroundColor: t.color.text.primary,
        }}
      >
        <ImageBackground
          source={require('../assets/figma/my-khe.png')}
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
            <Text style={{ ...type.caption, color: t.color.action.onAccent }}>
              🛡️ QUYỀN RIÊNG TƯ
            </Text>
          </View>
          <Text style={{ ...type.section, color: t.color.surface.default }}>
            Dữ liệu nằm trên thiết bị của bạn
          </Text>
          <Text style={{ ...type.label, color: t.color.border.subtle }}>
            Ưu tiên ngoại tuyến · Không theo dõi vị trí nền
          </Text>
        </ImageBackground>
      </View>

      {PRIVACY_SECTIONS.map((item) => (
        <Card key={item.title}>
          <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: t.spacing.md }}>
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
              <Text style={{ ...type.body }}>{item.icon}</Text>
            </View>
            <View style={{ flex: 1, gap: t.spacing.xs }}>
              <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>{item.title}</Text>
              <Text style={{ ...type.label, color: t.color.text.secondary }}>{item.body}</Text>
            </View>
          </View>
        </Card>
      ))}

      <FeedbackBanner
        severity="unknown"
        message="Dữ liệu cũ không tương thích"
        detail="Báo lỗi rõ ràng và giữ nguyên dữ liệu; không tự chuyển đổi, xóa hoặc ghi đè."
      />
    </PrototypeLayout>
  );
}
