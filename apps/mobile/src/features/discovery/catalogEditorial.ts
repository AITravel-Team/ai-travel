import type { DiscoveryContent } from './discoveryContent';
import { normalizeExploreText } from './exploreModel';
// Exact normalized identity only. Ambiguous names never borrow another POI's content.
export function matchEditorial(name:string,content:readonly (DiscoveryContent & {name?:string})[]){
 const matches=content.filter(c=>c.name&&normalizeExploreText(c.name)===normalizeExploreText(name));
 return matches.length===1?matches[0]:undefined;
}
export function categoryLabel(tags:readonly string[]){
 if(tags.includes('HERITAGE'))return 'Di sản văn hóa';
 if(tags.includes('NATURE'))return 'Thiên nhiên và biển';
 if(tags.includes('EXPERIENCE'))return 'Vui chơi và trải nghiệm';
 if(tags.includes('LOCAL'))return 'Khám phá địa phương';
 return 'Điểm tham quan';
}
