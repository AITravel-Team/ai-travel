import type { CatalogPoi, TripInput } from '@ai-travel/domain';
import { hash, type DatasetRelease } from '../../src/travel/catalog';
/** Synthetic only: never imported into application or seed. */
export function testRelease(): DatasetRelease {
  const evidence = {
    status: 'verified' as const,
    source: 'https://example.org/synthetic-test',
    checkedAt: '2026-12-01T00:00:00Z',
    validUntil: '2027-01-01T00:00:00Z',
  };
  const poi: CatalogPoi = {
    id: 'synthetic-01',
    name: 'Synthetic POI',
    region: 'Hội An',
    tags: [],
    coordinates: null,
    durationMinutes: 30,
    durationEvidence: evidence,
    hours: {
      timezone: 'Asia/Ho_Chi_Minh',
      weekly: Object.fromEntries(
        [1, 2, 3, 4, 5, 6, 7].map((d) => [d, [{ start: 480, end: 1080, endDayOffset: 0 }]]),
      ),
      exceptions: {},
      evidence,
    },
    costItems: [{ id: 'free', lowVnd: 0, highVnd: 0, basis: 'person', evidence }],
    costCoverage: {
      complete: true,
      included: ['synthetic-only'],
      excluded: [],
      unknown: [],
      evidence,
    },
    provenance: {
      source: evidence.source,
      rights: 'synthetic-test-only',
      rightsStatus: 'approved',
      reviewedBy: 'test',
    },
  };
  return { releaseId: 'test-release', manifestHash: hash([poi]), pois: [poi] };
}
export const input: TripInput = {
  region: 'Đà Nẵng – Hội An',
  startDate: '2026-12-10',
  numberOfDays: 1,
  travelerCount: 2,
  budget: { rawAmount: '500000', basis: 'group', currency: 'VND', groupTotalVnd: 500000 },
};
