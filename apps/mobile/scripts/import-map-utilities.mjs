import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {fileURLToPath} from 'node:url';
import {createRequire} from 'node:module';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'../../..');
const require=createRequire(new URL('../package.json',import.meta.url));
const ts=require('typescript');
const input=process.argv[2];if(!input)throw Error('Usage: node scripts/import-map-utilities.mjs <source.geojson>');
const modules=new Map();
function load(file){if(modules.has(file))return modules.get(file).exports;const m={exports:{}};modules.set(file,m);const js=ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText;new Function('require','module','exports',js)(name=>name.startsWith('.')?load(path.resolve(path.dirname(file),name+'.ts')):require(name),m,m.exports);return m.exports;}
const raw=fs.readFileSync(input);const json=JSON.parse(raw.toString('utf8').replace(/^\uFEFF/,''));
const result=load(path.join(root,'apps/mobile/src/features/map/utilityImport.ts')).importUtilities(json);
const physicalReview=[];
const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').toLowerCase().replace(/[^a-z0-9]/g,'');
for(let i=0;i<result.points.length;i++)for(let j=i+1;j<result.points.length;j++){const a=result.points[i],b=result.points[j];if(a.utilityKind!==b.utilityKind)continue;const near=Math.hypot((a.coordinates.lat-b.coordinates.lat)*111000,(a.coordinates.lng-b.coordinates.lng)*106000);if((a.hasName&&b.hasName&&normalize(a.name)===normalize(b.name))||near<30)physicalReview.push({a:a.sourceId,b:b.sourceId,reason:near<30?'NEAR_COORDINATES':'SAME_NORMALIZED_NAME',approxDistanceMeters:Math.round(near)});}
const data=path.join(root,'data/map-utilities');fs.mkdirSync(data,{recursive:true});
fs.writeFileSync(path.join(data,'source.geojson'),raw);
fs.writeFileSync(path.join(data,'import-report.json'),JSON.stringify({...result,points:undefined,physicalReview,sha256:crypto.createHash('sha256').update(raw).digest('hex'),counts:Object.fromEntries(['hospital','police','pharmacy'].map(k=>[k,result.points.filter(p=>p.utilityKind===k).length])),unnamed:result.points.filter(p=>!p.hasName).length,centerPoints:result.points.filter(p=>p.coordinateBasis==='center').length},null,2)+'\n');
fs.writeFileSync(path.join(root,'apps/mobile/src/features/map/utilityData.json'),JSON.stringify({source:result.source,points:result.points},null,2)+'\n');
console.log(JSON.stringify({input:result.inputCount,visible:result.points.length,review:result.review,counts:Object.fromEntries(['hospital','police','pharmacy'].map(k=>[k,result.points.filter(p=>p.utilityKind===k).length]))}));
