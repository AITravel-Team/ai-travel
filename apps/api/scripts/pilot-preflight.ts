import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {validTripInput} from '@ai-travel/domain';
import {preparePilot} from '../src/travel/pilot-lock';
import {pilotSnapshot} from './pilot-snapshot';
import {FileCatalogRepository} from '../src/travel/file-catalog';
async function main(){
 const [file,output]=process.argv.slice(2);if(!file||!output)throw Error('Usage: pilot:preflight <manifest.json> <new-report.json>');
 const manifest=JSON.parse(await readFile(resolve(file),'utf8'));const dataset=await new FileCatalogRepository(process.env.CATALOG_RELEASE_FILE!).getRelease();
 const context=await pilotSnapshot();
 const cases=Array.isArray(manifest.cases)?manifest.cases:[];
 const ids=cases.map((c:any)=>c.id);
 const inputValid=cases.length===12&&new Set(ids).size===12&&cases.every((c:any)=>typeof c.id==='string'&&/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(c.id)&&validTripInput(c.input)&&['ready','soft-warning','hard','unknown','error','refusal'].includes(c.expected));
 const heldOutValid=Array.isArray(manifest.heldOutCaseIds)&&manifest.heldOutCaseIds.length>0&&manifest.heldOutCaseIds.length<12&&new Set(manifest.heldOutCaseIds).size===manifest.heldOutCaseIds.length&&manifest.heldOutCaseIds.every((id:unknown)=>typeof id==='string'&&ids.includes(id));
 const datasetMatches=dataset?.releaseId===manifest.datasetVersion;
 let state='INVALID',reason='PILOT_CASE_INVALID';
 if(inputValid&&heldOutValid&&datasetMatches)try{preparePilot(manifest,dataset,context);state='READY_TO_LOCK_NOT_EXECUTED';reason='';}catch(e){reason=e instanceof Error?e.message:'PILOT_REVIEW_REQUIRED';state=reason==='PILOT_REVIEW_OR_MANIFEST_INCOMPLETE'?'REVIEW_REQUIRED':'INVALID';}
 const report={recordedAt:new Date().toISOString(),state,reason,inputValid,heldOutValid,datasetMatches,cases:cases.length,jobs:cases.length*3,callsMade:0,context,reviewedBy:manifest.reviewedBy??[],heldOutCaseIds:manifest.heldOutCaseIds??[],note:'Preflight only; never inserts reviewer identities or changes expected.'};
 await writeFile(resolve(output),JSON.stringify(report,null,2)+'\n',{flag:'wx'});console.log(JSON.stringify(report,null,2));
 if(!inputValid)process.exitCode=2;
}
main().catch(e=>{console.error(e instanceof Error?e.message:'PILOT_PREFLIGHT_FAILED');process.exitCode=2;});
