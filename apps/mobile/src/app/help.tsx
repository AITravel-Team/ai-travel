import { useRouter } from 'expo-router';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { SectionHeading } from '../components/ui/TravelMedia';
export default function Help() {
  const router = useRouter();
  return <PrototypeLayout title={'Một lịch trình,\nba bước rõ ràng.'} onBack={() => router.replace('/personal')}>
    <SectionHeading title="1. Cho biết nhu cầu" subtitle="Nhập khu vực, ngày đi, số ngày, số người và tổng ngân sách cả nhóm bằng đồng Việt Nam. Đổi số người không đổi số tiền bạn nhập. Khi thiếu chi phí di chuyển, bạn có thể xem đề xuất rồi quay lại chọn phương tiện trước khi nhận lịch." />
    <SectionHeading title="2. Xem và chỉnh sửa" subtitle="Lịch do Gemini hoặc thuật toán dự phòng tạo, có ghi rõ nguồn. Sửa bản nháp, kiểm tra và xác nhận cả nhóm trước khi áp dụng." />
    <SectionHeading title="3. Lưu để mở lại" subtitle="Lưu thủ công từ Timeline. Lịch đã lưu nằm trên thiết bị và mở lại được khi mất mạng." />
    <SectionHeading title="Dự toán gồm những gì?" subtitle="Khoảng dự toán gồm tham quan, ăn uống và di chuyển nội vùng. Hãy tính riêng lưu trú và hành trình đến hoặc rời khu vực. Khoản chưa rõ không được tính là miễn phí." />
    <SectionHeading title="Kiểm tra trước khi đi" subtitle="Ảnh chỉ minh họa địa điểm. Hãy kiểm tra giờ mở cửa và giá vé với nơi tham quan. Trên bản đồ, nét đứt chỉ nối các điểm. Mỗi chặng tính thêm 10 phút dự phòng. Nếu thiếu thời gian, hãy chỉnh giờ trong bản nháp. Chỉ đối chiếu tuyến đúng phương tiện đã chọn." />
    <SectionHeading title="Quản lý chuyến đi" subtitle="Chọn chuyến đã lưu để đổi tên hoặc xác nhận xóa. Muốn xóa chuyến đang mở, hãy mở chuyến khác trước. Khi lưu lỗi, giữ nguyên màn hình và thử lại. Nếu không đọc được danh sách, thử đọc lại trước khi chỉnh sửa." />
  </PrototypeLayout>;
}
