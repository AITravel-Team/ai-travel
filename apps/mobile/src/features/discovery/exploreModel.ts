import type { DiscoveryPlace, DiscoveryPriceInfo } from './discoveryPresentation';
export const EXPLORE_PAGE_SIZE = 8;

export type ExplorePriceFilter = 'free' | 'under-150k' | 'over-150k' | 'unknown';

export interface ExploreFilterState {
  readonly query: string;
  readonly region: string | null;
  readonly category: string | null;
  readonly priceFilter: ExplorePriceFilter | null;
}

export const EMPTY_EXPLORE_FILTERS: ExploreFilterState = {
  query: '',
  region: null,
  category: null,
  priceFilter: null,
};

export interface ExplorePriceFilterOption {
  readonly id: ExplorePriceFilter;
  readonly label: string;
}

export const EXPLORE_PRICE_FILTER_OPTIONS: readonly ExplorePriceFilterOption[] = [
  { id: 'free', label: '0 đ / Miễn phí' },
  { id: 'under-150k', label: '≤ 150.000 đ/người' },
  { id: 'over-150k', label: '> 150.000 đ/người' },
  { id: 'unknown', label: 'Chưa rõ giá / đơn vị' },
];

const UNKNOWN_PRICE_INFO: DiscoveryPriceInfo = {
  category: 'unknown',
  basis: 'unknown',
  lowVnd: null,
  highVnd: null,
  verified: false,
};

/** AC-010..012: Strictly compares consistent per-person prices and separates unknown/incompatible units from 0 VND. */
export function matchesPriceFilter(
  priceInfo: DiscoveryPriceInfo | undefined,
  priceFilter: ExplorePriceFilter | null,
): boolean {
  if (!priceFilter) return true;
  const info = priceInfo ?? UNKNOWN_PRICE_INFO;
  if (priceFilter === 'unknown') {
    return info.category === 'unknown' || info.basis !== 'person';
  }
  if (info.basis !== 'person') return false;
  if (priceFilter === 'free') {
    return info.category === 'known-zero' || info.category === 'estimated-zero';
  }
  if (info.category !== 'paid' || info.highVnd === null) return false;
  if (priceFilter === 'under-150k') return info.highVnd <= 150_000;
  return info.highVnd > 150_000;
}

export function evaluatePriceFilterNotice(
  places: readonly { readonly priceInfo?: DiscoveryPriceInfo }[],
  priceFilter: ExplorePriceFilter | null,
): { readonly excludedUnknownCount: number; readonly message: string } | null {
  if (!priceFilter) return null;
  if (priceFilter === 'unknown') {
    return {
      excludedUnknownCount: 0,
      message: 'Đang hiển thị các địa điểm chưa rõ giá hoặc thiếu đơn vị tính theo người; không coi là 0 đ.',
    };
  }
  const excludedUnknownCount = places.filter(
    (p) => !p.priceInfo || p.priceInfo.category === 'unknown' || p.priceInfo.basis !== 'person',
  ).length;
  const base = 'Đang so giá vé tham khảo theo người (VND/người), không phải tổng ngân sách chuyến đi.';
  const excluded =
    excludedUnknownCount > 0
      ? ` Đã tách ${excludedUnknownCount} địa điểm chưa đủ giá/đơn vị thay vì coi là 0 đ.`
      : '';
  const estimatedFree =
    priceFilter === 'free'
      ? ' Mức 0 đ có nhãn ước tính chưa phải xác nhận miễn phí tại cổng.'
      : '';
  return {
    excludedUnknownCount,
    message: base + excluded + estimatedFree,
  };
}
export function normalizeExploreText(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLocaleLowerCase('vi-VN').trim();
}
export function exploreCategory(place: DiscoveryPlace): string {
  return place.content?.category || place.tags[0] || 'Điểm đến';
}
export function filterExplorePlaces(places: readonly DiscoveryPlace[], query: string, region: string | null, category: string | null, priceFilter: ExplorePriceFilter | null = null): readonly DiscoveryPlace[] {
  const words = normalizeExploreText(query).split(/\s+/).filter(Boolean);
  return places.filter(place => (!region || place.region === region) && (!category || exploreCategory(place) === category) && matchesPriceFilter(place.priceInfo, priceFilter) && words.every(word => normalizeExploreText([place.name, place.region, exploreCategory(place), place.content?.summary || '', ...place.tags].join(' ')).includes(word)));
}
export function hasExplorePhoto(place: DiscoveryPlace): boolean { return !!(place.content?.photo || place.photoKey); }
export function heritagePlaces(places: readonly DiscoveryPlace[]): readonly DiscoveryPlace[] {
  const order = ['POI-03', 'osm-node-12344125229', 'poi-dn-ngu-hanh-son'];
  return places.filter(place => hasExplorePhoto(place) && /van hoa|lich su/.test(normalizeExploreText(exploreCategory(place)))).sort((a, b) => {
    const rank = (id: string) => { const index = order.indexOf(id); return index < 0 ? order.length : index; };
    return rank(a.id) - rank(b.id);
  }).slice(0, 3);
}
export function naturePlaces(places: readonly DiscoveryPlace[]): readonly DiscoveryPlace[] {
  return places.filter(place => /bien|thien nhien|sinh thai|nui|son tra|ngu hanh son/.test(normalizeExploreText([place.name, ...place.tags].join(' '))));
}

export interface ExplorePreferenceOption {
  readonly tag: string;
  readonly label: string;
}

export const EXPLORE_PREFERENCE_OPTIONS: readonly ExplorePreferenceOption[] = [
  { tag: 'HERITAGE', label: 'Văn hóa & di sản' },
  { tag: 'NATURE', label: 'Biển & thiên nhiên' },
  { tag: 'LOCAL', label: 'Ẩm thực & địa phương' },
  { tag: 'EXPERIENCE', label: 'Vui chơi & trải nghiệm' },
];

export interface ExploreRecommendationResult {
  readonly selectedTags: readonly string[];
  readonly items: readonly DiscoveryPlace[];
  readonly reasonsById: Readonly<Record<string, string>>;
  readonly insufficientCoverage: boolean;
  readonly coverageNotice: string | null;
}

/** AC-007..009: Deterministic catalog-tag preference recommendations (no implicit default, no fake padding). */
export function recommendExplorePlaces(
  places: readonly DiscoveryPlace[],
  selectedTags: readonly string[],
  options: readonly ExplorePreferenceOption[] = EXPLORE_PREFERENCE_OPTIONS,
  minCoverage = 2,
): ExploreRecommendationResult {
  const cleanTags: string[] = [];
  const seen = new Set<string>();
  for (const raw of selectedTags) {
    const trimmed = raw.trim();
    const key = normalizeExploreText(trimmed);
    if (!key || seen.has(key)) continue;
    seen.add(key);
    cleanTags.push(trimmed);
  }
  if (cleanTags.length === 0) {
    return {
      selectedTags: [],
      items: [],
      reasonsById: {},
      insufficientCoverage: false,
      coverageNotice: null,
    };
  }
  const labelByNorm = new Map(
    options.map((opt) => [normalizeExploreText(opt.tag), opt.label] as const),
  );
  const scored: { place: DiscoveryPlace; score: number; order: number; reason: string }[] = [];
  places.forEach((place, order) => {
    const placeTags = place.tags.map((t) => normalizeExploreText(t)).filter(Boolean);
    const matched = cleanTags.filter((tag) => placeTags.includes(normalizeExploreText(tag)));
    if (matched.length === 0) return;
    const labels = matched.map((tag) => labelByNorm.get(normalizeExploreText(tag)) ?? tag);
    scored.push({
      place,
      score: matched.length,
      order,
      reason: 'Khớp sở thích: ' + labels.join(' · '),
    });
  });
  scored.sort((a, b) => b.score - a.score || a.order - b.order);
  const reasonsById: Record<string, string> = {};
  for (const entry of scored) reasonsById[entry.place.id] = entry.reason;
  const insufficientCoverage = scored.length < minCoverage;
  const coverageNotice =
    scored.length === 0
      ? 'Chưa có địa điểm phù hợp trong danh mục cho sở thích đã chọn. Hãy đổi hoặc bỏ thẻ sở thích.'
      : insufficientCoverage
        ? `Danh mục hiện chỉ có ${scored.length} địa điểm phù hợp với lựa chọn này, không thêm địa điểm ngoài nguồn.`
        : null;
  return {
    selectedTags: cleanTags,
    items: scored.map((entry) => entry.place),
    reasonsById,
    insufficientCoverage,
    coverageNotice,
  };
}
