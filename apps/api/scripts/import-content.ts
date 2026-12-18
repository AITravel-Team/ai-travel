import {readFileSync} from 'node:fs';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import type {RowDataPacket} from 'mysql2/promise';
import {databasePool,MysqlCatalogRepository} from '../src/travel/mysql-catalog';
import {hash,validateDataset} from '../src/travel/catalog';
import {assertImportDatabase} from '../src/travel/database-readiness';
import {loadPlannerMetadata} from '../src/travel/planner-context';

async function run(){
 const file=process.argv[2];
 const apply=process.argv.includes('--apply');
 assert(file && !(apply && process.argv.includes('--verify')), 'Pass a release file with --apply or --verify');
 const release:unknown=JSON.parse(readFileSync(file,'utf8'));
 validateDataset(release);
 const version=release.releaseId;
 const json=(file:string)=>JSON.parse(readFileSync(resolve('../mobile/src',file),'utf8'));
 const stories=json('features/discovery/poi71DestinationStories.json');
 const editorial=json('features/discovery/poi71Editorial.json');
 const images=json('assets/poi-covers/manifest.json');
 const utilities=json('features/map/utilityData.json');
 for(const group of [stories.pois,editorial,images.pois])assert.equal(group.length,release.pois.length);
 const guides=[...release.pois].sort((a,b)=>a.id.localeCompare(b.id)).map(({id,name})=>{
   const e=editorial.find((x:any)=>x.id===id);
   const s=stories.pois.find((x:any)=>x.id===id&&x.poiId===id);
   const m=images.pois.find((x:any)=>x.poiId===id);
   assert(e?.name===name && s?.name===name && m?.name===name && ['images/'+id+'.webp','images/'+id+'-replacement.png'].includes(m.coverImage),'GUIDE_MISMATCH '+id);
   const bytes=readFileSync(resolve('../mobile/src/assets/poi-covers',m.coverImage.slice(7)));
   assert.equal(createHash('sha256').update(bytes).digest('hex'),m.sha256);
   assert(m.coverImage.endsWith('.png') ? bytes.toString('ascii',1,4)==='PNG' : bytes.toString('ascii',8,12)==='WEBP');
   const meta={...m,publicReleaseApproved:images.publicReleaseApproved,applicationUseAuthorization:images.applicationUseAuthorization};
   const digest=hash([e,s,meta,createHash('sha256').update(bytes).digest('hex')]);
   return [version,id,JSON.stringify(e),JSON.stringify(s),JSON.stringify(meta),bytes,digest];
 });
 const points=utilities.points as {sourceId:string;utilityKind:string;coordinates:{lat:number;lng:number}}[];
 assert(points.length && new Set(points.map(x=>x.sourceId)).size===points.length);
 for(const p of points)assert(p.sourceId && ['hospital','police','pharmacy'].includes(p.utilityKind)&&Number.isFinite(p.coordinates.lat)&&Number.isFinite(p.coordinates.lng));
 const metadata=[...loadPlannerMetadata(file)];
 assert(release.pois.every(p=>metadata.some(([id])=>id===p.id)),'PLANNER_METADATA_MISSING');
 const attribution={source:utilities.source,storySource:stories.sourceReleaseId,editorialStatus:stories.editorialStatus};
 const digest=hash([metadata,attribution,guides.map(g=>g.at(-1)),points.map(hash).sort()]);
 if (!apply && !process.argv.includes('--verify')) {
  console.log('Validated',guides.length,'guides and',points.length,'utilities'); return;
 }
 const pool=databasePool();
 try{
  await assertImportDatabase(pool);
  assert.equal(hash(await new MysqlCatalogRepository(pool).getRelease(version)),hash(release));
  const c=await pool.getConnection();
  try{
   if (apply) await c.beginTransaction();
   else await c.query('START TRANSACTION READ ONLY');
   if (apply) await c.execute('SELECT release_id FROM dataset_releases WHERE release_id=? FOR UPDATE',[version]);
   const [old]=await c.execute<RowDataPacket[]>('SELECT digest FROM release_context WHERE release_id=?',[version]);
   if(old.length){
     const [stored]=await c.execute<RowDataPacket[]>('SELECT metadata,attribution FROM release_context WHERE release_id=?',[version]);
     const [entries]=await c.execute<RowDataPacket[]>('SELECT editorial,story,cover_meta,SHA2(cover,256) AS sha FROM poi_guides WHERE release_id=? ORDER BY poi_id',[version]);
     const [layer]=await c.execute<RowDataPacket[]>('SELECT point FROM map_utilities WHERE release_id=?',[version]);
     const actual=hash([stored[0]!.metadata,stored[0]!.attribution,
       entries.map(r=>hash([r.editorial,r.story,r.cover_meta,r.sha])),layer.map(r=>hash(r.point)).sort()]);
     assert.equal(actual,old[0]!.digest,'STORED_CONTENT_MISMATCH');
     assert.equal(old[0]!.digest,digest,'CONTENT_CHANGED_USE_NEW_RELEASE');await c.rollback();console.log('Already imported',version);return;}
   assert(apply,'CONTENT_NOT_IMPORTED');
   for(const g of guides)await c.execute('INSERT INTO poi_guides(release_id,poi_id,editorial,story,cover_meta,cover,digest) VALUES(?,?,?,?,?,?,?)',g);
   for(const p of points)await c.execute('INSERT INTO map_utilities(release_id,source_id,point,digest) VALUES(?,?,?,?)',[version,p.sourceId,JSON.stringify(p),hash(p)]);
   await c.execute('INSERT INTO release_context VALUES(?,?,?,?)',[version,JSON.stringify(metadata),JSON.stringify(attribution),digest]);
   await c.commit(); console.log('Imported',guides.length,'guides and',points.length,'utilities');
  }catch(e){await c.rollback();throw e;}finally{c.release();}
 }finally{await pool.end();}
}
run().catch(e=>{console.error(e.code??e.name,e.code==='ERR_ASSERTION'?e.message.slice(0,110):'Import failed');process.exitCode=1;});
