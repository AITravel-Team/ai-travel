import { addDays, type CatalogPoi, type TripInput, type CandidateItinerary } from '@ai-travel/domain';

/** Offline sample assembled from the pinned catalog; never invent operational facts. */
export function samplePlan(pois: readonly CatalogPoi[], input: TripInput): CandidateItinerary | null {
  const used = new Set<string>();
  const days: CandidateItinerary['days'] = [];
  const clock = (n: number) => `${Math.floor(n / 60).toString().padStart(2, '0')}:${(n % 60).toString().padStart(2, '0')}`;
  for (let dayNumber = 1; dayNumber <= input.numberOfDays; dayNumber++) {
    const date = addDays(input.startDate, dayNumber - 1);
    const weekday = String(new Date(date + 'T00:00:00Z').getUTCDay() || 7);
    const regions = dayNumber % 2 ? ['Đà Nẵng', 'Hội An'] : ['Hội An', 'Đà Nẵng'];
    let activities: CandidateItinerary['days'][number]['activities'] = [];
    for (const region of regions) {
      let cursor = 540;
      const proposed: typeof activities = [];
      for (const p of pois.filter(p => p.region === region && !used.has(p.id) && !p.tags.includes('ISLAND_ACCESS_REQUIRES_CONFIRMATION'))) {
        if (!p.hours || !p.durationMinutes) continue;
        const windows = p.hours.exceptions[date] ?? p.hours.weekly[weekday] ?? [];
        const duration = p.durationMinutes;
        const window = windows.find(w => w.endDayOffset === 0 && Math.max(w.start, cursor) + duration <= Math.min(w.end, 1080));
        if (!window) continue;
        const start = Math.max(window.start, cursor);
        proposed.push({poiId:p.id,name:p.name,start:clock(start),end:clock(start + duration)});
        // Planning buffer only; this does not assert verified route feasibility.
        cursor = start + duration + 45;
        if (proposed.length === 3) break;
      }
      if (proposed.length) { activities = proposed; break; }
    }
    if (!activities.length) return null;
    activities.forEach(a => used.add(a.poiId));
    days.push({dayNumber,activities});
  }
  return {days};
}
