// PO-2026-12-04-01; shared wire guards live in domain, never app-to-app imports.
export {
  strictKeys,
  inputValid,
  itineraryValid,
  proposalRequestValid,
  checkRequestValid,
} from '@ai-travel/domain';
export type { ProposalRequest, CheckRequest } from '@ai-travel/domain';
