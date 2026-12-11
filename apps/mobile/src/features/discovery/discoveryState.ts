import type { DiscoveryPoi } from './discoveryContent';
// Feature-local presentation state, NOT a Catalog API/shared lifecycle contract.
export type DiscoveryCatalogState =
  { status: 'loading' } | { status: 'error' } | { status: 'ready'; catalog: readonly DiscoveryPoi[] };
export interface DiscoveryCallbacks {
  onOpenDestination: (id: string) => void;
  onOpenPlanner: () => void;
}
