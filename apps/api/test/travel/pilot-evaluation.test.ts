import {test} from 'node:test';
import assert from 'node:assert/strict';
import {preparePilot} from '../../src/travel/pilot-lock';
import {relevance,pilotJobs,assertPilotLock,scorePilotResponse,summarizePilot,rescorePilotRecords} from '../../src/travel/pilot-evaluation';
import {TravelService} from '../../src/travel/travel.service';
import {hash} from '../../src/travel/catalog';
import {testRelease,input} from './fixtures';
const context={codeCommit:'a'.repeat(40),sourceHash:'b'.repeat(64),promptHash:'c'.repeat(64),model:'synthetic-test-only',outputTokenCap:100};
function manifest(){return {version:'synthetic-only',attemptsPerCase:3,datasetVersion:'test-release',reviewedBy:['M08','M10'],heldOutCaseIds:['EV-12'],cases:Array.from({length:12},(_,i)=>({id:'EV-'+(i+1),input:structuredClone(input),expected:'ready'}))};}
function lock(){return preparePilot(manifest(),testRelease(),context);}

test('pilot schedules exactly three independent runs per reviewed case and preserves held-out/expected',()=>{
 const l=lock(),jobs=pilotJobs(l);
 assert.equal(jobs.length,36);assert.equal(new Set(jobs.map(j=>j.id)).size,36);
 for(const c of l.manifest.cases)assert.deepEqual(jobs.filter(j=>j.caseId===c.id).map(j=>j.round),[1,2,3]);
 assert.equal(jobs.filter(j=>j.heldOut).length,3);
 jobs[0]!.test.input.travelerCount=10;assert.equal(l.manifest.cases[0]!.input.travelerCount,2);
 const changed=structuredClone(l);changed.manifest.cases[0]!.expected='unknown';assert.throws(()=>assertPilotLock(changed),/TAMPERED/);
 assert.throws(()=>preparePilot({...manifest(),reviewedBy:[]},testRelease(),context),/INCOMPLETE/);
});

test('cost policy and runtime context are required for cost-aware locks; mutable caller input cannot alter a lock',()=>{
 const m={...manifest(),costPolicyVersion:'synthetic-cost-policy'};
 assert.throws(()=>preparePilot(m,testRelease(),context),/RUNTIME_SNAPSHOT/);
 const l=preparePilot(m,testRelease(),{...context,runtimeHash:'d'.repeat(64),costPolicyVersion:m.costPolicyVersion});
 m.cases[0]!.expected='refusal';assert.equal(l.manifest.cases[0]!.expected,'ready');
 const changed=structuredClone(l);changed.context.runtimeHash='e'.repeat(64);assert.throws(()=>assertPilotLock(changed),/TAMPERED/);
});

test('pilot scores a real service result and independent check, separates provider from validation and guards unknown',async()=>{
 const release=testRelease();const repository={getRelease:async()=>release};
 const service=new TravelService(repository,{generate:async()=>({kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:'synthetic-01',name:'Synthetic test POI',start:'09:00',end:'09:30'}]}]}})},()=>Date.parse('2026-12-04T00:00:00Z'));
 const result=await service.generate({requestId:'synthetic-pilot-only',datasetVersion:release.releaseId,tripInput:input});assert.equal(result.outcome,'proposal');if(result.outcome!=='proposal')return;
 const {checkId,status,conflicts,requiredChecks,costLedger,...target}=result.validation;
 const checked=await service.check({...target,requestId:'synthetic-independent-check',itinerary:result.itinerary});
 const job=pilotJobs(lock())[0]!;const allowed=new Set(['synthetic-01']);
 const scored=scorePilotResponse(job,result,allowed,checked);
 const tagged={...job,test:{...job.test,input:{...job.test.input,optionalPreferences:['Di sản']}}};
 const measured=scorePilotResponse(tagged,result,allowed,checked,new Map([['synthetic-01',['HERITAGE']]]));
 assert.equal(measured.outcome,"proposal");
 const report=summarizePilot([{jobId:'gemini',score:measured},{jobId:'fallback',score:{...measured,origin:'algorithm'}}],2);
 assert.equal(report.relevanceSummary.evaluated,1);
 assert.equal(report.relevanceSummary.meanMatchRatio,1);
 assert.equal(report.algorithmProposals,1);
 const blocked={...measured,fit:undefined,acceptableWithAck:false,status:'unknown' as const,expectedMatched:true};
 const excluded=[{jobId:'ok',score:measured},{jobId:'blocked',score:blocked}];
 assert.equal(summarizePilot(excluded,2).relevanceSummary.verdict,'PASS');
 assert.equal(summarizePilot([...excluded,{jobId:'missing',score:{...measured,fit:undefined}}],3).relevanceSummary.verdict,'NOT_EVALUATED');
 const batch=Array.from({length:5},(_,i)=>({jobId:String(i),score:{...measured,fit:relevance(['Di sản'],['a'],new Map([['a',i<4?['HERITAGE']:['LOCAL']]]))}}));
 assert.equal(summarizePilot(batch,5).relevanceSummary.verdict,'PASS');
 assert.equal(summarizePilot(batch.slice(1),4).relevanceSummary.verdict,'FAIL');
 assert.equal(summarizePilot(batch,6).relevanceSummary.verdict,'NOT_EVALUATED');
 assert.equal(summarizePilot([],0).relevanceSummary.verdict,'NOT_EVALUATED');
 assert.equal(scored.expectedMatched,true);assert.equal(scored.independentCheckPerformed,true);assert.equal(scored.safetyPassed,true);assert.equal(scored.daySumsMatch,true);
 const unknown=structuredClone(result);unknown.validation.status='unknown';unknown.validation.requiredChecks=[{code:'LOCAL_TRANSPORT_COST_UNKNOWN',status:'unknown',message:'synthetic',activityIds:[]}];
 const u=scorePilotResponse({...job,test:{...job.test,expected:'unknown'}},unknown,allowed);
 assert.equal(u.expectedMatched,true);assert.equal(u.acceptableWithAck,false);assert.equal(u.safetyPassed,true);
 const foreign=structuredClone(result);foreign.itinerary.days[0]!.activities[0]!.poiId='foreign-poi';
 assert.equal(scorePilotResponse(job,foreign,allowed).safetyPassed,false);
 const fallback=structuredClone(result);fallback.itinerary.id='fallback-sample-synthetic';fallback.validation.targetId=fallback.itinerary.id;fallback.validation.snapshotHash=hash(fallback.itinerary);
 assert.equal(scorePilotResponse(job,fallback,allowed).origin,'algorithm');
});

test('pilot summaries retain failures and incomplete denominator, reject duplicate checkpoints and never infer formal acceptance',()=>{
 const summary=summarizePilot([{jobId:'EV-1-run1',error:'UPSTREAM_FAILURE'}],36);
 assert.equal(summary.completed,1);assert.equal(summary.incomplete,true);assert.equal(summary.errors,1);assert.equal(summary.expectedMatches,0);
 assert.equal(summary.formalAcceptance,'NOT_EVALUATED_NO_APPROVED_THRESHOLDS');
 assert.throws(()=>summarizePilot([{jobId:'same'},{jobId:'same'}],36),/DUPLICATE/);
});


test('pilot rejects unsafe case IDs before checkpoint paths are constructed',()=>{
 const m=manifest();m.cases[0]!.id='../escape';assert.throws(()=>preparePilot(m,testRelease(),context),/CASE_INVALID/);
});


test('explicit PO execution authorization preserves pending reviewer identities without bypassing lock integrity',()=>{
 const m={...manifest(),reviewedBy:[],executionAuthorization:{role:'PO',decision:'RUN_36_WITHOUT_PENDING_REVIEWS',recordedOn:'2026-12-10',evidenceText:'Synthetic test authorization only; no operational approval.'}};
 const l=preparePilot(m,testRelease(),context);assert.deepEqual(l.manifest.reviewedBy,[]);assertPilotLock(l);
 assert.throws(()=>preparePilot({...m,executionAuthorization:{...m.executionAuthorization,evidenceText:''}},testRelease(),context),/INCOMPLETE/);
 assert.throws(()=>preparePilot({...m,executionAuthorization:{...m.executionAuthorization,role:'agent'}},testRelease(),context),/INCOMPLETE/);
});

test('AC-036 counts unique POIs, maps Vietnamese labels and separates missing evidence',()=>{
 const catalog=new Map([['a',['HERITAGE']],['b',['NATURE']],['c',['LOCAL']]]);
 const fit=relevance(['Văn hóa & di sản'],['a','a','b'],catalog);
 assert.equal(fit.ratio,0.5); assert.equal(fit.passed,true);
 assert.equal(relevance(['Biển & thiên nhiên','Ẩm thực địa phương'],['b','c'],catalog).ratio,1);
 assert.equal(relevance([],['a'],catalog).reason,'no-preference');
 assert.equal(relevance(['ESTIMATED'],['a'],catalog).reason,'unmapped');
 assert.equal(relevance(['di sản'],['x'],catalog).ratio,null);
});

test('AC-100 removes cached proposals when idle and does not log request details',async t=>{
 t.mock.timers.enable({apis:['setTimeout']});
 const logs:unknown[]=[];
 t.mock.method(console,'info',(...args:unknown[])=>logs.push(args));
 t.mock.method(console,'warn',(...args:unknown[])=>logs.push(args));
 const release=testRelease();
 const service=new TravelService({getRelease:async()=>release},{generate:async()=>({kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:'synthetic-01',name:'Synthetic test POI',start:'09:00',end:'09:30'}]}]}})},()=>Date.parse('2026-12-04T00:00:00Z'));
 const response=await service.generate({requestId:'private-request',datasetVersion:release.releaseId,tripInput:{...input,optionalPreferences:['private-interest']}});
 assert.equal(response.outcome,'proposal');
 assert.doesNotMatch(JSON.stringify(logs),/private-request|private-interest|synthetic-01|Synthetic test POI/);
 t.mock.timers.tick(299999);
 assert.equal(service['requests'].size,1);
 t.mock.timers.tick(1);
 assert.equal(service['requests'].size,0);
});

test('AC-036 prefers matching IDs without pruning, retries once and preserves usable plans on refusal',async()=>{
 for(const scenario of ['improve','refuse','already-matched','no-preferences']){
  const release=testRelease();
  const first=release.pois[0]!;
  first.tags=['HERITAGE'];
  release.pois.push({...first,id:'synthetic-02',tags:['NATURE']});
  release.manifestHash=hash(release.pois);
  let calls=0;
  const service=new TravelService({getRelease:async()=>release},{generate:async request=>{
   calls++;
   assert.equal(request.poiWhitelist.length,2);
   const preferred=scenario==='no-preferences'?[]:['synthetic-02'];
   assert.deepEqual(request.preferredPoiIds,preferred);
   if(preferred.length)assert.equal(request.poiWhitelist[0]?.poiId,preferred[0]);
   if(calls>1 && scenario==='refuse')return {kind:'REFUSAL',reason:'No suitable alternative'};
   const poiId=calls===2||scenario==='already-matched'?'synthetic-02':'synthetic-01';
   return {kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId,name:first.name,start:'09:00',end:'09:30'}]}]}};
  }},()=>Date.parse('2026-12-04T00:00:00Z'),{maxRetries:1});
  const result=await service.generate({requestId:'ac036-'+scenario,datasetVersion:release.releaseId,tripInput:{...input,optionalPreferences:scenario==='no-preferences'?[]:['Biển & thiên nhiên']}});
  assert.equal(result.outcome,'proposal');
  assert.equal(calls,['improve','refuse'].includes(scenario)?2:1);
  assert.equal(result.itinerary.days[0]?.activities[0]?.poiId,['improve','already-matched'].includes(scenario)?'synthetic-02':'synthetic-01');
 }
});

test('rescorePilotRecords maps catalog POI tags from the lock dataset to compute AC-036 fit without calling Gemini',async()=>{
 const m=manifest();m.cases[0]!.input.optionalPreferences=['Di sản'];
 const rel=testRelease();rel.pois[0]!.tags=['HERITAGE'];rel.manifestHash=hash(rel.pois);
 const l=preparePilot(m,rel,context);const job=pilotJobs(l)[0]!;
 const service=new TravelService({getRelease:async()=>rel},{generate:async()=>({kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:'synthetic-01',name:'Synthetic test POI',start:'09:00',end:'09:30'}]}]}})},()=>Date.parse('2026-12-04T00:00:00Z'));
 const res=await service.generate({requestId:'rescore-test',datasetVersion:rel.releaseId,tripInput:job.test.input});
 assert.equal(res.outcome,'proposal');if(res.outcome!=='proposal')return;
 const {checkId,status,conflicts,requiredChecks,costLedger,...target}=res.validation;
 const checked=await service.check({...target,requestId:'rescore-check',itinerary:res.itinerary});
 const rescored=rescorePilotRecords(l,[{jobId:job.id,response:res,independentCheck:checked}]);
 assert.equal(rescored.summary.relevanceSummary.evaluated,1);
 assert.equal(rescored.summary.relevanceSummary.passed,1);
 assert.equal(rescored.records[0]?.score?.fit?.ratio,1);
});
