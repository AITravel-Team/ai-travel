import {applyTripCostPolicy,type TripCostPolicy} from './trip-cost-policy';
import { minutes, statusFor, validateItinerary, type CatalogPoi, type Itinerary, type ValidationSummary } from '@ai-travel/domain';
import { poiMatchesTripRegion } from './planner-shortlist';
import type { PlannerMetadataMap } from './planner-context';
/** Estimate only; null is unknown, never zero travel by default. */
export function estimatedTransfer(from: CatalogPoi['coordinates'], to: CatalogPoi['coordinates'], transport?: string): number | null {
    if (!from || !to || !transport || !['Ô tô','Xe máy','Đi bộ'].includes(transport))
        return null;
    const rad = Math.PI / 180, lat = (to.lat - from.lat) * rad, lng = (to.lng - from.lng) * rad;
    const distance = 12742 * Math.asin(Math.min(1, Math.sqrt(Math.sin(lat / 2) ** 2 + Math.cos(from.lat * rad) * Math.cos(to.lat * rad) * Math.sin(lng / 2) ** 2)));
    return Math.ceil(distance * 1.4 / (/bộ|walk/i.test(transport ?? '') ? 4 : 25) * 60) + 10;
}
/** Supplemental server checks; shared source catalog and public validation shape stay unchanged. */
export function validatePlanner(itinerary: Itinerary, pois: readonly CatalogPoi[], now: number, metadata?: PlannerMetadataMap, costPolicy?:TripCostPolicy): ValidationSummary {
    const base = validateItinerary(itinerary, pois, now);
    const summary = costPolicy?applyTripCostPolicy(base,itinerary,costPolicy,now):base;
    const all = itinerary.days.flatMap(d => d.activities);
    const seen = new Map<string, string>();
    const byId = new Map(pois.map(poi => [poi.id, poi]));
    for (const activity of all) {
        const poi = byId.get(activity.poiId);
        if (poi && !poiMatchesTripRegion(poi.region, itinerary.inputSnapshot.region)) {
            summary.conflicts.push({ code: 'POI_OUTSIDE_TRIP_REGION', severity: 'hard', message: 'Địa điểm nằm ngoài khu vực đã chọn.', activityIds: [activity.id] });
        }
    }
    for (const activity of all) {
        const previous = seen.get(activity.poiId);
        if (previous)
            summary.conflicts.push({ code: 'DUPLICATE_POI_VISIT', severity: 'hard', message: 'Một POI xuất hiện nhiều lần trong cùng chuyến đi.', activityIds: [previous, activity.id] });
        seen.set(activity.poiId, activity.id);
    }
    const checked = new Set<string>();
    for (const activity of all)
        for (const relation of metadata?.get(activity.poiId)?.relations ?? []) {
            const parent = all.find(a => a.poiId === relation.parentId), child = all.find(a => a.poiId === relation.childId);
            const key = relation.parentId + '|' + relation.childId;
            if (!parent || !child || checked.has(key))
                continue;
            checked.add(key);
            // Grouping does not establish ticket entitlement. Do not silently sum or deduct an unknown shared package.
            summary.requiredChecks.push({ code: 'PARENT_CHILD_ADMISSION_UNKNOWN', status: 'unknown', message: 'Cần xác nhận quyền lợi vé cha–con trước khi tính chi phí chung.', activityIds: [parent.id, child.id] });
            summary.costLedger.complete = false;
            summary.costLedger.totalLowVnd = null;
            summary.costLedger.totalHighVnd = null;
            summary.costLedger.unknownActivityIds = [...new Set([...summary.costLedger.unknownActivityIds, parent.id, child.id])];
        }
    for (const day of itinerary.days) {
        const ordered = [...day.activities].sort((a, b) => (minutes(a.start) ?? 0) - (minutes(b.start) ?? 0));
        for (let i = 1; i < ordered.length; i++) {
            const previous = ordered[i - 1]!, next = ordered[i]!;
            const from = pois.find(p => p.id === previous.poiId)?.coordinates, to = pois.find(p => p.id === next.poiId)?.coordinates;
            if (!from || !to) {
                summary.requiredChecks.push({ code: 'TRAVEL_COORDINATES_UNKNOWN', status: 'unknown', message: 'Thiếu tọa độ để kiểm tra khoảng di chuyển.', activityIds: [previous.id, next.id] });
                continue;
            }
            const estimatedMinutes = estimatedTransfer(from, to, itinerary.inputSnapshot.transport);
            if (estimatedMinutes === null) {
                summary.conflicts.push({ code:'TRAVEL_MODE_UNKNOWN', severity:'soft', message:'Chưa xác định thời gian chuyển điểm do thiếu phương tiện phù hợp.', activityIds:[previous.id,next.id] });
                continue;
            }
            const gap = (minutes(next.start) ?? 0) - (minutes(previous.end) ?? 0);
            summary.conflicts.push({ code: gap < estimatedMinutes ? 'TRAVEL_GAP_RISK' : 'TRAVEL_ESTIMATED', severity: 'soft', message: gap < estimatedMinutes ? `Khoảng nghỉ ${gap} phút ngắn hơn dự toán di chuyển ${estimatedMinutes} phút (gồm 10 phút dự phòng); cần xem lại.` : 'Ước tính từ tọa độ gồm 10 phút dự phòng. Chưa xác minh tuyến đường.', activityIds: [previous.id, next.id] });
        }
    }
    summary.status = statusFor(summary.conflicts, summary.requiredChecks);
    return summary;
}
