/** W4-10/#44: list a bounded review package; never stage, copy or delete files. */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const qa='docs/testing/week4';
const executionId=process.argv[2]??'W4-20261203-003';
if(!/^W4-\d{8}-\d{3}$/.test(executionId))throw new Error(`Invalid execution ID: ${executionId}`);
const output=`${qa}/evidence/${executionId}/review-files.json`;
const normalize=p=>p.replaceAll('\\','/');
const allowed=p=>[`${qa}/`,'apps/mobile/tests/','apps/api/test/','tests/e2e/'].some(prefix=>p.startsWith(prefix));
function walk(dir){if(!fs.existsSync(path.join(root,dir)))return[];return fs.readdirSync(path.join(root,dir),{withFileTypes:true}).flatMap(e=>{
  if(['__pycache__','node_modules','.expo'].includes(e.name))return[];
  const p=`${dir}/${e.name}`;return e.isDirectory()?walk(p):[p];
});}
const selected=new Set(); const queue=[];
function add(p){p=normalize(p);if(!allowed(p)||selected.has(p))return;selected.add(p);queue.push(p);}
walk(qa).filter(p=>!p.startsWith(`${qa}/evidence/`)&&p.endsWith('.md')).forEach(add);
walk(`${qa}/evidence`).filter(p=>/^docs\/testing\/week4\/evidence\/(?:README\.md|[^/]+\/README\.md)$/.test(p)).forEach(add);
walk(`${qa}/evidence/W4-20261203-003`).forEach(add);
// Current execution is selected through linked evidence so startup/debug captures stay local.
for(const p of ['README.md','manifest-before.json','verification-final.json','manifest-after.json']){
  const current=`${qa}/evidence/${executionId}/${p}`;
  if(fs.existsSync(path.join(root,current)))add(current);
}
for(const dir of ['tests/e2e/android-api37','tests/e2e/week4-audit'])walk(dir).forEach(add);
for(const p of ['e2e/week4DateHarness.mjs','integration/week4RegressionHarness.test.mjs','integration/week4QueuedFaults.test.mjs',
  'integration/week4RequiredFields.test.mjs','integration/week4ProcessPersistence.test.mjs','integration/week4Timezone.test.mjs',
  'integration/week4RemainingContracts.test.mjs','integration/helpers/week4ProcessStorageWorker.mjs'])add(`apps/mobile/tests/${p}`);
// Retain pre/post-fix code as historical provenance; snapshot Markdown is not live documentation.
walk(`${qa}/evidence/W4-20261203-002`).filter(p=>p.includes('/harness-source-')&&!p.endsWith('.md')).forEach(add);
for(const name of ['document-validation.json','verification-final.json','manifest-after.json','review-files.json'])add(`${qa}/evidence/W4-20261203-003/${name}`);
function relativeFile(origin,value,childId){
  if(typeof value!=='string'||value.length>250||value.includes('\n')||/^(https?:|file:)/.test(value))return;
  const candidates=[path.resolve(root,path.dirname(origin),value)];
  if(childId)candidates.push(path.resolve(root,path.dirname(origin),childId,value));
  for(const file of candidates){if(fs.existsSync(file)&&fs.statSync(file).isFile())add(normalize(path.relative(root,file)));}
}
while(queue.length){const p=queue.shift(),file=path.join(root,p);if(!fs.existsSync(file))continue;
  if(p.endsWith('.md')){
    const text=fs.readFileSync(file,'utf8');for(const m of text.matchAll(/!?\[[^\]]*\]\(([^)]+)\)/g)){
      const target=m[1].split('#')[0];if(!target||/^(https?:|mailto:)/.test(target)||target.includes('<'))continue;
      const absolute=path.resolve(root,path.dirname(p),decodeURIComponent(target));
      if(fs.existsSync(absolute)&&fs.statSync(absolute).isFile())add(normalize(path.relative(root,absolute)));
    }
  }else if(p.endsWith('.json')){
    let json;try{json=JSON.parse(fs.readFileSync(file,'utf8').replace(/^\uFEFF/,''));}catch{continue;}
    function visit(item){if(!item||typeof item!=='object')return;
      if(Array.isArray(item)){item.forEach(visit);return;}
      for(const [key,value]of Object.entries(item)){
        if(['stdout','stderr','stdoutPath','stderrPath'].includes(key))relativeFile(p,value);
        else if(key==='evidence'&&Array.isArray(value))value.forEach(v=>relativeFile(p,v,item.id));
        else if(key==='evidence'&&typeof value==='string')relativeFile(p,value);
        if(typeof value==='object')visit(value);
      }
    }visit(json);
  }
}
const files=[...selected].sort();
const missing=files.filter(p=>!fs.existsSync(path.join(root,p)));
const all=walk(qa),excluded=all.filter(p=>!selected.has(p));
const report={generatedAt:new Date().toISOString(),purpose:'Manual PR review/stage list only; no Git mutation performed',
  limits:'Keep originals locally. Selected case screenshots/attempt evidence are retained; unrelated startup/debug captures omitted. Review images and staged diff before publishing.',
  files,summary:{selected:files.length,png:files.filter(p=>p.endsWith('.png')).length,excludedLocal:excluded.length},missing,
  excludedLocal:excluded};
fs.writeFileSync(path.join(root,output),JSON.stringify(report,null,2)+'\n');
console.log(JSON.stringify({output,...report.summary,missing},null,2));
