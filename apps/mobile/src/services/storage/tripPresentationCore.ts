import { canonicalJson, validationResultValid, type Itinerary, type ValidationResult } from '@ai-travel/domain';
import type { AsyncKeyValueStorage } from './tripStorageCore';
export interface ArchivedTripPresentation {
 schemaVersion:1; itineraryId:string; snapshotHash:string; savedAt:string;
 origin:'gemini'|'groq'|'algorithm'; validation:ValidationResult;
}
const key=(id:string,snapshotHash?:string)=>'@ai_travel_trip_presentation_v1/'+encodeURIComponent(id)+(snapshotHash?'/'+snapshotHash:'');
// Presentation-only archive. Never restores serverReceipt, acknowledgment or permission to confirm.
export function createTripPresentationStorage(storage:AsyncKeyValueStorage,hash:(text:string)=>Promise<string>){
 return {
  async write(itinerary:Itinerary,validation:ValidationResult){
   const snapshot=JSON.parse(JSON.stringify(itinerary)) as Itinerary;
   const checked=JSON.parse(JSON.stringify(validation)) as ValidationResult;
   const snapshotHash=await hash(canonicalJson(snapshot));
   if(!validationResultValid(checked)||checked.snapshotHash!==snapshotHash)throw Error('PRESENTATION_SNAPSHOT_MISMATCH');
   const origin=snapshot.id.startsWith('fallback-sample-')?'algorithm':snapshot.id.startsWith('groq-')?'groq':'gemini';
   const record:ArchivedTripPresentation={schemaVersion:1,itineraryId:snapshot.id,snapshotHash,savedAt:new Date().toISOString(),origin,validation:checked};
   await storage.setItem(key(snapshot.id,snapshotHash),JSON.stringify(record));
  },
  async read(itinerary:Itinerary):Promise<ArchivedTripPresentation|null>{
   try{
    const expectedHash=await hash(canonicalJson(itinerary));
    const raw=await storage.getItem(key(itinerary.id,expectedHash))??await storage.getItem(key(itinerary.id));if(!raw)return null;
    const record=JSON.parse(raw) as ArchivedTripPresentation;
    if(record.schemaVersion!==1||record.itineraryId!==itinerary.id||!['gemini','groq','algorithm'].includes(record.origin)||!Number.isFinite(Date.parse(record.savedAt))||!validationResultValid(record.validation)||record.snapshotHash!==record.validation.snapshotHash||record.snapshotHash!==await hash(canonicalJson(itinerary)))return null;
    return record;
   }catch{return null;}
  },
 };
}
