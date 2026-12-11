import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { validateDataset, type CatalogRepository, type DatasetRelease } from './catalog';

/** Explicit local release, pinned once at startup; never a silent database fallback. */
export class FileCatalogRepository implements CatalogRepository {
  private readonly release: DatasetRelease;
  constructor(path: string) {
    const value: unknown = JSON.parse(readFileSync(resolve(path), 'utf8'));
    validateDataset(value);
    this.release = value;
  }
  async getRelease(version?: string): Promise<DatasetRelease | null> {
    return version && version !== this.release.releaseId ? null : structuredClone(this.release);
  }
}
