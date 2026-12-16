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
        subtitle="Chuyến đi đã lưu được giữ trên thiết bị đến khi bạn xóa chuyến hoặc xóa dữ liệu ứng dụng. Bản nháp chưa xác nhận không được lưu cùng chuyến."
      />
      <SectionHeading
        title="Khi sử dụng dịch vụ tạo lịch"
        subtitle="Trong chế độ kết nối API, nhu cầu chuyến đi, ngân sách và lựa chọn của bạn được gửi tới máy chủ và dịch vụ AI để tạo đề xuất. Không nhập tên, số điện thoại hoặc thông tin nhạy cảm vào sở thích."
      />
      <SectionHeading title="Bộ nhớ tạm trên máy chủ" subtitle="Máy chủ giữ kết quả tạo lịch trong bộ nhớ tạm 5 phút sau khi xử lý xong để tránh tạo lặp khi gửi lại cùng yêu cầu. Nhật ký Planner chỉ ghi thông số kỹ thuật, không ghi nội dung chuyến đi." />
      <SectionHeading title="Dữ liệu gửi đến Gemini" subtitle="Google công bố giữ yêu cầu, ngữ cảnh và phản hồi trong 55 ngày cho mục đích giám sát lạm dụng và nghĩa vụ pháp lý. Với dịch vụ miễn phí, nội dung có thể được người đánh giá xem và dùng để cải thiện sản phẩm. Xóa lịch trên máy không xóa dữ liệu Google đã nhận." />
      <SectionHeading
        title="Giới hạn khi mất mạng"
        subtitle="Bạn có thể đọc chuyến đi đã lưu trên thiết bị; tạo lịch và kiểm tra ràng buộc mới cần kết nối dịch vụ."
      />
      <SectionHeading title="Khi xem bản đồ và chỉ đường" subtitle="Nền bản đồ tải từ OpenStreetMap; thư viện bản đồ tải từ unpkg. Khi bạn yêu cầu tuyến đường, tọa độ các điểm và phương tiện được gửi tới dịch vụ FOSSGIS, có thể được ghi trong nhật ký của họ. Nút Chỉ đường mở bản đồ ngoài và chia sẻ tọa độ đích. Không gửi ngân sách hoặc bài viết. Nút Vị trí của tôi chỉ xin quyền khi bạn bấm, lấy một lần và giữ tạm trong phiên bản đồ. Không theo dõi nền, lưu vào chuyến hoặc tự gửi tọa độ này đến AI/routing. Khi bản đồ chuyển đến vị trí của bạn, nhà cung cấp nền bản đồ có thể suy ra vùng đang xem từ các ô bản đồ được tải." />
      <FeedbackBanner
        severity="unknown"
        message="Dữ liệu cũ không tương thích"
        detail="Báo lỗi rõ ràng; giữ nguyên dữ liệu. Không tự chuyển đổi, xóa hoặc ghi đè."
      />
    </PrototypeLayout>
  );
}
