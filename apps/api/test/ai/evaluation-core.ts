export type ExpectedOutcome = 'CANDIDATE' | 'REFUSAL';
export type ActualOutcome = ExpectedOutcome | 'ADAPTER_FAILURE';
export interface EvaluationOptions {
  dryRun: boolean;
  limit?: number;
  attemptsOverride?: number;
  output?: string;
}
export function parseCliArgs(argv: string[], apiKey = ''): EvaluationOptions {
  const live = argv.includes('--live');
  if (live && argv.includes('--dry-run'))
    throw new Error('Use either --live or --dry-run, not both.');
  if (live && !apiKey.trim()) throw new Error('--live requires GEMINI_API_KEY.');
  const allowed = new Set(['--live', '--dry-run', '--limit', '--attempts', '--output']);
  const values: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (!allowed.has(arg)) throw new Error('Unknown evaluation argument.');
    if (['--limit', '--attempts', '--output'].includes(arg)) {
      const value = argv[++i];
      if (!value || value.startsWith('--')) throw new Error('Missing evaluation option value.');
      values[arg] = value;
    }
  }
  const positive = (flag: string) => {
    const raw = values[flag];
    if (raw === undefined) return undefined;
    const n = Number(raw);
    if (!Number.isSafeInteger(n) || n <= 0)
      throw new Error(flag + ' must be a positive safe integer.');
    return n;
  };
  return {
    dryRun: !live,
    limit: positive('--limit'),
    attemptsOverride: positive('--attempts'),
    output: values['--output'],
  };
}
export function scoreOutcome(expected: ExpectedOutcome, actual: ActualOutcome) {
  return { parseSuccess: actual !== 'ADAPTER_FAILURE', expectedMatch: expected === actual };
}
// Network work is unreachable without an explicit live option and a key checked by parseCliArgs.
export async function runIfLive<T>(
  options: EvaluationOptions,
  action: () => Promise<T>,
): Promise<T | undefined> {
  return options.dryRun ? undefined : action();
}
