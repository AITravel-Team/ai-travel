import {canConfirmDraft} from '../../src/features/itinerary/confirmationGate.ts';
import test from 'node:test';
import assert from 'node:assert/strict';
import { canonicalJson } from '@ai-travel/domain';
import {
  itineraryReducer,
  createInitialState,
} from '../../src/features/itinerary/itineraryReducer.ts';
const input = {
  region: 'Đà Nẵng – Hội An',
  startDate: '2026-12-10',
  numberOfDays: 1,
  travelerCount: 1,
  budget: { rawAmount: '100000', basis: 'group', currency: 'VND', groupTotalVnd: 100000 },
};
function stateWithCheck() {
  const activity = {
    id: 'a1',
    name: 'Before',
    poiId: 'test',
    start: '09:00',
    end: '10:00',
    duration: null,
    travelEstimate: null,
    priceEstimate: null,
  };
  let s = createInitialState({
    id: 'trip',
    inputSnapshot: input,
    days: [{ dayIndex: 1, date: input.startDate, activities: [activity] }],
  });
  s = itineraryReducer(s, { type: 'START_EDITING', draftId: 'draft' });
  s = itineraryReducer(s, {
    type: 'UPDATE_ACTIVITY',
    dayIndex: 1,
    activity: { ...activity, name: 'After' },
  });
  const serverValidation = {
    targetKind: 'draft',
    targetId: 'draft',
    revision: s.draft.revision,
    snapshotHash: 'hash',
    datasetVersion: 'r1',
    baseItineraryId: 'trip',
    checkId: 'check1',
    status: 'soft-warning',
    requiredChecks: [],
    conflicts: [{ code: 'BUDGET_EXCEEDED', severity: 'soft', message: 'Budget', activityIds: [] }],
    costLedger: {
      coverage: { included: [], excluded: [], unknown: [] },
      currency: 'VND',
      complete: true,
      lines: [],
      knownLowVnd: 120000,
      knownHighVnd: 120000,
      totalLowVnd: 120000,
      totalHighVnd: 120000,
      unknownActivityIds: [],
    },
  };
  s = itineraryReducer(s, {
    type: 'SET_CHECK_RESULT',
    checkResult: {
      draftId: 'draft',
      draftRevision: s.draft.revision,
      status: 'ready',
      requiredChecks: [],
      conflicts: serverValidation.conflicts,
      consequences: [],
      serverValidation,
      checkedDaysJson: canonicalJson(s.draft.proposedDays),
    },
  });
  return s;
}
test('real soft warning requires separate acknowledgment at reducer boundary', () => {
  let s = stateWithCheck();
  assert.equal(
    itineraryReducer(s, { type: 'CONFIRM_BATCH' }).currentItinerary.days[0].activities[0].name,
    'Before',
  );
  s = itineraryReducer(s, {
    type: 'SET_CHECK_RESULT',
    checkResult: { ...s.checkResult, acknowledgment: { ...s.checkResult.serverValidation } },
  });
  const applied = itineraryReducer(s, { type: 'CONFIRM_BATCH' });
  assert.equal(applied.currentItinerary.days[0].activities[0].name, 'After');
  assert.equal(applied.serverReceipt.validation.checkId, s.checkResult.serverValidation.checkId);
  assert.equal(applied.serverReceipt.ack.checkId, s.checkResult.serverValidation.checkId);
});
test('same revision but new check invalidates old acknowledgment', () => {
  let s = stateWithCheck();
  s = itineraryReducer(s, {
    type: 'SET_CHECK_RESULT',
    checkResult: {
      ...s.checkResult,
      acknowledgment: { ...s.checkResult.serverValidation },
      serverValidation: { ...s.checkResult.serverValidation, checkId: 'check2' },
    },
  });
  assert.ok(itineraryReducer(s, { type: 'CONFIRM_BATCH' }).draft);
});
test('tampered days with unchanged revision and wrong base cannot confirm', () => {
  let s = stateWithCheck();
  s.checkResult.acknowledgment = { ...s.checkResult.serverValidation };
  s.draft.proposedDays[0].activities[0].name = 'Tampered';
  assert.ok(itineraryReducer(s, { type: 'CONFIRM_BATCH' }).draft);
  s = stateWithCheck();
  s.checkResult.serverValidation.baseItineraryId = 'other';
  s.checkResult.acknowledgment = { ...s.checkResult.serverValidation };
  assert.ok(itineraryReducer(s, { type: 'CONFIRM_BATCH' }).draft);
});

test('AC-060/063: real hard results retain blocking findings even if an acknowledgment is supplied',()=>{
 const state=stateWithCheck(),check=state.checkResult;
 check.serverValidation.status='hard';check.serverValidation.conflicts=[{code:'TIME_INVALID',severity:'hard',message:'Bad time',activityIds:['a1']}];check.conflicts=check.serverValidation.conflicts;check.status='conflict';check.acknowledgment={...check.serverValidation};
 const gate=canConfirmDraft(state.draft,check);assert.equal(gate.canConfirm,false);assert.equal(gate.code,'BLOCKED_HARD_CONFLICT');assert.equal(gate.blockingConflicts.length,1);assert.ok(itineraryReducer(state,{type:'CONFIRM_BATCH'}).draft);
});
test('AC-062/067: missing required checks remain unknown and soft acknowledgment is never implied',()=>{
 const state=stateWithCheck();let gate=canConfirmDraft(state.draft,state.checkResult);assert.equal(gate.canConfirm,false);assert.equal(gate.softConflicts.length,1);
 state.checkResult.serverValidation.status='unknown';state.checkResult.serverValidation.requiredChecks=[{code:'OPENING_UNKNOWN',status:'unknown',message:'Missing hours',activityIds:['a1']}];state.checkResult.acknowledgment={...state.checkResult.serverValidation};
 gate=canConfirmDraft(state.draft,state.checkResult);assert.equal(gate.code,'BLOCKED_UNKNOWN');assert.equal(gate.canConfirm,false);
});
