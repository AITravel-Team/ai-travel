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
