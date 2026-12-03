/**
 * Evaluation runner cho Issue #42 (12 cases x 3 attempts).
 *
 * Chế độ chạy:
 * - Dry run (mặc định khi thiếu GEMINI_API_KEY hoặc truyền `--dry-run`):
 *   Kiểm tra cấu trúc manifest và dựng prompt cho toàn bộ 12 cases, không gọi mạng.
 * - Live run (truyền `--live` khi đã đặt `GEMINI_API_KEY`):
 *   Gọi `GeminiProvider.generateWithTelemetry()` 12 x 3 = 36 lần, đo tỷ lệ parse thành công,
 *   phân bố 3 nhánh (CANDIDATE / REFUSAL / ADAPTER_FAILURE), latency và token usage.
 *
 * Cách chạy bằng Node.js native:
 *   node tests/ai-evaluation/run-eval.ts --dry-run
 *   GEMINI_API_KEY=... node tests/ai-evaluation/run-eval.ts --live
 */

import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildItineraryPrompt } from '../../apps/api/src/ai/prompts/itinerary.prompt.ts';
import type {
  AiGenerateRequest,
  ValidatedTripInput,
  WhitelistPoi,
} from '../../apps/api/src/ai/provider/adapter.ts';
import { GeminiProvider } from '../../apps/api/src/ai/provider/gemini.provider.ts';

interface EvalCase {
  id: string;
  title: string;
  category: string;
  expectedOutcome: 'CANDIDATE' | 'REFUSAL';
  input: ValidatedTripInput;
  poiWhitelistOverride?: WhitelistPoi[];
}

interface EvalManifest {
  version: string;
  status: string;
  attemptsPerCase: number;
  defaultPoiWhitelist: WhitelistPoi[];
  cases: EvalCase[];
}

function parseCliArgs(argv: string[]) {
  const dryRun =
    argv.includes('--dry-run') ||
    (!argv.includes('--live') && !(process.env.GEMINI_API_KEY ?? '').trim());
  const limitIdx = argv.indexOf('--limit');
  const limit =
    limitIdx >= 0 && argv[limitIdx + 1] ? Number(argv[limitIdx + 1]) : undefined;
  const attemptsIdx = argv.indexOf('--attempts');
  const attemptsOverride =
    attemptsIdx >= 0 && argv[attemptsIdx + 1]
      ? Number(argv[attemptsIdx + 1])
      : undefined;

  return { dryRun, limit, attemptsOverride };
}

async function main() {
  const currentDir = dirname(fileURLToPath(import.meta.url));
  const manifestPath = resolve(currentDir, 'manifest.json');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as EvalManifest;

  const { dryRun, limit, attemptsOverride } = parseCliArgs(process.argv.slice(2));
  const cases =
    limit && Number.isInteger(limit) && limit > 0
      ? manifest.cases.slice(0, limit)
      : manifest.cases;
  const attemptsPerCase =
    attemptsOverride && Number.isInteger(attemptsOverride) && attemptsOverride > 0
      ? attemptsOverride
      : manifest.attemptsPerCase;

  console.log(
    `[ai-eval] manifest=${manifest.version} cases=${cases.length} attemptsPerCase=${attemptsPerCase} mode=${dryRun ? 'DRY_RUN' : 'LIVE'}`,
  );

  if (dryRun) {
    for (const evalCase of cases) {
      const request: AiGenerateRequest = {
        input: evalCase.input,
        poiWhitelist:
          evalCase.poiWhitelistOverride ?? manifest.defaultPoiWhitelist,
      };
      const built = buildItineraryPrompt(request);
      console.log(
        `  - ${evalCase.id} (${evalCase.input.tripDays}d, ${evalCase.category}, expected=${evalCase.expectedOutcome}) -> promptChars=${built.systemInstruction.length + built.userPrompt.length}`,
      );
    }
    console.log('[ai-eval] DRY_RUN complete. No network calls made.');
    return;
  }

  const provider = new GeminiProvider();
  let totalRuns = 0;
  let parseSuccessCount = 0;
  let candidateCount = 0;
  let refusalCount = 0;
  let failureCount = 0;
  let totalLatencyMs = 0;
  let totalTokens = 0;
  let tokenSamples = 0;

  for (const evalCase of cases) {
    const request: AiGenerateRequest = {
      input: evalCase.input,
      poiWhitelist:
        evalCase.poiWhitelistOverride ?? manifest.defaultPoiWhitelist,
    };

    for (let attempt = 1; attempt <= attemptsPerCase; attempt += 1) {
      totalRuns += 1;
      const telemetry = await provider.generateWithTelemetry(request);
      totalLatencyMs += telemetry.latencyMs;

      if (typeof telemetry.usage?.totalTokenCount === 'number') {
        totalTokens += telemetry.usage.totalTokenCount;
        tokenSamples += 1;
      }

      if (telemetry.result.kind === 'CANDIDATE') {
        candidateCount += 1;
        parseSuccessCount += 1;
      } else if (telemetry.result.kind === 'REFUSAL') {
        refusalCount += 1;
        parseSuccessCount += 1;
      } else {
        failureCount += 1;
      }

      console.log(
        `  - ${evalCase.id} #${attempt}: kind=${telemetry.result.kind} latencyMs=${telemetry.latencyMs} tokens=${telemetry.usage?.totalTokenCount ?? 'n/a'}`,
      );
    }
  }

  const parseRate = totalRuns > 0 ? ((parseSuccessCount / totalRuns) * 100).toFixed(1) : '0.0';
  const avgLatency = totalRuns > 0 ? Math.round(totalLatencyMs / totalRuns) : 0;
  const avgTokens = tokenSamples > 0 ? Math.round(totalTokens / tokenSamples) : 0;

  console.log('\n[ai-eval] SUMMARY');
  console.log(`  Total runs       : ${totalRuns}`);
  console.log(`  Parse/valid rate : ${parseSuccessCount}/${totalRuns} (${parseRate}%)`);
  console.log(`  Branches         : CANDIDATE=${candidateCount}, REFUSAL=${refusalCount}, ADAPTER_FAILURE=${failureCount}`);
  console.log(`  Avg latency      : ${avgLatency} ms`);
  console.log(`  Avg total tokens : ${avgTokens}`);
}

main().catch((err) => {
  console.error('[ai-eval] fatal error:', err);
  process.exitCode = 1;
});
