import { useRouter } from 'expo-router';
import { Image, ImageBackground, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/ui/V5Primitives';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { ActionButton } from '../components/ui/ActionButton';
import { useComponentTypography } from '../components/ui/ComponentTypography';
import { semanticTheme as t } from '../theme';

const HELP_STEPS = [
  {
    step: 'Bước 01',
    title: 'Cho biết nhu cầu chuyến đi',
    body: 'Nhập khu vực (Đà Nẵng – Hội An), ngày đi, số ngày, số người và ngân sách. Các lựa chọn sở thích khác không bắt buộc.',
    image: require('../assets/figma/my-khe.png'),
  },
  {
    step: 'Bước 02',
    title: 'Xem, chỉnh sửa & xác nhận',
    body: 'Lịch do AI hoặc thuật toán dự phòng tạo có ghi rõ nguồn. Bạn có thể sửa bản nháp, kiểm tra xung đột và xác nhận cả nhóm trước khi áp dụng.',
    image: require('../assets/r2/dragon-bridge.png'),
  },
  {
    step: 'Bước 03',
    title: 'Lưu để mở lại khi mất mạng',
    body: 'Chọn Lưu trên Timeline để giữ lịch trình ngay trên thiết bị. Chuyến đã lưu luôn xem lại được kể cả khi không có kết nối mạng.',
    image: require('../assets/figma/hoi-an.png'),
  },
] as const;

export default function Help() {
  const router = useRouter();
  const type = useComponentTypography();

  return (
    <PrototypeLayout
      title="Trợ giúp & Hướng dẫn"
      subtitle="Ba bước đơn giản để lên lịch trình cùng AI Travel"
      onBack={() => router.replace('/personal')}
    >
      {/* Visual Hero Banner */}
      <View
        style={{
          borderRadius: t.radius.readingSurface,
          overflow: 'hidden',
          backgroundColor: t.color.text.primary,
        }}
      >
        <ImageBackground
          source={require('../assets/figma/destination-hero.png')}
          resizeMode="cover"
          style={{ padding: t.spacing.lg, gap: t.spacing.xs }}
        >
          <View
            pointerEvents="none"
            style={[
              StyleSheet.absoluteFill,
              { backgroundColor: t.color.text.primary, opacity: 0.6 },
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
              📖 HƯỚNG DẪN SỬ DỤNG
            </Text>
          </View>
          <Text style={{ ...type.section, color: t.color.surface.default }}>
            Một lịch trình, ba bước rõ ràng
          </Text>
          <Text style={{ ...type.label, color: t.color.border.subtle }}>
            Từ ý tưởng đến lịch trình chi tiết chỉ trong vài chạm
          </Text>
        </ImageBackground>
      </View>

      {HELP_STEPS.map((item) => (
        <Card key={item.step}>
          <View style={{ flexDirection: 'row', gap: t.spacing.md, alignItems: 'flex-start' }}>
            <Image
              source={item.image}
              resizeMode="cover"
              style={{
                width: 72,
                height: 72,
                borderRadius: t.radius.control,
              }}
            />
            <View style={{ flex: 1, gap: t.spacing.xs }}>
              <View
                style={{
                  alignSelf: 'flex-start',
                  paddingHorizontal: t.spacing.sm,
                  paddingVertical: t.spacing.xs,
                  borderRadius: t.radius.readingSurface,
                  backgroundColor: t.color.action.accent,
                }}
              >
                <Text style={{ ...type.caption, color: t.color.action.onAccent }}>{item.step}</Text>
              </View>
              <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>{item.title}</Text>
              <Text style={{ ...type.label, color: t.color.text.secondary }}>{item.body}</Text>
            </View>
          </View>
        </Card>
      ))}

      <ActionButton
        label="Bắt đầu lập lịch ngay"
        onPress={() => router.push('/trip-input')}
      />
    </PrototypeLayout>
  );
}
