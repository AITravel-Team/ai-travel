import assert from 'node:assert/strict';
import {test} from 'node:test';
import {loadComponent, renderComponent} from './renderHost.mjs';

const {ProposalReviewScreen} = loadComponent('src/features/generation/ProposalReviewScreen.tsx');
function review(status, acknowledged, codes = []) {
  return renderComponent(ProposalReviewScreen, {
    itinerary: {id:'qa', days:[], inputSnapshot:{transport:'Xe máy', budget:{groupTotalVnd:1000000}}},
    validation: {
      status, requiredChecks:codes.map(code => ({code})), conflicts:[],
      costLedger:{lines:[], complete:false, coverage:{unknown:[]}, unknownActivityIds:[], totalLowVnd:null, totalHighVnd:null},
    },
    acknowledged, onSave(){}, onAccept(){}, onBack(){}, onAcknowledge(){},
  });
}

test('F08.04 selected transport without a rate does not prompt for selection again', () => {
  const {html} = review('unknown', false, ['MEAL_COST_UNKNOWN','LOCAL_TRANSPORT_COST_UNKNOWN']);
  assert.match(html,/Đã chọn Xe máy/);
  assert.match(html,/chi phí ăn uống/);
  assert.match(html,/Chưa rõ/);
  assert.doesNotMatch(html,/Hãy chọn phương tiện/);
});
test('F08.05 missing meals alone does not implicate transport', () => {
  const {html} = review('unknown', false, ['MEAL_COST_UNKNOWN']);
  assert.match(html,/chi phí ăn uống/);
  assert.doesNotMatch(html,/Đã chọn Xe máy/);
});
for (const [status, ack, label, disabled] of [
  ['ready',false,'Lưu chuyến đi',false],
  ['soft-warning',false,'Nhận lịch trình',true],
  ['soft-warning',true,'Nhận lịch trình',false],
  ['unknown',true,'Chưa đủ dữ liệu để nhận lịch',true],
  ['conflict',true,'Chưa đủ dữ liệu để nhận lịch',true],
]) {
  test(`F08 action gate ${status} ack=${ack}`, () => {
    const button = review(status, ack).records.find(r => r.accessibilityLabel === label);
    assert.ok(button);
    assert.equal(Boolean(button.accessibilityState?.disabled),disabled);
  });
}
