import { readFileSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { addDays, type TripInput, type CatalogPoi } from '@ai-travel/domain';
import type { WhitelistPoi } from '../ai/provider/adapter';
import { promptHours } from './planner-shortlist';
export interface PlannerMetadata {
    address: string | null;
    summary: string | null;
    constraints: string[];
    relations: NonNullable<WhitelistPoi['relations']>;
}
export type PlannerMetadataMap = ReadonlyMap<string, PlannerMetadata>;
/** Read-only, ID-based sidecar. No API/mobile imports; operational facts always come from the pinned release. */
export function loadPlannerMetadata(releasePath?: string): PlannerMetadataMap {
    const result = new Map<string, PlannerMetadata>();
    if (!releasePath)
        return result;
    const base = dirname(resolve(releasePath));
    const editorial = resolve(base, '../../handoff/poi-71-editorial-completed.json');
    if (existsSync(editorial)) {
        const file = JSON.parse(readFileSync(editorial, 'utf8'));
        const release = JSON.parse(readFileSync(resolve(releasePath), 'utf8'));
        if (!Array.isArray(file.pois) || file.sourceReleaseId !== release.releaseId)
            throw Error('PLANNER_EDITORIAL_RELEASE_MISMATCH');
        for (const p of file.pois) {
            if (typeof p.id !== 'string' || result.has(p.id))
                throw Error('PLANNER_EDITORIAL_ID_INVALID');
            result.set(p.id, { address: typeof p.address === 'string' ? p.address : null, summary: typeof p.summary === 'string' ? p.summary : null, constraints: typeof p.visitNotes === 'string' ? [p.visitNotes] : [], relations: [] });
        }
    }
    const relationsPath = resolve(base, 'source-relations.json');
    if (existsSync(relationsPath))
        for (const row of JSON.parse(readFileSync(relationsPath, 'utf8'))) {
            const parentId = String(row.parentId).replace('catalog150:', 'catalog150-'), childId = String(row.childId).replace('catalog150:', 'catalog150-');
            const relation = { parentId, childId, admission: String(row.admission), status: 'unknown' };
            for (const id of [parentId, childId]) {
                const current = result.get(id) ?? { address: null, summary: null, constraints: [], relations: [] };
                result.set(id, { ...current, relations: [...current.relations, relation] });
            }
        }
    return result;
}
export function plannerContext(p: CatalogPoi, metadata?: PlannerMetadata, input?: TripInput): WhitelistPoi {
    const clock = (n: number) => `${Math.floor(n / 60).toString().padStart(2, '0')}:${(n % 60).toString().padStart(2, '0')}`;
    const visitWindows: Record<string, string[]> = {};
    if (input && p.hours)
        for (let i = 0; i < input.numberOfDays; i++) {
            const date = addDays(input.startDate, i), day = String(new Date(date + 'T00:00:00Z').getUTCDay() || 7);
            visitWindows[date] = (p.hours.exceptions[date] ?? p.hours.weekly[day] ?? []).map(w => `${clock(w.start)}-${clock(w.end)}${w.endDayOffset ? '+1d' : ''}`);
        }
    return { visitWindows, poiId: p.id, name: p.name, category: p.tags.find(t => !['ESTIMATED', 'VERIFIED', 'UNKNOWN'].includes(t)) ?? null, tags: p.tags, region: p.region, coordinates: p.coordinates, address: metadata?.address ?? null, description: metadata?.summary ?? null, openingHours: promptHours(p), operatingStatus: 'unknown', durationMinutes: p.durationMinutes,
        costs: p.costItems.map(c => ({ lowVnd: c.lowVnd, highVnd: c.highVnd, basis: c.basis, ...(c.quantity === undefined ? {} : { quantity: c.quantity }), ...(c.maxGroupSize === undefined ? {} : { maxGroupSize: c.maxGroupSize }) })), costCoverage: { included: p.costCoverage.included, excluded: p.costCoverage.excluded, unknown: p.costCoverage.unknown },
        constraints: [...p.tags.filter(t => t.includes('REQUIRES') || t.includes('RESTRICT')), ...metadata?.constraints ?? []], relations: metadata?.relations ?? [],
        dataStatus: { duration: p.durationEvidence?.status ?? 'unknown', hours: p.hours?.evidence.status ?? 'unknown', costs: p.costItems.map(c => c.evidence.status), coverage: p.costCoverage.evidence.status, editorial: 'unknown', address: 'unknown', relations: 'unknown' } };
}
