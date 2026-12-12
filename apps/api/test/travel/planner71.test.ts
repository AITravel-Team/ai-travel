import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { validateItinerary, isEvidenceCurrent, proposalResponseValid, canAccept } from '@ai-travel/domain';
import { FileCatalogRepository } from '../../src/travel/file-catalog';
import { TravelService } from '../../src/travel/travel.service';
import { eligiblePlannerPois, promptHours } from '../../src/travel/planner-shortlist';
import { buildItineraryPrompt } from '../../src/ai/prompts/itinerary.prompt';
import { input } from './fixtures';

const path = resolve(__dirname, '../../../../data/poi/releases/catalog150-planner71/release.json');
const now = () => Date.parse('2026-12-08T00:00:00Z');
test('71 root POIs load with valid hash, immutable snapshot and no child admissions', async () => {
  const repository = new FileCatalogRepository(path), release = (await repository.getRelease())!;
  assert.equal(release.pois.length, 71);
  assert.equal(await repository.getRelease('old-release'), null);
  for (const id of ['067','068','069','070','071','110','012','013','014','015','074'])
    assert.ok(!release.pois.some(p => p.id === `catalog150-${id}`));
  assert.ok(release.pois.every(p => p.durationEvidence?.status === 'estimated'));
  release.pois.length = 0;
  assert.equal((await repository.getRelease())!.pois.length, 71);
});
test('estimated proposal requires acknowledgment; unknown, expired, overlap and foreign IDs still block', async () => {
  const repository = new FileCatalogRepository(path), release = (await repository.getRelease())!;
  const service = new TravelService(repository, {generate: async request => {
    const p = request.poiWhitelist.find(p => p.poiId === 'catalog150-001')!;
    return {kind:'CANDIDATE',candidate:{days:[{dayNumber:1,activities:[{poiId:p.poiId,name:p.name,start:'09:00',end:'12:00'}]}]}};
  }}, now);
  const result = await service.generate({requestId:'estimated-71',datasetVersion:release.releaseId,tripInput:input});
  assert.equal(result.outcome,'proposal');
  assert.ok(proposalResponseValid(result));
  if(result.outcome!=='proposal') return;
  assert.equal(result.validation.status,'soft-warning');
  assert.equal(canAccept(result.validation,result.validation,null),false);
  assert.equal(canAccept(result.validation,result.validation,{...result.validation}),true);
  assert.ok(result.validation.costLedger.coverage.excluded.length);
  assert.equal(isEvidenceCurrent(release.pois[0]!.durationEvidence,now()),false);
  const unknown=structuredClone(release.pois);unknown[0]!.hours!.evidence.status='unknown';
  assert.equal(validateItinerary(result.itinerary,unknown,now()).status,'unknown');
  assert.equal(validateItinerary(result.itinerary,release.pois,Date.parse('2027-02-01')).status,'unknown');
  const overlap=structuredClone(result.itinerary);overlap.days[0]!.activities.push({...overlap.days[0]!.activities[0]!,id:'overlap'});
  assert.equal(validateItinerary(overlap,release.pois,now()).status,'hard');
  const foreign=structuredClone(result.itinerary);foreign.days[0]!.activities[0]!.poiId='catalog150-067';
  assert.equal(validateItinerary(foreign,release.pois,now()).status,'hard');
});
test('every eligible candidate reaches the provider without character clipping and remains stable across retries', async()=>{
 const release=(await new FileCatalogRepository(path).getRelease())!;
 for(const numberOfDays of [1,2,3] as const){
  const requests:import('../../src/ai/provider/adapter').AiGenerateRequest[]=[];
  const service=new TravelService(new FileCatalogRepository(path),{generate:async request=>{requests.push(request);return {kind:'ADAPTER_FAILURE',errorCode:'SCHEMA_MISMATCH',message:'Invalid day entry at days[0].'};}},now,{maxRetries:1,sampleFallback:true});
  await service.generate({requestId:'prompt-size-'+numberOfDays,datasetVersion:release.releaseId,tripInput:{...input,numberOfDays}});
  assert.equal(requests.length,2);
  assert.deepEqual(requests[0]!.poiWhitelist.map(p=>p.poiId),requests[1]!.poiWhitelist.map(p=>p.poiId));
  assert.equal(requests[0]!.poiWhitelist.length,eligiblePlannerPois(release.pois,{...input,numberOfDays},now()).length);
  for(const request of requests){const prompt=buildItineraryPrompt(request);assert.ok(prompt.systemInstruction.length+prompt.userPrompt.length>8000);assert.ok(prompt.userPrompt.includes('estimated'));}
 }
});
