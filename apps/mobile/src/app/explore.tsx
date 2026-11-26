import { router } from 'expo-router';
import { Text } from 'react-native';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { DestinationCard } from '../components/ui/TravelMedia';
import { FeedbackBanner } from '../components/ui/FeedbackBanner';
import { theme as t } from '../theme';
export default function Explore() {
  return <PrototypeLayout title={'Những điểm dừng\nđáng để khám phá.'} subtitle="Tìm cảm hứng trước khi bạn bắt đầu lập kế hoạch.">
    <Text style={{ ...t.typography.label, color: t.color.text.link }}>ĐÀ NẴNG – HỘI AN</Text>
    <DestinationCard destination="hoi-an" onPress={() => router.push('/destination?id=hoi-an')} />
    <DestinationCard destination="my-khe" onPress={() => router.push('/destination?id=my-khe')} />
    <FeedbackBanner severity="info" message="Thông tin tham khảo" detail="Ảnh và mô tả giới thiệu; chưa xác minh giá và giờ hoạt động." />
  </PrototypeLayout>;
}
