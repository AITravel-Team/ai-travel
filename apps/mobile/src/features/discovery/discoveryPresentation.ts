import { isEvidenceCurrent, type Evidence } from '@ai-travel/domain';
import type { DiscoveryPoi, DiscoveryContent } from './discoveryContent';

// Issue #35 / FR-001 / AC-001..002. Local presentation only, not a Catalog API
// contract or a validator for dataset release. Legacy prices retain unknown units.
export interface DiscoveryPlace {
  readonly content?: DiscoveryContent;
  readonly id: string;
  readonly name: string;
  readonly region: string;
  readonly tags: readonly string[];
  readonly sourceText: string;
  readonly evidenceText: string;
  readonly openingHoursText: string;
  readonly visitDurationText: string;
  readonly priceText: string;
  readonly photoKey: 'hoi-an' | 'my-khe' | 'cau-rong' | null;
  readonly imageFallbackLabel: string;
}

// Display estimates without promoting them to verified scheduling evidence.
function displayable(e:Evidence|null):e is Evidence{return !!e&&( isEvidenceCurrent(e,Date.now())||(e.status==='estimated'&&Boolean(e.source?.trim())&&Number.isFinite(Date.parse(e.checkedAt))&&Date.parse(e.validUntil)>Date.now()));}
function evidenceLabel(e:Evidence|null){return e?.status==='estimated'?'ước tính':'theo nguồn';}
export function presentDiscoveryPlace(poi: Readonly<DiscoveryPoi>): DiscoveryPlace {
  const source = poi.evidence.source?.trim();
  const hours = poi.openingHours?.trim();
  let evidenceText = 'Thông tin chưa xác minh';
  if (poi.evidence.status === 'mock') {
    evidenceText = 'Dữ liệu mẫu · chưa xác minh';
  } else if (poi.evidence.status === 'verified' && source) {
    // Report the supplied provenance; this module does not independently verify it.
    evidenceText = 'Thông tin có nguồn từ catalog';
  }

  // The current shared Poi contract explicitly leaves estimatedPrice units pending.
  // Do not invent VND/per-person semantics, or treat zero/null as a free admission.
  let priceText = 'Chưa có thông tin giá';
  if (
    poi.estimatedPrice !== null &&
    Number.isFinite(poi.estimatedPrice) &&
    poi.estimatedPrice >= 0
  ) {
    priceText =
      poi.evidence.status === 'mock' ? 'Giá mẫu · chưa xác minh' : 'Chờ xác nhận đơn vị giá';
  }
  let openingHoursText = hours || 'Chưa có thông tin giờ mở cửa';
  let visitDurationText = 'Chưa có thời lượng tham quan có nguồn';
  const snapshot = poi.catalogSnapshot;
  if (snapshot) {
    if (snapshot.durationMinutes !== null && Number.isSafeInteger(snapshot.durationMinutes) && snapshot.durationMinutes > 0 && displayable(snapshot.durationEvidence))
      visitDurationText = `${snapshot.durationMinutes.toLocaleString('vi-VN')} phút · ${evidenceLabel(snapshot.durationEvidence)}`;
    evidenceText = 'Dữ liệu có nguồn · Trạng thái được xét riêng cho từng thông tin';
    if (
      snapshot.costItems.length &&
      snapshot.costItems.every((c) => displayable(c.evidence))
    ) {
      priceText = snapshot.costItems.map(c=>{
        const suffix=c.evidence.status==='estimated'?' · ước tính':'';
        if(c.lowVnd===0&&c.highVnd===0&&c.evidence.status==='verified')return 'Free';
        const amount=c.lowVnd===c.highVnd?c.lowVnd.toLocaleString('vi-VN'):`${c.lowVnd.toLocaleString('vi-VN')}–${c.highVnd.toLocaleString('vi-VN')}`;
        return `${amount} VND/${c.basis==='person'?'người':c.basis==='group'?'nhóm':'đơn vị'}${suffix}`;
      }).join('; ');
    }
    if (snapshot.hours && displayable(snapshot.hours.evidence)) {
      const time = (v: number) =>
        `${String(Math.floor(v / 60)).padStart(2, '0')}:${String(v % 60).padStart(2, '0')}`;
      const entries=Object.entries(snapshot.hours.weekly);
      const range=(intervals:typeof entries[number][1])=>intervals.length?intervals.map(i=>`${time(i.start)}–${time(i.end)}${i.endDayOffset?' ngày sau':''}`).join(', '):'Đóng cửa';
      const sameEveryDay=entries.length===7&&entries.every(([,intervals])=>range(intervals)===range(entries[0]![1]));
      openingHoursText=sameEveryDay?`${range(entries[0]![1])} · Hằng ngày`:entries.map(([day,intervals])=>`${day==='7'?'CN':`T${Number(day)+1}`}: ${range(intervals)}`).join(' · ')||'Chưa có lịch mở cửa thường lệ';
      openingHoursText += snapshot.hours.evidence.status==='estimated'?'. Khung giờ tham quan dự kiến, chưa xác nhận giờ mở cửa thực tế.':'. Lịch thường lệ; ngày ngoại lệ cần kiểm tra riêng.';
    }
  }

  return {
    ...(poi.discoveryContent ? { content: poi.discoveryContent } : {}),
    id: poi.id,
    name: poi.name,
    region: poi.region,
    tags: [...poi.tags],
    sourceText: source || 'Chưa có nguồn xác minh',
    evidenceText,
    openingHoursText,
    visitDurationText,
    priceText,
    // Reuse only destinations with exact, credited local assets.
    // An absent/failed image must use a placeholder, not another POI's photograph.
    photoKey: poi.id === 'hoi-an' || poi.id === 'POI-03' ? 'hoi-an'
      : poi.id === 'my-khe' || poi.id === 'POI-02' ? 'my-khe'
      : poi.id === 'cau-rong' || poi.id === 'poi-dn-cau-rong' ? 'cau-rong' : null,
    imageFallbackLabel: `Chưa có ảnh cho ${poi.name}`,
  };
}

export function presentDiscoveryCatalog(catalog: readonly DiscoveryPoi[]): readonly DiscoveryPlace[] {
  // Do not add mock fallback records when the provided catalog is empty.
  return catalog.map(presentDiscoveryPlace);
}

export function selectDiscoveryPlace(
  catalog: readonly DiscoveryPoi[],
  destinationId: string | readonly string[] | undefined,
): DiscoveryPlace | undefined {
  if (typeof destinationId !== 'string' || destinationId.length === 0) return undefined;
  const matches = catalog.filter((poi) => poi.id === destinationId || poi.discoveryAliases?.includes(destinationId));
  // Unknown, ambiguous or malformed selection must not silently open Hoi An.
  const poi = matches.length === 1 ? matches[0] : undefined;
  return poi ? presentDiscoveryPlace(poi) : undefined;
}
