import {tripCostContext,type TripCostPolicy} from './trip-cost-policy';
import {repairVisitTimes} from './planner-repair';
import {validatePlanner} from './planner-validation';
import {dayBalanceFeedback} from './planner-quality';
import {plannerContext,type PlannerMetadataMap} from './planner-context';
import type { AiGenerateRequest } from '../ai/provider/adapter';
import { samplePlan } from './sample-planner';
import { eligiblePlannerPois, preferenceTags } from './planner-shortlist';
import { HttpException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import {
  mapCandidateDaysToDomain,
  isViewableProposalValidation,
  validateItinerary,
  type Itinerary,
  type Target,
  type ValidationResult,
  type ProposalResponse,
} from '@ai-travel/domain';
import type { AiAdapter } from '../ai/provider/adapter';
import { type CatalogRepository, hash } from './catalog';
import { type CheckRequest, type ProposalRequest } from './dto';

export function apiError(status: number, code: string, retryable = false): never {
  const error = new HttpException({ error: { code, message: code, retryable } }, status);
  error.message = code;
  throw error;
}
export type { ProposalResponse } from '@ai-travel/domain';
const REQUEST_TTL_MS = 300_000;
interface Entry {
  payloadHash: string;
  expires: number;
  result: Promise<ProposalResponse>;
  running: boolean;
}
export class TravelService {
  private readonly requests = new Map<string, Entry>();
  private active = 0;
  constructor(
    private readonly repository: CatalogRepository,
    private readonly adapter: AiAdapter | null,
    private readonly now: () => number = Date.now,
    private readonly recovery: {
      maxRetries?: 0 | 1; sampleFallback?: boolean;
      providerChain?: boolean; secondary?: AiAdapter | null; attemptsPerProvider?: 1 | 2; contextMetadata?:PlannerMetadataMap; costPolicy?:TripCostPolicy;
    } = {},
  ) {}
  async catalog(version?: string) {
    let release;
    try {
      release = await this.repository.getRelease(version);
    } catch {
      apiError(503, 'CATALOG_UNAVAILABLE', true);
    }
    if (!release)
      apiError(
        version ? 409 : 503,
        version ? 'DATASET_VERSION_UNAVAILABLE' : 'DATASET_UNAVAILABLE',
      );
    return release;
  }
  async generate(request: ProposalRequest): Promise<ProposalResponse> {
    const today = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Ho_Chi_Minh',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(this.now());
    if (request.tripInput.startDate < today) apiError(422, 'DATE_IN_PAST');
    for (const [id, entry] of this.requests)
      if (!entry.running && entry.expires <= this.now()) this.requests.delete(id);
    const payloadHash = hash(request),
      previous = this.requests.get(request.requestId);
    if (previous) {
      if (previous.payloadHash !== payloadHash) apiError(409, 'IDEMPOTENCY_PAYLOAD_MISMATCH');
      if (previous.running) apiError(409, 'REQUEST_IN_PROGRESS', true);
      return previous.result;
    }
    if (!this.adapter && !this.recovery.providerChain) apiError(503, 'AI_DISABLED_OR_UNCONFIGURED');
    if (this.active >= 1) apiError(429, 'AI_BUSY', true);
    if (this.requests.size >= 100) apiError(429, 'REQUEST_CACHE_FULL', true);
    this.active++;
    const entry: Entry = {
      payloadHash,
      expires: this.now() + REQUEST_TTL_MS,
      running: true,
      result: Promise.resolve(null as never),
    };
    // Register before any asynchronous work; concurrent duplicate never starts a second call.
    this.requests.set(request.requestId, entry);
    entry.result = this.generateOnce(structuredClone(request)).finally(() => {
      entry.running = false;
      entry.expires = this.now() + REQUEST_TTL_MS;
      this.active--;
      // Evict even on idle servers. Never evict a newer use of the same key.
      const key = request.requestId;
      const cache = this.requests;
      const timer = setTimeout(() => {
        if (cache.get(key) === entry) cache.delete(key);
      }, REQUEST_TTL_MS);
      timer.unref();
    });
    return entry.result;
  }
  private async generateOnce(request: ProposalRequest, attempt = 0, sample = false, retryFeedback: string[] = []): Promise<ProposalResponse> {
    const release = await this.catalog(request.datasetVersion);
    const input = request.tripInput;
    const selected = eligiblePlannerPois(release.pois, input, this.now());
    if(!selected.length)return {requestId:request.requestId,outcome:"refusal",reason:"Không có địa điểm đủ điều kiện cho ngày đi đã chọn."};
    const attemptsPerProvider = this.recovery.attemptsPerProvider ?? 1;
    const stage = Math.floor(attempt / attemptsPerProvider);
    const providerAttempt = attempt % attemptsPerProvider;
    const provider = this.recovery.providerChain && stage > 0 ? this.recovery.secondary : this.adapter;
    const tags = preferenceTags(input.optionalPreferences ?? []);
    const preferred = new Set(selected.filter(p => p.tags.some(tag => tags.includes(tag))).map(p => p.id));
    const ordered = preferred.size
      ? [...selected].sort((a,b) => Number(preferred.has(b.id)) - Number(preferred.has(a.id)))
      : selected;
    const makeRequest=():AiGenerateRequest=>({
      retryFeedback,
      input: {
        additionalCostEstimate:tripCostContext(this.recovery.costPolicy,input,this.now()),
        startDate: input.startDate,
        region: input.region,
        tripDays: input.numberOfDays,
        travelerCount: input.travelerCount,
        budgetGroupTotalVnd: input.budget.groupTotalVnd,
        optionalPreferences: input.optionalPreferences,
        transport: input.transport,
        startAnchor: input.startAnchor,
      },
      preferredPoiIds: [...preferred],
      poiWhitelist: ordered.map(p=>plannerContext(p,this.recovery.contextMetadata?.get(p.id),input)),
    });
    console.info('[PlannerSelection]',{catalogCount:release.pois.length,candidateCount:selected.length});
    const sampleCandidate=sample?samplePlan(selected,input):null;
    const result=sample
      ? sampleCandidate?{kind:'CANDIDATE' as const,candidate:sampleCandidate}:{kind:'REFUSAL' as const,reason:'Chưa đủ dữ liệu để dựng lịch mẫu phù hợp. Thông tin chuyến đi được giữ lại.'}
      : !provider?{kind:'ADAPTER_FAILURE' as const,errorCode:'PROVIDER_FAILURE' as const,message:'PROVIDER_UNCONFIGURED'}:await provider.generate(makeRequest());

    if (result.kind === 'ADAPTER_FAILURE') {
      const transient = result.errorCode !== 'PROVIDER_FAILURE' || /HTTP (500|502|503|504)|timed out|network error|GROQ_TIMEOUT|GROQ_NETWORK_ERROR|OUTPUT_TRUNCATED|EMPTY_OUTPUT/.test(result.message);
      console.warn('[PlannerRecovery]', {provider:this.recovery.providerChain && stage>0?'groq':'gemini',attempt:providerAttempt+1,maxAttempts:attemptsPerProvider,category:result.errorCode,transient});
      if (this.recovery.providerChain) {
        if (transient && providerAttempt + 1 < attemptsPerProvider)
          return this.generateOnce(request, attempt + 1, false, [result.errorCode, result.message]);
        if (stage === 0) return this.generateOnce(request, attemptsPerProvider);
      }
      if (!this.recovery.providerChain && transient && attempt < (this.recovery.maxRetries ?? 0)) return this.generateOnce(request, attempt + 1, false, [result.errorCode, result.message]);
      if (this.recovery.sampleFallback) return this.generateOnce(request, attempt, true);
      if (['DAILY_REQUEST_LIMIT', 'DAILY_TOKEN_LIMIT', 'RATE_LIMIT'].includes(result.message))
        apiError(429, 'AI_QUOTA_LIMIT', false);
      if (['PROMPT_LIMIT','TOKEN_BUDGET_EXCEEDED'].includes(result.message)) apiError(422, 'AI_INPUT_LIMIT', false);
      apiError(503, 'AI_GENERATION_FAILED', true);
    }
    if (result.kind === 'REFUSAL') {
      console.warn('[PlannerDiagnostic]', { provider: sample ? 'algorithm' : stage > 0 ? 'groq' : 'gemini', attempt: providerAttempt + 1, outcome: 'refusal' });
      return { requestId: request.requestId, outcome: 'refusal', reason: result.reason };
    }
    const proposalId = (sample ? 'fallback-sample-' : this.recovery.providerChain && stage > 0 ? 'groq-' : '') + randomUUID();
    const poiById = new Map(release.pois.map((p) => [p.id, p]));
    const projectedDays = mapCandidateDaysToDomain(result.candidate, input, (a) => {
      const poi = poiById.get(a.poiId);
      return {
        id: randomUUID(),
        poiId: a.poiId,
        // IDs are model output; human-facing identity comes from the pinned catalog.
        // Foreign IDs remain blocked by independent validation below.
        name: poi?.name ?? a.name,
        start: a.start,
        end: a.end,
        duration: poi?.durationMinutes ?? null,
        travelEstimate: null,
        priceEstimate:
          poi && poi.costItems.length > 0 && poi.costItems.every((c) => c.basis === 'person')
            ? poi.costItems.reduce((n, c) => n + c.highVnd * input.travelerCount, 0)
            : null,
      };
    });
    if (!projectedDays.ok) {
      console.warn('[PlannerProjection]', { code: projectedDays.code });
    }
    let itinerary: Itinerary = {
      id: proposalId,
      inputSnapshot: input,
      days: projectedDays.ok ? projectedDays.days : projectedDays.fallbackDays,
    };
    const target: Target = {
      targetKind: 'initial-proposal',
      targetId: proposalId,
      revision: 1,
      datasetVersion: release.releaseId,
      snapshotHash: hash(itinerary),
    };
    let summary = validatePlanner(itinerary, release.pois, this.now(),this.recovery.contextMetadata,this.recovery.costPolicy);
    const outside=itinerary.days.flatMap(d=>d.activities).filter(a=>!selected.some(p=>p.id===a.poiId));
    if(outside.length){summary.conflicts.push({code:'CANDIDATE_NOT_ELIGIBLE',severity:'hard',message:'POI không nằm trong context đủ điều kiện đã gửi AI.',activityIds:outside.map(a=>a.id)});summary.status='hard';}
    console.info('[PlannerValidation]',{provider:sample?'algorithm':stage>0?'groq':'gemini',attempt:providerAttempt+1,status:summary.status});
    if(!sample&&summary.status==='hard'){
      const repaired=repairVisitTimes(itinerary,release.pois,summary,this.now());
      if(repaired){
        const checked=validatePlanner(repaired,release.pois,this.now(),this.recovery.contextMetadata,this.recovery.costPolicy);
        const accepted=isViewableProposalValidation(checked);
        console.info('[PlannerRepair]',{provider:stage>0?'groq':'gemini',attempt:providerAttempt+1,kind:'backend-time-repair',accepted,before:summary.status,after:checked.status});
        if(accepted){itinerary=repaired;summary=checked;target.snapshotHash=hash(itinerary);}
      }
    }
    if (!isViewableProposalValidation(summary)) {
      console.warn('[PlannerDiagnostic]', {
        provider: sample ? 'algorithm' : stage > 0 ? 'groq' : 'gemini',
        attempt: providerAttempt + 1, maxAttempts: attemptsPerProvider,
        outcome: 'blocked', validationStatus: summary.status,
        conflictCodes: [...new Set(summary.conflicts.map(c => c.code))],
        requiredChecks: summary.requiredChecks.map(c => ({ code: c.code, status: c.status })),
      });
      if (!sample && (summary.status === 'hard' || summary.status === 'unknown')) {
        const feedback=[...summary.conflicts.filter(c=>c.severity==='hard'),...summary.requiredChecks].slice(0,4).map(c=>{
            const affected=itinerary.days.flatMap(day=>day.activities.filter(a=>c.activityIds.includes(a.id)).slice(0,2).map(a=>`${a.poiId} day${day.dayIndex} ${a.start}-${a.end}`));
            const windows=itinerary.days.flatMap(day=>day.activities.filter(a=>c.activityIds.includes(a.id)).slice(0,2).map(a=>{const p=release.pois.find(p=>p.id===a.poiId);const context=p?plannerContext(p,undefined,input):null;return `${a.poiId} ${day.date} allowed=${JSON.stringify(context?.visitWindows?.[day.date]??[])} min=${p?.durationMinutes??'unknown'}min`;}));
            return c.code+': '+affected.join(', ')+'; '+windows.join('; ');
          });
        console.warn('[PlannerRecovery]',{provider:stage>0?'groq':'gemini',attempt:providerAttempt+1,category:'VALIDATION_FAILED',issueCount:feedback.length});
        if (this.recovery.providerChain) {
          if (providerAttempt + 1 < attemptsPerProvider) return this.generateOnce(request, attempt + 1, false, feedback);
          if (stage === 0) return this.generateOnce(request, attemptsPerProvider, false, feedback);
        }
        if (!this.recovery.providerChain && attempt < (this.recovery.maxRetries ?? 0)) return this.generateOnce(request, attempt + 1, false, feedback);
        if (this.recovery.sampleFallback) return this.generateOnce(request, attempt, true);
      }
      return {
        requestId: request.requestId,
        outcome: 'blocked',
        datasetVersion: release.releaseId,
        validation: summary,
      };
    }
    const qualityFeedback=!sample?dayBalanceFeedback(itinerary,release.pois):[];
    if(qualityFeedback.length){
      console.warn('[PlannerRecovery]',{provider:stage>0?'groq':'gemini',attempt:providerAttempt+1,category:'DAY_BALANCE_RETRY'});
      if(this.recovery.providerChain){
        if(providerAttempt+1<attemptsPerProvider)return this.generateOnce(request,attempt+1,false,qualityFeedback);
        if(stage===0)return this.generateOnce(request,attemptsPerProvider,false,qualityFeedback);
      }else if(attempt<(this.recovery.maxRetries??0))return this.generateOnce(request,attempt+1,false,qualityFeedback);
      if(this.recovery.sampleFallback)return this.generateOnce(request,attempt,true);
      // With recovery disabled, preserve the existing valid proposal contract.
    }
    const validation: ValidationResult = {
      ...target,
      checkId: randomUUID(),
      ...summary,
    };
    // Keep the first usable proposal if the optional improvement fails.
    if (!sample && !this.recovery.providerChain && attempt < (this.recovery.maxRetries ?? 0)
        && preferred.size && (summary.status === 'ready' || summary.status === 'soft-warning')) {
      const fit = (trip: Itinerary) => {
        const ids = new Set(trip.days.flatMap(day => day.activities.map(a => a.poiId)));
        return [...ids].filter(id => preferred.has(id)).length / Math.max(1, ids.size);
      };
      const before = fit(itinerary);
      if (before < 0.5) {
        console.info('[PlannerPersonalization]', {attempt:attempt+1,category:'PREFERENCE_RETRY'});
        const revised = await this.generateOnce(request, attempt+1, false, [
          'Too few matches. Replace unrelated stops with preferredPoiIds while preserving all required constraints.'
        ]).catch((e:unknown) => {
          if (e instanceof HttpException) return null;
          throw e;
        });
        if (revised?.outcome === 'proposal' && !revised.itinerary.id.startsWith('fallback-sample-')
            && (revised.validation.status === 'ready' || (summary.status === 'soft-warning' && revised.validation.status === 'soft-warning'))
            && revised.validation.datasetVersion === validation.datasetVersion
            && fit(revised.itinerary) > before) return revised;
      }
    }
    console.info('[PlannerDiagnostic]', {
      provider: sample ? 'algorithm' : stage > 0 ? 'groq' : 'gemini',
      attempt: providerAttempt + 1, outcome: 'proposal', validationStatus: validation.status,
    });
    return { requestId: request.requestId, outcome: 'proposal', itinerary, validation };
  }
  async check(request: CheckRequest): Promise<ValidationResult & { requestId: string }> {
    const snapshot = structuredClone(request.itinerary);
    if (
      (request.targetKind === 'draft' && request.baseItineraryId !== snapshot.id) ||
      (request.targetKind === 'initial-proposal' && request.targetId !== snapshot.id)
    )
      apiError(409, 'TARGET_ID_MISMATCH');
    if (hash(snapshot) !== request.snapshotHash) apiError(409, 'SNAPSHOT_HASH_MISMATCH');
    const release = await this.catalog(request.datasetVersion);
    const { requestId: _requestId, itinerary: _itinerary, ...target } = request;
    return {
      ...target,
      requestId: request.requestId,
      checkId: randomUUID(),
      ...validatePlanner(snapshot, release.pois, this.now(),this.recovery.contextMetadata,this.recovery.costPolicy),
    };
  }
}
