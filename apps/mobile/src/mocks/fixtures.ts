import type { Itinerary, Poi, TripInput } from '../contracts/types';
// Synthetic prototype data; not evidence of opening hours, actual prices or feasibility.
export const pois: Poi[] = [
  {
    id: 'my-khe',
    name: 'Bãi biển Mỹ Khê',
    region: 'Đà Nẵng',
    tags: ['biển'],
    coordinates: null,
    openingHours: null,
    visitDuration: 60,
    estimatedPrice: 0,
    evidence: { status: 'mock' },
  },
  {
    id: 'hoi-an',
    name: 'Phố cổ Hội An',
    region: 'Hội An',
    tags: ['văn hóa'],
    coordinates: null,
    openingHours: null,
    visitDuration: 90,
    estimatedPrice: 80000,
    evidence: { status: 'mock' },
  },
  {
    id: 'cau-rong',
    name: 'Cầu Rồng',
    region: 'Đà Nẵng',
    tags: ['tham quan'],
    coordinates: null,
    openingHours: null,
    visitDuration: 60,
    estimatedPrice: 0,
    evidence: { status: 'mock' },
  },
];
export function createMockItinerary(input: TripInput, id: string): Itinerary {
  const snapshot = JSON.parse(JSON.stringify(input)) as TripInput;
  return {
    id,
    inputSnapshot: snapshot,
    days: Array.from({ length: input.numberOfDays }, (_, i) => {
      const date = new Date(`${input.startDate}T00:00:00Z`);
      date.setUTCDate(date.getUTCDate() + i);
      const poi = pois[i % pois.length]!;
      return {
        dayIndex: i + 1,
        date: date.toISOString().slice(0, 10),
        activities: [
          {
            id: `${id}-d${i + 1}-a1`,
            name: `Khám phá ${poi.name}`,
            poiId: poi.id,
            start: '09:00',
            end: '10:30',
            duration: 90,
            travelEstimate: 15,
            priceEstimate: poi.estimatedPrice,
          },
          {
            id: `${id}-d${i + 1}-a2`,
            name: 'Ăn trưa địa phương',
            poiId: poi.id,
            start: '11:30',
            end: '12:30',
            duration: 60,
            travelEstimate: 15,
            priceEstimate: 80000,
          },
        ],
      };
    }),
  };
}
