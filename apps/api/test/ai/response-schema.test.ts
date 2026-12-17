import { test } from 'node:test';
import assert from 'node:assert/strict';
import { itineraryResponseSchema, parseProviderResponse } from '../../src/ai/structured-output/response-schema';
import { buildItineraryPrompt } from '../../src/ai/prompts/itinerary.prompt';
import type { AiGenerateRequest } from '../../src/ai/provider/adapter';
const request:AiGenerateRequest={input:{region:'Đà Nẵng – Hội An',tripDays:1,travelerCount:2,budgetGroupTotalVnd:1000000},poiWhitelist:[{poiId:'known',name:'Known'}]};
test('provider schema restricts POI IDs and hour syntax; every object forbids extra fields',()=>{
  const schema=itineraryResponseSchema(request);
  assert.equal(schema.additionalProperties,false);
  const activity=schema.properties.days.items.properties.activities.items;
  assert.equal(activity.additionalProperties,false);assert.deepEqual(activity.required,['poiId','name','start','end']);
  assert.deepEqual(activity.properties.poiId.enum,['known']);
  assert.ok(!new RegExp(activity.properties.start.pattern).test('9:00'));assert.ok(new RegExp(activity.properties.start.pattern).test('09:00'));
});
test('declared envelope decodes candidate and refusal; malformed output is not repaired',()=>{
  const days=[{dayNumber:1,activities:[{poiId:'known',name:'Known',start:'09:00',end:'10:00'}]}];
  assert.equal(parseProviderResponse(JSON.stringify({days,refusalReason:''}),request).kind,'CANDIDATE');
  assert.equal(parseProviderResponse(JSON.stringify({days:[],refusalReason:'Insufficient data'}),request).kind,'REFUSAL');
  assert.equal(parseProviderResponse(JSON.stringify({days,refusalReason:'Refusal with attached itinerary'}),request).kind,'ADAPTER_FAILURE');
  assert.equal(parseProviderResponse('```json\n{}\n```',request).kind,'ADAPTER_FAILURE');
  const invalid=structuredClone(days);invalid[0]!.activities[0]!.start='9:00';
  assert.equal(parseProviderResponse(JSON.stringify({days:invalid,refusalReason:''}),request).kind,'ADAPTER_FAILURE');
});
test('retry contains controlled corrections rather than reusing an identical prompt',()=>{
  const first=buildItineraryPrompt(request),second=buildItineraryPrompt({...request,retryFeedback:['SCHEMA_MISMATCH','VISIT_TOO_SHORT']});
  assert.ok(!first.systemInstruction.includes('RETRY CORRECTION'));
  assert.ok(second.systemInstruction.includes('RETRY CORRECTION'));assert.ok(second.systemInstruction.includes('VISIT_TOO_SHORT'));
});
test('CONTRACT-02 parseProviderResponse normalizes envelope and enforces non-empty REFUSAL reason across all edge cases',()=>{
  const days=[{dayNumber:1,activities:[{poiId:'known',name:'Known',start:'09:00',end:'10:00'}]}];
  // 1. Empty string / 2. Whitespace-only refusalReason with empty days -> ADAPTER_FAILURE (cannot become empty refusal or empty candidate)
  for(const blank of ['','   ','\n\t']){
    const r=parseProviderResponse(JSON.stringify({days:[],refusalReason:blank}),request);
    assert.equal(r.kind,'ADAPTER_FAILURE');
    if(r.kind==='ADAPTER_FAILURE')assert.equal(r.errorCode,'SCHEMA_MISMATCH');
  }
  // 3. Invalid refusalReason type / extra properties / missing days -> ADAPTER_FAILURE
  for(const badEnvelope of [
    {days:[],refusalReason:123},
    {days:[],refusalReason:null},
    {days:[],refusalReason:{}},
    {days:null,refusalReason:'Cannot plan'},
    {days:[],refusalReason:'Cannot plan',extra:true},
    {days:'not-array',refusalReason:''},
  ]){
    const r=parseProviderResponse(JSON.stringify(badEnvelope),request);
    assert.equal(r.kind,'ADAPTER_FAILURE');
    if(r.kind==='ADAPTER_FAILURE')assert.equal(r.errorCode,'SCHEMA_MISMATCH');
  }
  // 4. Direct REFUSAL payload routed through fallback path with missing/empty/whitespace/invalid reason -> ADAPTER_FAILURE
  for(const payload of [{kind:'REFUSAL'},{kind:'REFUSAL',reason:''},{kind:'REFUSAL',reason:'   '},{kind:'REFUSAL',reason:42}]){
    const r=parseProviderResponse(JSON.stringify(payload),request);
    assert.equal(r.kind,'ADAPTER_FAILURE');
    if(r.kind==='ADAPTER_FAILURE')assert.equal(r.errorCode,'SCHEMA_MISMATCH');
  }
  // 5 & 7. Valid provider refusal & direct valid refusal
  const rProvider=parseProviderResponse(JSON.stringify({days:[],refusalReason:'Không đủ dữ liệu mở cửa'}),request);
  assert.deepEqual(rProvider,{kind:'REFUSAL',reason:'Không đủ dữ liệu mở cửa'});
  const rDirect=parseProviderResponse(JSON.stringify({kind:'REFUSAL',reason:'Whitelist trống'}),request);
  assert.deepEqual(rDirect,{kind:'REFUSAL',reason:'Whitelist trống'});
  // 6. Valid proposal envelope normalizes to CANDIDATE
  const rCand=parseProviderResponse(JSON.stringify({days,refusalReason:''}),request);
  assert.equal(rCand.kind,'CANDIDATE');
  // 8. Adapter layer rejects foreign POI ID with SCHEMA_MISMATCH/FOREIGN_POI_ID
  const rForeign=parseProviderResponse(JSON.stringify({days:[{dayNumber:1,activities:[{poiId:'foreign-id',name:'Fake',start:'09:00',end:'10:00'}]}],refusalReason:''}),request);
  assert.equal(rForeign.kind,'ADAPTER_FAILURE');
  if(rForeign.kind==='ADAPTER_FAILURE'){
    assert.equal(rForeign.errorCode,'SCHEMA_MISMATCH');
    assert.match(rForeign.message,/FOREIGN_POI_ID/);
  }
});
