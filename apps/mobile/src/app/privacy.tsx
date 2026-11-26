import { router } from 'expo-router';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
import { FeedbackBanner } from '../components/ui/FeedbackBanner';
export default function Privacy() {
  return <PrototypeLayout title={'Dữ liệu trên\nthiết bị của bạn.'} onBack={() => router.replace('/personal')}>
    <SectionHeading title="Không cần đăng nhập" subtitle="Chế độ khách, chưa đồng bộ cloud hoặc tài khoản." />
    <SectionHeading title="Chỉ lưu lịch đã xác nhận" subtitle="Lưu thủ công từ Timeline. Bản nháp chưa được yêu cầu lưu lâu dài." />
    <FeedbackBanner severity="unknown" message="Dữ liệu cũ không tương thích" detail="Báo lỗi rõ ràng; giữ nguyên dữ liệu. Không tự chuyển đổi, xóa hoặc ghi đè." />
  </PrototypeLayout>;
}
