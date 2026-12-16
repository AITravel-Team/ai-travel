import { createHash } from 'node:crypto';
import { isRecord, assertCatalogPois, canonicalJson, type CatalogPoi } from '@ai-travel/domain';

export { canonicalJson };
export function hash(value: unknown): string {
  return createHash('sha256').update(canonicalJson(value)).digest('hex');
}
export interface DatasetRelease {
  releaseId: string;
  manifestHash: string;
  pois: CatalogPoi[];
}
export interface CatalogRepository {
  getRelease(version?: string): Promise<DatasetRelease | null>;
}
/** Packages reviewed records only; does not grant rights or verify source facts. */
export function assembleDataset(releaseId: string, pois: unknown): DatasetRelease {
  assertCatalogPois(pois);
  // Use the identical byte ordering as validateDataset and the SQL importer.
  const ordered = structuredClone(pois).sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  const release = { releaseId, manifestHash: hash(ordered), pois: ordered };
  validateDataset(release);
  return release;
}
export function validateDataset(value: unknown): asserts value is DatasetRelease {
  if (
    !isRecord(value) ||
    typeof value.releaseId !== 'string' ||
    !/^[A-Za-z0-9_-]{1,64}$/.test(value.releaseId) ||
    !Array.isArray(value.pois) ||
    !value.pois.length ||
    value.pois.length > 500
  )
    throw new Error('DATASET_INVALID');
  assertCatalogPois(value.pois);
  const ordered = [...value.pois].sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  if (value.manifestHash !== hash(ordered)) throw new Error('MANIFEST_HASH_MISMATCH');
}
