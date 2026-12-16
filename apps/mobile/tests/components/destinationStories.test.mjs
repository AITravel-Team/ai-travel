import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {validateDestinationStories,importDestinationStories} from '../../scripts/import-destination-stories.mjs';
import {loadComponent,renderComponent} from './renderHost.mjs';
const root=fileURLToPath(new URL('../../../../',import.meta.url));
const source=path.join(root,'apps/mobile/src/features/discovery/poi71DestinationStories.json');
const data=JSON.parse(fs.readFileSync(source,'utf8'));
const releaseFile=path.join(root,'data/poi/releases/catalog150-planner71/release.json');
const release=JSON.parse(fs.readFileSync(releaseFile,'utf8'));
const {selectDestinationStory,introductionParagraphs}=loadComponent('src/features/discovery/destinationStories.ts');
const {DestinationArticle}=loadComponent('src/features/discovery/DestinationArticle.tsx');
test('all 71 original IDs link exactly once and stay draft',()=>{
 const imported=validateDestinationStories(data,release);
 assert.equal(imported.pois.length,71);
 for(const poi of release.pois)assert.equal(selectDestinationStory(imported.pois,poi.id)?.editorialStatus,'draft');
 assert.equal(selectDestinationStory(imported.pois,'unknown'),undefined);
 assert.equal(selectDestinationStory([imported.pois[0],imported.pois[0]],imported.pois[0].id),undefined);
});
test('import rejects duplicate, foreign, missing, conflicting IDs and malformed blocks',()=>{
 for(const mutate of [
  x=>x.pois.push(x.pois[0]),x=>x.pois.pop(),x=>x.pois[0].poiId='foreign',
  x=>x.pois[0].id='wrong',x=>x.pois[0].destinationStory[0].items=42,
  x=>x.pois[0].destinationStory.push(x.pois[0].destinationStory[0]),
  x=>x.pois[0].editorialSources=[{title:'bad',url:'javascript:alert(1)'}],
  x=>x.pois[0].editorialStatus='verified',x=>x.sourceReleaseId='wrong',
 ]){const copy=structuredClone(data);mutate(copy);assert.throws(()=>validateDestinationStories(copy,release));}
});
test('repeated import replaces by ID idempotently and never modifies planner release',()=>{
 const folder=fs.mkdtempSync(path.join(os.tmpdir(),'ai-travel-stories-'));
 const output=path.join(folder,'stories.json');const before=fs.readFileSync(releaseFile);
 try{
  assert.equal(importDestinationStories(source,output).changed,true);
  const bytes=fs.readFileSync(output);
  assert.equal(importDestinationStories(source,output).changed,false);
  assert.deepEqual(fs.readFileSync(output),bytes);
  assert.deepEqual(fs.readFileSync(releaseFile),before);
 }finally{fs.rmSync(output,{force:true});fs.rmdirSync(folder);}
});
test('article renders custom numbered sections, paragraphs, bullets, full introduction and sources',()=>{
 let top=0;
 const story={...data.pois[0],introduction:'First full paragraph.\n\nSecond full paragraph.',destinationStory:[{order:8,title:'Custom chapter',type:'paragraph',paragraphs:['Unique text']},{order:2,title:'Custom bullets',type:'bulletList',items:['First item','Second item']}]};
 const result=renderComponent(DestinationArticle,{story,onNavigate(){},onTop(){top++;}});
 for(const value of ['First full paragraph.','Second full paragraph.','08','Custom chapter','02','Custom bullets','First item','Second item','Unique text'])assert.ok(result.html.includes(value),value);
 assert.ok(result.html.indexOf('Custom bullets')<result.html.indexOf('Custom chapter'));
 assert.doesNotMatch(result.html,/Mục lục bài viết|Bản nháp chưa kiểm chứng|Nguồn tham khảo|Về đầu trang/);
 assert.deepEqual(introductionParagraphs('one\r\n\r\ntwo'),['one','two']);
});
test('missing article shows an explicit empty state without fabricated content',()=>{
 const result=renderComponent(DestinationArticle,{onNavigate(){},onTop(){}});
 assert.match(result.html,/Chưa có câu chuyện điểm đến/);
});

test('actual Detail shows full matched article without changing its catalog identity',()=>{
 const {HeritageDetailScreen}=loadComponent('src/features/discovery/HeritageDetailScreen.tsx');
 const poi=release.pois[0];const article=data.pois.find(p=>p.poiId===poi.id);
 const discovery={id:poi.id,name:poi.name,region:poi.region,tags:poi.tags,coordinates:poi.coordinates,openingHours:null,visitDuration:null,estimatedPrice:null,evidence:{status:'unknown'},catalogSnapshot:poi};
 const result=renderComponent(HeritageDetailScreen,{state:{status:'ready',catalog:[discovery]},destinationId:poi.id,onRetry(){},onBack(){},onOpenPlanner(){},navigation:null});
 assert.ok(result.html.includes(article.summary));
 for(const paragraph of introductionParagraphs(article.introduction))assert.ok(result.html.includes(paragraph));
 assert.ok(result.html.includes('Câu chuyện điểm đến'));
});
test('Detail preserves loading, recoverable error and missing-ID states',()=>{
 const {HeritageDetailScreen}=loadComponent('src/features/discovery/HeritageDetailScreen.tsx');
 for(const [state,expected] of [[{status:'loading'},'Đang'],[{status:'error'},'Thử lại'],[{status:'ready',catalog:[]},'Không tìm thấy địa điểm']]){
  const result=renderComponent(HeritageDetailScreen,{state,destinationId:'unknown',onRetry(){},onBack(){},onOpenPlanner(){},navigation:null});
  assert.ok(result.html.includes(expected),expected);
 }
});


test('introduction keeps the summary once and preserves distinct paragraphs and source data',()=>{
 const summary='Dòng giới thiệu riêng.';
 const story={...data.pois[0],summary,introduction:'  Dòng   giới thiệu riêng.  \n\nĐoạn bổ sung.\n\nĐoạn bổ sung.\n\nMột đoạn khác.',destinationStory:[]};
 const before=JSON.stringify(story);
 assert.deepEqual(introductionParagraphs(story.introduction,summary),['Đoạn bổ sung.','Một đoạn khác.']);
 const rendered=renderComponent(DestinationArticle,{story}).html;
 assert.equal(rendered.split(summary).length-1,1);
 assert.equal(rendered.split('Đoạn bổ sung.').length-1,1);
 assert.ok(rendered.includes('Một đoạn khác.'));
 assert.equal(JSON.stringify(story),before);
});
