import {test} from 'node:test';
import assert from 'node:assert/strict';
import {reviewConflictMessages} from '../../src/features/itinerary/reviewMessages.ts';
test('AC-060/063: review shows specific hard reasons once without drowning them in repeated estimates',()=>{
 const conflicts=[{code:'TIME_INVALID',severity:'hard',message:'generic',activityIds:['a']},...Array.from({length:12},()=>({code:'ESTIMATED_PLANNING_DATA',severity:'soft',message:'generic',activityIds:['a']})),{code:'TIME_INVALID',severity:'hard',message:'generic',activityIds:['b']}];
 const check={conflicts};const before=JSON.stringify(check);const messages=reviewConflictMessages(check);
 assert.equal(messages.length,1);assert.match(messages[0].message,/Giờ kết thúc/);assert.equal(JSON.stringify(check),before);
});
