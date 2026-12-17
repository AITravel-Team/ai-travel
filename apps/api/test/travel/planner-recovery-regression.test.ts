import {test} from 'node:test';
import assert from 'node:assert/strict';
import {TravelService} from '../../src/travel/travel.service';
import {withTokenBudget,type TokenPolicy} from '../../src/ai/provider/token-budget';
import {repairVisitTimes} from '../../src/travel/planner-repair';
import {validatePlanner} from '../../src/travel/planner-validation';
import {hash} from '../../src/travel/catalog';
import {input,testRelease} from './fixtures';
const now=Date.parse('2026-12-10T00:00:00Z');
const request={input:{region:input.region,tripDays:1,travelerCount:2,budgetGroupTotalVnd:500000},poiWhitelist:[]};
const policy:TokenPolicy={provider:'gemini',model:'synthetic-test',contextTokens:100000,inputTokens:20000,outputTokens:2000,safetyTokens:500,tokensPerMinute:100000,dailyTokens:11000,rpm:10,dailyRequests:10};
const candidate=(id:string,start='09:00',end='10:00')=>({kind:'CANDIDATE' as const,candidate:{days:[{dayNumber:1,activities:[{poiId:id,name:'Synthetic',start,end}]}]}});

test('Gemini-only retry receives controlled schema feedback and still has exactly two attempts',async()=>{
 const release=testRelease();const feedback:(readonly string[]|undefined)[]=[];
 const service=new TravelService({getRelease:async()=>release},{generate:async q=>{feedback.push(q.retryFeedback);return feedback.length===1?{kind:'ADAPTER_FAILURE',errorCode:'SCHEMA_MISMATCH',message:'Invalid day entry at days[0].'}:candidate('synthetic-01');}},()=>now,{maxRetries:1,attemptsPerProvider:2,sampleFallback:true});
 const result=await service.generate({requestId:'schema-feedback',datasetVersion:release.releaseId,tripInput:input});
 assert.equal(result.outcome,'proposal');assert.equal(feedback.length,2);assert.deepEqual(feedback[1],['SCHEMA_MISMATCH','Invalid day entry at days[0].']);
});

test('Gemini-only validation retry names the closed POI/date/window and can replace that choice safely',async()=>{
 const release=testRelease(),closed=structuredClone(release.pois[0]!);closed.id='closed-on-trip-date';closed.hours!.exceptions[input.startDate]=[];release.pois.push(closed);release.manifestHash=hash(release.pois);
 let calls=0;const service=new TravelService({getRelease:async()=>release},{generate:async q=>{calls++;if(calls===1)return candidate(closed.id);assert.ok(q.retryFeedback?.some(f=>f.includes('OUTSIDE_OPENING_HOURS')&&f.includes(closed.id)&&f.includes(input.startDate)&&f.includes('allowed=[]')));return candidate('synthetic-01');}},()=>now,{maxRetries:1,attemptsPerProvider:2});
 // Closed POI is in release but deliberately selected by the first mocked model output.
 const result=await service.generate({requestId:'window-feedback',datasetVersion:release.releaseId,tripInput:input});
 assert.equal(calls,2);assert.equal(result.outcome,'proposal');if(result.outcome==='proposal')assert.equal(result.itinerary.days[0]!.activities[0]!.poiId,'synthetic-01');
});

test('earliest-fit second pass repairs a schedule stranded by a late preferred first stop without changing POIs',()=>{
 const release=testRelease();release.pois[0]!.coordinates={lat:16,lng:108};
 const second=structuredClone(release.pois[0]!);second.id='early-close';second.hours!.exceptions[input.startDate]=[{start:480,end:660,endDayOffset:0}];release.pois.push(second);
 const itinerary={id:'repair-forward',inputSnapshot:{...input,transport:'Ô tô'},days:[{dayIndex:1,date:input.startDate,activities:[{id:'a',poiId:'synthetic-01',name:'Synthetic',start:'16:00',end:'17:00',duration:30,travelEstimate:null,priceEstimate:0},{id:'b',poiId:second.id,name:'Synthetic',start:'18:30',end:'19:00',duration:30,travelEstimate:null,priceEstimate:0}]}]};
 const before=JSON.stringify(release),summary=validatePlanner(itinerary,release.pois,now);assert.equal(summary.status,'hard');
 const undecided={...itinerary,inputSnapshot:input};
 assert.equal(repairVisitTimes(undecided,release.pois,validatePlanner(undecided,release.pois,now),now),null);
 const repaired=repairVisitTimes(itinerary,release.pois,summary,now)!;assert.ok(repaired);assert.equal(validatePlanner(repaired,release.pois,now).status,'soft-warning');
 assert.deepEqual(repaired.days[0]!.activities.map(a=>a.poiId),['synthetic-01','early-close']);assert.ok(repaired.days[0]!.activities[1]!.end!<='11:00');assert.equal(JSON.stringify(release),before);
});

test('daily token accounting reconciles trusted usage but preserves minute reservations and request counts',async()=>{
 let generated=0;
 const adapter=withTokenBudget({countInputTokens:async()=>({tokens:3000,method:'synthetic'}),generate:async()=>{throw Error('telemetry path expected');},generateWithTelemetry:async()=>{generated++;return {result:{kind:'REFUSAL',reason:'synthetic'},model:'synthetic',latencyMs:1,usage:{promptTokenCount:3000,candidatesTokenCount:1000,totalTokenCount:4000}};}},policy,()=>now);
 assert.equal((await adapter.generate(request)).kind,'REFUSAL');assert.equal((await adapter.generate(request)).kind,'REFUSAL');
 const blocked=await adapter.generate(request);assert.equal(blocked.kind,'ADAPTER_FAILURE');if(blocked.kind==='ADAPTER_FAILURE')assert.equal(blocked.message,'DAILY_TOKEN_LIMIT');assert.equal(generated,2);
});

test('unknown or inconsistent provider usage is never refunded from the daily reservation',async()=>{
 for(const usage of [undefined,{promptTokenCount:3000,totalTokenCount:1},{promptTokenCount:3000,candidatesTokenCount:1000,totalTokenCount:3500}]){
  let calls=0;const adapter=withTokenBudget({countInputTokens:async()=>({tokens:3000,method:'synthetic'}),generate:async()=>({kind:'REFUSAL',reason:'unused'}),generateWithTelemetry:async()=>{calls++;return {result:{kind:'ADAPTER_FAILURE',errorCode:'PROVIDER_FAILURE',message:'HTTP 503'},model:'synthetic',latencyMs:1,usage};}},{...policy,dailyTokens:10000},()=>now);
  await adapter.generate(request);const blocked=await adapter.generate(request);assert.equal(blocked.kind,'ADAPTER_FAILURE');if(blocked.kind==='ADAPTER_FAILURE')assert.equal(blocked.message,'DAILY_TOKEN_LIMIT');assert.equal(calls,1);
 }
});

test('exhausted request quota is checked before another countTokens call; rolling expiry preserves normal recovery',async()=>{
 let counts=0,calls=0,time=now;const adapter=withTokenBudget({countInputTokens:async()=>{counts++;return {tokens:3000,method:'synthetic'};},generate:async()=>{calls++;return {kind:'REFUSAL',reason:'synthetic'};}},{...policy,dailyRequests:1},()=>time);
 await adapter.generate(request);const blocked=await adapter.generate(request);assert.equal(blocked.kind,'ADAPTER_FAILURE');if(blocked.kind==='ADAPTER_FAILURE')assert.equal(blocked.message,'DAILY_REQUEST_LIMIT');assert.equal(counts,1);assert.equal(calls,1);
 time+=86400001;assert.equal((await adapter.generate(request)).kind,'REFUSAL');assert.equal(calls,2);
});
