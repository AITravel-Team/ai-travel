import type {Itinerary,CostLedger} from './core';
export interface DayCost {dayIndex:number;date:string;knownLowVnd:number;knownHighVnd:number;totalLowVnd:number|null;totalHighVnd:number|null;complete:boolean}
/** Derive from priced ledger lines, never budget/days. Unmapped charges and unknowns are not zero. */
export function dayCostBreakdown(itinerary:Itinerary,ledger:CostLedger):DayCost[]{
 const all=itinerary.days.flatMap(d=>d.activities.map(a=>a.id));
 const ambiguous=new Set(all).size!==all.length||ledger.lines.some(line=>!all.includes(line.activityId))||ledger.unknownActivityIds.some(id=>!all.includes(id));
 return itinerary.days.map(day=>{
  const ids=day.activities.map(a=>a.id),lines=ledger.lines.filter(line=>ids.includes(line.activityId));
  const low=lines.reduce((sum,line)=>sum+line.lowVnd,0),high=lines.reduce((sum,line)=>sum+line.highVnd,0);
  const complete=!ambiguous&&ids.length>0&&ids.every(id=>lines.some(line=>line.activityId===id)&&!ledger.unknownActivityIds.includes(id))&&(ledger.complete||ledger.unknownActivityIds.length>0)&&Number.isSafeInteger(low)&&Number.isSafeInteger(high);
  return {dayIndex:day.dayIndex,date:day.date,knownLowVnd:low,knownHighVnd:high,totalLowVnd:complete?low:null,totalHighVnd:complete?high:null,complete};
 });
}
