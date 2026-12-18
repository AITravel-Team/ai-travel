import { readFile } from 'node:fs/promises';
import { validateDataset } from '../src/travel/catalog';
import { databasePool, publishDataset } from '../src/travel/mysql-catalog';
import { assertImportDatabase } from '../src/travel/database-readiness';

async function main() {
  const file = process.argv[2];
  if (!file || file.startsWith('--')) throw new Error('DATASET_FILE_REQUIRED');
  const value: unknown = JSON.parse(await readFile(file, 'utf8'));
  validateDataset(value);
  if (!process.argv.includes('--publish')) {
    console.log(
      'Dataset shape/provenance/hash valid. This does not verify source facts or rights.',
    );
    return;
  }
  const pool = databasePool();
  try {
    await assertImportDatabase(pool);
    await publishDataset(pool, value);
    console.log('Published immutable dataset release.');
  } finally {
    await pool.end();
  }
}
main().catch(() => {
  console.error('Dataset validation/publish failed; no data overwritten.');
  process.exitCode = 1;
});
