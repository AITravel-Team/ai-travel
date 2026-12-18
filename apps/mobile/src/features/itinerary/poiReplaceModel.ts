import type { DiscoveryPoi } from '../discovery/discoveryContent.ts';
import { presentDiscoveryPlace } from '../discovery/discoveryPresentation.ts';
import { normalizeExploreText } from '../discovery/exploreModel.ts';

export interface ReplacementCandidateOption {
  readonly poiId: string;
  readonly name: string;
  readonly region: string;
  readonly duration: number | null;
  readonly priceEstimate: number | null;
  readonly missingRequiredData: boolean;
  readonly missingReasons: readonly string[];
  readonly priceText: string;
  readonly openingHoursText: string;
  readonly visitDurationText: string;
  readonly evidenceText: string;
}

/**
 * Derive deterministic 1:1 replacement candidate fields from a catalog POI without
 * inventing missing prices, opening hours, or durations (AC-074, AC-076).
 */
export function buildReplacementCandidate(
  poi: Readonly<DiscoveryPoi>,
  travelerCount: number,
): ReplacementCandidateOption {
  const presented = presentDiscoveryPlace(poi);
  const snapshot = poi.catalogSnapshot;
  const missingReasons: string[] = [];

  const duration = snapshot?.durationMinutes ?? poi.visitDuration ?? null;
  if (duration === null || !Number.isSafeInteger(duration) || duration <= 0) {
    missingReasons.push('thiếu thời lượng tham quan');
  }
  if (!snapshot?.hours) {
    missingReasons.push('thiếu dữ liệu giờ mở cửa');
  }
  if (!snapshot?.costItems?.length) {
    missingReasons.push('thiếu dữ liệu giá tham khảo');
  }

  let priceEstimate: number | null = null;
  if (
    snapshot &&
    snapshot.costItems.length > 0 &&
    snapshot.costItems.every((c) => c.basis === 'person') &&
    Number.isSafeInteger(travelerCount) &&
    travelerCount > 0
  ) {
    priceEstimate = snapshot.costItems.reduce((sum, item) => sum + item.highVnd * travelerCount, 0);
  }

  return {
    poiId: poi.id,
    name: poi.name,
    region: poi.region,
    duration,
    priceEstimate,
    missingRequiredData: missingReasons.length > 0,
    missingReasons,
    priceText: presented.priceText,
    openingHoursText: presented.openingHoursText,
    visitDurationText: presented.visitDurationText,
    evidenceText: presented.evidenceText,
  };
}

export function filterReplacementCandidates(
  catalog: readonly DiscoveryPoi[],
  query: string,
  currentPoiId: string,
  travelerCount: number,
): readonly ReplacementCandidateOption[] {
  const words = normalizeExploreText(query).split(/\s+/).filter(Boolean);
  return catalog
    .filter((poi) => {
      if (poi.id === currentPoiId) return false;
      if (!words.length) return true;
      const haystack = normalizeExploreText(
        [poi.name, poi.region, poi.discoveryContent?.category ?? '', ...poi.tags].join(' '),
      );
      return words.every((w) => haystack.includes(w));
    })
    .map((poi) => buildReplacementCandidate(poi, travelerCount));
}
