import {test} from 'node:test';
import assert from 'node:assert/strict';
import {savedSelectionId} from '../../src/features/saved-itinerary/savedSelection.ts';
test('AC-079/082: newly saved preferred record wins after an older list refreshes',()=>{
 let selected=savedSelectionId(['old'],'','new');assert.equal(selected,'old');
 selected=savedSelectionId(['new','old'],selected,'new');assert.equal(selected,'new');
});
test('AC-079: a valid manual selection remains when no navigation preference is supplied',()=>{
 assert.equal(savedSelectionId(['a','b'],'b'),'b');assert.equal(savedSelectionId(['a'],'missing'),'a');assert.equal(savedSelectionId([],'missing'),'');
});
