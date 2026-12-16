import type {MockCheck} from '../../contracts/types';
const messages:Record<string,string>={TIME_INVALID:'Giờ kết thúc phải sau giờ bắt đầu.',OUTSIDE_OPENING_HOURS:'Giờ tham quan nằm ngoài khung giờ được cung cấp.',TIME_OVERLAP:'Các hoạt động bị chồng thời gian.',VISIT_TOO_SHORT:'Thời lượng tham quan ngắn hơn dữ liệu yêu cầu.',BUDGET_EXCEEDED:'Khoảng dự toán có thể vượt tổng ngân sách nhóm.',TRAVEL_MODE_UNKNOWN:'Chưa xác định thời gian di chuyển. Hãy chọn phương tiện để kiểm tra.',TRAVEL_GAP_RISK:'Khoảng chuyển điểm có thể chưa đủ khi cộng 10 phút dự phòng.',TRAVEL_ESTIMATED:'Thời gian di chuyển là ước lượng, chưa xác minh tuyến thực tế.',DUPLICATE_POI_VISIT:'Một địa điểm bị lặp trong chuyến đi.'};
/** Presentation only. Complete server findings remain intact for guards, review acknowledgment and storage. */
export function reviewConflictMessages(check:MockCheck|null){
 const findings=check?.serverValidation?.conflicts??check?.conflicts??[];
 const hard=findings.filter(f=>f.severity==='hard');
 const visible=hard.length?hard:findings.filter(f=>!['ESTIMATED_PLANNING_DATA','PARTIAL_BUDGET_ESTIMATE','ESTIMATED_TRIP_COST'].includes(f.code));
 return [...new Map(visible.map(f=>[f.severity+':'+f.code,{code:f.code,severity:f.severity,message:messages[f.code]??f.message}])).values()];
}
