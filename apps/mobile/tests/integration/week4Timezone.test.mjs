import assert from 'node:assert/strict';
import { test } from 'node:test';
import { spawnSync } from 'node:child_process';
import { getDestinationTodayIso } from '../e2e/week4DateHarness.mjs';
import { validateTripInput } from '../../src/features/trip-input/validateTripInput.ts';

// FR-005/US-005/AC-014 known destination-today rule only. AC-018 horizon stays incomplete.
const form={region:'Đà Nẵng – Hội An',startDate:'2026-12-31',numberOfDays:'1',travelerCount:'1',budgetAmount:'1000000',budgetBasis:'group'};

test('TC-W4-014-L07: destination midnight changes past-date rejection without mutating form', (t) => {
  const before=getDestinationTodayIso(new Date('2026-12-31T16:59:59.999Z'));
  const after=getDestinationTodayIso(new Date('2026-12-31T17:00:00.000Z'));
  assert.equal(before,'2026-12-31'); assert.equal(after,'2027-01-01');
  const snapshot=structuredClone(form);
  assert.equal(validateTripInput(form,{todayAtDestination:before}).ready,true);
  const actual=validateTripInput(form,{todayAtDestination:after});
  assert.equal(actual.ready,false);assert.deepEqual(actual.fieldErrors,{startDate:'date-in-past'});
  assert.deepEqual(form,snapshot);
  t.diagnostic(`QA_CASE ${JSON.stringify({caseId:'TC-W4-014-L07',ac:['AC-014'],expected:'Accepted on destination today; rejected as past immediately after local midnight',actual:{before,after,fieldErrors:actual.fieldErrors,inputPreserved:true},limits:'Deterministic clock context, not device timezone UI'})}`);
});

test('TC-W4-014-L08: destination date is invariant across UTC, Honolulu and Tokyo host TZ contexts', (t) => {
  const helper=new URL('../e2e/week4DateHarness.mjs',import.meta.url).href;
  const code=`import {getDestinationTodayIso} from ${JSON.stringify(helper)};process.stdout.write(JSON.stringify(['2026-12-31T16:59:59.999Z','2026-12-31T17:00:00.000Z'].map(v=>getDestinationTodayIso(new Date(v)))));`;
  const actual=[];
  for(const tz of ['UTC','Pacific/Honolulu','Asia/Tokyo']) {
    const child=spawnSync(process.execPath,['--input-type=module','-e',code],{encoding:'utf8',env:{...process.env,TZ:tz},timeout:10000});
    assert.equal(child.error,undefined); assert.equal(child.status,0,child.stderr);
    const dates=JSON.parse(child.stdout); assert.deepEqual(dates,['2026-12-31','2027-01-01']);actual.push({tz,dates});
  }
  t.diagnostic(`QA_CASE ${JSON.stringify({caseId:'TC-W4-014-L08',ac:['AC-014'],expected:'Destination calendar stays UTC+07 regardless of host TZ',actual,limits:'QA date helper/clock contexts; no system or emulator timezone changes'})}`);
});
