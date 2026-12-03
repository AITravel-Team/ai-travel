import type { Poi } from '../../contracts/types.ts';

// Issue #35 / FR-001 / AC-001..002. Local presentation only, not a Catalog API
// contract or a validator for dataset release. Keep the shared Poi type unchanged.
export interface DiscoveryPlace {
  readonly id: string;
  readonly name: string;
  readonly region: string;
  readonly tags: readonly string[];
  readonly sourceText: string;
  readonly evidenceText: string;
  readonly openingHoursText: string;
  readonly priceText: string;
  readonly photoKey: 'hoi-an' | 'my-khe' | 'cau-rong' | null;
  readonly imageFallbackLabel: string;
}

export function presentDiscoveryPlace(poi: Readonly<Poi>): DiscoveryPlace {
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

  return {
    id: poi.id,
    name: poi.name,
    region: poi.region,
    tags: [...poi.tags],
    sourceText: source || 'Chưa có nguồn xác minh',
    evidenceText,
    openingHoursText: hours || 'Chưa có thông tin giờ mở cửa',
    priceText,
    // Reuse only destinations with exact, credited local assets.
    // An absent/failed image must use a placeholder, not another POI's photograph.
    photoKey: poi.id === 'hoi-an' || poi.id === 'my-khe' || poi.id === 'cau-rong' ? poi.id : null,
    imageFallbackLabel: `Chưa có ảnh cho ${poi.name}`,
  };
}

export function presentDiscoveryCatalog(catalog: readonly Poi[]): readonly DiscoveryPlace[] {
  // Do not add mock fallback records when the provided catalog is empty.
  return catalog.map(presentDiscoveryPlace);
}

export function selectDiscoveryPlace(
  catalog: readonly Poi[],
  destinationId: string | readonly string[] | undefined,
): DiscoveryPlace | undefined {
  if (typeof destinationId !== 'string' || destinationId.length === 0) return undefined;
  const matches = catalog.filter((poi) => poi.id === destinationId);
  // Unknown, ambiguous or malformed selection must not silently open Hoi An.
  const poi = matches.length === 1 ? matches[0] : undefined;
  return poi ? presentDiscoveryPlace(poi) : undefined;
}
