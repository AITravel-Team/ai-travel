import type {
  Itinerary,
  MockGeneration,
  TripInput,
} from '../../contracts/types';

export interface MockGenerationAttempt {
  requestId: string;
  input: TripInput;
  generation: MockGeneration;
}

function snapshotInput(input: TripInput): TripInput {
  return {
    ...input,
    budget: { ...input.budget },
    ...(input.optionalPreferences === undefined
      ? {}
      : { optionalPreferences: [...input.optionalPreferences] }),
  };
}

function isCurrentLoadingAttempt(
  attempt: MockGenerationAttempt,
  requestId: string,
): boolean {
  return attempt.requestId === requestId && attempt.generation.status === 'loading';
}

export function startMockGeneration(
  requestId: string,
  scenarioId: string,
  input: TripInput,
): MockGenerationAttempt {
  if (requestId.trim().length === 0) throw new Error('Generation request ID must not be empty');
  if (scenarioId.trim().length === 0) throw new Error('Generation scenario ID must not be empty');

  return {
    requestId,
    input: snapshotInput(input),
    generation: { scenarioId, status: 'loading' },
  };
}

export function succeedMockGeneration(
  attempt: MockGenerationAttempt,
  requestId: string,
  result: Itinerary,
): MockGenerationAttempt {
  if (!isCurrentLoadingAttempt(attempt, requestId)) return attempt;

  return {
    ...attempt,
    generation: {
      scenarioId: attempt.generation.scenarioId,
      status: 'success',
      result,
    },
  };
}

export function failMockGeneration(
  attempt: MockGenerationAttempt,
  requestId: string,
  error: string,
): MockGenerationAttempt {
  if (!isCurrentLoadingAttempt(attempt, requestId)) return attempt;
  if (error.trim().length === 0) throw new Error('Generation error message must not be empty');

  return {
    ...attempt,
    generation: {
      scenarioId: attempt.generation.scenarioId,
      status: 'error',
      error,
    },
  };
}

export function markMockGenerationUnknown(
  attempt: MockGenerationAttempt,
  requestId: string,
): MockGenerationAttempt {
  if (!isCurrentLoadingAttempt(attempt, requestId)) return attempt;

  return {
    ...attempt,
    generation: {
      scenarioId: attempt.generation.scenarioId,
      status: 'unknown',
    },
  };
}

export function retryMockGeneration(
  attempt: MockGenerationAttempt,
  requestId: string,
): MockGenerationAttempt {
  if (attempt.generation.status !== 'error') {
    throw new Error('Only a failed generation can be retried');
  }
  if (requestId.trim().length === 0 || requestId === attempt.requestId) {
    throw new Error('Retry must use a new, non-empty generation request ID');
  }

  return {
    requestId,
    input: snapshotInput(attempt.input),
    generation: {
      scenarioId: attempt.generation.scenarioId,
      status: 'loading',
    },
  };
}
