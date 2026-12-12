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
/** Keep the lead once without changing the source article or its story sections. */
export function introductionParagraphs(value:string,summary=''):string[]{
 const normalize=(text:string)=>text.normalize('NFC').replace(/\s+/g,' ').trim();
 const seen=new Set([normalize(summary)]);
 return value.split(/\r?\n\s*\r?\n/).map(s=>s.trim()).filter(paragraph=>{
  const key=normalize(paragraph);if(!key||seen.has(key))return false;seen.add(key);return true;
 });
}
