import assert from 'node:assert/strict';
import { test } from 'node:test';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { createMockItinerary } from '../../src/mocks/fixtures.ts';

// W4-10/#44: AC-077/079/081 persistence/preservation subsets.
// A real file and fresh Node processes replace memory-only adapters here.
// This is NOT Android lifecycle/AsyncStorage, offline AC-084, or release schema acceptance.
const input = {
  region: 'Đà Nẵng – Hội An', startDate: '2026-12-03', numberOfDays: 2, travelerCount: 3,
  budget: {rawAmount:'1000000',basis:'group',currency:'VND',groupTotalVnd:1000000},
};
const worker = fileURLToPath(new URL('./helpers/week4ProcessStorageWorker.mjs', import.meta.url));
function withStore(run) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ai-travel-m10-process-'));
  const file = path.join(dir, 'qa-records.json');
  try { run(file); }
  finally {
    // Delete only the single QA file this test created; no recursive filesystem action.
    if (fs.existsSync(file)) fs.unlinkSync(file);
    fs.rmdirSync(dir);
  }
}
function invoke(file, request) {
  const result = spawnSync(process.execPath, ['--experimental-strip-types', worker], {
    input:JSON.stringify({file,...request}),encoding:'utf8',timeout:15000,
  });
  assert.equal(result.error, undefined);
  assert.equal(result.status, 0, result.stderr);
  return JSON.parse(result.stdout);
}

test('TC-W4-079-L01: new Node process reads exact 0.2 records; update preserves identity and sibling snapshot', (t) => {
  withStore((file) => {
    const a = createMockItinerary(input,'process-a');
    const b = createMockItinerary({...input,startDate:'2026-12-04'},'process-b');
    const seeded = invoke(file,{action:'save',itineraries:[a,b]});
    const rawSeed = fs.readFileSync(file,'utf8');
    const reopened = invoke(file,{action:'read'});
    assert.notEqual(seeded.pid,reopened.pid);
    assert.notEqual(reopened.pid,process.pid);
    assert.equal(reopened.writes,0);
    assert.equal(fs.readFileSync(file,'utf8'),rawSeed);
    assert.deepEqual(reopened.records.map((r)=>r.itinerary.id),['process-b','process-a']);
    assert.deepEqual(reopened.records[0].itinerary,b);
    assert.deepEqual(reopened.records[1].itinerary,a);
    assert.ok(reopened.records.every((r)=>r.schemaVersion==='0.2' && r.saveStatus==='saved'));
    const edited=structuredClone(a); edited.days[0].activities[0].name='Tên sau khi mở từ file QA';
    const updated=invoke(file,{action:'save',itineraries:[edited]});
    const final=invoke(file,{action:'read'});
    assert.deepEqual(final.records.map((r)=>r.itinerary.id),['process-b','process-a']);
    assert.deepEqual(final.records[0],seeded.records[0]);
    assert.deepEqual(final.records[1].itinerary,edited);
    assert.equal(final.records[1].itinerary.days[0].activities[0].poiId,a.days[0].activities[0].poiId);
    assert.equal(updated.writes,1); assert.equal(final.writes,0); assert.equal(final.removals,0);
    t.diagnostic(`QA_CASE ${JSON.stringify({caseId:'TC-W4-079-L01',ac:['AC-077','AC-079'],layer:'Node process + QA file',expected:'Exact 0.2 snapshots after process restart; update same ID, sibling unchanged',actual:{ids:final.records.map(r=>r.itinerary.id),freshReaderPid:reopened.pid,writerPid:seeded.pid,recordsEqual:true,siblingUnchanged:true},limits:'Not Android/offline cold-start'})}`);
  });
});

test('TC-W4-081-L01: legacy 0.1 file survives list/get/save rejection across fresh processes byte-for-byte', (t) => {
  withStore((file) => {
    const itinerary=createMockItinerary(input,'legacy');
    const raw=JSON.stringify([{schemaVersion:'0.1',itinerary,savedAt:'2026-12-03T00:00:00Z',saveStatus:'saved'}],null,2)+'\n';
    fs.writeFileSync(file,raw);
    const runs=[];
    for(let attempt=0;attempt<2;attempt++) {
      const actual=invoke(file,{action:'legacy',itinerary:createMockItinerary(input,'new-intent')});
      assert.equal(actual.writes,0); assert.equal(actual.removals,0);
      assert.equal(actual.errors.length,3);
      for(const error of actual.errors){assert.equal(error.rejected,true);assert.match(error.message,/schemaVersion=0\.1/);}
      assert.equal(fs.readFileSync(file,'utf8'),raw);
      runs.push(actual);
    }
    t.diagnostic(`QA_CASE ${JSON.stringify({caseId:'TC-W4-081-L01',ac:['AC-081'],layer:'Node process + QA file',expected:'list/get/save reject unsupported 0.1; zero writes/removals; original bytes retained',actual:{runs,rawBytesPreserved:true},limits:'Synthetic legacy QA record; not official M02 fixture or native error UI'})}`);
  });
});
