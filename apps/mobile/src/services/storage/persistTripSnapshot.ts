import type {Itinerary,ValidationResult} from '@ai-travel/domain';
/** Persist immutable presentation first. A failed primary write cannot replace a previous snapshot's metadata.
 * Orphan presentation entries confer no acknowledgment or confirmation rights and are ignored without a matching trip hash.
 */
export async function persistTripSnapshot(
 itinerary:Itinerary,validation:ValidationResult|undefined,
 trips:{save:(snapshot:Itinerary)=>Promise<void>},
 presentation:{write:(snapshot:Itinerary,checked:ValidationResult)=>Promise<void>},
):Promise<void>{
 const snapshot=JSON.parse(JSON.stringify(itinerary)) as Itinerary;
 if(validation)await presentation.write(snapshot,JSON.parse(JSON.stringify(validation)) as ValidationResult);
 await trips.save(snapshot);
}
