import { readFile, readdir } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { rescorePilotRecords } from '../src/travel/pilot-evaluation';

async function main() {
  const [lockFile, runDir] = process.argv.slice(2);
  if (!lockFile || !runDir) {
    throw new Error('Usage: pilot:rescore <lock.json> <run-dir>');
  }
  const lock = JSON.parse(await readFile(resolve(lockFile), 'utf8'));
  const resolvedDir = resolve(runDir);
  const files = (await readdir(resolvedDir)).filter((f) => /^EV-.*\.json$/.test(f)).sort();
  const rows = await Promise.all(
    files.map(async (f) => JSON.parse(await readFile(join(resolvedDir, f), 'utf8'))),
  );
  const { lockHash, summary } = rescorePilotRecords(lock, rows);
  console.log(JSON.stringify({ ...summary, lockHash }, null, 2));
}

main().catch((e) => {
  console.error(e instanceof Error ? e.message : 'PILOT_RESCORE_FAILED');
  process.exitCode = 1;
});
