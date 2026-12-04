export interface PendingCorrelatedRequest {
  requestId: string;
  draftId: string;
  draftRevision: number;
}

export interface CorrelatedResponse<T> {
  requestId: string;
  draftId: string;
  draftRevision: number;
  payload: T;
}

export function canApplyCorrelatedResponse<T>(
  pending: PendingCorrelatedRequest | null,
  response: CorrelatedResponse<T>,
  processedRequestIds: ReadonlySet<string>,
): boolean {
  if (!pending) return false;
  if (processedRequestIds.has(response.requestId)) return false;
  return (
    response.requestId === pending.requestId &&
    response.draftId === pending.draftId &&
    response.draftRevision === pending.draftRevision
  );
}

export function applyCorrelatedResponse<T>(
  pending: PendingCorrelatedRequest | null,
  response: CorrelatedResponse<T>,
  processedRequestIds: Set<string>,
  apply: (payload: T) => void,
): boolean {
  if (!canApplyCorrelatedResponse(pending, response, processedRequestIds)) return false;

  apply(response.payload);
  processedRequestIds.add(response.requestId);
  return true;
}
