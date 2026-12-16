import { useRouter } from 'expo-router';
import { Text } from 'react-native';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
import { DiscoveryPhotoCredits } from '../features/discovery/DiscoveryMedia';
import { semanticTheme as t } from '../theme';
import { useComponentTypography } from '../components/ui/ComponentTypography';
export default function Credits() {
  const router = useRouter();
  const typography = useComponentTypography();
  return (
    <PrototypeLayout title="Về AI Travel" onBack={() => router.replace('/personal')}>
      <SectionHeading
        title="Lập lịch theo cách của bạn"
        subtitle="Bản dùng thử · Đà Nẵng – Hội An · 1–3 ngày. AI có thể tạo đề xuất; khi dịch vụ không khả dụng, thuật toán dự phòng được ghi rõ. Giờ, thời lượng và giá còn ước lượng; chưa có booking."
      />
      <SectionHeading
        title="Nguồn hình ảnh"
        subtitle="Ảnh được cắt khung và đổi kích thước; tác giả, nguồn và giấy phép được ghi bên dưới."
      />
      <DiscoveryPhotoCredits photos={['hoi-an', 'hoi-an-explore', 'my-khe', 'cau-rong']} />
      <Text style={{ ...typography.caption, color: t.color.text.secondary }}>
        Cormorant Garamond, Outfit và Plus Jakarta Sans được phân phối kèm giấy phép SIL Open Font License 1.1.
      </Text>
      <Text style={{ ...typography.caption, color: t.color.text.secondary }}>
        Nguồn ảnh không phải bằng chứng giá, giờ hoặc chất lượng lịch trình.
      </Text>
    </PrototypeLayout>
  );
}
