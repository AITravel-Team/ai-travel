import type { DiscoveryContent, DiscoveryPoi } from './discoveryContent';

export interface ResearchDiscoveryRecord {
  id: string;
  name: string;
  region: string;
  tags: readonly string[];
  source: string;
  aliases: readonly string[];
}
export function createResearchDiscoveryCatalog(
  records: readonly ResearchDiscoveryRecord[],
  content: readonly (DiscoveryContent & { id: string; name?: string })[],
): DiscoveryPoi[] {
  const ids = new Set(records.map(r => r.id));
  const contentIds = new Set(content.map(c => c.id));
  if (ids.size !== records.length || contentIds.size !== content.length || content.some(c => !ids.has(c.id)))
    throw new Error('DISCOVERY_CONTENT_ID_MISMATCH');
  return records.map(record => {
    const editorial = content.find(c => c.id === record.id);
    return {
      id: record.id, name: editorial?.name || record.name, region: record.region,
      tags: [...record.tags], coordinates: null, openingHours: null,
      visitDuration: null, estimatedPrice: null,
      evidence: { status: 'unknown', source: record.source },
      discoveryAliases: [...record.aliases],
      ...(editorial ? { discoveryContent: editorial } : {}),
    };
  });
}
