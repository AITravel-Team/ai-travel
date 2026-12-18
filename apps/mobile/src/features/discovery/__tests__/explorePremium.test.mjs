import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadComponent, renderComponent } from './renderHost.mjs';
const model = loadComponent('src/features/discovery/exploreModel.ts');
const Explore = loadComponent('src/features/discovery/PremiumExploreScreen.tsx').ExploreScreen;
const place = (id, name, region, category, photo = null) => ({id,name,region,tags:[],content:{category,summary:'Một điểm khám phá',paragraphs:[],address:null,photo,sources:[]},photoKey:null});
const places = [place('a','Phố cổ Hội An','Hội An','văn hóa'),place('b','Bãi biển Mỹ Khê','Đà Nẵng','tham quan'),place('c','Chợ Hàn','Đà Nẵng','mua sắm')];
test('Explore search accepts Vietnamese without diacritics and multiple words', () => {
  assert.equal(model.normalizeExploreText('ĐÀ NẴNG'), 'da nang');
  assert.deepEqual(model.filterExplorePlaces(places,'pho co hoi an',null,null).map(p=>p.id), ['a']);
  assert.deepEqual(model.filterExplorePlaces(places,'bien da nang',null,null).map(p=>p.id), ['b']);
});
test('Explore search does not match partial syllables in unrelated editorial prose', () => {
  const distractor = place('d','Sun World Bà Nà Hills','Đà Nẵng','vui chơi');
  distractor.content.summary = 'Một trải nghiệm dành cho hành trình khám phá.';
  assert.deepEqual(model.filterExplorePlaces([...places,distractor],'chợ hàn',null,null).map(p=>p.id), ['c']);
});
test('Explore local filters combine and unknown category yields honest empty', () => {
  assert.deepEqual(model.filterExplorePlaces(places,'','Đà Nẵng','mua sắm').map(p=>p.id), ['c']);
  assert.equal(model.filterExplorePlaces(places,'','Hội An','mua sắm').length,0);
});
test('Editorial heritage excludes unrelated categories and missing photos', () => {
  const photo={uri:'https://example.test/photo.jpg'};
  const candidates=[...places,place('d','Bảo tàng','Đà Nẵng','lịch sử',photo),place('e','Quán ăn','Hội An','ăn uống',photo)];
  assert.deepEqual(model.heritagePlaces(candidates).map(p=>p.id),['d']);
});
const catalog = Array.from({length:17},(_,i)=>({id:'poi-'+i,name:'Địa điểm '+i,region:'Hội An',tags:[],coordinates:null,openingHours:null,visitDuration:null,estimatedPrice:null,evidence:{status:'unknown'}}));
const props={state:{status:'ready',catalog},navigation:null,onRetry(){},onOpenDestination(){}};
test('Explore exposes local search and paginates the supplied catalog', () => {
  const r=renderComponent(Explore,props);
  assert.equal(r.records.filter(p=>p.host==='TextInput').length,1);
  assert.equal(r.records.filter(p=>p.accessibilityLabel?.startsWith('Khám phá Địa điểm')).length,8);
  assert.match(r.html,/17 địa điểm/);
  assert.ok(r.records.some(p=>p.accessibilityLabel==='Xem thêm địa điểm'));
});
test('Search mode presents results without unrelated editorial or planner banner', () => {
  const r=renderComponent(Explore,{...props,search:{query:'dia diem 16',onQueryChange(){}},onOpenPlanner(){}});
  assert.match(r.html,/Kết quả khám phá/);
  assert.ok(!r.html.includes('Trải nghiệm chất địa phương'));
  assert.ok(!r.html.includes('Biến cảm hứng thành hành trình.'));
  assert.equal(r.records.filter(p=>p.accessibilityLabel==='Khám phá Địa điểm 16').length,1);
});
test('Every list destination preserves exact identity and planner is explicit', () => {
  let opened,planned=0;
  const r=renderComponent(Explore,{...props,onOpenDestination:id=>opened=id,onOpenPlanner:()=>planned++});
  r.records.find(p=>p.accessibilityLabel==='Khám phá Địa điểm 3').onPress();
  r.records.find(p=>p.accessibilityLabel==='Lập kế hoạch chuyến đi').onPress();
  assert.equal(opened,'poi-3');
  assert.equal(planned,1);
});
