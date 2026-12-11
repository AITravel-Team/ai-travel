import { isRecord, validTripInput, type TripInput, type ValidationStatus } from '@ai-travel/domain';
import { hash, validateDataset, type DatasetRelease } from './catalog';
export interface PilotCase {
  id: string;
  input: TripInput;
  expected: ValidationStatus | 'refusal';
}
export interface PilotManifest {
  version: string;
  attemptsPerCase: 3;
  datasetVersion: string;
  costPolicyVersion?: string;
  reviewedBy: string[];
  executionAuthorization?: {role: 'PO'; decision: 'RUN_36_WITHOUT_PENDING_REVIEWS'; recordedOn: string; evidenceText: string};
  heldOutCaseIds: string[];
  cases: PilotCase[];
}
export function preparePilot(
  manifest: unknown,
  dataset: unknown,
  context: {
    codeCommit: string;
    sourceHash: string;
    promptHash: string;
    model: string;
    outputTokenCap: number;
    runtimeHash?: string;
    costPolicyVersion?: string | null;
  },
) {
  validateDataset(dataset);
  if (
    !isRecord(manifest) ||
    manifest.attemptsPerCase !== 3 ||
    manifest.datasetVersion !== dataset.releaseId ||
    typeof manifest.version !== 'string' ||
    !Array.isArray(manifest.cases) ||
    manifest.cases.length !== 12 ||
    !Array.isArray(manifest.reviewedBy) ||
    (!['M08', 'M10'].every((id) => (manifest.reviewedBy as unknown[]).includes(id)) &&
      !(isRecord(manifest.executionAuthorization) && manifest.executionAuthorization.role === 'PO' &&
        manifest.executionAuthorization.decision === 'RUN_36_WITHOUT_PENDING_REVIEWS' &&
        typeof manifest.executionAuthorization.recordedOn === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(manifest.executionAuthorization.recordedOn) &&
        typeof manifest.executionAuthorization.evidenceText === 'string' && manifest.executionAuthorization.evidenceText.trim().length >= 20)) ||
    !Array.isArray(manifest.heldOutCaseIds) ||
    !manifest.heldOutCaseIds.length ||
    manifest.heldOutCaseIds.length >= 12
  )
    throw new Error('PILOT_REVIEW_OR_MANIFEST_INCOMPLETE');
  if (manifest.costPolicyVersion !== undefined &&
      (typeof manifest.costPolicyVersion !== 'string' || manifest.costPolicyVersion !== context.costPolicyVersion ||
       !context.runtimeHash || !/^[a-f0-9]{64}$/.test(context.runtimeHash)))
    throw new Error('PILOT_RUNTIME_SNAPSHOT_REQUIRED');
  const ids = new Set<string>();
  for (const c of manifest.cases) {
    if (
      !isRecord(c) ||
      typeof c.id !== 'string' ||
      !/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(c.id) ||
      ids.has(c.id) ||
      !validTripInput(c.input) ||
      !['ready', 'soft-warning', 'hard', 'unknown', 'error', 'refusal'].includes(String(c.expected))
    )
      throw new Error('PILOT_CASE_INVALID');
    ids.add(c.id);
  }
  if (
    new Set(manifest.heldOutCaseIds).size !== manifest.heldOutCaseIds.length ||
    !manifest.heldOutCaseIds.every((id) => typeof id === 'string' && ids.has(id))
  )
    throw new Error('HELD_OUT_INVALID');
  if (
    !/^[a-f0-9]{40}$/.test(context.codeCommit) ||
    !/^[a-f0-9]{64}$/.test(context.sourceHash) ||
    !/^[a-f0-9]{64}$/.test(context.promptHash) ||
    !context.model.trim() ||
    !Number.isSafeInteger(context.outputTokenCap) ||
    context.outputTokenCap < 1
  )
    throw new Error('PILOT_CONFIG_INCOMPLETE');
  const payload = {
    manifest: manifest as unknown as PilotManifest,
    dataset: dataset as DatasetRelease,
    context,
    totalAttempts: 36,
    state: 'LOCKED_NOT_EXECUTED' as const,
  };
  return structuredClone({ ...payload, lockHash: hash(payload) });
}
