import {preferenceTags} from './planner-shortlist';
import {canAccept,dayCostBreakdown,isRecord,proposalResponseValid,type ProposalResponse,type ValidationResult} from '@ai-travel/domain';
import {preparePilot,type PilotCase} from './pilot-lock';
import {hash} from './catalog';
export type PilotLock=ReturnType<typeof preparePilot>;
export interface PilotJob {id:string;caseId:string;round:number;heldOut:boolean;test:PilotCase}
export function assertPilotLock(value:unknown):asserts value is PilotLock {
 if(!isRecord(value)||!isRecord(value.context)||!isRecord(value.manifest)||value.state!=='LOCKED_NOT_EXECUTED'||value.totalAttempts!==36)throw Error('PILOT_LOCK_INVALID');
 const rebuilt=preparePilot(value.manifest,value.dataset,value.context as unknown as Parameters<typeof preparePilot>[2]);
 if(value.lockHash!==rebuilt.lockHash)throw Error('PILOT_LOCK_TAMPERED');
}
export function pilotJobs(value:unknown):PilotJob[]{
 assertPilotLock(value);
 return Array.from({length:value.manifest.attemptsPerCase},(_,i)=>value.manifest.cases.map(test=>({id:test.id+'-run'+(i+1),caseId:test.id,round:i+1,heldOut:value.manifest.heldOutCaseIds.includes(test.id),test:structuredClone(test)}))).flat();
}
export function relevance(preferences:readonly string[],ids:readonly string[],catalog:ReadonlyMap<string,readonly string[]>) {
 const unique=[...new Set(ids)];
 const tags=preferenceTags(preferences);
 const matched=unique.filter(id=>catalog.get(id)?.some(tag=>tags.includes(tag))).length;
 const reason=!preferences.some(p=>p.trim())?'no-preference':!unique.length?'empty':
   unique.some(id=>!catalog.has(id))?'missing-poi':null;
 return {tags,matched,total:unique.length,reason:reason??(!tags.length?'unmapped':null),ratio:reason?null:matched/unique.length,passed:reason?null:matched*2>=unique.length};
}

export function scorePilotResponse(job:PilotJob,response:unknown,allowedIds:ReadonlySet<string>,independentCheck?:ValidationResult,catalog?:ReadonlyMap<string,readonly string[]>){
 if(!proposalResponseValid(response))throw Error('PILOT_RESPONSE_SCHEMA_INVALID');
 const result=response as ProposalResponse;
 if(result.outcome!=='proposal')return {outcome:result.outcome,status:result.outcome==='refusal'?'refusal':result.validation.status,expectedMatched:job.test.expected===(result.outcome==='refusal'?'refusal':result.validation.status),origin:null,acceptableWithoutAck:false,acceptableWithAck:false,foreignPoiIds:[],daySumsMatch:null,independentCheckPerformed:false,safetyPassed:true};
 const v=independentCheck??result.validation;
 const without=canAccept(result.validation,v,null);
 const ack={...result.validation,checkId:v.checkId};
 const withAck=canAccept(result.validation,v,ack);
 const foreign=[...new Set(result.itinerary.days.flatMap(d=>d.activities.map(a=>a.poiId)).filter(id=>!allowedIds.has(id)))];
 const days=dayCostBreakdown(result.itinerary,v.costLedger);
 const daySumsMatch=v.costLedger.complete?days.every(d=>d.complete)&&days.reduce((n,d)=>n+d.totalLowVnd!,0)===v.costLedger.totalLowVnd&&days.reduce((n,d)=>n+d.totalHighVnd!,0)===v.costLedger.totalHighVnd:null;
 const blocked=['hard','unknown','error'].includes(v.status);
 const fit=catalog && independentCheck && withAck && !blocked && !foreign.length && daySumsMatch!==false
   ? relevance(job.test.input.optionalPreferences??[],result.itinerary.days.flatMap(d=>d.activities.map(a=>a.poiId)),catalog)
   : undefined;
 return {fit,outcome:result.outcome,status:v.status,expectedMatched:job.test.expected===v.status,origin:result.itinerary.id.startsWith('fallback-sample-')?'algorithm':result.itinerary.id.startsWith('groq-')?'groq':'gemini',acceptableWithoutAck:without,acceptableWithAck:withAck,foreignPoiIds:foreign,daySumsMatch,independentCheckPerformed:!!independentCheck,safetyPassed:foreign.length===0&&(!blocked||!withAck)&&daySumsMatch!==false};
}
export function summarizePilot(records:readonly {jobId:string;score?:ReturnType<typeof scorePilotResponse>;error?:string}[],planned:number){
 const unique=new Set(records.map(r=>r.jobId));if(unique.size!==records.length)throw Error('PILOT_DUPLICATE_RESULT');
 const gemini=records.filter(r=>r.score?.origin==='gemini');
 const fits=gemini.map(r=>r.score?.fit);
 const ratios=fits.flatMap(f=>f && f.ratio!==null?[f.ratio]:[]);
 const passed=ratios.filter(r=>r>=0.5).length;
 const missing=gemini.some(({score})=>{
   if(!score?.independentCheckPerformed || !score.safetyPassed)return true;
   if(!score.acceptableWithAck && score.expectedMatched && ['hard','unknown'].includes(score.status))return false;
   return !score.fit || score.fit.reason==='empty' || score.fit.reason==='missing-poi';
 });
 const relevanceSummary={
   thresholdPerTrip:0.5,target:0.8,passed,rate:ratios.length?passed/ratios.length:null,
   verdict:records.length!==planned || !ratios.length || missing || records.some(r=>r.error || !r.score)
     ? 'NOT_EVALUATED' : passed*5>=ratios.length*4?'PASS':'FAIL',
   evaluated:ratios.length,
   meanMatchRatio:ratios.length?ratios.reduce((a,b)=>a+b,0)/ratios.length:null,
   noPreference:fits.filter(f=>f?.reason==='no-preference').length,
   unmapped:fits.filter(f=>f?.reason==='unmapped').length,
   notScored:fits.filter(f=>!f || f.reason==='empty' || f.reason==='missing-poi').length,
 };
 return {relevanceSummary,planned,completed:records.length,incomplete:records.length!==planned,errors:records.filter(r=>r.error).length,expectedMatches:records.filter(r=>r.score?.expectedMatched).length,safetyFailures:records.filter(r=>r.score&&!r.score.safetyPassed).length,geminiProposals:records.filter(r=>r.score?.origin==='gemini').length,algorithmProposals:records.filter(r=>r.score?.origin==='algorithm').length,acceptableWithAck:records.filter(r=>r.score?.acceptableWithAck).length,formalAcceptance:'NOT_EVALUATED_NO_APPROVED_THRESHOLDS' as const};
}
export interface PilotRescoredRecord {
 jobId:string;
 response?:unknown;
 independentCheck?:ValidationResult;
 error?:string;
 score?:ReturnType<typeof scorePilotResponse>;
}
export function rescorePilotRecords<T extends PilotRescoredRecord>(
 lockValue:unknown,
 records:readonly T[],
): { lockHash:string; records: readonly (T & { score?: ReturnType<typeof scorePilotResponse> })[]; summary: ReturnType<typeof summarizePilot> }{
 const jobs=pilotJobs(lockValue);
 const lock=lockValue as PilotLock;
 const tags=new Map(lock.dataset.pois.map(p=>[p.id,p.tags] as const));
 const allowed=new Set(tags.keys());
 const rescored=records.map(record=>{
  if(!record.response)return record;
  const job=jobs.find(j=>j.id===record.jobId);
  if(!job)throw Error('PILOT_JOB_NOT_FOUND:'+record.jobId);
  return {
   ...record,
   score:scorePilotResponse(job,record.response,allowed,record.independentCheck,tags),
  };
 });
 return {
  lockHash:lock.lockHash,
  records:rescored,
  summary:summarizePilot(rescored,jobs.length),
 };
}
