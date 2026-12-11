import {loadTripCostPolicy} from './trip-cost-policy';
import {loadPlannerMetadata} from './planner-context';
/** Current runtime: two Gemini attempts for recoverable failures, then opt-in algorithm fallback. */
export function plannerRecovery(env:NodeJS.ProcessEnv=process.env){
 return {maxRetries:1 as const,sampleFallback:env.AI_SAMPLE_FALLBACK_ENABLED==='true',attemptsPerProvider:2 as const,contextMetadata:loadPlannerMetadata(env.CATALOG_RELEASE_FILE),costPolicy:loadTripCostPolicy(env.AI_TRIP_COST_POLICY_FILE)};
}
