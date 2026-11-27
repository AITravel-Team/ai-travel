import { router } from 'expo-router';
import { Linking, Text } from 'react-native';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
import { TextAction } from '../components/ui/TextAction';
import { theme as t } from '../theme';
export default function Credits() {
  return <PrototypeLayout title="Về AI Travel" onBack={() => router.replace('/personal')}>
    <SectionHeading title="Lập lịch theo cách của bạn" subtitle="Prototype Week 2 · Đà Nẵng – Hội An · 1–3 ngày. Chưa có AI thật, booking hoặc dữ liệu thực địa được xác minh." />
    <SectionHeading title="Nguồn hình ảnh" subtitle="Ảnh được cắt khung và đổi kích thước; giấy phép ghi dưới đây." />
    <Text style={{ ...t.typography.body, color: t.color.text.primary }}>Hội An (I) — Supanut Arunoprayote. CC BY 4.0.</Text>
    <TextAction label="Ảnh Hội An · Wikimedia Commons" onPress={() => void Linking.openURL('https://commons.wikimedia.org/wiki/File:Hoi_An_(I).jpg')} />
    <Text style={{ ...t.typography.body, color: t.color.text.primary }}>My Khe Beach, Da Nang, Vietnam — Ray in Manila. CC BY 2.0.</Text>
    <TextAction label="Ảnh Mỹ Khê · Wikimedia Commons" onPress={() => void Linking.openURL('https://commons.wikimedia.org/wiki/File:My_Khe_Beach,_Da_Nang,_Vietnam.jpg')} />
    <Text style={{ ...t.typography.caption, color: t.color.text.secondary }}>Nguồn ảnh không phải bằng chứng giá, giờ hoặc chất lượng lịch trình.</Text>
  </PrototypeLayout>;
}
