import { Card } from '../components/ui/V5Primitives';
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
      <Card>
      <SectionHeading
        title="Không cần đăng nhập"
        subtitle="Lịch đã lưu nằm trên thiết bị và được giữ cho đến khi bạn xóa chuyến đi hoặc xóa dữ liệu ứng dụng. Không có đồng bộ tài khoản."
      />
      <SectionHeading
        title="Chỉ lưu lịch đã xác nhận"
        subtitle="Lưu thủ công từ Timeline. Bản nháp chưa được yêu cầu lưu lâu dài."
      />
      </Card>
      <SectionHeading
        title="Khi sử dụng dịch vụ tạo lịch"
        subtitle="Trong chế độ kết nối API, nhu cầu chuyến đi, ngân sách và lựa chọn của bạn được gửi tới máy chủ và dịch vụ AI để tạo đề xuất. Không nhập tên, số điện thoại hoặc thông tin nhạy cảm vào sở thích."
      />
      <SectionHeading
        title="Log kỹ thuật & chính sách bên thứ ba"
        subtitle="Máy chủ chỉ ghi log kỹ thuật tối thiểu phục vụ chẩn đoán; không ghi API key hay thông tin nhạy cảm. Chính sách lưu giữ và xử lý của Google Gemini, OpenStreetMap, unpkg và FOSSGIS áp dụng riêng theo từng bên thứ ba (chi tiết retention vận hành đang chờ PD-02)."
      />
      <SectionHeading
        title="Giới hạn khi mất mạng"
        subtitle="Bạn có thể đọc chuyến đi đã lưu trên thiết bị; tạo lịch và kiểm tra ràng buộc mới cần kết nối dịch vụ."
      />
      <Card><SectionHeading title="Khi xem bản đồ và chỉ đường" subtitle="Nền bản đồ tải từ OpenStreetMap; thư viện bản đồ tải từ unpkg. Khi bạn yêu cầu tuyến đường, tọa độ các điểm và phương tiện được gửi tới dịch vụ FOSSGIS, có thể được ghi trong nhật ký của họ. Nút Chỉ đường mở bản đồ ngoài và chia sẻ tọa độ đích. Không gửi ngân sách hoặc bài viết. Nút Vị trí của tôi chỉ xin quyền khi bạn bấm, lấy một lần và giữ tạm trong phiên bản đồ. Không theo dõi nền, lưu vào chuyến hoặc tự gửi tọa độ này đến AI/routing. Khi bản đồ chuyển đến vị trí của bạn, nhà cung cấp nền bản đồ có thể suy ra vùng đang xem từ các ô bản đồ được tải." /></Card>
      <FeedbackBanner
        severity="unknown"
        message="Dữ liệu cũ không tương thích"
        detail="Báo lỗi rõ ràng; giữ nguyên dữ liệu. Không tự chuyển đổi, xóa hoặc ghi đè."
      />
    </PrototypeLayout>
  );
}
