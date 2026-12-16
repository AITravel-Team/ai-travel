import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { FileCatalogRepository } from '../../src/travel/file-catalog';
import { TravelService } from '../../src/travel/travel.service';
import { input } from './fixtures';
import type { AiAdapter } from '../../src/ai/provider/adapter';
const now=()=>Date.parse('2026-12-08T00:00:00Z');
const repo=()=>new FileCatalogRepository(resolve(__dirname,'../../../../data/poi/releases/catalog150-planner71/release.json'));
const bad:AiAdapter={generate:async()=>({kind:'ADAPTER_FAILURE',errorCode:'PROVIDER_FAILURE',message:'HTTP 503'})};
const good:AiAdapter={generate:async()=>({kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:'catalog150-001',name:'Phố cổ Hội An',start:'09:00',end:'12:00'}]}]}})};
test('Gemini succeeds: Groq is never called',async()=>{
  let groq=0;const r=repo(),release=(await r.getRelease())!;
  const result=await new TravelService(r,good,now,{providerChain:true,sampleFallback:true,secondary:{generate:async q=>{groq++;return good.generate(q);}}}).generate({requestId:'primary-ok',datasetVersion:release.releaseId,tripInput:input});
  assert.equal(result.outcome,'proposal');assert.equal(groq,0);
});
test('Gemini fails: exactly one Groq call, valid result is labelled Groq',async()=>{
  const order:string[]=[];const r=repo(),release=(await r.getRelease())!;
  const service=new TravelService(r,{generate:async q=>{order.push('gemini');return bad.generate(q);}},now,{providerChain:true,sampleFallback:true,secondary:{generate:async q=>{order.push('groq');return good.generate(q);}}});
  const body={requestId:'groq-ok',datasetVersion:release.releaseId,tripInput:input};const result=await service.generate(body);
  assert.deepEqual(order,['gemini','groq']);assert.equal(result.outcome,'proposal');
  if(result.outcome==='proposal')assert.match(result.itinerary.id,/^groq-/);
  assert.deepEqual(await service.generate(body),result);assert.equal(order.length,2);
});
test('both AI tiers fail or Groq is unconfigured: algorithm returns a checked, labelled proposal',async()=>{
  for(const secondary of [bad,null]){
    const r=repo(),release=(await r.getRelease())!;
    const result=await new TravelService(r,bad,now,{providerChain:true,sampleFallback:true,secondary}).generate({requestId:'algorithm',datasetVersion:release.releaseId,tripInput:input});
    assert.equal(result.outcome,'proposal');
    if(result.outcome==='proposal'){assert.match(result.itinerary.id,/^fallback-sample-/);assert.equal(result.validation.status,'soft-warning');assert.ok(result.validation.conflicts.some(c=>c.code==='SAMPLE_ITINERARY'));}
  }
});
test('semantically invalid Gemini switches to Groq; bad Groq switches to algorithm without keeping foreign POIs',async()=>{
  let calls=0;const foreign:AiAdapter={generate:async()=>{calls++;return {kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:'foreign',name:'foreign',start:'09:00',end:'12:00'}]}]}};}};
  const r=repo(),release=(await r.getRelease())!;const result=await new TravelService(r,foreign,now,{providerChain:true,sampleFallback:true,secondary:foreign}).generate({requestId:'bad-ids',datasetVersion:release.releaseId,tripInput:input});
  assert.equal(calls,2);assert.equal(result.outcome,'proposal');if(result.outcome==='proposal')assert.ok(result.itinerary.days.every(d=>d.activities.every(a=>a.poiId!=='foreign')));
});
test('two attempts per tier: Gemini 1/2 → Groq 1/2 → algorithm, with correction feedback and idempotency',async()=>{
  const order:string[]=[];const feedback:(readonly string[]|undefined)[]=[];
  const failing=(name:string):AiAdapter=>({generate:async request=>{order.push(name);feedback.push(request.retryFeedback);return {kind:'ADAPTER_FAILURE',errorCode:'SCHEMA_MISMATCH',message:'Invalid day entry at days[0].'};}});
  const r=repo(),release=(await r.getRelease())!;
  const service=new TravelService(r,failing('gemini'),now,{providerChain:true,attemptsPerProvider:2,sampleFallback:true,secondary:failing('groq')});
  const request={requestId:'four-attempts',datasetVersion:release.releaseId,tripInput:input};
  const result=await service.generate(request);
  assert.deepEqual(order,['gemini','gemini','groq','groq']);
  assert.ok(feedback[1]?.includes('SCHEMA_MISMATCH'));assert.ok(feedback[3]?.includes('SCHEMA_MISMATCH'));
  assert.equal(feedback[2]?.length??0,0,'a new provider starts without stale failure feedback');
  assert.equal(result.outcome,'proposal');if(result.outcome==='proposal')assert.match(result.itinerary.id,/^fallback-sample-/);
  await service.generate(request);assert.equal(order.length,4);
});
test('second Groq attempt may recover without algorithm fallback',async()=>{
  let primary=0,secondary=0;const r=repo(),release=(await r.getRelease())!;
  const service=new TravelService(r,{generate:async q=>{primary++;return bad.generate(q);}},now,{providerChain:true,attemptsPerProvider:2,sampleFallback:true,secondary:{generate:async q=>++secondary===1?{kind:'ADAPTER_FAILURE',errorCode:'SCHEMA_MISMATCH',message:'invalid start'}:good.generate(q)}});
  const result=await service.generate({requestId:'second-groq',datasetVersion:release.releaseId,tripInput:input});
  assert.equal(primary,2);assert.equal(secondary,2);assert.equal(result.outcome,'proposal');
  if(result.outcome==='proposal')assert.match(result.itinerary.id,/^groq-/);
});
