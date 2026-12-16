import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { assembleDataset } from '../src/travel/catalog';

async function main() {
  const [input, releaseId, output] = process.argv.slice(2);
  if (!input || !releaseId || !output) throw new Error('DATASET_ARGUMENTS_REQUIRED');
  if (resolve(input) === resolve(output)) throw new Error('OUTPUT_MUST_BE_NEW');
  const pois: unknown = JSON.parse(await readFile(input, 'utf8'));
  const release = assembleDataset(releaseId, pois);
  await writeFile(output, JSON.stringify(release, null, 2) + '\n', { flag: 'wx' });
  console.log(JSON.stringify({ releaseId, records: release.pois.length, manifestHash: release.manifestHash }));
  console.log('Prepared only. No DB writes; source facts/rights require human review.');
}
main().catch(() => {
  console.error('DATASET_PREPARATION_BLOCKED: require reviewed CatalogPoi[] and a new output path. No DB changes.');
  process.exitCode = 1;
});
