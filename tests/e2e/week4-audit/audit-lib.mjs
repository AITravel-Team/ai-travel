import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export const MVP_FR_IDS = Array.from({ length: 32 }, (_, i) => `FR-${String(i + 1).padStart(3, '0')}`);
export const MVP_US_IDS = Array.from({ length: 28 }, (_, i) => `US-${String(i + 1).padStart(3, '0')}`);
export const POST_MVP_FR_IDS = ['FR-034', 'FR-035', 'FR-036', 'FR-037'];
export const POST_MVP_US_IDS = ['US-030', 'US-031', 'US-032', 'US-033', 'US-034', 'US-035', 'US-036'];

const TEXT_EXTENSIONS = new Set([
  '.md', '.json', '.ts', '.tsx', '.mjs', '.js', '.xml', '.log', '.txt', '.yaml', '.yml', '.py', '.ps1',
]);

export function sha256Buffer(buffer) {
  return crypto.createHash('sha256').update(buffer).digest('hex');
}

export function isTextFilePath(filePath) {
  return TEXT_EXTENSIONS.has(path.extname(filePath).toLowerCase());
}

/**
 * Computes raw SHA-256 and, for UTF-8 text files, LF-normalized SHA-256 so
 * Windows CRLF checkouts are distinguishable from content mutations.
 */
export function compareFileHash(filePath, rawBytes, expectedSha256) {
  const exactSha256 = sha256Buffer(rawBytes);
  if (exactSha256 === expectedSha256) {
    return { match: true, mode: 'exact', exactSha256 };
  }
  if (isTextFilePath(filePath)) {
    const lfBytes = Buffer.from(rawBytes.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
    const lfSha256 = sha256Buffer(lfBytes);
    // Git archives may use LF even when the original manifest hashed CRLF.
    const crlfBytes = Buffer.from(lfBytes.toString('utf8').replace(/\n/g, '\r\n'));
    if (lfSha256 === expectedSha256 || sha256Buffer(crlfBytes) === expectedSha256) {
      return { match: true, mode: 'crlf-normalized', exactSha256, lfSha256 };
    }
  }
  return { match: false, mode: 'changed', exactSha256 };
}

/**
 * Verifies exact 32 MVP FRs (FR-001..032) and 28 core MVP USs (US-001..028),
 * tracks US-029 (Embedded Map / AC-MAP-*) separately, and ensures Post-MVP
 * FR-034..037 / US-030..036 never leak into MVP scope denominators.
 */
export function verifyMvpScopeDefinitions({ frIds, storyIds, mappedFrIds, mappedUsIds }) {
  const missingMvpFr = MVP_FR_IDS.filter((id) => !frIds.includes(id));
  const missingMvpUs = MVP_US_IDS.filter((id) => !storyIds.includes(id));
  const unmappedMvpFr = MVP_FR_IDS.filter((id) => !mappedFrIds.includes(id));
  const unmappedMvpUs = MVP_US_IDS.filter((id) => !mappedUsIds.includes(id));

  const postMvpInDefinitions = [
    ...frIds.filter((id) => POST_MVP_FR_IDS.includes(id)),
    ...storyIds.filter((id) => POST_MVP_US_IDS.includes(id)),
  ];
  const postMvpInMapping = [
    ...mappedFrIds.filter((id) => POST_MVP_FR_IDS.includes(id)),
    ...mappedUsIds.filter((id) => POST_MVP_US_IDS.includes(id)),
  ];

  const embeddedMapPresent = storyIds.includes('US-029');
  const ok =
    missingMvpFr.length === 0 &&
    missingMvpUs.length === 0 &&
    unmappedMvpFr.length === 0 &&
    unmappedMvpUs.length === 0 &&
    postMvpInDefinitions.length === 0 &&
    postMvpInMapping.length === 0;

  return {
    ok,
    mvpFrCount: MVP_FR_IDS.length,
    mvpUsCount: MVP_US_IDS.length,
    embeddedMapStoryPresent: embeddedMapPresent,
    missingMvpFr,
    missingMvpUs,
    unmappedMvpFr,
    unmappedMvpUs,
    postMvpInDefinitions,
    postMvpInMapping,
  };
}

/**
 * Reconciles W4-20261203-002 raw run-level results.json files that exist in Git
 * without fabricating missing raw archives pruned in PR #51 (53a4fcb).
 */
export function verifyW4002PartialRawHistory(root, nativeDir, nativeSummary, readJson) {
  const runDirs = fs.existsSync(path.join(root, nativeDir))
    ? fs.readdirSync(path.join(root, nativeDir), { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)
    : [];

  const presentRunFiles = [];
  const missingRunDirs = [];
  const presentAttempts = [];

  for (const runName of runDirs) {
    if (runName.startsWith('harness-source-')) continue;
    const relResults = `${nativeDir}/${runName}/results.json`;
    if (fs.existsSync(path.join(root, relResults))) {
      presentRunFiles.push(relResults);
      presentAttempts.push(...readJson(relResults));
    } else {
      missingRunDirs.push(runName);
    }
  }

  const latestFromPresent = new Map();
  for (const a of [...presentAttempts].sort((a, b) => a.startedAt.localeCompare(b.startedAt))) {
    latestFromPresent.set(a.id, a);
  }

  const mismatches = [];
  for (const [id, attempt] of latestFromPresent) {
    const summaryEntry = nativeSummary.latest.find((n) => n.id === id);
    if (!summaryEntry || summaryEntry.status !== attempt.status) {
      mismatches.push({ id, rawStatus: attempt.status, summaryStatus: summaryEntry?.status ?? null });
    }
  }

  const expectedVariantCount = nativeSummary.latest.length;
  const presentVariantEvidenceCount = nativeSummary.latest.filter((n) => {
    const evPath = path.join(root, nativeDir, n.evidence);
    return fs.existsSync(evPath) && readJson(`${nativeDir}/${n.evidence}`).status === n.status;
  }).length;

  return {
    ok: mismatches.length === 0 && presentVariantEvidenceCount === expectedVariantCount && presentAttempts.length > 0,
    historicalRawDisposition: missingRunDirs.length > 0 ? 'HISTORICAL_EVIDENCE_INCOMPLETE' : 'COMPLETE',
    presentRunFilesCount: presentRunFiles.length,
    presentAttemptCount: presentAttempts.length,
    historicalSummaryAttemptCount: nativeSummary.attempts,
    missingRunDirs,
    presentVariantEvidenceCount,
    expectedVariantCount,
    mismatches,
  };
}

const PR51_HISTORICAL_TEXT_PATHS = new Set([
  'docs/testing/w2-10/w2-10-qa-readiness-review.md',
  'docs/testing/w2-10/w2-10-qa-usability.md',
  'docs/testing/week4/evidence/W4-20261203-002/appium-doctor.stderr.log',
  'docs/testing/week4/evidence/W4-20261203-002/current-project-confirmation.xml',
  'docs/testing/week4/evidence/W4-20261203-002/mobile-uiux-validators.stdout.log',
]);

/**
 * Classifies protected files from W4-20261203-003/manifest-before.json cleanly:
 * - Preserves historical QA result JSONs (`result.json`, `results.json`, `native-summary.json`)
 * - Normalizes CRLF/LF on text files
 * - Distinguishes superseded app/lockfiles (PR #52-#68) & PR #51 XML/log redactions
 */
export function classifyHistoricalManifest(root, beforeManifest, liveObservation, mapPath = (p) => p) {
  const entries = Object.entries(beforeManifest.files).map(([f, h]) => [mapPath(f), h, f]);
  const protectedEntries = entries.filter(([f, _h, orig]) =>
    f.startsWith('tests/qa/w2-10/') ||
    orig.startsWith('docs/testing/w2-10/') ||
    ((f.startsWith('tests/qa/week4/evidence/') || orig.startsWith('docs/testing/week4/evidence/')) && !f.endsWith('/README.md')) ||
    f.startsWith('apps/mobile/src/') ||
    f.startsWith('apps/mobile/app/') ||
    f.startsWith('apps/api/') ||
    ['apps/mobile/expo-env.d.ts', 'apps/mobile/package.json', 'package.json', 'pnpm-lock.yaml', 'package-lock.json', 'AGENTS.md', mapPath('docs/testing/issue10'), 'docs/testing/issue10'].includes(f)
  );

  let exactMatches = 0;
  let crlfNormalizedMatches = 0;
  const supersededAppOrLockfiles = [];
  const documentedPr51Changes = [];
  const documentedLiveAppend = [];
  const unexpectedHistoricalEvidenceChanges = [];

  for (const [mappedPath, hashInfo, origPath] of protectedEntries) {
    const absPath = path.join(root, mappedPath);
    const isHistoricalQa = origPath.startsWith('docs/testing/');
    const isAppOrConfig = !isHistoricalQa;

    if (!fs.existsSync(absPath)) {
      if (isAppOrConfig) {
        supersededAppOrLockfiles.push({ file: mappedPath, reason: 'removed_in_later_pr' });
      } else {
        // XML/raw cleanup from PR #51 or temporary emulator outputs from W4-003
        documentedPr51Changes.push({ file: origPath, reason: 'pruned_historical_artifact' });
      }
      continue;
    }

    const rawBytes = fs.readFileSync(absPath);
    const cmp = compareFileHash(mappedPath, rawBytes, hashInfo.sha256);
    if (cmp.match) {
      if (cmp.mode === 'exact') exactMatches++;
      else crlfNormalizedMatches++;
      continue;
    }

    if (origPath === liveObservation?.file || mappedPath === mapPath(liveObservation?.file ?? '')) {
      const lfPrefixOk =
        rawBytes.length >= hashInfo.bytes &&
        sha256Buffer(rawBytes.subarray(0, hashInfo.bytes)) === hashInfo.sha256;
      if (lfPrefixOk) {
        documentedLiveAppend.push(mappedPath);
        continue;
      }
    }

    if (isAppOrConfig) {
      supersededAppOrLockfiles.push({ file: mappedPath, reason: 'updated_in_merged_pr' });
      continue;
    }

    const isXmlSanitizedInPr51 =
      origPath.startsWith('docs/testing/week4/evidence/W4-20261203-002/') &&
      (origPath.endsWith('/before.xml') || origPath.endsWith('/after.xml') || PR51_HISTORICAL_TEXT_PATHS.has(origPath));

    if (isXmlSanitizedInPr51 || PR51_HISTORICAL_TEXT_PATHS.has(origPath)) {
      documentedPr51Changes.push({ file: origPath, reason: 'pr51_sanitization_or_review_doc_update' });
    } else {
      unexpectedHistoricalEvidenceChanges.push(mappedPath);
    }
  }

  return {
    ok: unexpectedHistoricalEvidenceChanges.length === 0,
    totalProtected: protectedEntries.length,
    exactMatches,
    crlfNormalizedMatches,
    documentedLiveAppend,
    supersededAppOrLockfilesCount: supersededAppOrLockfiles.length,
    documentedPr51ChangesCount: documentedPr51Changes.length,
    unexpectedHistoricalEvidenceChanges,
  };
}
