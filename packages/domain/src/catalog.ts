import { isRecord, isIsoDate, type CatalogPoi, type OpeningInterval } from './core';

export function assertCatalogPois(value: unknown): asserts value is CatalogPoi[] {
  if (!Array.isArray(value) || value.length > 500) throw new Error('CATALOG_INVALID');
  const ids = new Set<string>();
  const evidence = (v: unknown) =>
    isRecord(v) &&
    ['verified', 'estimated', 'unknown'].includes(String(v.status)) &&
    typeof v.source === 'string' &&
    /^https:\/\//.test(v.source) &&
    typeof v.checkedAt === 'string' &&
    Number.isFinite(Date.parse(v.checkedAt)) &&
    typeof v.validUntil === 'string' &&
    Date.parse(v.validUntil) > Date.parse(v.checkedAt);
  const intervals = (v: unknown): v is OpeningInterval[] => {
    if (!Array.isArray(v)) return false;
    const sorted: OpeningInterval[] = [];
    for (const i of v) {
      if (
        !isRecord(i) ||
        !Number.isInteger(i.start) ||
        Number(i.start) < 0 ||
        Number(i.start) > 1439 ||
        !Number.isInteger(i.end) ||
        Number(i.end) < 1 ||
        Number(i.end) > 1440 ||
        ![0, 1].includes(Number(i.endDayOffset)) ||
        Number(i.end) + Number(i.endDayOffset) * 1440 <= Number(i.start)
      )
        return false;
      sorted.push(i as unknown as OpeningInterval);
    }
    sorted.sort((a, b) => a.start - b.start);
    return sorted.every(
      (i, n) => !n || i.start >= sorted[n - 1]!.end + sorted[n - 1]!.endDayOffset * 1440,
    );
  };
  for (const p of value) {
    if (
      !isRecord(p) ||
      typeof p.id !== 'string' ||
      !/^[A-Za-z0-9_-]{1,64}$/.test(p.id) ||
      ids.has(p.id) ||
      typeof p.name !== 'string' ||
      !p.name.trim() ||
      p.name.length > 200 ||
      !['Đà Nẵng', 'Hội An'].includes(String(p.region)) ||
      !Array.isArray(p.tags) ||
      !p.tags.every((x) => typeof x === 'string' && x.length <= 100) ||
      !isRecord(p.provenance) ||
      typeof p.provenance.source !== 'string' ||
      !/^https:\/\//.test(p.provenance.source) ||
      typeof p.provenance.rights !== 'string' ||
      !p.provenance.rights.trim() ||
      p.provenance.rightsStatus !== 'approved' ||
      typeof p.provenance.reviewedBy !== 'string' ||
      !p.provenance.reviewedBy.trim()
    )
      throw new Error('POI_PROVENANCE_INVALID');
    ids.add(p.id);
    if (
      p.coordinates !== null &&
      (!isRecord(p.coordinates) ||
        typeof p.coordinates.lat !== 'number' ||
        typeof p.coordinates.lng !== 'number' ||
        !Number.isFinite(p.coordinates.lat) ||
        !Number.isFinite(p.coordinates.lng) ||
        Math.abs(p.coordinates.lat) > 90 ||
        Math.abs(p.coordinates.lng) > 180)
    )
      throw new Error('COORDINATES_INVALID');
    if (
      p.durationMinutes !== null &&
      (!Number.isSafeInteger(p.durationMinutes) || Number(p.durationMinutes) <= 0)
    )
      throw new Error('DURATION_INVALID');
    if (p.durationEvidence !== null && !evidence(p.durationEvidence))
      throw new Error('DURATION_EVIDENCE_INVALID');
    if (p.hours !== null) {
      const h = p.hours;
      if (
        !isRecord(h) ||
        h.timezone !== 'Asia/Ho_Chi_Minh' ||
        !evidence(h.evidence) ||
        !isRecord(h.weekly) ||
        !isRecord(h.exceptions) ||
        !Object.entries(h.weekly).every(([k, v]) => /^[1-7]$/.test(k) && intervals(v)) ||
        !Object.entries(h.exceptions).every(([k, v]) => isIsoDate(k) && intervals(v))
      )
        throw new Error('OPENING_INVALID');
    }
    if (!Array.isArray(p.costItems)) throw new Error('COST_INVALID');
    const costs = new Set<string>();
    for (const c of p.costItems) {
      if (
        !isRecord(c) ||
        typeof c.id !== 'string' ||
        !c.id ||
        costs.has(c.id) ||
        !evidence(c.evidence) ||
        !Number.isSafeInteger(c.lowVnd) ||
        !Number.isSafeInteger(c.highVnd) ||
        Number(c.lowVnd) < 0 ||
        Number(c.highVnd) < Number(c.lowVnd) ||
        !['person', 'group', 'item'].includes(String(c.basis)) ||
        (c.basis === 'group' &&
          (!Number.isSafeInteger(c.maxGroupSize) || Number(c.maxGroupSize) < 1)) ||
        (c.basis === 'item' && (!Number.isSafeInteger(c.quantity) || Number(c.quantity) < 1))
      )
        throw new Error('COST_INVALID');
      costs.add(c.id);
    }
    const coverage = p.costCoverage;
    if (
      !isRecord(coverage) ||
      typeof coverage.complete !== 'boolean' ||
      !evidence(coverage.evidence) ||
      !['included', 'excluded', 'unknown'].every(
        (k) =>
          Array.isArray(coverage[k]) &&
          (coverage[k] as unknown[]).every((x) => typeof x === 'string'),
      ) ||
      (coverage.complete && ((coverage.unknown as unknown[]).length > 0 || !p.costItems.length))
    )
      throw new Error('COVERAGE_INVALID');
  }
}
