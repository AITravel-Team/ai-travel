import {test} from 'node:test';
import assert from 'node:assert/strict';
import {plannerRecovery} from '../../src/travel/planner-runtime';
test('runtime has two Gemini attempts and ignores historical secondary-provider configuration',()=>{
 const policy=plannerRecovery({AI_SAMPLE_FALLBACK_ENABLED:'true',AI_PROVIDER_CHAIN:'gemini,groq,algorithm',GROQ_ENABLED:'true'});
 assert.equal(policy.maxRetries,1);assert.equal(policy.attemptsPerProvider,2);assert.equal(policy.sampleFallback,true);
 assert.equal('secondary' in policy,false);assert.equal('providerChain' in policy,false);
 assert.equal(plannerRecovery({}).sampleFallback,false);
});
