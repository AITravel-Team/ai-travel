import {readFile,readdir} from 'node:fs/promises';
import {resolve,relative} from 'node:path';
import {execFileSync} from 'node:child_process';
import {hash} from '../src/travel/catalog';
import {plannerRecovery} from '../src/travel/planner-runtime';
import {tokenPolicy} from '../src/ai/provider/token-budget';
async function sourceFiles(folder:string):Promise<Record<string,string>>{
 const result:Record<string,string>={};
 for(const e of (await readdir(folder,{withFileTypes:true})).sort((a,b)=>a.name.localeCompare(b.name))){const p=resolve(folder,e.name);if(e.isDirectory())Object.assign(result,await sourceFiles(p));else if(e.name.endsWith('.ts'))result[relative(process.cwd(),p).replaceAll('\\','/')]=hash(await readFile(p,'utf8'));}
 return result;
}
export async function pilotSnapshot(env:NodeJS.ProcessEnv=process.env){
 const recovery=plannerRecovery(env);
 const metadata=[...(recovery.contextMetadata??new Map()).entries()].sort(([a],[b])=>a.localeCompare(b));
 const runtime={costPolicy:recovery.costPolicy??null,metadata,recovery:{maxRetries:recovery.maxRetries,attemptsPerProvider:recovery.attemptsPerProvider,sampleFallback:recovery.sampleFallback},tokenPolicy:tokenPolicy(env,'gemini'),timeoutMs:Number(env.AI_TIMEOUT_MS??15000)};
 return {codeCommit:execFileSync('git',['rev-parse','HEAD'],{encoding:'utf8'}).trim(),sourceHash:hash({...await sourceFiles(resolve('src')),...await sourceFiles(resolve('../../packages/domain/src')),...await sourceFiles(resolve('scripts'))}),promptHash:hash(await readFile(resolve('src/ai/prompts/itinerary.prompt.ts'),'utf8')),model:env.AI_MODEL??'',outputTokenCap:Number(env.AI_OUTPUT_TOKEN_CAP),runtimeHash:hash(runtime),costPolicyVersion:recovery.costPolicy?.id??null};
}
