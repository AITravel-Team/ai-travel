export type DestinationStorySection =
 | {order:number;title:string;type:'paragraph';paragraphs:readonly string[]}
 | {order:number;title:string;type:'bulletList';items:readonly string[]};
export interface DestinationStory {
 poiId:string; id:string; name:string; summary:string; introduction:string;
 address:string; addressStatus:string; destinationStory:readonly DestinationStorySection[];
 editorialSources:readonly {title:string;url:string}[];editorialStatus:'draft';mapsUrl:string;
}
export function selectDestinationStory(records:readonly DestinationStory[],id:string):DestinationStory|undefined{
 const matches=records.filter(p=>p.poiId===id&&p.id===id);
 return matches.length===1?matches[0]:undefined;
}
export function introductionParagraphs(value:string):string[]{return value.split(/\r?\n\s*\r?\n/).map(s=>s.trim()).filter(Boolean);}
