import assert from 'node:assert/strict';
import { test } from 'node:test';
import { resolve } from 'node:path';
import { canAccept, proposalResponseValid, validateItinerary } from '@ai-travel/domain';
import { FileCatalogRepository } from '../../src/travel/file-catalog';
import { TravelService } from '../../src/travel/travel.service';
import type { AiAdapter } from '../../src/ai/provider/adapter';
import { input } from './fixtures';

const path = resolve(__dirname, '../../../../data/poi/releases/catalog150-planner71/release.json');
const repository = () => new FileCatalogRepository(path);
const now = () => Date.parse('2026-12-08T00:00:00Z');
const policy = {maxRetries:1 as const,sampleFallback:true};
const failure = {kind:'ADAPTER_FAILURE' as const,errorCode:'PARSE_ERROR' as const,message:'Invalid JSON'};

test('invalid model JSON retries once, then returns a labelled, checked sample for 1–3 days', async () => {
  for (const numberOfDays of [1,2,3] as const) {
    let calls = 0;
    const repo = repository(), release = (await repo.getRelease())!;
    const adapter: AiAdapter = {generate:async()=>{calls++;return failure;}};
    const service = new TravelService(repo,adapter,now,policy);
    const request = {requestId:`fallback-${numberOfDays}`,datasetVersion:release.releaseId,tripInput:{...input,numberOfDays}};
    const result = await service.generate(request);
    assert.equal(calls,2);
    assert.equal(result.outcome,'proposal');
    assert.ok(proposalResponseValid(result));
    if(result.outcome!=='proposal')return;
    assert.match(result.itinerary.id,/^fallback-sample-/);
    assert.equal(result.itinerary.days.length,numberOfDays);
    assert.ok(result.validation.conflicts.some(c=>c.code==='SAMPLE_ITINERARY'));
    assert.equal(canAccept(result.validation,result.validation,null),false);
    assert.equal(canAccept(result.validation,result.validation,{...result.validation}),true);
    // Origin survives serializing a saved itinerary, independently of request cache.
    const restored=JSON.parse(JSON.stringify(result.itinerary));
    assert.ok(validateItinerary(restored,release.pois,now()).conflicts.some(c=>c.code==='SAMPLE_ITINERARY'));
    assert.deepEqual(await service.generate(request),result);
    assert.equal(calls,2,'idempotent replay must not call model again');
  }
});
test('valid retry remains AI output, without sample labeling', async () => {
  const repo=repository(), release=(await repo.getRelease())!;let calls=0;
  const service=new TravelService(repo,{generate:async()=>++calls===1?failure:{kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:'catalog150-001',name:'ignored',start:'09:00',end:'12:00'}]}]}}},now,policy);
  const result=await service.generate({requestId:'recovered-ai',datasetVersion:release.releaseId,tripInput:input});
  assert.equal(calls,2);assert.equal(result.outcome,'proposal');
  if(result.outcome==='proposal')assert.ok(!result.itinerary.id.startsWith('fallback-sample-'));
});
test('foreign POI candidate retries then falls back; foreign ID is never retained', async () => {
  const repo=repository(),release=(await repo.getRelease())!;let calls=0;
  const service=new TravelService(repo,{generate:async()=>{calls++;return {kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:'foreign',name:'invented',start:'09:00',end:'12:00'}]}]}};}},now,policy);
  const result=await service.generate({requestId:'foreign-recovery',datasetVersion:release.releaseId,tripInput:input});
  assert.equal(calls,2);assert.equal(result.outcome,'proposal');
  if(result.outcome==='proposal')assert.ok(result.itinerary.days.every(d=>d.activities.every(a=>release.pois.some(p=>p.id===a.poiId))));
});
test('503 is retried once; quota does not trigger repeated AI calls; business refusal is respected', async () => {
  const repo=repository(),release=(await repo.getRelease())!;
  for(const [message,expectedCalls] of [['Gemini API returned HTTP 503',2],['RATE_LIMIT',1]] as const){
    let calls=0;const service=new TravelService(repo,{generate:async()=>{calls++;return {kind:'ADAPTER_FAILURE',errorCode:'PROVIDER_FAILURE',message};}},now,policy);
    const result=await service.generate({requestId:message,datasetVersion:release.releaseId,tripInput:input});
    assert.equal(calls,expectedCalls);assert.equal(result.outcome,'proposal');
  }
  let calls=0;const service=new TravelService(repo,{generate:async()=>{calls++;return {kind:'REFUSAL',reason:'Không đủ dữ liệu phù hợp'};}},now,policy);
  const result=await service.generate({requestId:'refusal',datasetVersion:release.releaseId,tripInput:input});
  assert.equal(calls,1);assert.equal(result.outcome,'refusal');
});
test('fallback cannot manufacture missing operational data', async () => {
  const release=(await repository().getRelease())!;release.pois.forEach(p=>{p.hours=null;});
  const service=new TravelService({getRelease:async()=>release},{generate:async()=>failure},now,policy);
  const result=await service.generate({requestId:'missing-catalog-hours',datasetVersion:release.releaseId,tripInput:input});
  assert.notEqual(result.outcome,'proposal');
});
