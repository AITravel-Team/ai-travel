import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {validateDataset} from '../../src/travel/catalog';
import {loadPlannerMetadata,plannerContext} from '../../src/travel/planner-context';
import {validatePlanner} from '../../src/travel/planner-validation';
import type {Itinerary,TripInput} from '@ai-travel/domain';
const file=resolve(__dirname,'../../../../data/poi/verification-20261211/releases/catalog150-planner71-20261211-v2/release.json');
const current=JSON.parse(readFileSync(file,'utf8'));
const previous=JSON.parse(readFileSync(resolve(__dirname,'../../../../data/poi/releases/catalog150-planner71/release.json'),'utf8'));
const now=Date.parse('2026-12-12T00:00:00Z');
const input:TripInput={region:'Đà Nẵng – Hội An',startDate:'2026-12-20',numberOfDays:1,travelerCount:2,budget:{rawAmount:'3000000',basis:'group',currency:'VND',groupTotalVnd:3000000},transport:'Xe máy'};
test('AC-001 v2 keeps original POI identities and changes only the three source-reviewed records',()=>{
 validateDataset(current);assert.deepEqual(current.pois.map((p:any)=>p.id),previous.pois.map((p:any)=>p.id));
 assert.equal(new Set(current.pois.map((p:any)=>p.id)).size,previous.pois.length);
 const changed=new Set(['catalog150-035','catalog150-088','catalog150-096']);
 for(const p of current.pois){const old=previous.pois.find((q:any)=>q.id===p.id);if(!changed.has(p.id))assert.deepEqual(p,old);assert.deepEqual(p.coordinates,old.coordinates);assert.deepEqual(p.durationEvidence,old.durationEvidence);assert.equal(p.durationMinutes,old.durationMinutes);assert.deepEqual(p.provenance,old.provenance);}
});
test('AC-001 source verification stays field-specific in Planner Context',()=>{
 const metadata=loadPlannerMetadata(file),p=current.pois.find((p:any)=>p.id==='catalog150-035');
 const c=plannerContext(p,metadata.get(p.id),input);assert.ok(c.dataStatus);assert.equal(c.dataStatus.hours,'verified');assert.deepEqual(c.dataStatus.costs,['verified']);assert.equal(c.dataStatus.duration,'estimated');assert.equal(c.dataStatus.coverage,'estimated');assert.deepEqual(c.visitWindows!['2026-12-20'],['08:00-20:00']);assert.equal(p.costItems[0].lowVnd,0);assert.equal(p.costItems[0].highVnd,0);
 for(const id of ['catalog150-088','catalog150-096'])assert.equal(current.pois.find((p:any)=>p.id===id).hours.evidence.status,'estimated');
});
test('AC-001 published museum closing boundary and corrected night windows are enforced',()=>{
 for(const [id,start,end,hard] of [['catalog150-035','19:00','20:00',false],['catalog150-035','19:01','20:01',true],['catalog150-088','18:00','18:45',false],['catalog150-088','12:00','12:45',true],['catalog150-096','17:00','17:45',false],['catalog150-096','12:00','12:45',true]] as const){
 const p=current.pois.find((p:any)=>p.id===id);const i:Itinerary={id:'source-review',inputSnapshot:input,days:[{dayIndex:1,date:input.startDate,activities:[{id:'visit',poiId:id,name:p.name,start,end,duration:p.durationMinutes,travelEstimate:null,priceEstimate:null}]}]};
 const v=validatePlanner(i,current.pois,now);assert.equal(v.conflicts.some(c=>c.severity==='hard'),hard,id+' '+start);if(id==='catalog150-035'&&!hard){assert.equal(v.costLedger.lines.length,1);assert.equal(v.costLedger.lines[0]!.lowVnd,0);assert.equal(v.costLedger.lines[0]!.highVnd,0);}
 }
});
