import { isPlanningEvidenceCurrent, minutes, type CatalogPoi, type Itinerary, type ValidationSummary } from '@ai-travel/domain';
import { estimatedTransfer } from './planner-validation';
/** One bounded forward pass. Never add/drop/reorder POIs, change dates or operational facts. Caller revalidates. */
export function repairVisitTimes(original: Itinerary, pois: readonly CatalogPoi[], summary: ValidationSummary, now: number): Itinerary | null {
    const hard = summary.conflicts.filter(c => c.severity === 'hard');
    if (!hard.length || summary.requiredChecks.length || hard.some(c => !['OUTSIDE_OPENING_HOURS', 'VISIT_TOO_SHORT', 'TIME_OVERLAP', 'TIME_INVALID'].includes(c.code)))
        return null;
    const schedule = (preservePreferred: boolean): Itinerary | null => {
    const repaired = structuredClone(original);
    const clock = (n: number) => `${Math.floor(n / 60).toString().padStart(2, '0')}:${(n % 60).toString().padStart(2, '0')}`;
    for (const day of repaired.days) {
        let cursor = 0, previous: CatalogPoi | undefined;
        for (const activity of day.activities) {
            const poi = pois.find(p => p.id === activity.poiId);
            if (!poi?.hours || !poi.durationMinutes || !isPlanningEvidenceCurrent(poi.hours.evidence, now) || !isPlanningEvidenceCurrent(poi.durationEvidence, now))
                return null;
            const transfer = previous ? estimatedTransfer(previous.coordinates, poi.coordinates, repaired.inputSnapshot.transport) : 0;
            if (transfer === null)
                return null;
            const earliest = cursor + transfer;
            const weekday = String(new Date(day.date + 'T00:00:00Z').getUTCDay() || 7);
            const windows = poi.hours.exceptions[day.date] ?? poi.hours.weekly[weekday] ?? [];
            const start = minutes(activity.start), end = minutes(activity.end);
            const duration = Math.max(poi.durationMinutes, start !== null && end !== null && end > start ? end - start : poi.durationMinutes);
            const possible = windows.map(w => ({ start: Math.max(w.start, earliest), end: Math.min(w.end + w.endDayOffset * 1440, 1439) })).filter(w => w.start + duration <= w.end).sort((a,b)=>a.start-b.start);
            if (!possible.length)
                return null;
            const preferred = preservePreferred ? possible.find(w => start !== null && Math.max(start, w.start) + duration <= w.end) : undefined;
            const chosen = preferred ?? possible[0]!;
            const adjusted = preferred ? Math.max(start!, chosen.start) : chosen.start;
            activity.start = clock(adjusted);
            activity.end = clock(adjusted + duration);
            cursor = adjusted + duration;
            previous = poi;
        }
    }
    return JSON.stringify(repaired) === JSON.stringify(original) ? null : repaired;
    };
    // A late preferred early stop can strand a later visit. A second earliest-fit pass
    // may move earlier stops back, without reordering, dropping or inventing facts.
    return schedule(true) ?? schedule(false);
}
