import type { DiscoveryPlace } from './discoveryPresentation';
export const EXPLORE_PAGE_SIZE = 8;
export function normalizeExploreText(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLocaleLowerCase('vi-VN').trim();
}
export function exploreCategory(place: DiscoveryPlace): string {
  return place.content?.category || place.tags[0] || 'Điểm đến';
}
export function filterExplorePlaces(places: readonly DiscoveryPlace[], query: string, region: string | null, category: string | null): readonly DiscoveryPlace[] {
  const words = normalizeExploreText(query).split(/\s+/).filter(Boolean);
  return places.filter(place => (!region || place.region === region) && (!category || exploreCategory(place) === category) && words.every(word => normalizeExploreText([place.name, place.region, exploreCategory(place), place.content?.summary || '', ...place.tags].join(' ')).includes(word)));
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
