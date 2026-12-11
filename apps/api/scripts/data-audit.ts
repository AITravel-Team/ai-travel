import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { isRecord } from '@ai-travel/domain';
import { hash } from '../src/travel/catalog';
async function main() {
  const file = resolve(process.cwd(), process.argv[2] ?? '../../data/poi/readiness.json');
  const v: unknown = JSON.parse(await readFile(file, 'utf8'));
  if (!isRecord(v) || !Array.isArray(v.records)) throw new Error('INVENTORY_INVALID');
  const ids = new Set<string>();
  let ready = 0;
  for (const row of v.records) {
    if (
      !isRecord(row) ||
      typeof row.researchId !== 'string' ||
      ids.has(row.researchId) ||
      !Array.isArray(row.missing) ||
      !row.missing.every((x) => typeof x === 'string')
    )
      throw new Error('INVENTORY_INVALID');
    ids.add(row.researchId);
    if (row.rightsStatus === 'approved' && row.proposedStableId && !row.missing.length) ready++;
    console.log(
      JSON.stringify({ id: row.researchId, missing: row.missing, rights: row.rightsStatus }),
    );
  }
  console.log(
    JSON.stringify({
      inventorySha256: hash(v),
      inventoryRecords: ids.size,
      reviewReady: ready,
      publishableRelease: false,
      coverage: v.coverage,
      next: 'M02: field/rights review; M03/M09: ID mapping; then dataset:validate reviewed release.',
    }),
  );
  // Valid inventory does not prove dataset readiness. Make the blocker machine-readable.
  process.exitCode = 2;
}
main().catch(() => {
  console.error('INVENTORY_INVALID');
  process.exitCode = 1;
});
