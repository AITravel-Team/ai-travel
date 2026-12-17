import { createHash } from 'node:crypto';
import { addDays, isPlanningEvidenceCurrent, type CatalogPoi, type TripInput } from '@ai-travel/domain';
const categoryHints:Record<string,string[]>={
 HERITAGE:['di san','van hoa','lich su'],NATURE:['bien','thien nhien'],
 EXPERIENCE:['vui choi','trai nghiem'],LOCAL:['dia phuong','mua sam'],
};
const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[đĐ]/g,'d').toLowerCase();
export function preferenceTags(values: readonly string[]) {
  const words = values.map(value => ' '+normalize(value).replace(/[^a-z0-9]+/g,' ').trim()+' ');
  return Object.keys(categoryHints).filter(tag =>
    words.some(word => [tag.toLowerCase(),...categoryHints[tag]!].some(term => word.includes(' '+term+' '))));
}
const tie=(seed:string,id:string)=>parseInt(createHash('sha256').update(seed+'|'+id).digest('hex').slice(0,8),16)/0xffffffff;
function minimumCost(p:CatalogPoi,people:number){
 let sum=0;
 for(const item of p.costItems){
  const count=item.basis==='person'?people:item.basis==='group'&&item.maxGroupSize!==undefined&&people<=item.maxGroupSize?1:item.basis==='item'?item.quantity:undefined;
  if(!count||!Number.isSafeInteger(count))return null;
  sum+=item.lowVnd*count;
 }
 return p.costItems.length?sum:null;
}
function visitFits(p:CatalogPoi,input:TripInput){
 if(!p.hours||!p.durationMinutes)return false;
 for(let offset=0;offset<input.numberOfDays;offset++){
  const date=addDays(input.startDate,offset);const day=String(new Date(date+'T00:00:00Z').getUTCDay()||7);
  const windows=p.hours.exceptions[date]??p.hours.weekly[day]??[];
  const usable=windows.filter(w=>!(normalize(p.name).includes('cho dem')&&p.hours!.evidence.status==='estimated'&&w.endDayOffset===0&&w.end<=17*60));
  // A daytime-only estimate for a night-market experience is inconsistent, not verified opening data.
  if(usable.some(w=>w.end+w.endDayOffset*1440-w.start>=p.durationMinutes!))return true;
 }
 return false;
}
function distance(a:CatalogPoi,b:CatalogPoi){
 if(!a.coordinates||!b.coordinates)return 0;
 const lat=(a.coordinates.lat+b.coordinates.lat)*Math.PI/360;
 return Math.hypot((a.coordinates.lat-b.coordinates.lat)*111,(a.coordinates.lng-b.coordinates.lng)*111*Math.cos(lat));
}
/** Rank the full release; seeded tie-breaking only rotates similarly relevant candidates.
 * Request identity remains stable across provider retries; it is not a random schedule.
 */
export function plannerShortlist(pois:readonly CatalogPoi[],input:TripInput,options:{seed?:string;now?:number}={}):CatalogPoi[]{
 const preferences=normalize((input.optionalPreferences??[]).join(' '));
 const seed=options.seed??JSON.stringify(input);const now=options.now??Date.now();
 const count=input.numberOfDays===1?6:12;
 const pools=['Đà Nẵng','Hội An'].map(region=>pois.filter(p=>p.region===region&&poiMatchesTripRegion(p.region,input.region)&&!p.tags.includes('ISLAND_ACCESS_REQUIRES_CONFIRMATION')&&!normalize(p.name).includes('cu lao cham')&&isPlanningEvidenceCurrent(p.durationEvidence,now)&&isPlanningEvidenceCurrent(p.hours?.evidence??null,now)&&visitFits(p,input)));
 const selected:CatalogPoi[][]=[[],[]];
 const score=(p:CatalogPoi,chosen:CatalogPoi[])=>{
  const relevance=p.tags.some(tag=>categoryHints[tag]?.some(h=>preferences.includes(h)))?12:0;
  const cost=minimumCost(p,input.travelerCount);
  const affordability=cost===null?-6:cost>input.budget.groupTotalVnd?-20:cost>input.budget.groupTotalVnd*0.5?-3:2;
  const category=p.tags.find(tag=>tag!=='ESTIMATED')??'';
  const diversity=preferences?0:chosen.filter(x=>x.tags.includes(category)).length*2;
  const proximity=chosen[0]?Math.min(distance(p,chosen[0]),50)/25:0;
  return relevance+affordability-diversity-proximity+tie(seed,p.id);
 };
 for(let index=0;index<pools.length;index++){
  const pool=pools[index]!;const chosen=selected[index]!;
  // One stable landmark per region only when no preference is expressed. Other choices rotate by relevance.
  if(!preferences){const anchor=[...pool].filter(p=>(minimumCost(p,input.travelerCount)??Infinity)<=input.budget.groupTotalVnd).sort((a,b)=>a.id.localeCompare(b.id))[0];if(anchor){chosen.push(anchor);pool.splice(pool.indexOf(anchor),1);}}
  while(pool.length&&chosen.length<count){pool.sort((a,b)=>score(b,chosen)-score(a,chosen)||a.id.localeCompare(b.id));chosen.push(pool.shift()!);}
 }
 const result:CatalogPoi[]=[];
 for(let i=0;i<count;i++)for(const group of selected)if(group[i])result.push(group[i]!);
 return result;
}

export function poiMatchesTripRegion(poiRegion: string, tripRegion: string): boolean {
  const combined = tripRegion === 'Đà Nẵng – Hội An' || tripRegion === 'Đà Nẵng - Hội An';
  return combined ? poiRegion === 'Đà Nẵng' || poiRegion === 'Hội An' : poiRegion === tripRegion;
}
export function eligiblePlannerPois(pois:readonly CatalogPoi[],input:TripInput,now=Date.now()):CatalogPoi[]{
 return pois.filter(p=>poiMatchesTripRegion(p.region,input.region)&&p.name.trim()&&!p.tags.includes('ISLAND_ACCESS_REQUIRES_CONFIRMATION')&&!normalize(p.name).includes('cu lao cham')&&isPlanningEvidenceCurrent(p.durationEvidence,now)&&isPlanningEvidenceCurrent(p.hours?.evidence??null,now)&&visitFits(p,input));
}

export function promptHours(p: CatalogPoi): string | null {
  if (!p.hours) return null;
  const grouped = new Map<string, string[]>();
  const clock = (n: number) => `${Math.floor(n / 60).toString().padStart(2, '0')}:${(n % 60).toString().padStart(2, '0')}`;
  for (const [day, rows] of Object.entries(p.hours.weekly)) {
    const text = rows.map(i => `${clock(i.start)}-${clock(i.end)}${i.endDayOffset ? '+1d' : ''}`).join(',');
    grouped.set(text, [...(grouped.get(text) ?? []), day]);
  }
  return JSON.stringify({status: p.hours.evidence.status, timezone: p.hours.timezone,
    weekly: [...grouped].map(([window, days]) => ({days, window})), exceptions:p.hours.exceptions});
}
