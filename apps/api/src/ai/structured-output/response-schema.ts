import type { AiGenerateRequest } from '../provider/adapter';
import { parseCandidateItinerary } from './parse';
import type { AiAdapterResult } from './types';

/** Provider-only envelope; HTTP itinerary contract is unchanged. */
export function itineraryResponseSchema(request: AiGenerateRequest) {
  return {
    type: 'object', additionalProperties: false, required: ['days', 'refusalReason'],
    properties: {
      refusalReason: {type:'string',description:'Empty string for a candidate. Otherwise explain refusal and return days: [].'},
      days: {type:'array',items:{
        type:'object',additionalProperties:false,required:['dayNumber','activities'],
        properties:{
          dayNumber:{type:'integer',minimum:1,maximum:request.input.tripDays},
          activities:{type:'array',items:{
            type:'object',additionalProperties:false,required:['poiId','name','start','end'],
            properties:{
              poiId:{type:'string',enum:request.poiWhitelist.map(p=>p.poiId)},
              name:{type:'string'},
              start:{type:'string',pattern:'^(?:[01][0-9]|2[0-3]):[0-5][0-9]$'},
              end:{type:'string',pattern:'^(?:[01][0-9]|2[0-3]):[0-5][0-9]$'},
            },
          }},
        },
      }},
    },
  };
}

export function parseProviderResponse(raw: string, request: AiGenerateRequest): AiAdapterResult {
 const checked=(result:AiAdapterResult):AiAdapterResult=>result.kind==='CANDIDATE'&&result.candidate.days.some(d=>d.activities.some(a=>!request.poiWhitelist.some(p=>p.poiId===a.poiId)))?{kind:'ADAPTER_FAILURE',errorCode:'SCHEMA_MISMATCH',message:'FOREIGN_POI_ID: output is outside supplied candidates.'}:result;
  // Decode the declared envelope, never repair malformed JSON or invent values.
  try {
    const value: unknown = JSON.parse(raw);
    if (value && typeof value === 'object' && 'refusalReason' in value) {
      const envelope=value as {days?:unknown;refusalReason:unknown};
      if(typeof envelope.refusalReason!=='string' || !Array.isArray(envelope.days) ||
        Object.keys(value).some(k=>!['days','refusalReason'].includes(k)))
        return {kind:'ADAPTER_FAILURE',errorCode:'SCHEMA_MISMATCH',message:'Invalid structured response envelope.'};
      if(envelope.refusalReason.trim()) {
        if(envelope.days.length) return {kind:'ADAPTER_FAILURE',errorCode:'SCHEMA_MISMATCH',message:'Refusal cannot include itinerary days.'};
        return {kind:'REFUSAL',reason:envelope.refusalReason};
      }
      return checked(parseCandidateItinerary(JSON.stringify({days:envelope.days}),{tripDays:request.input.tripDays}));
    }
  } catch { /* Shared parser supplies the controlled parse failure. */ }
  return checked(parseCandidateItinerary(raw,{tripDays:request.input.tripDays}));
}
