import { Itinerary } from './types';

/**
 * Fixture mẫu: Đà Nẵng - Hội An 3 ngày (Tuân thủ D02, D11).
 * Lưu ý: Toàn bộ dữ liệu gắn nhãn 'mock' vì chưa có bằng chứng thực địa (tuân thủ D05).
 */
export const MOCK_DANANG_HOIAN_ITINERARY: Itinerary = {
  id: 'itin-dn-ha-001',
  destination: 'Đà Nẵng - Hội An',
  startDate: '2026-12-01',
  numberOfDays: 3,
  days: [
    {
      dayIndex: 1,
      date: '2026-12-01',
      title: 'Ngày 1: Khám phá Bán đảo Sơn Trà & Biển Mỹ Khê',
      activities: [
        {
          id: 'act-101',
          poiId: 'poi-son-tra',
          title: 'Viếng Chùa Linh Ứng - Bán đảo Sơn Trà',
          location: 'Hoàng Sa, Thọ Quang, Sơn Trà, Đà Nẵng',
          start: '08:30',
          end: '10:30',
          durationMinutes: 120,
          travelEstimate: '15 phút đi xe từ trung tâm',
          priceEstimate: 'Miễn phí vé vào cửa',
          evidence: 'mock',
        },
        {
          id: 'act-102',
          poiId: 'poi-my-khe',
          title: 'Tắm biển & nghỉ ngơi tại Bãi biển Mỹ Khê',
          location: 'Võ Nguyên Giáp, Ngũ Hành Sơn, Đà Nẵng',
          start: '15:30',
          end: '17:30',
          durationMinutes: 120,
          travelEstimate: '10 phút di chuyển',
          priceEstimate: '50.000 VND (thuê ghế/nước)',
          evidence: 'mock',
        },
        {
          id: 'act-103',
          poiId: 'poi-cau-rong',
          title: 'Dạo Cầu Rồng & Ngắm phun lửa (cuối tuần)',
          location: 'An Hải Tây, Sơn Trà, Đà Nẵng',
          start: '20:00',
          end: '21:30',
          durationMinutes: 90,
          travelEstimate: '5 phút đi bộ',
          priceEstimate: 'Miễn phí',
          evidence: 'mock',
        },
      ],
    },
    {
      dayIndex: 2,
      date: '2026-12-02',
      title: 'Ngày 2: Ngũ Hành Sơn & Di chuyển Phố Cổ Hội An',
      activities: [
        {
          id: 'act-201',
          poiId: 'poi-ngu-hanh-son',
          title: 'Tham quan Động Huyền Không - Ngũ Hành Sơn',
          location: 'Hòa Hải, Ngũ Hành Sơn, Đà Nẵng',
          start: '09:00',
          end: '11:30',
          durationMinutes: 150,
          travelEstimate: '20 phút di chuyển',
          priceEstimate: '40.000 VND vé tham quan',
          evidence: 'mock',
        },
        {
          id: 'act-202',
          poiId: 'poi-hoi-an-old-town',
          title: 'Đi dạo Phố Cổ Hội An & Thả đèn hoa đăng',
          location: 'Minh An, Hội An, Quảng Nam',
          start: '16:30',
          end: '20:30',
          durationMinutes: 240,
          travelEstimate: '35 phút xe máy / taxi',
          priceEstimate: '80.000 VND vé phố cổ',
          evidence: 'mock',
        },
      ],
    },
    {
      dayIndex: 3,
      date: '2026-12-03',
      title: 'Ngày 3: Rừng dừa Bảy Mẫu & Mua sắm đặc sản',
      activities: [
        {
          id: 'act-301',
          poiId: 'poi-bay-mau',
          title: 'Trải nghiệm chèo thuyền thúng Rừng dừa Bảy Mẫu',
          location: 'Cẩm Thanh, Hội An, Quảng Nam',
          start: '08:30',
          end: '11:00',
          durationMinutes: 150,
          travelEstimate: '15 phút từ phố cổ',
          priceEstimate: '150.000 VND / vé thuyền',
          evidence: 'mock',
        },
      ],
    },
  ],
};
