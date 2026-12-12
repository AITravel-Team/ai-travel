import { useRouter } from 'expo-router';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
import { FeedbackBanner } from '../components/ui/FeedbackBanner';
export default function Privacy() {
  const router = useRouter();
  return (
    <PrototypeLayout
      title={'Dữ liệu trên\nthiết bị của bạn.'}
      onBack={() => router.replace('/personal')}
    >
      <SectionHeading
        title="Không cần đăng nhập"
        subtitle="Chế độ khách, chưa đồng bộ cloud hoặc tài khoản."
      />
      <SectionHeading
        title="Chỉ lưu lịch đã xác nhận"
        subtitle="Lưu thủ công từ Timeline. Bản nháp chưa được yêu cầu lưu lâu dài."
      />
      <SectionHeading
        title="Khi sử dụng dịch vụ tạo lịch"
        subtitle="Trong chế độ kết nối API, nhu cầu chuyến đi, ngân sách và lựa chọn của bạn được gửi tới máy chủ và dịch vụ AI để tạo đề xuất. Không nhập tên, số điện thoại hoặc thông tin nhạy cảm vào sở thích."
      />
      <SectionHeading
        title="Giới hạn khi mất mạng"
        subtitle="Bạn có thể đọc chuyến đi đã lưu trên thiết bị; tạo lịch và kiểm tra ràng buộc mới cần kết nối dịch vụ."
      />
      <FeedbackBanner
        severity="unknown"
        message="Dữ liệu cũ không tương thích"
        detail="Báo lỗi rõ ràng; giữ nguyên dữ liệu. Không tự chuyển đổi, xóa hoặc ghi đè."
      />
    </PrototypeLayout>
  );
}
