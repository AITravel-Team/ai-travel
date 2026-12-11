import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const appRoot=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const root=path.resolve(appRoot,'../..');
const text=v=>typeof v==='string'&&v.trim().length>0;
const strings=v=>Array.isArray(v)&&v.every(text);
export function validateDestinationStories(value, release){
 if(!value||value.format!=='ai-travel-destination-stories-v1'||value.sourceReleaseId!==release.releaseId||value.editorialStatus!=='draft'||!Array.isArray(value.pois))throw Error('STORIES_SCHEMA_INVALID');
 const allowed=new Set(release.pois.map(p=>p.id)),seen=new Set();
 for(const p of value.pois){
  if(!p||!text(p.poiId)||p.id!==p.poiId||!allowed.has(p.poiId)||seen.has(p.poiId))throw Error('STORIES_ID_MISMATCH');
  seen.add(p.poiId);
  if(!['name','summary','introduction','address','addressStatus','mapsUrl'].every(k=>text(p[k]))||p.editorialStatus!=='draft'||!Array.isArray(p.destinationStory)||!Array.isArray(p.editorialSources))throw Error('STORIES_FIELD_INVALID');
  const orders=new Set();
  for(const s of p.destinationStory){
   if(!s||!Number.isSafeInteger(s.order)||s.order<1||orders.has(s.order)||!text(s.title)||!['paragraph','bulletList'].includes(s.type)||!strings(s[s.type==='paragraph'?'paragraphs':'items']))throw Error('STORIES_SECTION_INVALID');
   orders.add(s.order);
  }
  for(const source of p.editorialSources){if(!text(source.title)||!text(source.url))throw Error('STORIES_SOURCE_INVALID');const url=new URL(source.url);if(!['http:','https:'].includes(url.protocol))throw Error('STORIES_SOURCE_INVALID');}
 }
 if(seen.size!==allowed.size)throw Error('STORIES_INCOMPLETE');
 return {...value,pois:[...value.pois].sort((a,b)=>a.poiId.localeCompare(b.poiId)).map(p=>({...p,destinationStory:[...p.destinationStory].sort((a,b)=>a.order-b.order)}))};
}
export function importDestinationStories(inputPath,outputPath=path.join(appRoot,'src/features/discovery/poi71DestinationStories.json')){
 const release=JSON.parse(fs.readFileSync(path.join(root,'data/poi/releases/catalog150-planner71/release.json'),'utf8'));
 const parsed=JSON.parse(fs.readFileSync(inputPath,'utf8').replace(/^\uFEFF/,''));
 const value=validateDestinationStories(parsed,release);
 const bytes=JSON.stringify(value,null,2)+'\n';
 const changed=!fs.existsSync(outputPath)||fs.readFileSync(outputPath,'utf8')!==bytes;
 if(changed){const temp=outputPath+'.tmp';fs.writeFileSync(temp,bytes,'utf8');fs.renameSync(temp,outputPath);}
 return {linked:value.pois.length,sections:value.pois.reduce((n,p)=>n+p.destinationStory.length,0),changed};
}
if(process.argv[1]&&path.resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 try{if(!process.argv[2])throw Error('INPUT_PATH_REQUIRED');console.log(JSON.stringify(importDestinationStories(process.argv[2])));}catch(e){console.error(e.message);process.exitCode=1;}
}
