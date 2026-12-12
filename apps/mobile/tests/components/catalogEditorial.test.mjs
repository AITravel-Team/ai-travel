import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadComponent} from './renderHost.mjs';
const {matchEditorial,categoryLabel}=loadComponent('src/features/discovery/catalogEditorial.ts');
test('editorial matching requires a unique normalized identity and never borrows similar names',()=>{
 const content=[{name:'Chùa Cầu',category:'heritage'}];
 assert.equal(matchEditorial('Chua Cau',content),content[0]);
 assert.equal(matchEditorial('Chùa Cầu mới',content),undefined);
 assert.equal(matchEditorial('Chùa Cầu',[...content,...content]),undefined);
});
test('catalog categories use actual planner tags, not evidence tags',()=>{
 assert.equal(categoryLabel(['ESTIMATED','EXPERIENCE']),'Vui chơi và trải nghiệm');
 assert.equal(categoryLabel(['HERITAGE','ESTIMATED']),'Di sản văn hóa');
 assert.equal(categoryLabel(['ESTIMATED']),'Điểm tham quan');
});
