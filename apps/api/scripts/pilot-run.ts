import {readFile,mkdir,writeFile,readdir} from 'node:fs/promises';
import {resolve,join} from 'node:path';
import {randomUUID} from 'node:crypto';
import {hash} from '../src/travel/catalog';
import {assertPilotLock,pilotJobs,scorePilotResponse,summarizePilot} from '../src/travel/pilot-evaluation';
import {pilotSnapshot} from './pilot-snapshot';
import {configuredAdapter} from '../src/travel/configured-adapter';
import {plannerRecovery} from '../src/travel/planner-runtime';
import {FileCatalogRepository} from '../src/travel/file-catalog';
import {TravelService} from '../src/travel/travel.service';
async function main(){
 const [lockFile,output,...flags]=process.argv.slice(2);
 if(!lockFile||!output||flags.some(f=>!['--live','--dry-run','--resume'].includes(f))||(flags.includes('--live')&&flags.includes('--dry-run')))throw Error('Usage: pilot:run <lock.json> <output-dir> [--live|--dry-run] [--resume]');
 const lock:unknown=JSON.parse(await readFile(resolve(lockFile),'utf8'));assertPilotLock(lock);
 const snapshot=await pilotSnapshot();if(hash(snapshot)!==hash(lock.context))throw Error('PILOT_SOURCE_OR_RUNTIME_CHANGED');
 const repository=new FileCatalogRepository(process.env.CATALOG_RELEASE_FILE!);
 const current=await repository.getRelease(lock.manifest.datasetVersion);if(!current||hash(current)!==hash(lock.dataset))throw Error('PILOT_DATASET_CHANGED');
 const jobs=pilotJobs(lock);const dry=!flags.includes('--live');
 if(dry){console.log(JSON.stringify({state:'LOCK_VALID_NOT_EXECUTED',lockHash:lock.lockHash,jobs:jobs.map(j=>({id:j.id,heldOut:j.heldOut,expected:j.test.expected})),total:jobs.length,callsMade:0},null,2));return;}
 if(process.env.AI_FREE_TIER_CONFIRMED!=='true'||process.env.AI_ACCOUNT_VERIFIED!=='true')throw Error('FREE_TIER_ACCOUNT_CONFIRMATION_REQUIRED');
 const adapter=configuredAdapter();if(!adapter)throw Error('PILOT_ADAPTER_UNAVAILABLE');
 const folder=resolve(output);await mkdir(folder,{recursive:true});const journal=join(folder,'session.json');
 if(flags.includes('--resume')){const prior=JSON.parse(await readFile(journal,'utf8'));if(prior.lockHash!==lock.lockHash)throw Error('PILOT_RESUME_LOCK_MISMATCH');}
 else {if((await readdir(folder)).length)throw Error('PILOT_OUTPUT_MUST_BE_EMPTY');await writeFile(journal,JSON.stringify({lockHash:lock.lockHash,startedAt:new Date().toISOString(),state:'RUNNING'},null,2),{flag:'wx'});}
 const allowed=new Set(lock.dataset.pois.map(p=>p.id));
 const catalogTags=new Map(lock.dataset.pois.map(p=>[p.id,p.tags] as const));
 const records:any[]=[];const events:any[]=[];const info=console.info,warn=console.warn;
 const capture=(tag:unknown,...args:unknown[])=>{if(String(tag).startsWith('[Planner'))events.push(JSON.parse(JSON.stringify({tag,value:args[0]??null})));};
 console.info=capture;console.warn=capture;
 const service=new TravelService(repository,adapter,Date.now,plannerRecovery());
 try{
  for(const job of jobs){
   const file=join(folder,job.id+'.json');
   if(flags.includes('--resume')){
    try{const saved=JSON.parse(await readFile(file,'utf8'));const {recordHash,...body}=saved;if(saved.lockHash!==lock.lockHash||saved.jobId!==job.id||recordHash!==hash(body))throw Error('PILOT_CHECKPOINT_INVALID');records.push(saved);continue;}
    catch(e){if((e as NodeJS.ErrnoException).code!=='ENOENT')throw e;}
   }
   if(records.length)await new Promise(r=>setTimeout(r,60000));
   if(hash(await pilotSnapshot())!==hash(lock.context))throw Error('PILOT_SOURCE_OR_RUNTIME_CHANGED_DURING_RUN');
   const start=Date.now(),eventStart=events.length;
   const request={requestId:randomUUID(),datasetVersion:lock.manifest.datasetVersion,tripInput:structuredClone(job.test.input)};
   let data:any;
   try{
    const response=await service.generate(request);let checked;
    if(response.outcome==='proposal'){
     const {checkId,status,conflicts,requiredChecks,costLedger,...target}=response.validation;
     checked=await service.check({...target,requestId:randomUUID(),itinerary:response.itinerary});
    }
    data={request,response,...(checked?{independentCheck:checked}:{}),score:scorePilotResponse(job,response,allowed,checked,catalogTags)};
   }catch(e){data={request,error:e instanceof Error?e.message:'PILOT_CASE_FAILED'};}
   const body=JSON.parse(JSON.stringify({lockHash:lock.lockHash,jobId:job.id,caseId:job.caseId,round:job.round,heldOut:job.heldOut,expected:job.test.expected,recordedAt:new Date().toISOString(),elapsedMs:Date.now()-start,...data,telemetry:events.slice(eventStart)}));
   const row={...body,recordHash:hash(body)};await writeFile(file,JSON.stringify(row,null,2)+'\n',{flag:'wx'});records.push(row);
   await writeFile(join(folder,'summary.json'),JSON.stringify({...summarizePilot(records,jobs.length),lockHash:lock.lockHash},null,2)+'\n');
   info(JSON.stringify({job:job.id,completed:records.length,total:jobs.length,status:row.score?.status??'error'}));
  }
 }finally{console.info=info;console.warn=warn;}
 const finalSummary={...summarizePilot(records,jobs.length),lockHash:lock.lockHash};
 await writeFile(join(folder,'summary.json'),JSON.stringify(finalSummary,null,2)+'\n');
 const session=JSON.parse(await readFile(journal,'utf8'));
 await writeFile(journal,JSON.stringify({...session,state:'COMPLETED',finishedAt:new Date().toISOString(),completed:records.length},null,2)+'\n');
 console.log(JSON.stringify(finalSummary,null,2));
 if(finalSummary.errors||finalSummary.safetyFailures||finalSummary.expectedMatches!==jobs.length)process.exitCode=1;
}
main().catch(e=>{console.error(e instanceof Error?e.message:'PILOT_RUN_FAILED');process.exitCode=2;});
