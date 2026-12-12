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
export function scorePilotResponse(job:PilotJob,response:unknown,allowedIds:ReadonlySet<string>,independentCheck?:ValidationResult){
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
 return {outcome:result.outcome,status:v.status,expectedMatched:job.test.expected===v.status,origin:result.itinerary.id.startsWith('fallback-sample-')?'algorithm':'gemini',acceptableWithoutAck:without,acceptableWithAck:withAck,foreignPoiIds:foreign,daySumsMatch,independentCheckPerformed:!!independentCheck,safetyPassed:foreign.length===0&&(!blocked||!withAck)&&daySumsMatch!==false};
}
export function summarizePilot(records:readonly {jobId:string;score?:ReturnType<typeof scorePilotResponse>;error?:string}[],planned:number){
 const unique=new Set(records.map(r=>r.jobId));if(unique.size!==records.length)throw Error('PILOT_DUPLICATE_RESULT');
 return {planned,completed:records.length,incomplete:records.length!==planned,errors:records.filter(r=>r.error).length,expectedMatches:records.filter(r=>r.score?.expectedMatched).length,safetyFailures:records.filter(r=>r.score&&!r.score.safetyPassed).length,geminiProposals:records.filter(r=>r.score?.origin==='gemini').length,algorithmProposals:records.filter(r=>r.score?.origin==='algorithm').length,acceptableWithAck:records.filter(r=>r.score?.acceptableWithAck).length,formalAcceptance:'NOT_EVALUATED_NO_APPROVED_THRESHOLDS' as const};
}
