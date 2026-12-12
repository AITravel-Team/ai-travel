import {test} from 'node:test';
import assert from 'node:assert/strict';
import {preparePilot} from '../../src/travel/pilot-lock';
import {pilotJobs,assertPilotLock,scorePilotResponse,summarizePilot} from '../../src/travel/pilot-evaluation';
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
