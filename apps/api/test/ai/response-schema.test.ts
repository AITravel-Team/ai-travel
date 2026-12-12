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
