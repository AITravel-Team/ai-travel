import {test} from 'node:test';
import assert from 'node:assert/strict';
import {canAccept,validateItinerary,type Itinerary} from '@ai-travel/domain';
import {applyTripCostPolicy,type TripCostPolicy} from '../../src/travel/trip-cost-policy';
import {input,testRelease} from './fixtures';
const now=Date.parse('2026-12-08T00:00:00Z');
const evidence={...testRelease().pois[0]!.durationEvidence!,status:'estimated' as const};
// Synthetic rates only for arithmetic, never published to the catalog or activated in runtime.
const policy:TripCostPolicy={schemaVersion:'1',id:'synthetic',meals:{basis:'person',unit:'person-day',lowVnd:100,highVnd:200,evidence},localTransport:{mode:'any',basis:'group',unit:'group-day',maxGroupSize:10,lowVnd:1000,highVnd:2000,evidence}};
const trip:Itinerary={id:'cost-test',inputSnapshot:{...input,numberOfDays:2,budget:{...input.budget,groupTotalVnd:100000}},days:[1,2].map(dayIndex=>({dayIndex,date:`2026-12-${9+dayIndex}`,activities:[{id:'a'+dayIndex,poiId:'synthetic-01',name:'Synthetic',start:'09:00',end:'10:00',duration:30,travelEstimate:null,priceEstimate:0}]}))};
const base=()=>validateItinerary(trip,testRelease().pois,now);
test('AC-037: person daily food and group daily transport have different quantities and sum once',()=>{
 const result=applyTripCostPolicy(base(),trip,policy,now);
 assert.equal(result.costLedger.totalLowVnd,2400);assert.equal(result.costLedger.totalHighVnd,4800);assert.equal(result.status,'soft-warning');assert.ok(!result.conflicts.some(c=>c.code==='PARTIAL_BUDGET_ESTIMATE'));
 assert.equal(result.costLedger.lines.find(l=>l.itemId.includes('meals:'))!.quantity,2);assert.equal(result.costLedger.lines.find(l=>l.itemId.includes('transport:'))!.quantity,1);
 const twice=applyTripCostPolicy(result,trip,policy,now);assert.equal(twice.costLedger.totalHighVnd,4800);
});
test('AC-042: absent, stale, mode-mismatched or undersized group rates block full totals instead of zero',()=>{
 const policies=[{...policy,meals:null},{...policy,meals:{...policy.meals!,evidence:{...evidence,validUntil:'2026-12-01'}}},{...policy,localTransport:{...policy.localTransport!,mode:'unselected-mode'}},{...policy,localTransport:{...policy.localTransport!,maxGroupSize:1}}];
 for(const item of policies){const result=applyTripCostPolicy(base(),trip,item,now);assert.equal(result.status,'unknown');assert.equal(result.costLedger.totalHighVnd,null);assert.equal(result.costLedger.complete,false);}
});
test('AC-039/040/041: budget classification is recalculated on all covered costs, not just tickets',()=>{
 const result=applyTripCostPolicy(base(),{...trip,inputSnapshot:{...trip.inputSnapshot,budget:{...input.budget,groupTotalVnd:3000}}},policy,now);
 assert.ok(result.conflicts.some(c=>c.code==='BUDGET_EXCEEDED'));assert.equal(result.costLedger.totalLowVnd,2400);assert.equal(result.costLedger.totalHighVnd,4800);
});
test('a supplementary policy cannot wash away unknown admission costs or become verified',()=>{
 const incomplete=base();incomplete.requiredChecks.push({code:'REQUIRED_COST_UNKNOWN',status:'unknown',message:'Missing',activityIds:['a1']});incomplete.costLedger.complete=false;incomplete.costLedger.unknownActivityIds=['a1'];incomplete.status='unknown';
 const result=applyTripCostPolicy(incomplete,trip,policy,now);assert.equal(result.status,'unknown');assert.equal(result.costLedger.totalLowVnd,null);assert.ok(result.conflicts.some(c=>c.code==='ESTIMATED_TRIP_COST'));
 const target={targetKind:'initial-proposal' as const,targetId:trip.id,revision:1,snapshotHash:'hash',datasetVersion:'test'};
 assert.equal(canAccept(target,{...target,...result,checkId:'check'},{...target,checkId:'check'}),false);
});

test('FR-013/014: generation and independent check use the same supplemental policy and snapshot',async()=>{
 const {TravelService}=await import('../../src/travel/travel.service');const {hash}=await import('../../src/travel/catalog');
 const release=testRelease();const service=new TravelService({getRelease:async()=>structuredClone(release)},{generate:async()=>({kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:'synthetic-01',name:'Synthetic',start:'09:00',end:'10:00'}]}]}})},()=>now,{costPolicy:policy});
 const result=await service.generate({requestId:'full-cost',datasetVersion:release.releaseId,tripInput:input});assert.equal(result.outcome,'proposal');if(result.outcome!=='proposal')return;
 assert.equal(result.validation.costLedger.totalHighVnd,2400);assert.equal(result.validation.snapshotHash,hash(result.itinerary));
 const {checkId,...target}=result.validation;const checked=await service.check({...target,requestId:'recheck-full-cost',itinerary:result.itinerary});assert.deepEqual(checked.costLedger,result.validation.costLedger);assert.equal(checked.status,'soft-warning');
});
test('daily policy loader rejects dish-like units instead of treating them as per-person daily cost',async()=>{
 const {loadTripCostPolicy}=await import('../../src/travel/trip-cost-policy');const fs=await import('node:fs');const os=await import('node:os');const path=await import('node:path');
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'aitravel-cost-policy-')),file=path.join(dir,'policy.json');
 try{fs.writeFileSync(file,JSON.stringify(policy));assert.equal(loadTripCostPolicy(file)!.meals!.unit,'person-day');fs.writeFileSync(file,JSON.stringify({...policy,meals:{...policy.meals,unit:'dish'}}));assert.throws(()=>loadTripCostPolicy(file),/TRIP_COST_RATE_INVALID/);}finally{fs.unlinkSync(file);fs.rmdirSync(dir);}
});

test('Gemini input reserves the same daily food/transport range without changing the canonical budget',async()=>{
 const {tripCostContext}=await import('../../src/travel/trip-cost-policy');
 assert.deepEqual(tripCostContext(policy,trip.inputSnapshot,now),{lowGroupTotalVnd:2400,highGroupTotalVnd:4800,status:'estimated'});
 assert.equal(tripCostContext(undefined,trip.inputSnapshot,now),undefined);
 assert.equal(tripCostContext({...policy,meals:null},trip.inputSnapshot,now)!.status,'unknown');
});

test('AC-037/045: a package already including meals cannot be silently charged a second daily food amount',()=>{
 const included=base();included.costLedger.coverage.included.push('Synthetic package: buffet');
 const result=applyTripCostPolicy(included,trip,policy,now);assert.equal(result.status,'unknown');assert.equal(result.costLedger.totalHighVnd,null);assert.ok(result.requiredChecks.some(c=>c.code==='MEAL_COVERAGE_OVERLAP_UNKNOWN'));
});

test('AC-037/045: a package already including local transport cannot be silently double-charged',()=>{
 const included=base();included.costLedger.coverage.included.push('Combo vé và xe đưa đón nội vùng');
 const result=applyTripCostPolicy(included,trip,policy,now);assert.equal(result.status,'unknown');assert.equal(result.costLedger.totalHighVnd,null);assert.ok(result.requiredChecks.some(c=>c.code==='TRANSPORT_COVERAGE_OVERLAP_UNKNOWN'));
});

test('grounded danang-hoian-v1 policy loads and calculates group transport/meals across verified modes without losing ESTIMATED status',async()=>{
 const {resolve}=await import('node:path');
 const {budgetState,dayCostBreakdown}=await import('@ai-travel/domain');
 const {loadTripCostPolicy,tripCostContext}=await import('../../src/travel/trip-cost-policy');
 const policyPath=resolve(__dirname,'../../../../data/poi/handoff/trip-cost-policy.danang-hoian.v1.json');
 const grounded=loadTripCostPolicy(policyPath)!;
 assert.equal(grounded.id,'danang-hoian-v1');
 assert.equal(grounded.meals?.unit,'person-day');
 assert.equal(grounded.meals?.evidence.status,'estimated');
 assert.equal(grounded.localTransportModes?.length,4);

 // 2 days, 2 travelers, Xe máy (1 bike/day): meals 300k-700k + bike 150k-220k = 450k-920k/day => 900k-1840k
 const bike2={...trip,inputSnapshot:{...trip.inputSnapshot,transport:'Xe máy',travelerCount:2,budget:{...input.budget,groupTotalVnd:3000000}}};
 const bike2Res=applyTripCostPolicy(validateItinerary(bike2,testRelease().pois,now),bike2,grounded,now);
 assert.equal(bike2Res.status,'soft-warning');
 assert.equal(bike2Res.costLedger.totalLowVnd,900000);
 assert.equal(bike2Res.costLedger.totalHighVnd,1840000);
 assert.equal(budgetState(bike2Res.costLedger,3000000),'within');
 assert.ok(bike2Res.conflicts.every(c=>c.code!=='BUDGET_EXCEEDED'));
 assert.ok(bike2Res.conflicts.some(c=>c.code==='ESTIMATED_TRIP_COST'));
 assert.ok(bike2Res.costLedger.coverage.excluded.some(e=>e.includes('gửi xe')));
 const days=dayCostBreakdown(bike2,bike2Res.costLedger);
 assert.equal(days.reduce((s,d)=>s+(d.totalLowVnd??0),0),900000);
 assert.equal(days.reduce((s,d)=>s+(d.totalHighVnd??0),0),1840000);

 // 3 travelers, Xe máy scales to ceil(3/2) = 2 bikes/day => 2*(450k-1050k + 300k-440k) = 1500k-2980k
 const bike3={...bike2,inputSnapshot:{...bike2.inputSnapshot,travelerCount:3}};
 const bike3Res=applyTripCostPolicy(validateItinerary(bike3,testRelease().pois,now),bike3,grounded,now);
 assert.equal(bike3Res.costLedger.lines.find(l=>l.itemId.includes('transport:'))!.quantity,2);
 assert.equal(bike3Res.costLedger.totalLowVnd,1500000);
 assert.equal(bike3Res.costLedger.totalHighVnd,2980000);

 // Ô tô group size tiers: 1-4p (900k-1200k), 5-6p (1300k 7-seat w/ driver), 7-10p (1000k-1400k 16-seat)
 for(const [travelerCount,tLow,tHigh] of [[1,900000,1200000],[4,900000,1200000],[5,1300000,1300000],[6,1300000,1300000],[8,1000000,1400000]] as const){
  const ctx=tripCostContext(grounded,{...input,numberOfDays:2,travelerCount,transport:'Ô tô'},now)!;
  assert.equal(ctx.status,'estimated');
  assert.equal(ctx.lowGroupTotalVnd,2*(150000*travelerCount+tLow));
  assert.equal(ctx.highGroupTotalVnd,2*(350000*travelerCount+tHigh));
 }

 // Đi bộ has no verified cross-region Đà Nẵng–Hội An rate: stays unknown instead of fake 0
 const walk={...bike2,inputSnapshot:{...bike2.inputSnapshot,transport:'Đi bộ'}};
 const walkRes=applyTripCostPolicy(validateItinerary(walk,testRelease().pois,now),walk,grounded,now);
 assert.equal(walkRes.status,'unknown');
 assert.equal(walkRes.costLedger.complete,false);
 assert.equal(walkRes.costLedger.totalLowVnd,null);
 assert.ok(walkRes.requiredChecks.some(c=>c.code==='LOCAL_TRANSPORT_COST_UNKNOWN'));
});

test('AC-016/039/040/041/042: grounded policy classifies within/risk/over, keeps unselected transport proposal viewable and blocks acceptance',async()=>{
 const {resolve}=await import('node:path');
 const {budgetState,proposalResponseValid}=await import('@ai-travel/domain');
 const {loadTripCostPolicy,tripCostContext}=await import('../../src/travel/trip-cost-policy');
 const {FileCatalogRepository}=await import('../../src/travel/file-catalog');
 const {TravelService}=await import('../../src/travel/travel.service');
 const {plannerRecovery}=await import('../../src/travel/planner-runtime');
 const policyPath=resolve(__dirname,'../../../../data/poi/handoff/trip-cost-policy.danang-hoian.v1.json');
 const catalogPath=resolve(__dirname,'../../../../data/poi/releases/catalog150-planner71/release.json');
 const grounded=loadTripCostPolicy(policyPath)!;
 const release=(await new FileCatalogRepository(catalogPath).getRelease())!;
 const paidPoi=release.pois.find(p=>p.costItems.some(c=>c.lowVnd>0&&c.basis==='person')&&(p.durationMinutes??999)<=120&&p.hours?.weekly['4']?.some(w=>w.start<=540&&w.end>=660))!;
 const dayTrip:Itinerary={id:'planner71-budget',inputSnapshot:{region:'Đà Nẵng – Hội An',startDate:'2026-12-10',numberOfDays:1,travelerCount:2,transport:'Xe máy',budget:{rawAmount:'1500000',basis:'group',currency:'VND',groupTotalVnd:1500000}},days:[{dayIndex:1,date:'2026-12-10',activities:[{id:'act-1',poiId:paidPoi.id,name:paidPoi.name,start:'09:00',end:'11:00',duration:paidPoi.durationMinutes,travelEstimate:null,priceEstimate:null}]}]};
 const ticketLow=paidPoi.costItems.reduce((s,c)=>s+c.lowVnd*2,0),ticketHigh=paidPoi.costItems.reduce((s,c)=>s+c.highVnd*2,0);
 const expectedLow=ticketLow+2*150000+150000,expectedHigh=ticketHigh+2*350000+220000;

 const baseSummary=validateItinerary(dayTrip,release.pois,now);
 const within=applyTripCostPolicy(baseSummary,{...dayTrip,inputSnapshot:{...dayTrip.inputSnapshot,budget:{...dayTrip.inputSnapshot.budget,groupTotalVnd:expectedHigh}}},grounded,now);
 assert.equal(budgetState(within.costLedger,expectedHigh),'within');
 assert.ok(!within.conflicts.some(c=>c.code==='BUDGET_EXCEEDED'));

 const risk=applyTripCostPolicy(baseSummary,{...dayTrip,inputSnapshot:{...dayTrip.inputSnapshot,budget:{...dayTrip.inputSnapshot.budget,groupTotalVnd:expectedLow}}},grounded,now);
 assert.equal(budgetState(risk.costLedger,expectedLow),'risk');
 assert.ok(risk.conflicts.some(c=>c.code==='BUDGET_EXCEEDED'));

 const over=applyTripCostPolicy(baseSummary,{...dayTrip,inputSnapshot:{...dayTrip.inputSnapshot,budget:{...dayTrip.inputSnapshot.budget,groupTotalVnd:expectedLow-1}}},grounded,now);
 assert.equal(budgetState(over.costLedger,expectedLow-1),'over');
 assert.ok(over.conflicts.some(c=>c.code==='BUDGET_EXCEEDED'));

 // Unselected, unsupported transport, or group size exceeding configured tier cap => unknown (never 0)
 for(const badInput of [
  {...dayTrip.inputSnapshot,transport:undefined},
  {...dayTrip.inputSnapshot,transport:'Đi bộ'},
  {...dayTrip.inputSnapshot,transport:'Trực thăng'},
 ]){
  const badTrip={...dayTrip,inputSnapshot:badInput};
  const unknownRes=applyTripCostPolicy(validateItinerary(badTrip,release.pois,now),badTrip,grounded,now);
  assert.equal(unknownRes.status,'unknown');
  assert.equal(unknownRes.costLedger.complete,false);
  assert.equal(unknownRes.costLedger.totalLowVnd,null);
  assert.equal(unknownRes.costLedger.totalHighVnd,null);
  assert.ok(unknownRes.costLedger.knownLowVnd>0);
  assert.ok(unknownRes.requiredChecks.some(c=>c.code==='LOCAL_TRANSPORT_COST_UNKNOWN'));
  assert.equal(tripCostContext(grounded,badInput,now)!.status,'unknown');
 }
 const carOnly4={...grounded,localTransportModes:grounded.localTransportModes!.filter(r=>r.mode!=='Ô tô'||(r.maxGroupSize??0)<=4)};
 const oversizedCarTrip={...dayTrip,inputSnapshot:{...dayTrip.inputSnapshot,transport:'Ô tô',travelerCount:5}};
 const oversizedRes=applyTripCostPolicy(validateItinerary(oversizedCarTrip,release.pois,now),oversizedCarTrip,carOnly4,now);
 assert.equal(oversizedRes.status,'unknown');
 assert.equal(oversizedRes.costLedger.totalHighVnd,null);
 assert.ok(oversizedRes.requiredChecks.some(c=>c.code==='LOCAL_TRANSPORT_COST_UNKNOWN'));
 assert.equal(tripCostContext(carOnly4,oversizedCarTrip.inputSnapshot,now)!.status,'unknown');

 // End-to-end TravelService generate -> check -> canAccept with plannerRecovery
 const recovery=plannerRecovery({AI_TRIP_COST_POLICY_FILE:policyPath});
 const service=new TravelService(new FileCatalogRepository(catalogPath),{generate:async()=>({kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:paidPoi.id,name:paidPoi.name,start:'09:00',end:'11:00'}]}]}})},()=>now,recovery);
 const generated=await service.generate({requestId:'e2e-full-trip',datasetVersion:release.releaseId,tripInput:{...dayTrip.inputSnapshot,budget:{...dayTrip.inputSnapshot.budget,groupTotalVnd:expectedHigh}}});
 assert.equal(generated.outcome,'proposal');
 if(generated.outcome!=='proposal') return;
 assert.equal(generated.validation.costLedger.totalLowVnd,expectedLow);
 assert.equal(generated.validation.costLedger.totalHighVnd,expectedHigh);
 assert.equal(generated.validation.status,'soft-warning');
 assert.equal(canAccept(generated.validation,generated.validation,{...generated.validation}),true);

 const {checkId,...target}=generated.validation;
 const checked=await service.check({...target,requestId:'e2e-recheck',itinerary:generated.itinerary});
 assert.deepEqual(checked.costLedger,generated.validation.costLedger);

 // AC-016 + AC-042: leaving optional transport unselected still returns viewable proposal without losing it, while blocking accept/save
 const missingTransport=await service.generate({requestId:'e2e-missing-transport',datasetVersion:release.releaseId,tripInput:{...dayTrip.inputSnapshot,transport:undefined}});
 assert.equal(missingTransport.outcome,'proposal');
 assert.equal(proposalResponseValid(missingTransport),true);
 if(missingTransport.outcome==='proposal'){
  assert.equal(missingTransport.validation.status,'unknown');
  assert.equal(missingTransport.validation.costLedger.complete,false);
  assert.equal(missingTransport.validation.costLedger.totalLowVnd,null);
  assert.ok(missingTransport.validation.costLedger.knownLowVnd>0);
  assert.ok(missingTransport.validation.requiredChecks.some(c=>c.code==='LOCAL_TRANSPORT_COST_UNKNOWN'));
  assert.equal(canAccept(missingTransport.validation,missingTransport.validation,{...missingTransport.validation}),false);
 }
});
