import { router, useLocalSearchParams } from 'expo-router';
import { Text } from 'react-native';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { TravelMedia, destinations, SectionHeading } from '../components/ui/TravelMedia';
import { ActionButton } from '../components/ui/ActionButton';
import { TextAction } from '../components/ui/TextAction';
import { FeedbackBanner } from '../components/ui/FeedbackBanner';
import { theme as t } from '../theme';
export default function Destination() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const key = id === 'my-khe' ? 'my-khe' : 'hoi-an';
  const d = destinations[key];
  return <PrototypeLayout title={d.name} onBack={() => router.replace('/explore')} actions={<ActionButton label="Lập kế hoạch chuyến đi" onPress={() => router.replace('/trip-input')} />}>
    <Text style={{ ...t.typography.label, color: t.color.text.link }}>{d.subtitle.toLocaleUpperCase('vi')}</Text>
    <TravelMedia destination={key} />
    <SectionHeading title={d.description} />
    <Text style={{ ...t.typography.body, color: t.color.text.secondary }}>Tìm cảm hứng cho chuyến đi Đà Nẵng – Hội An theo nhịp của bạn.</Text>
    <FeedbackBanner severity="info" message="Trước khi lên kế hoạch" detail="Giá, giờ và điều kiện hoạt động chưa được xác minh. Màn này không tự thêm hoặc thay địa điểm trong lịch." />
    <TextAction label="Nguồn ảnh và nội dung" onPress={() => router.push('/credits')} />
  </PrototypeLayout>;
}
