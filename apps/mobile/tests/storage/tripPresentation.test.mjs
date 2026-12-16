import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
import {canonicalJson} from '@ai-travel/domain';
import {createTripPresentationStorage} from '../../src/services/storage/tripPresentationCore.ts';
const hash=async text=>createHash('sha256').update(text).digest('hex');
const itinerary={id:'groq-original',inputSnapshot:{region:'Đà Nẵng – Hội An',startDate:'2026-12-10',numberOfDays:1,travelerCount:2,budget:{rawAmount:'3000000',basis:'group',currency:'VND',groupTotalVnd:3000000}},days:[]};
function storage(){const map=new Map();return {map,async getItem(k){return map.get(k)??null;},async setItem(k,v){map.set(k,v);},async removeItem(k){map.delete(k);}};}
async function validation(){return {targetKind:'initial-proposal',targetId:itinerary.id,revision:1,snapshotHash:await hash(canonicalJson(itinerary)),datasetVersion:'r1',checkId:'c1',status:'ready',conflicts:[],requiredChecks:[],costLedger:{currency:'VND',lines:[],knownLowVnd:0,knownHighVnd:0,totalLowVnd:0,totalHighVnd:0,complete:true,unknownActivityIds:[],coverage:{included:[],excluded:[],unknown:[]}}};}
test('presentation persists origin and ledger across a fresh storage reader without a network call',async()=>{
 const memory=storage();await createTripPresentationStorage(memory,hash).write(itinerary,await validation());
 const read=await createTripPresentationStorage(memory,hash).read(itinerary);
 assert.equal(read.origin,'groq');assert.equal(read.validation.costLedger.totalLowVnd,0);
 assert.equal(read.ack,undefined);assert.equal(read.serverReceipt,undefined);
});
test('a changed itinerary never reuses archived cost or source metadata',async()=>{
 const memory=storage();const store=createTripPresentationStorage(memory,hash);await store.write(itinerary,await validation());
 assert.equal(await store.read({...itinerary,inputSnapshot:{...itinerary.inputSnapshot,travelerCount:3}}),null);
 assert.equal(await store.read({...itinerary,id:'other'}),null);
});
test('legacy, malformed and failed-read archives degrade without blocking itinerary access',async()=>{
 const memory=storage();const store=createTripPresentationStorage(memory,hash);assert.equal(await store.read(itinerary),null);
 await store.write(itinerary,await validation());const key=[...memory.map.keys()][0];
 for(const corrupt of ['{bad',JSON.stringify({schemaVersion:2}),JSON.stringify({...await store.read(itinerary),validation:{}})]){
  memory.map.set(key,corrupt);assert.equal(await store.read(itinerary),null);
 }
 const broken=createTripPresentationStorage({...memory,async getItem(){throw Error('offline storage failure');}},hash);
 assert.equal(await broken.read(itinerary),null);
});
test('mismatched validation cannot overwrite a valid archive and repeated writes do not add records',async()=>{
 const memory=storage();const store=createTripPresentationStorage(memory,hash);const checked=await validation();
 await store.write(itinerary,checked);await store.write(itinerary,checked);assert.equal(memory.map.size,1);
 const before=[...memory.map.values()][0];await assert.rejects(store.write(itinerary,{...checked,snapshotHash:'0'.repeat(64)}));assert.equal([...memory.map.values()][0],before);
});


test('a failed trip update keeps the older snapshot presentation readable and a retry is idempotent',async()=>{
 const {persistTripSnapshot}=await import('../../src/services/storage/persistTripSnapshot.ts');
 const memory=storage(),store=createTripPresentationStorage(memory,hash);const original=structuredClone(itinerary),checked=await validation();
 await store.write(original,checked);
 const edited=structuredClone(original);edited.inputSnapshot.travelerCount=3;
 const next={...checked,snapshotHash:await hash(canonicalJson(edited))};
 let saved=structuredClone(original);
 await assert.rejects(persistTripSnapshot(edited,next,{async save(){throw Error('disk full');}},store));
 assert.deepEqual(saved,original);assert.equal((await store.read(original)).snapshotHash,checked.snapshotHash);
 await persistTripSnapshot(edited,next,{async save(value){saved=structuredClone(value);}},store);
 assert.deepEqual(saved,edited);assert.equal((await store.read(edited)).snapshotHash,next.snapshotHash);
 const count=memory.map.size;await persistTripSnapshot(edited,next,{async save(){}},store);assert.equal(memory.map.size,count);
});
test('presentation failure blocks a successful-save claim before touching itinerary records',async()=>{
 const {persistTripSnapshot}=await import('../../src/services/storage/persistTripSnapshot.ts');let writes=0;
 await assert.rejects(persistTripSnapshot(itinerary,await validation(),{async save(){writes++;}},{async write(){throw Error('disk full');}}));assert.equal(writes,0);
});
test('legacy ID-only archive is read without migration or deletion',async()=>{
 const memory=storage(),store=createTripPresentationStorage(memory,hash);await store.write(itinerary,await validation());
 const [newKey,raw]=[...memory.map][0];memory.map.delete(newKey);memory.map.set(newKey.slice(0,newKey.lastIndexOf('/')),raw);
 assert.equal((await store.read(itinerary)).itineraryId,itinerary.id);assert.equal(memory.map.size,1);
});
