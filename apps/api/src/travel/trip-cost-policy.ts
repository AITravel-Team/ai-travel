import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {isPlanningEvidenceCurrent,statusFor,type Evidence,type Itinerary,type TripInput,type ValidationSummary} from '@ai-travel/domain';

export interface DailyCostRate {
 basis:'person'|'group'|'item';
 unit:'person-day'|'group-day'|'vehicle-day'|'item-day';
 lowVnd:number;
 highVnd:number;
 minGroupSize?:number;
 maxGroupSize?:number;
 capacityPerUnit?:number;
 scopeIncluded?:string[];
 scopeExcluded?:string[];
 evidence:Evidence;
}
export type TransportCostRate = DailyCostRate & {mode:string};
export interface TripCostPolicy {
 schemaVersion:'1';
 id:string;
 meals:DailyCostRate|null;
 localTransport:TransportCostRate|null;
 localTransportModes?:TransportCostRate[];
}

function isValidRate(rate:DailyCostRate):boolean {
 const unitOk = rate.basis==='person'
  ? rate.unit==='person-day'
  : rate.basis==='group'
   ? rate.unit==='group-day' && Number.isSafeInteger(rate.maxGroupSize) && rate.maxGroupSize!>=1
   : rate.basis==='item' && (rate.unit==='vehicle-day'||rate.unit==='item-day') && Number.isSafeInteger(rate.capacityPerUnit) && rate.capacityPerUnit!>=1;
 const boundsOk = (rate.minGroupSize===undefined || (Number.isSafeInteger(rate.minGroupSize) && rate.minGroupSize>=1))
  && (rate.maxGroupSize===undefined || (Number.isSafeInteger(rate.maxGroupSize) && rate.maxGroupSize>=1))
  && (rate.minGroupSize===undefined || rate.maxGroupSize===undefined || rate.minGroupSize<=rate.maxGroupSize)
  && (rate.scopeIncluded===undefined || (Array.isArray(rate.scopeIncluded) && rate.scopeIncluded.every(s=>typeof s==='string' && s.trim().length>0)))
  && (rate.scopeExcluded===undefined || (Array.isArray(rate.scopeExcluded) && rate.scopeExcluded.every(s=>typeof s==='string' && s.trim().length>0)));
 return Boolean(rate)
  && unitOk
  && boundsOk
  && Number.isSafeInteger(rate.lowVnd) && rate.lowVnd>=0
  && Number.isSafeInteger(rate.highVnd) && rate.highVnd>=rate.lowVnd
  && Boolean(rate.evidence)
  && ['estimated','verified','unknown'].includes(rate.evidence.status)
  && typeof rate.evidence.source==='string' && rate.evidence.source.startsWith('https://')
  && Number.isFinite(Date.parse(rate.evidence.checkedAt))
  && Number.isFinite(Date.parse(rate.evidence.validUntil));
}

function quantityForRate(rate:DailyCostRate|null|undefined,travelerCount:number):number|null {
 if(!rate || !Number.isSafeInteger(travelerCount) || travelerCount<1) return null;
 if(rate.minGroupSize!==undefined && travelerCount<rate.minGroupSize) return null;
 if(rate.maxGroupSize!==undefined && travelerCount>rate.maxGroupSize) return null;
 if(rate.basis==='person') return travelerCount;
 if(rate.basis==='group') return rate.maxGroupSize && travelerCount<=rate.maxGroupSize ? 1 : null;
 if(rate.basis==='item') return rate.capacityPerUnit && rate.capacityPerUnit>=1 ? Math.ceil(travelerCount/rate.capacityPerUnit) : null;
 return null;
}

function normalizeMode(mode:string|undefined):string {
 return typeof mode==='string' ? mode.trim().toLocaleLowerCase('vi') : '';
}

function resolveTransportRate(policy:TripCostPolicy,travelerCount:number,transport:string|undefined):TransportCostRate|null {
 const entries = [
  ...(policy.localTransport ? [policy.localTransport] : []),
  ...(policy.localTransportModes ?? []),
 ];
 if(!entries.length) return null;
 const requested = normalizeMode(transport);
 const exact = requested ? entries.filter(entry=>normalizeMode(entry.mode)===requested) : [];
 const matching = exact.length ? exact : entries.filter(entry=>entry.mode==='any');
 const sized = matching
  .filter(entry=>quantityForRate(entry,travelerCount)!==null)
  .sort((a,b)=>(a.maxGroupSize??Number.MAX_SAFE_INTEGER)-(b.maxGroupSize??Number.MAX_SAFE_INTEGER));
 return sized[0] ?? null;
}

export function loadTripCostPolicy(path?:string):TripCostPolicy|undefined {
 if(!path)return undefined;
 const policy=JSON.parse(readFileSync(resolve(path),'utf8'));
 const hasTransportField = Object.hasOwn(policy,'localTransport') || Object.hasOwn(policy,'localTransportModes');
 if(policy.schemaVersion!=='1'||typeof policy.id!=='string'||!/^[A-Za-z0-9_-]{1,64}$/.test(policy.id)||!Object.hasOwn(policy,'meals')||!hasTransportField)throw Error('TRIP_COST_POLICY_INVALID');
 if(policy.meals!==null && !isValidRate(policy.meals))throw Error('TRIP_COST_RATE_INVALID');
 const transportEntries:TransportCostRate[] = [];
 if(policy.localTransport!==null && policy.localTransport!==undefined){
  if(typeof policy.localTransport.mode!=='string'||!policy.localTransport.mode.trim())throw Error('TRIP_TRANSPORT_MODE_REQUIRED');
  if(!isValidRate(policy.localTransport))throw Error('TRIP_COST_RATE_INVALID');
  transportEntries.push(policy.localTransport);
 }
 if(policy.localTransportModes!==undefined){
  if(!Array.isArray(policy.localTransportModes)||!policy.localTransportModes.length)throw Error('TRIP_COST_RATE_INVALID');
  for(const entry of policy.localTransportModes){
   if(!entry||typeof entry.mode!=='string'||!entry.mode.trim())throw Error('TRIP_TRANSPORT_MODE_REQUIRED');
   if(!isValidRate(entry))throw Error('TRIP_COST_RATE_INVALID');
   transportEntries.push(entry);
  }
 }
 return {schemaVersion:'1',id:policy.id,meals:policy.meals,localTransport:policy.localTransport??null,...(policy.localTransportModes?{localTransportModes:policy.localTransportModes}:{})};
}
/** Optional, explicit reviewed policy. No rates, meal counts or transport modes are invented by the app. */
export function applyTripCostPolicy(summary:ValidationSummary,itinerary:Itinerary,policy:TripCostPolicy,now:number):ValidationSummary {
 const result=structuredClone(summary),ledger=result.costLedger;
 const unknown=new Set(ledger.unknownActivityIds);let missing=false;let missingTransport=false;let mealsApplied=false;let transportApplied=false;
 result.conflicts=result.conflicts.filter(c=>c.code!=='ESTIMATED_TRIP_COST');
 ledger.coverage.included=ledger.coverage.included.filter(text=>text!=='Dự toán theo ngày: ăn uống và di chuyển nội vùng'&&!text.startsWith('Phạm vi áp dụng: '));
 ledger.coverage.excluded=ledger.coverage.excluded.filter(text=>!text.startsWith('Chưa gồm theo nguồn: '));
 ledger.coverage.unknown=ledger.coverage.unknown.filter(text=>text!=='Chưa đủ dự toán ăn uống/di chuyển hoặc khoản bắt buộc của lịch.'&&!text.startsWith('Chưa chọn phương tiện ')&&!text.startsWith('Chưa có bảng giá cho phương tiện '));
 const mealPrefix='trip-policy:meals:',transportPrefix='trip-policy:transport:';
 // Recompute from the base ledger if this helper is called again; never accumulate supplemental fees twice.
 ledger.lines=ledger.lines.filter(line=>!line.itemId.startsWith(mealPrefix)&&!line.itemId.startsWith(transportPrefix));
 const incomplete=(code:string,ids:string[])=>{missing=true;if(code==='LOCAL_TRANSPORT_COST_UNKNOWN')missingTransport=true;ids.forEach(id=>unknown.add(id));result.requiredChecks.push({code,status:'unknown',message:'Chưa đủ dữ liệu có đơn vị/nguồn/hiệu lực cho dự toán toàn chuyến.',activityIds:ids});};
 const matchedTransport=resolveTransportRate(policy,itinerary.inputSnapshot.travelerCount,itinerary.inputSnapshot.transport);
 for(const day of itinerary.days){
  const anchor=day.activities[0]?.id;if(!anchor){incomplete('TRIP_COST_DAY_UNKNOWN',[]);continue;}
  for(const [kind,rate] of [['meals',policy.meals],['transport',matchedTransport]] as const){
   const existingCoverage=ledger.coverage.included.join(' ');
   const overlap=kind==='meals'
    ? /(?:^|[^\p{L}])(?:ăn uống|ăn sáng|ăn trưa|ăn tối|bữa sáng|bữa trưa|bữa tối|bữa ăn|suất ăn|buffet|meal|meals|lunch|dinner|breakfast|food)(?=$|[^\p{L}])/iu.test(existingCoverage)
    : /(?:^|[^\p{L}])(?:di chuyển nội vùng|xe đưa đón|đưa đón nội vùng|local transport|shuttle transfer|taxi transfer)(?=$|[^\p{L}])/iu.test(existingCoverage);
   if(overlap){incomplete(kind==='meals'?'MEAL_COVERAGE_OVERLAP_UNKNOWN':'TRANSPORT_COVERAGE_OVERLAP_UNKNOWN',[anchor]);continue;}
   const quantity=quantityForRate(rate,itinerary.inputSnapshot.travelerCount);
   if(!rate||!quantity||!isPlanningEvidenceCurrent(rate.evidence,now)||Date.parse(rate.evidence.validUntil)<=Date.parse(day.date+'T00:00:00+07:00')||!Number.isSafeInteger(rate.lowVnd*quantity)||!Number.isSafeInteger(rate.highVnd*quantity)){incomplete(kind==='meals'?'MEAL_COST_UNKNOWN':'LOCAL_TRANSPORT_COST_UNKNOWN',[anchor]);continue;}
   ledger.lines.push({activityId:anchor,itemId:`trip-policy:${kind}:${policy.id}:day${day.dayIndex}`,basis:rate.basis,quantity,lowVnd:rate.lowVnd*quantity,highVnd:rate.highVnd*quantity,source:rate.evidence.source,checkedAt:rate.evidence.checkedAt});
   if(kind==='meals')mealsApplied=true;else transportApplied=true;
   if(rate.evidence.status==='estimated')result.conflicts.push({code:'ESTIMATED_TRIP_COST',severity:'soft',message:'Chi phí ăn uống/di chuyển là khoảng ước lượng theo chính sách có nguồn, cần xem lại.',activityIds:[anchor]});
  }
 }
 ledger.knownLowVnd=ledger.lines.reduce((sum,line)=>sum+line.lowVnd,0);ledger.knownHighVnd=ledger.lines.reduce((sum,line)=>sum+line.highVnd,0);
 ledger.unknownActivityIds=[...unknown];
 ledger.complete=summary.costLedger.complete&&!missing&&!unknown.size&&Number.isSafeInteger(ledger.knownHighVnd);
 ledger.totalLowVnd=ledger.complete?ledger.knownLowVnd:null;ledger.totalHighVnd=ledger.complete?ledger.knownHighVnd:null;
 result.conflicts=result.conflicts.filter(c=>c.code!=='BUDGET_EXCEEDED');
 if(!Number.isSafeInteger(ledger.knownHighVnd))result.requiredChecks.push({code:'COST_OVERFLOW',status:'error',message:'Dự toán vượt giới hạn số nguyên an toàn.',activityIds:[]});
 const appliedRates=[...(mealsApplied&&policy.meals?[policy.meals]:[]),...(transportApplied&&matchedTransport?[matchedTransport]:[])];
 const scopeIn=appliedRates.flatMap(r=>r.scopeIncluded??[]);
 const scopeOut=appliedRates.flatMap(r=>r.scopeExcluded??[]);
 if(scopeIn.length)ledger.coverage.included.push('Phạm vi áp dụng: '+scopeIn.join('; '));
 if(ledger.complete){
  result.conflicts=result.conflicts.filter(c=>c.code!=='PARTIAL_BUDGET_ESTIMATE');
  ledger.coverage.included.push('Dự toán theo ngày: ăn uống và di chuyển nội vùng');
  const genericExclusion=/:\s*Ăn uống, lưu trú, di chuyển, dịch vụ tùy chọn$/u;
  const specificExcluded=ledger.coverage.excluded.filter(text=>!genericExclusion.test(text)&&text!=='Lưu trú, đi đến/rời khu vực, chi tiêu cá nhân và dịch vụ tùy chọn');
  ledger.coverage.excluded=[...specificExcluded,'Lưu trú, đi đến/rời khu vực, chi tiêu cá nhân và dịch vụ tùy chọn',...(scopeOut.length?['Chưa gồm theo nguồn: '+scopeOut.join('; ')]:[])];
  if(ledger.knownHighVnd>itinerary.inputSnapshot.budget.groupTotalVnd)result.conflicts.push({code:'BUDGET_EXCEEDED',severity:'soft',message:ledger.knownLowVnd>itinerary.inputSnapshot.budget.groupTotalVnd?'Khoảng dự toán toàn chuyến vượt tổng ngân sách nhóm.':'Khoảng dự toán toàn chuyến có thể vượt tổng ngân sách nhóm.',activityIds:[]});
 }else{
  if(scopeOut.length)ledger.coverage.excluded=[...ledger.coverage.excluded,'Chưa gồm theo nguồn: '+scopeOut.join('; ')];
  if(missingTransport){
   const modeText=itinerary.inputSnapshot.transport?.trim();
   ledger.coverage.unknown.push(modeText?`Chưa có bảng giá cho phương tiện "${modeText}" (${itinerary.inputSnapshot.travelerCount} người).`:'Chưa chọn phương tiện di chuyển nội vùng (tùy chọn); chưa đủ dự toán toàn chuyến.');
  }else ledger.coverage.unknown.push('Chưa đủ dự toán ăn uống/di chuyển hoặc khoản bắt buộc của lịch.');
 }
 result.status=statusFor(result.conflicts,result.requiredChecks);return result;
}

export function tripCostContext(policy:TripCostPolicy|undefined,input:TripInput,now:number){
 if(!policy)return undefined;
 const matchedTransport=resolveTransportRate(policy,input.travelerCount,input.transport);
 const rates=[policy.meals,matchedTransport] as const;
 const unknown={lowGroupTotalVnd:null,highGroupTotalVnd:null,status:'unknown' as const};
 if(rates.some(rate=>!rate||!isPlanningEvidenceCurrent(rate.evidence,now)))return unknown;
 let low=0,high=0;
 const lastDate=Date.parse(input.startDate+'T00:00:00+07:00')+(input.numberOfDays-1)*86400000;
 for(const rate of rates){
  if(!rate)return unknown;
  const quantity=quantityForRate(rate,input.travelerCount);
  if(!quantity||Date.parse(rate.evidence.validUntil)<=lastDate)return unknown;
  low+=rate.lowVnd*quantity*input.numberOfDays;high+=rate.highVnd*quantity*input.numberOfDays;
 }
 if(!Number.isSafeInteger(low)||!Number.isSafeInteger(high))return unknown;
 return {lowGroupTotalVnd:low,highGroupTotalVnd:high,status:rates.some(rate=>rate?.evidence.status==='estimated')?'estimated' as const:'verified' as const};
}
