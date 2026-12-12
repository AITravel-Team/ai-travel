import assert from 'node:assert/strict';
import {test} from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import {createHash} from 'node:crypto';
import {loadComponent,renderComponent} from './renderHost.mjs';
const folder=new URL('../../src/assets/poi-covers/',import.meta.url);
const manifest=JSON.parse(fs.readFileSync(new URL('manifest.json',folder),'utf8'));
const release=JSON.parse(fs.readFileSync(new URL('../../../../data/poi/releases/catalog150-planner71/release.json',import.meta.url),'utf8'));
const {poiCoverSource}=loadComponent('src/features/discovery/poiCoverImages.ts');

test('cover import matches original catalog IDs without missing, duplicate or corrupted assets',()=>{
 assert.deepEqual(manifest.pois.map(p=>p.poiId).sort(),release.pois.map(p=>p.id).sort());
 assert.equal(new Set(manifest.pois.map(p=>p.poiId)).size,manifest.pois.length);
 for(const p of manifest.pois){
  assert.equal(p.name,release.pois.find(x=>x.id===p.poiId).name);
  const bytes=fs.readFileSync(new URL(path.basename(p.coverImage),folder));
  assert.equal(createHash('sha256').update(bytes).digest('hex'),p.sha256);
  if(p.coverImage.endsWith('.webp'))assert.equal(bytes.toString('ascii',8,12),'WEBP');
  else if(p.coverImage.endsWith('.png'))assert.equal(bytes.subarray(0,8).toString('hex'),'89504e470d0a1a0a');
  else assert.equal(bytes.subarray(0,2).toString('hex'),'ffd8');
  if(p.displayEnabled)assert.equal(path.basename(poiCoverSource(p.poiId)),path.basename(p.coverImage));
  else assert.equal(poiCoverSource(p.poiId),undefined);
 }
 assert.equal(manifest.publicReleaseApproved,false);
 assert.equal(poiCoverSource('__proto__'),undefined);
});

test('Explore cover renders an ID-matched local asset and keeps a usable image fallback',()=>{
 const {DestinationCover}=loadComponent('src/features/discovery/DestinationCover.tsx');
 const place={id:'catalog150-003',name:'Chùa Linh Ứng Sơn Trà',photoKey:null};
 const rendered=renderComponent(DestinationCover,{place});
 const image=rendered.records.find(r=>r.host==='Image');
 assert.equal(path.basename(image.source),'catalog150-003.webp');
 assert.equal(image.accessibilityLabel,place.name);
 assert.equal(typeof image.onError,'function');
 const missing=renderComponent(DestinationCover,{place:{...place,id:'not-in-catalog'}});
 assert.match(missing.html,/Chưa có ảnh/);
});



test('six replacement covers follow the user-assigned order',()=>{
 const ids=['catalog150-009','catalog150-030','catalog150-037','catalog150-042','catalog150-091','catalog150-107'];
 ids.forEach((id,index)=>{const row=manifest.pois.find(p=>p.poiId===id);assert.equal(row.replacementOrder,index+1);assert.equal(row.displayEnabled,true);assert.match(path.basename(poiCoverSource(id)),/replacement/);});
});
