import { spawn } from 'node:child_process';
import { mkdirSync, writeFileSync, createWriteStream } from 'node:fs';
import path from 'node:path';

// Invoke a tool directly, preserving separate raw streams and its exit code.
// Usage: node command-log.mjs <evidence-dir> <name> <cwd> <exe> [...args]
const [directory, name, cwd, executable, ...args] = process.argv.slice(2);
if (!directory || !/^[a-z0-9-]+$/.test(name || '') || !cwd || !executable) {
  throw new Error('Expected evidence directory, unique log name, cwd and executable');
}
mkdirSync(directory, { recursive: true });
const prefix = path.join(directory, name);
const startedAt = new Date().toISOString();
const output = createWriteStream(`${prefix}.stdout.log`, { flags: 'wx' });
const errors = createWriteStream(`${prefix}.stderr.log`, { flags: 'wx' });
const child = spawn(executable, args, { cwd, env: process.env, shell: false, windowsHide: true });
child.stdout.pipe(output);
child.stderr.pipe(errors);
let spawnError = null;
child.on('error', error => { spawnError = error.message; });
child.on('close', (code, signal) => {
  const result = { startedAt, finishedAt: new Date().toISOString(), cwd: path.resolve(cwd), executable,
    args, exitCode: code, signal, spawnError,
    stdout: `${name}.stdout.log`, stderr: `${name}.stderr.log` };
  writeFileSync(`${prefix}.command.json`, `${JSON.stringify(result, null, 2)}\n`, { flag: 'wx' });
  console.log(JSON.stringify({ name, exitCode: code, signal, spawnError }));
  process.exitCode = code ?? 1;
});
