import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dayCostBreakdown} from '../src/daily-cost';
import type {Itinerary,CostLedger} from '../src/core';
const itinerary={days:[{dayIndex:1,date:'2026-12-10',activities:[{id:'a'},{id:'b'}]},{dayIndex:2,date:'2026-12-11',activities:[{id:'c'}]}]} as Itinerary;
const ledger={complete:true,unknownActivityIds:[],lines:[{activityId:'a',lowVnd:0,highVnd:0},{activityId:'b',lowVnd:100,highVnd:200},{activityId:'c',lowVnd:300,highVnd:400}]} as CostLedger;
test('AC-043: daily range comes from actual ledger, including evidenced zero, not equal budget allocation',()=>{
 const rows=dayCostBreakdown(itinerary,ledger);assert.deepEqual(rows.map(r=>[r.totalLowVnd,r.totalHighVnd]),[[100,200],[300,400]]);
 assert.equal(rows.reduce((sum,row)=>sum+row.totalHighVnd!,0),600);
});
test('AC-044: a missing cost keeps that day unknown rather than zero or a fabricated full total',()=>{
 const missing={...ledger,complete:false,unknownActivityIds:['c'],lines:ledger.lines.filter(l=>l.activityId!=='c')};
 const rows=dayCostBreakdown(itinerary,missing);assert.equal(rows[0]!.complete,true);assert.equal(rows[1]!.totalHighVnd,null);
 assert.equal(dayCostBreakdown(itinerary,{...ledger,lines:[]})[0]!.complete,false);
});
test('AC-045: unmapped charges or duplicate activity identities cannot be assigned twice',()=>{
 assert.ok(dayCostBreakdown(itinerary,{...ledger,lines:[...ledger.lines,{...ledger.lines[0]!,activityId:'unmapped'}]}).every(row=>!row.complete));
 const duplicate=structuredClone(itinerary);duplicate.days[1]!.activities[0]!.id='a';assert.ok(dayCostBreakdown(duplicate,ledger).every(row=>!row.complete));
});

test('AC-039/040/041: exact high/low boundaries retain within, over and risk classifications',async()=>{
 const {budgetState}=await import('../src/core');
 const line={activityId:'a',itemId:'cost',basis:'person' as const,quantity:1,source:'https://example.org/synthetic-test',checkedAt:'2026-12-08',lowVnd:1000,highVnd:2000};
 const complete:CostLedger={currency:'VND',lines:[line],knownLowVnd:1000,knownHighVnd:2000,totalLowVnd:1000,totalHighVnd:2000,complete:true,unknownActivityIds:[],coverage:{included:[],excluded:[],unknown:[]}};
 assert.equal(budgetState(complete,2000),'within');assert.equal(budgetState(complete,999),'over');assert.equal(budgetState(complete,1000),'risk');
});
