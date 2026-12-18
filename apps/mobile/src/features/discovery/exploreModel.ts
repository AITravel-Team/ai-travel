import type { DiscoveryPlace } from './discoveryPresentation';
export const EXPLORE_PAGE_SIZE = 8;
export function normalizeExploreText(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLocaleLowerCase('vi-VN').trim();
}
function exploreTokens(value: string): string[] {
  return normalizeExploreText(value).split(/[^a-z0-9]+/).filter(Boolean);
}
export function exploreCategory(place: DiscoveryPlace): string {
  return place.content?.category || place.tags[0] || 'Điểm đến';
}
export function filterExplorePlaces(places: readonly DiscoveryPlace[], query: string, region: string | null, category: string | null): readonly DiscoveryPlace[] {
  const words = exploreTokens(query);
  return places.filter(place => {
    if ((region && place.region !== region) || (category && exploreCategory(place) !== category)) return false;
    if (!words.length) return true;
    // Search place metadata by whole word. Substring matching made "cho han"
    // match unrelated prose such as "dành cho hành trình".
    const searchableTokens = new Set(exploreTokens([
      place.name,
      place.region,
      exploreCategory(place),
      place.content?.address || '',
      ...place.tags,
    ].join(' ')));
    return words.every(word => searchableTokens.has(word));
  });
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
