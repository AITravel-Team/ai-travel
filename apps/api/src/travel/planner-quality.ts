import type {Itinerary,CatalogPoi} from '@ai-travel/domain';
/** Quality retry hint only, not a new hard/unknown domain classification or route ETA. */
export function dayBalanceFeedback(itinerary:Itinerary,pois:readonly CatalogPoi[]):string[]{
 const duration=(day:Itinerary['days'][number])=>day.activities.reduce((n,a)=>n+(pois.find(p=>p.id===a.poiId)?.durationMinutes??0),0);
 for(const day of itinerary.days){
  if(day.activities.length!==1)continue;
  const region=pois.find(p=>p.id===day.activities[0]!.poiId)?.region;
  const crowded=itinerary.days.find(other=>other.dayIndex!==day.dayIndex&&other.activities.length>=4&&duration(other)>duration(day)&&other.activities.filter(a=>pois.find(p=>p.id===a.poiId)?.region===region).length>=4);
  if(crowded)return [`REBALANCE_DAYS: day${day.dayIndex} has one short visit; day${crowded.dayIndex} has many in the same city. Redistribute visits within supplied windows.`];
 }
 return [];
}
