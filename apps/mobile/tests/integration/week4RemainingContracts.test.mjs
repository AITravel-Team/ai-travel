import assert from 'node:assert/strict';
import {test} from 'node:test';
import {createMockItinerary} from '../../src/mocks/fixtures.ts';
import {createInitialState,itineraryReducer} from '../../src/features/itinerary/itineraryReducer.ts';
import {validateDraft} from '../../src/features/itinerary/validation.ts';
import {createTripStorage,SAVED_TRIPS_KEY} from '../../src/services/storage/tripStorageCore.ts';

// W4-10/#44. Cross-module gaps after the existing 85-test audit.
// Current legacy no-soft contracts only; not explicit ack, API or native persistence.
const input={region:'Đà Nẵng – Hội An',startDate:'2026-12-03',numberOfDays:1,travelerCount:2,
  budget:{rawAmount:'1000000',basis:'group',currency:'VND',groupTotalVnd:1000000}};
const trip=id=>createMockItinerary(input,id);
const edit=(state,name)=>itineraryReducer(state,{type:'UPDATE_ACTIVITY',dayIndex:1,
  activity:{...state.draft.proposedDays[0].activities[0],name}});

test('TC-W4-064-L01: late check for discarded draft A cannot apply fresh draft B with the same revision',t=>{
  const original=trip('late-current');
  let state=edit(itineraryReducer(createInitialState(original),{type:'START_EDITING',draftId:'draft-a'}),'Discarded A');
  const oldCheck=validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays);
  state=itineraryReducer(state,{type:'DISCARD_DRAFT'});
  state=edit(itineraryReducer(state,{type:'START_EDITING',draftId:'draft-b'}),'Current B');
  const newCheck=validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays);
  assert.equal(newCheck.draftRevision,oldCheck.draftRevision);
  assert.notEqual(newCheck.draftId,oldCheck.draftId);
  state=itineraryReducer(state,{type:'SET_CHECK_RESULT',checkResult:newCheck});
  state=itineraryReducer(state,{type:'SET_CHECK_RESULT',checkResult:oldCheck});
  const blocked=itineraryReducer(state,{type:'CONFIRM_BATCH'});
  assert.equal(blocked.lastGateEvaluation.code,'BLOCKED_WRONG_DRAFT');
  assert.deepEqual(blocked.currentItinerary,original);
  assert.equal(blocked.draft.proposedDays[0].activities[0].name,'Current B');
  const rechecked=itineraryReducer(blocked,{type:'SET_CHECK_RESULT',checkResult:newCheck});
  const applied=itineraryReducer(rechecked,{type:'CONFIRM_BATCH'});
  assert.equal(applied.currentItinerary.days[0].activities[0].name,'Current B');
  assert.equal(applied.draft,null);
  t.diagnostic(`QA_CASE ${JSON.stringify({caseId:'TC-W4-064-L01',ac:['AC-064','AC-073','AC-110'],layer:'Node mock integration',expected:'Wrong draft identity blocks even when revisions match; current B applies only after its own check',actual:{oldDraft:oldCheck.draftId,newDraft:newCheck.draftId,revision:newCheck.draftRevision,blockedCode:blocked.lastGateEvaluation.code,currentPreserved:true,recheckRecovered:true},limits:'No delivered network response or new acknowledgment contract'})}`);
});

test('TC-W4-077-L01: edit and confirm do not mutate saved bytes before explicit save; update keeps sibling record',async t=>{
  const values=new Map();let writes=0;
  const storage=createTripStorage({getItem:async k=>values.get(k)??null,
    setItem:async(k,v)=>{writes++;values.set(k,v);},removeItem:async()=>{throw Error('No removal expected');}});
  const a=trip('manual-a'),b=trip('manual-b');await storage.save(a);await storage.save(b);
  const before=values.get(SAVED_TRIPS_KEY),writesBefore=writes,sibling=await storage.get(b.id);
  let state=edit(itineraryReducer(createInitialState((await storage.get(a.id)).itinerary),{type:'START_EDITING',draftId:'manual-draft'}),'Unsaved edit');
  assert.deepEqual(state.currentItinerary,a);assert.equal(values.get(SAVED_TRIPS_KEY),before);
  state=itineraryReducer(state,{type:'SET_CHECK_RESULT',checkResult:validateDraft(state.draft, state.currentItinerary.inputSnapshot.numberOfDays)});
  assert.deepEqual(state.currentItinerary,a);assert.equal(values.get(SAVED_TRIPS_KEY),before);
  state=itineraryReducer(state,{type:'CONFIRM_BATCH'});
  assert.equal(state.currentItinerary.days[0].activities[0].name,'Unsaved edit');
  assert.equal(writes,writesBefore);assert.equal(values.get(SAVED_TRIPS_KEY),before);
  assert.deepEqual((await storage.get(a.id)).itinerary,a);
  await storage.save(state.currentItinerary);
  assert.equal(writes,writesBefore+1);assert.equal((await storage.list()).length,2);
  assert.deepEqual(await storage.get(b.id),sibling);
  assert.deepEqual((await storage.get(a.id)).itinerary,state.currentItinerary);
  t.diagnostic(`QA_CASE ${JSON.stringify({caseId:'TC-W4-077-L01',ac:['AC-056','AC-066','AC-077','AC-079'],layer:'Node mock integration + memory adapter',expected:'Current unchanged until confirm; storage unchanged until manual save; update same ID and preserve sibling',actual:{writesBefore,writesAfter:writes,ids:(await storage.list()).map(r=>r.itinerary.id),savedBytesPreservedBeforeExplicitSave:true,siblingUnchanged:true},limits:'Not native storage, UI intent observation, offline, or lifecycle testing'})}`);
});
