import { useRouter } from 'expo-router';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
export default function Help() {
  const router = useRouter();
  return <PrototypeLayout title={'Một lịch trình,\nba bước rõ ràng.'} onBack={() => router.replace('/personal')}>
    <SectionHeading title="1. Cho biết nhu cầu" subtitle="Nhập khu vực, ngày đi, số ngày, số người và ngân sách. Các lựa chọn khác không bắt buộc." />
    <SectionHeading title="2. Xem và chỉnh sửa" subtitle="Lịch do Gemini/Groq hoặc thuật toán dự phòng tạo, có ghi rõ nguồn. Sửa bản nháp, kiểm tra và xác nhận cả nhóm trước khi áp dụng." />
    <SectionHeading title="3. Lưu để mở lại" subtitle="Lưu thủ công từ Timeline. Lịch đã lưu nằm trên thiết bị và mở lại được khi mất mạng." />
  </PrototypeLayout>;
}
