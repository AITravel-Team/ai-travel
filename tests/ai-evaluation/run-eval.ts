/**
 * Evaluation runner cho Issue #42 (12 cases x 3 attempts).
 *
 * Chế độ chạy:
 * - Dry run (mặc định kể cả khi có API key; hoặc truyền `--dry-run`):
 *   Kiểm tra cấu trúc manifest và dựng prompt cho toàn bộ 12 cases, không gọi mạng.
 * - Live run (truyền `--live` khi đã đặt `GEMINI_API_KEY`):
 *   Gọi `GeminiProvider.generateWithTelemetry()` 12 x 3 = 36 lần, đo tỷ lệ parse thành công,
 *   phân bố 3 nhánh (CANDIDATE / REFUSAL / ADAPTER_FAILURE), latency và token usage.
 *
 * Chạy bằng tsx của API (từ root):
 *   apps/api/node_modules/.bin/tsx tests/ai-evaluation/run-eval.ts --dry-run
 *   GEMINI_API_KEY=... apps/api/node_modules/.bin/tsx tests/ai-evaluation/run-eval.ts --live
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildItineraryPrompt } from '../../apps/api/src/ai/prompts/itinerary.prompt';
import type {
  AiGenerateRequest,
  ValidatedTripInput,
  WhitelistPoi,
} from '../../apps/api/src/ai/provider/adapter';
import { GeminiProvider } from '../../apps/api/src/ai/provider/gemini.provider';
import { parseCliArgs, scoreOutcome, runIfLive } from '../../apps/api/test/ai/evaluation-core';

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

async function main() {
  const currentDir = dirname(fileURLToPath(import.meta.url));
  const manifestPath = resolve(currentDir, 'manifest.json');
  const manifest = JSON.parse(readFileSync(manifestPath, 'utf8')) as EvalManifest;

  const options = parseCliArgs(process.argv.slice(2), process.env.GEMINI_API_KEY ?? '');
  const { dryRun, limit, attemptsOverride, output } = options;
  const cases =
    limit && Number.isInteger(limit) && limit > 0 ? manifest.cases.slice(0, limit) : manifest.cases;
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
        poiWhitelist: evalCase.poiWhitelistOverride ?? manifest.defaultPoiWhitelist,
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
  let expectedMatchCount = 0;
  const records: Array<Record<string, unknown>> = [];
  let candidateCount = 0;
  let refusalCount = 0;
  let failureCount = 0;
  let totalLatencyMs = 0;
  let totalTokens = 0;
  let tokenSamples = 0;

  for (const evalCase of cases) {
    const request: AiGenerateRequest = {
      input: evalCase.input,
      poiWhitelist: evalCase.poiWhitelistOverride ?? manifest.defaultPoiWhitelist,
    };

    for (let attempt = 1; attempt <= attemptsPerCase; attempt += 1) {
      totalRuns += 1;
      const telemetry = await runIfLive(options, () => provider.generateWithTelemetry(request));
      if (!telemetry) throw new Error('Live evaluation was not explicitly enabled.');
      const score = scoreOutcome(evalCase.expectedOutcome, telemetry.result.kind);
      if (score.expectedMatch) expectedMatchCount += 1;
      const record = {
        caseId: evalCase.id,
        attempt,
        expected: evalCase.expectedOutcome,
        actual: telemetry.result.kind,
        expectedMatch: score.expectedMatch,
        parseSuccess: score.parseSuccess,
        model: telemetry.model,
        latencyMs: telemetry.latencyMs,
        totalTokens: telemetry.usage?.totalTokenCount ?? null,
        errorCode: telemetry.result.kind === 'ADAPTER_FAILURE' ? telemetry.result.errorCode : null,
        independentValidation: 'NOT_RUN',
      };
      records.push(record);
      console.log('[ai-eval] RESULT ' + JSON.stringify(record));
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
  console.log(`  Parse/schema rate: ${parseSuccessCount}/${totalRuns} (${parseRate}%)`);
  console.log(
    `  Branches         : CANDIDATE=${candidateCount}, REFUSAL=${refusalCount}, ADAPTER_FAILURE=${failureCount}`,
  );
  console.log(`  Expected matches : ${expectedMatchCount}/${totalRuns}`);
  console.log('  Independent validation / feasibility / release gates: NOT RUN');
  if (output)
    writeFileSync(
      resolve(output),
      JSON.stringify(
        {
          manifestVersion: manifest.version,
          manifestStatus: manifest.status,
          recordedAt: new Date().toISOString(),
          mode: 'LIVE',
          totalRuns,
          parseSuccessCount,
          expectedMatchCount,
          datasetEvidence: 'SYNTHETIC_UNVERIFIED',
          independentValidation: 'NOT_RUN',
          records,
        },
        null,
        2,
      ) + '\n',
      { flag: 'wx' },
    );
  console.log(`  Avg latency      : ${avgLatency} ms`);
  console.log(`  Avg total tokens : ${avgTokens}`);
}

main().catch((err) => {
  console.error('[ai-eval] fatal error:', err);
  process.exitCode = 1;
});
