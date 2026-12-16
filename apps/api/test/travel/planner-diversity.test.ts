import {dayBalanceFeedback} from '../../src/travel/planner-quality';
import {buildItineraryPrompt} from '../../src/ai/prompts/itinerary.prompt';
import {promptHours} from '../../src/travel/planner-shortlist';
import {test} from 'node:test';
import assert from 'node:assert/strict';
import {resolve} from 'node:path';
import {FileCatalogRepository} from '../../src/travel/file-catalog';
import {plannerShortlist} from '../../src/travel/planner-shortlist';
import {input} from './fixtures';
const repository=new FileCatalogRepository(resolve(__dirname,'../../../../data/poi/releases/catalog150-planner71/release.json'));
const now=Date.parse('2026-12-08T00:00:00Z');
test('candidate pools reach beyond the old eight and rotate ties without changing retry identity',async()=>{
 const release=(await repository.getRelease())!;const trip={...input,numberOfDays:3 as const};
 const first=plannerShortlist(release.pois,trip,{seed:'request-a',now});
 const same=plannerShortlist(release.pois,trip,{seed:'request-a',now});
 const next=plannerShortlist(release.pois,trip,{seed:'request-b',now});
 assert.ok(first.length>8);assert.deepEqual(first,same);assert.notDeepEqual(first.map(p=>p.id),next.map(p=>p.id));
 assert.equal(new Set(first.map(p=>p.id)).size,first.length);
 assert.ok(first.every(p=>release.pois.some(q=>q.id===p.id)&&!p.tags.includes('ISLAND_ACCESS_REQUIRES_CONFIRMATION')&&!p.name.includes('Cù Lao Chàm')));
 assert.ok(first.some(p=>p.region==='Đà Nẵng')&&first.some(p=>p.region==='Hội An'));
});
test('preferences outrank seed ties and a tiny budget deprioritizes expensive admission',async()=>{
 const release=(await repository.getRelease())!;const trip={...input,numberOfDays:3 as const};
 const nature=plannerShortlist(release.pois,{...trip,optionalPreferences:['Biển & thiên nhiên']},{seed:'same',now});
 const heritage=plannerShortlist(release.pois,{...trip,optionalPreferences:['Văn hóa & di sản']},{seed:'same',now});
 assert.ok(nature.slice(0,4).every(p=>p.tags.includes('NATURE')));
 assert.ok(heritage.slice(0,4).every(p=>p.tags.includes('HERITAGE')));
 const low=plannerShortlist(release.pois,{...trip,budget:{...trip.budget,rawAmount:'1000',groupTotalVnd:1000}},{seed:'same',now});
 assert.ok(!low.slice(0,8).some(p=>p.id==='catalog150-066'));
});
test('expired, inaccessible and entirely closed candidates do not enter the model prompt pool',async()=>{
 const release=(await repository.getRelease())!;const pois=structuredClone(release.pois);
 pois[0]!.durationEvidence!.validUntil='2026-12-01T00:00:00Z';
 pois[1]!.hours!.weekly={};pois[1]!.hours!.exceptions={};
 const selected=plannerShortlist(pois,{...input,numberOfDays:3},{seed:'validity',now});
 assert.ok(!selected.some(p=>p.id===pois[0]!.id||p.id===pois[1]!.id));
 assert.equal(plannerShortlist(pois,input,{seed:'expired',now:Date.parse('2027-02-01')} ).length,0);
});

test('a daytime-only estimate for a night market is not offered as a morning visit',async()=>{
 const release=(await repository.getRelease())!;const market=structuredClone(release.pois.find(p=>p.name.includes('Chợ đêm'))!);
 market.hours!.weekly=Object.fromEntries(['1','2','3','4','5','6','7'].map(day=>[day,[{start:540,end:1020,endDayOffset:0}]]));market.hours!.exceptions={};
 assert.equal(plannerShortlist([market],input,{seed:'night',now}).length,0);
 market.hours!.weekly=Object.fromEntries(['1','2','3','4','5','6','7'].map(day=>[day,[{start:1080,end:1380,endDayOffset:0}]]));
 assert.equal(plannerShortlist([market],input,{seed:'night',now}).length,1);
});

test('compact prompt references preserve every supplied hour and cost-scope value',async()=>{
 const release=(await repository.getRelease())!;const selected=plannerShortlist(release.pois,input,{seed:'references',now});
 const request={input:{region:input.region,tripDays:input.numberOfDays,travelerCount:input.travelerCount,budgetGroupTotalVnd:input.budget.groupTotalVnd},poiWhitelist:selected.map(p=>({poiId:p.id,name:p.name,openingHours:promptHours(p),costCoverage:{included:p.costCoverage.included,excluded:p.costCoverage.excluded,unknown:p.costCoverage.unknown}}))};
 const built=buildItineraryPrompt(request);const json=built.userPrompt.split('<poi_whitelist_data>')[1]!.split('</poi_whitelist_data>')[0]!;
 const payload=JSON.parse(json);
 for(let i=0;i<selected.length;i++){
  assert.equal(payload.pois[i].poiId,selected[i]!.id);
  assert.deepEqual(payload.hoursDefinitions[payload.pois[i].hoursRef],JSON.parse(promptHours(selected[i]!)!));
  assert.deepEqual(payload.coverageDefinitions[payload.pois[i].coverageRef],request.poiWhitelist[i]!.costCoverage);
 }
});

test('day balance hint detects movable short-day overload but accepts full-day attractions',()=>{
 const pois=Array.from({length:6},(_,i)=>({id:String(i),region:'Đà Nẵng',durationMinutes:45})) as any;
 const a=(i:number)=>({poiId:String(i)}) as any;
 const trip={days:[{dayIndex:1,activities:[a(0),a(1),a(2),a(3)]},{dayIndex:2,activities:[a(4)]}]} as any;
 assert.ok(dayBalanceFeedback(trip,pois)[0]?.includes('REBALANCE_DAYS'));
 pois[4].durationMinutes=420;assert.deepEqual(dayBalanceFeedback(trip,pois),[]);
 pois[4].durationMinutes=45;pois[4].region='Hội An';assert.deepEqual(dayBalanceFeedback(trip,pois),[]);
});
