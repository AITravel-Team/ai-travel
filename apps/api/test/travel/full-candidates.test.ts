import { test } from 'node:test';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
import { FileCatalogRepository } from '../../src/travel/file-catalog';
import { eligiblePlannerPois } from '../../src/travel/planner-shortlist';
import { loadPlannerMetadata, plannerContext } from '../../src/travel/planner-context';
import { buildItineraryPrompt } from '../../src/ai/prompts/itinerary.prompt';
import { compactRequest, estimateInputTokens, withTokenBudget, type TokenPolicy } from '../../src/ai/provider/token-budget';
import { parseProviderResponse } from '../../src/ai/structured-output/response-schema';
import { GeminiProvider } from '../../src/ai/provider/gemini.provider';
import { input, testRelease } from './fixtures';
const path = resolve(__dirname, '../../../../data/poi/releases/catalog150-planner71/release.json');
const now = Date.parse('2026-12-08T00:00:00Z');
const policy: TokenPolicy = { provider: 'gemini', model: 'test', contextTokens: 100000, inputTokens: 50000, outputTokens: 2000, safetyTokens: 512, tokensPerMinute: 100000, dailyTokens: 200000, rpm: 4, dailyRequests: 10 };
test('full candidates do not depend on popularity, budget, seed or travel-day top K', async () => {
    const release = (await new FileCatalogRepository(path).getRelease())!;
    const first = eligiblePlannerPois(release.pois, input, now);
    const changed = eligiblePlannerPois(release.pois, { ...input, numberOfDays: 3, optionalPreferences: ['Biển'], budget: { ...input.budget, groupTotalVnd: 1000 } }, now);
    assert.deepEqual(first.map(p => p.id), changed.map(p => p.id));
    assert.ok(first.length > 60);
    const expanded = [...release.pois, { ...release.pois[0]!, id: 'additional-root' }];
    assert.equal(eligiblePlannerPois(expanded, input, now).length, first.length + 1);
    assert.equal(eligiblePlannerPois(release.pois, input, Date.parse('2027-02-01')).length, 0);
});
test('DTO uses ID-linked editorial only and never copies overwritten operational values or long stories', async () => {
    const release = (await new FileCatalogRepository(path).getRelease())!;
    const metadata = loadPlannerMetadata(path);
    const p = release.pois.find(p => p.id === 'catalog150-066')!;
    const before = JSON.stringify(p);
    const dto = plannerContext(p, metadata.get(p.id));
    assert.ok(dto.relations?.length);
    assert.equal(dto.durationMinutes, p.durationMinutes);
    assert.equal(dto.dataStatus?.duration, 'estimated');
    assert.equal(dto.dataStatus?.editorial, 'unknown');
    assert.equal(JSON.stringify(p), before);
    assert.ok(!JSON.stringify(dto).includes('images'));
    assert.ok(!JSON.stringify(dto).includes('descriptionParagraphs'));
    assert.equal(plannerContext(p).address, null);
    assert.equal(plannerContext(p).operatingStatus, 'unknown');
});
test('budget compaction preserves every candidate and operational fact, with schema/framing included', async () => {
    const release = (await new FileCatalogRepository(path).getRelease())!;
    const request = { input: { region: input.region, tripDays: 3, travelerCount: 2, budgetGroupTotalVnd: 3000000 }, poiWhitelist: eligiblePlannerPois(release.pois, input, now).map(p => plannerContext(p, loadPlannerMetadata(path).get(p.id))) };
    let calls = 0;
    const adapter = withTokenBudget({ countInputTokens: async (q) => ({ tokens: q.contextMode === 'compact' ? 500 : 5000, method: 'test' }), generate: async (q) => { calls++; assert.equal(q.contextMode, 'compact'); assert.equal(q.poiWhitelist.length, request.poiWhitelist.length); assert.deepEqual(q.poiWhitelist, request.poiWhitelist); return { kind: 'REFUSAL', reason: 'test' }; } }, { ...policy, inputTokens: 1000 }, () => now);
    assert.equal((await adapter.generate(request)).kind, 'REFUSAL');
    assert.equal(calls, 1);
    const blocked = withTokenBudget({ countInputTokens: async () => ({ tokens: 5000, method: 'test' }), generate: async () => { throw Error('must not call'); } }, { ...policy, inputTokens: 1000 }, () => now);
    assert.equal((await blocked.generate(request)).kind, 'ADAPTER_FAILURE');
    assert.ok(estimateInputTokens(request) > estimateInputTokens(compactRequest(request)));
    const text = buildItineraryPrompt(compactRequest(request)).userPrompt;
    assert.ok(!text.includes('descriptionParagraphs'));
    assert.ok(text.includes('durationMinutes'));
    assert.ok(text.includes('dataStatus'));
});
test('Gemini native token count includes system content and response schema; bad count fails closed', async () => {
    const request = { input: { region: input.region, tripDays: 1, travelerCount: 1, budgetGroupTotalVnd: 1000 }, poiWhitelist: [{ poiId: 'known', name: 'POI' }] };
    const provider = new GeminiProvider({ apiKey: 'synthetic', model: 'test', fetchFn: async (url, init) => { assert.ok(String(url).endsWith(':countTokens')); const payload = JSON.parse(String(init?.body)); assert.ok(payload.generateContentRequest.systemInstruction); assert.ok(payload.generateContentRequest.generationConfig.responseJsonSchema); return new Response(JSON.stringify({ totalTokens: 123 })); } });
    assert.deepEqual(await provider.countInputTokens(request), { tokens: 123, method: 'gemini_countTokens' });
    const unknown = new GeminiProvider({ apiKey: 'synthetic', fetchFn: async () => new Response('{}') });
    await assert.rejects(() => unknown.countInputTokens(request));
});
test('shared parser rejects an out-of-context ID even if it exists elsewhere in the release', () => {
    const request = { input: { region: input.region, tripDays: 1, travelerCount: 1, budgetGroupTotalVnd: 1000 }, poiWhitelist: [{ poiId: 'known', name: 'POI' }] };
    const result = parseProviderResponse(JSON.stringify({ days: [{ dayNumber: 1, activities: [{ poiId: 'not-in-context', name: 'POI', start: '09:00', end: '10:00' }] }], refusalReason: '' }), request);
    assert.equal(result.kind, 'ADAPTER_FAILURE');
});
test('token rate limits reserve output and do not leak from Gemini to Groq', async () => {
    const request = { input: { region: input.region, tripDays: 1, travelerCount: 1, budgetGroupTotalVnd: 1000 }, poiWhitelist: [] };
    let calls = 0;
    const provider = { countInputTokens: async () => ({ tokens: 3000, method: 'test' }), generate: async () => { calls++; return { kind: 'REFUSAL' as const, reason: 'test' }; } };
    const primary = withTokenBudget(provider, { ...policy, tokensPerMinute: 10000 }, () => now);
    const secondary = withTokenBudget(provider, { ...policy, provider: 'groq' }, () => now);
    assert.equal((await primary.generate(request)).kind, 'REFUSAL');
    assert.equal((await primary.generate(request)).kind, 'ADAPTER_FAILURE');
    assert.equal((await secondary.generate(request)).kind, 'REFUSAL');
    assert.equal(calls, 2);
});
test('server keeps parent-child admission unknown and rejects duplicate visits; routing estimates never become verified', async () => {
    const { validatePlanner } = await import('../../src/travel/planner-validation');
    const { canAccept } = await import('@ai-travel/domain');
    const release = testRelease();
    const parent = release.pois[0]!;
    parent.coordinates = { lat: 16, lng: 108 };
    const child = { ...structuredClone(parent), id: 'child', coordinates: { lat: 16.01, lng: 108.01 } };
    const itinerary = { id: 'proposal', inputSnapshot: input, days: [{ dayIndex: 1, date: input.startDate, activities: [{ id: 'a', poiId: parent.id, name: parent.name, start: '09:00', end: '10:00', duration: 30, travelEstimate: null, priceEstimate: 0 }, { id: 'b', poiId: child.id, name: child.name, start: '10:01', end: '11:00', duration: 30, travelEstimate: null, priceEstimate: 0 }] }] };
    const relation = { parentId: parent.id, childId: child.id, admission: 'CHECK_SELECTED_PRODUCT', status: 'unknown' };
    const metadata = new Map([[parent.id, { address: null, summary: null, constraints: [], relations: [relation] }]]);
    const summary = validatePlanner(itinerary, [parent, child], now, metadata);
    assert.equal(summary.status, 'unknown');
    assert.ok(summary.requiredChecks.some(c => c.code === 'PARENT_CHILD_ADMISSION_UNKNOWN'));
    assert.ok(summary.conflicts.some(c => c.code === 'TRAVEL_MODE_UNKNOWN'));
    const byCar = {...itinerary,inputSnapshot:{...input,transport:'Ô tô'}};
    assert.ok(validatePlanner(byCar,[parent,child],now).conflicts.some(c=>c.code==='TRAVEL_GAP_RISK'));
    for (const [start, risk] of [['10:09', true], ['10:10', false]] as const) {
        const exact = structuredClone(byCar);
        exact.days[0]!.activities[1]!.start = start;
        const nearby: typeof parent = { ...child, coordinates: parent.coordinates };
        assert.equal(validatePlanner(exact, [parent, nearby], now).conflicts.some(c => c.code === 'TRAVEL_GAP_RISK'), risk);
    }
    const {estimatedTransfer}=await import('../../src/travel/planner-validation');
    assert.equal(estimatedTransfer(parent.coordinates,parent.coordinates,'Ô tô'),10);
    assert.equal(estimatedTransfer(parent.coordinates,parent.coordinates,undefined),null);
    assert.equal(estimatedTransfer(parent.coordinates,parent.coordinates,'unknown'),null);
    const target = { targetKind: 'initial-proposal' as const, targetId: 'proposal', revision: 1, datasetVersion: 'test', snapshotHash: 'hash' };
    assert.equal(canAccept(target, { ...target, ...summary, checkId: 'check' }, { ...target, checkId: 'check' }), false);
    const duplicate = structuredClone(itinerary);
    duplicate.days[0]!.activities[1]!.poiId = parent.id;
    assert.equal(validatePlanner(duplicate, [parent, child], now).status, 'hard');
    child.coordinates = null as any;
    assert.ok(validatePlanner(itinerary, [parent, child], now).requiredChecks.some(c => c.code === 'TRAVEL_COORDINATES_UNKNOWN'));
});
test('bounded backend repair only shifts times, revalidates and binds the repaired snapshot hash', async () => {
    const { TravelService } = await import('../../src/travel/travel.service');
    const { hash } = await import('../../src/travel/catalog');
    const release = testRelease();
    const before = JSON.stringify(release);
    let calls = 0;
    const service = new TravelService({ getRelease: async () => structuredClone(release) }, { generate: async () => { calls++; return { kind: 'CANDIDATE', candidate: { days: [{ dayNumber: 1, activities: [{ poiId: 'synthetic-01', name: 'POI', start: '17:45', end: '18:45' }] }] } }; } }, () => now);
    const result = await service.generate({ requestId: 'repair', datasetVersion: release.releaseId, tripInput: input });
    assert.equal(result.outcome, 'proposal');
    if (result.outcome !== 'proposal')
        return;
    assert.equal(result.validation.status, 'ready');
    assert.equal(result.validation.snapshotHash, hash(result.itinerary));
    assert.equal(calls, 1);
    assert.deepEqual(result.itinerary.days.flatMap(d => d.activities.map(a => a.poiId)), ['synthetic-01']);
    assert.equal(JSON.stringify(release), before);
    assert.ok(result.itinerary.days[0]!.activities[0]!.end! <= '18:00');
});
test('repair cannot bypass unknowns, foreign identities, duplicate POIs or parent admission uncertainty', async () => {
    const { repairVisitTimes } = await import('../../src/travel/planner-repair');
    const { validatePlanner } = await import('../../src/travel/planner-validation');
    const release = testRelease();
    const itinerary = { id: 'test', inputSnapshot: input, days: [{ dayIndex: 1, date: input.startDate, activities: [{ id: 'a', poiId: 'foreign', name: 'POI', start: '19:00', end: '20:00', duration: 30, travelEstimate: null, priceEstimate: null }] }] };
    assert.equal(repairVisitTimes(itinerary, release.pois, validatePlanner(itinerary, release.pois, now), now), null);
    itinerary.days[0]!.activities[0]!.poiId = 'synthetic-01';
    release.pois[0]!.hours = null;
    assert.equal(repairVisitTimes(itinerary, release.pois, validatePlanner(itinerary, release.pois, now), now), null);
});

test('compact transport reconstructs all operational fields without losing candidate identities',async()=>{
 const release=(await new FileCatalogRepository(path).getRelease())!;
 const request={input:{region:input.region,tripDays:3,travelerCount:2,budgetGroupTotalVnd:3000000},poiWhitelist:eligiblePlannerPois(release.pois,input,now).map(p=>plannerContext(p,loadPlannerMetadata(path).get(p.id),input))};
 const text=buildItineraryPrompt(compactRequest(request)).userPrompt;
 const data=JSON.parse(text.split('<poi_whitelist_data>')[1]!.split('</poi_whitelist_data>')[0]!);
 const decoded=data.rows.map((row:any[])=>Object.fromEntries(data.fields.map((field:string,index:number)=>{const value=row[index];return [field,value&&typeof value==='object'&&'ref' in value?data.definitions[value.ref]:value];})));
 assert.deepEqual(decoded.map((p:any)=>p.poiId),request.poiWhitelist.map(p=>p.poiId));
 for(let i=0;i<decoded.length;i++)for(const key of ['durationMinutes','costs','dataStatus','constraints','relations','visitWindows','coordinates'] as const)assert.deepEqual(decoded[i][key],request.poiWhitelist[i]![key]);
});
test('legacy character bounds no longer limit a valid token-budgeted provider request',async()=>{
 const {configuredAdapter}=await import('../../src/travel/configured-adapter');
 const env={AI_ENABLED:'true',AI_ACCOUNT_VERIFIED:'true',AI_FREE_TIER_CONFIRMED:'true',AI_PROVIDER:'gemini',AI_MODEL:'test-model',AI_API_KEY:'synthetic',AI_OUTPUT_TOKEN_CAP:'100',AI_REQUESTS_PER_MINUTE:'2',AI_DAILY_REQUEST_LIMIT:'5',AI_MODEL_CONTEXT_TOKENS:'65536',AI_MAX_INPUT_CHARS:'1'};
 const adapter=configuredAdapter(env,{provider:{generate:async()=>({kind:'REFUSAL',reason:'synthetic'})}})!;
 assert.ok(adapter);assert.equal((await adapter.generate({input:{region:input.region,tripDays:1,travelerCount:1,budgetGroupTotalVnd:1000},poiWhitelist:[]})).kind,'REFUSAL');
 assert.equal(configuredAdapter({...env,AI_MODEL_CONTEXT_TOKENS:undefined}),null);
});

test('trip region constrains every eligible candidate without narrowing combined trips', async () => {
    const { eligiblePlannerPois } = await import('../../src/travel/planner-shortlist');
    const release = testRelease();
    const poi = release.pois[0]!;
    const pois = [{ ...poi, region: 'Đà Nẵng' }, { ...poi, id: 'hoi-an', region: 'Hội An' }];
    for (const region of ['Đà Nẵng', 'Hội An']) {
        const selected = eligiblePlannerPois(pois, { ...input, region }, now);
        assert.deepEqual(selected.map(p => p.region), [region]);
    }
    assert.equal(eligiblePlannerPois(pois, { ...input, region: 'Đà Nẵng – Hội An' }, now).length, 2);
});
