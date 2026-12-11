import catalog from './planner-catalog50.json' with { type: 'json' };
import type { Itinerary, TripInput } from '../contracts/types';
const time = (minute: number) => `${Math.floor(minute / 60)}`.padStart(2, '0') + ':' + `${minute % 60}`.padStart(2, '0');
const minutes = (value: string) => Number(value.split(':')[0]) * 60 + Number(value.split(':')[1]);
/** Local planning scenario; catalog provenance stays in planner-catalog50.json. */
export function createTest50Itinerary(input: TripInput, id: string): Itinerary {
 const region = input.region === 'Hội An' ? 'HOI_AN' : 'DA_NANG';
 const all = catalog.pois;
 const used = new Set<string>();
 const days = Array.from({ length: input.numberOfDays }, (_, day) => {
  const target = input.region === 'Đà Nẵng – Hội An' ? (day % 2 ? 'HOI_AN' : 'DA_NANG') : region;
  const pool = all.filter(p => p.region === target && !used.has(p.id));
  const date = new Date(input.startDate + 'T00:00:00Z');date.setUTCDate(date.getUTCDate() + day);
  let cursor = 9 * 60;
  const activities: Itinerary['days'][number]['activities'] = [];
  for (const poi of pool) {
   if (activities.length === 3) break;
   const start = Math.max(cursor, minutes(poi.openingHours.opens));
   // One-hour slots are a scenario scheduling policy, not researched visit durations.
   const end = start + 60;
   if (end > minutes(poi.openingHours.closes)) continue;
   activities.push({ id: `${id}-${day}-${activities.length}`, poiId: poi.id, name: poi.name,
    start: time(start), end: time(end), duration: null, travelEstimate: null,
    priceEstimate: poi.cost.max * input.travelerCount });
   used.add(poi.id);cursor = end + 60;
  }
  if (activities.length !== 3) throw Error('CATALOG_REGION_CAPACITY_INSUFFICIENT');
  return { dayIndex: day + 1, date: date.toISOString().slice(0, 10), activities };
 });
 return { id, inputSnapshot: JSON.parse(JSON.stringify(input)), days };
}
