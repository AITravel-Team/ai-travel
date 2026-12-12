import {pilotSnapshot} from './pilot-snapshot';
import { readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { preparePilot } from '../src/travel/pilot-lock';
async function main() {
  const [manifestFile, datasetFile, output] = process.argv.slice(2);
  if (!manifestFile || !datasetFile || !output || process.argv.length !== 5)
    throw new Error(
      'Usage: pilot:lock <reviewed-manifest.json> <reviewed-release.json> <new-lock.json>',
    );
  const lock = preparePilot(
    JSON.parse(await readFile(resolve(manifestFile), 'utf8')),
    JSON.parse(await readFile(resolve(datasetFile), 'utf8')),
    await pilotSnapshot(),
  );
  await writeFile(resolve(output), JSON.stringify(lock, null, 2) + '\n', { flag: 'wx' });
  console.log(
    'Locked 12×3 cases, dataset/source/prompt/model config. No calls made. Still requires actual evaluation evidence.',
  );
}
main().catch(() => {
  console.error(
    'PILOT_LOCK_BLOCKED: reviewed manifest, dataset, model/config and new output path required. No network calls.',
  );
  process.exitCode = 2;
});
