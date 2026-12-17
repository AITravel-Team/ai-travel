/** Public barrel; leaf modules import core directly to avoid Metro cycles. */
export * from './core';

export {
  strictKeys,
  inputValid,
  itineraryValid,
  proposalRequestValid,
  checkRequestValid,
  validationSummaryValid,
  validationResultValid,
  proposalResponseValid,
  isViewableProposalValidation,
} from './wire';

export { assertCatalogPois } from './catalog';

export * from './ai';

export {
  mapCandidateDaysToDomain,
  type CandidateDayProjectionErrorCode,
  type CandidateDayProjectionResult,
} from './candidate-mapping';

export {dayCostBreakdown,type DayCost} from './daily-cost';
