import type { Poi } from '../../contracts/types';

/** Feature-local editorial content. Never a CatalogPoi or scheduling authority. */
export interface DiscoveryContent {
  category: string;
  summary: string;
  paragraphs: readonly string[];
  address: string | null;
  photo: { uri: string; author: string; license: string; licenseUrl: string; sourceUrl: string } | null;
  sources: readonly { title: string; url: string }[];
  notice?: string;
  facts?: readonly { label: string; value: string; note?: string }[];
}
export type DiscoveryPoi = Poi & { discoveryContent?: DiscoveryContent; discoveryAliases?: readonly string[] };
