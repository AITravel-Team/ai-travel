import { Card, Badge } from '../components/ui/V5Primitives';
import { useRouter } from 'expo-router';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
export default function Help() {
  const router = useRouter();
  return <PrototypeLayout title={'Một lịch trình,\nba bước rõ ràng.'} onBack={() => router.replace('/personal')}>
    <Card>
      <Badge label="Bước 01"/>
      <SectionHeading title="Cho biết nhu cầu" subtitle="Nhập khu vực, ngày đi, số ngày, số người và ngân sách. Các lựa chọn khác không bắt buộc." />
    </Card>
    <Card>
      <Badge label="Bước 02"/>
      <SectionHeading title="Xem và chỉnh sửa" subtitle="Lịch do Gemini/Groq hoặc thuật toán dự phòng tạo, có ghi rõ nguồn. Sửa bản nháp, kiểm tra và xác nhận cả nhóm trước khi áp dụng." />
    </Card>
    <Card>
      <Badge label="Bước 03"/>
      <SectionHeading title="Lưu để mở lại" subtitle="Khi nhận lịch, bạn mở được lịch trình để xem và sửa. Chọn lưu để giữ lịch trên máy. Lịch đã lưu nằm trên thiết bị và mở lại được khi mất mạng." />
    </Card>
  </PrototypeLayout>;
}
