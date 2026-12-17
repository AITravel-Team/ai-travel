import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadComponent,renderComponent,React} from './renderHost.mjs';
const ui='src/components/ui/';
const {Card,Chip,EmptyState,Badge,AppHeader}=loadComponent(ui+'V5Primitives.tsx');
const {ActionButton}=loadComponent(ui+'ActionButton.tsx');
const {LoadingIndicator}=loadComponent(ui+'LoadingIndicator.tsx');
const {v5,semanticTheme}=loadComponent('src/theme/index.ts');
const button=r=>r.records.find(x=>x.host==='Pressable');

test('MASTER V5 semantic surfaces and targets follow PO values',()=>{
  const f=semanticTheme.color.feedback;
  assert.deepEqual([f.success.surface,f.error.surface,f.warning.surface],['#E3EFEC','#F9E6E6','#F6EFE0']);
  assert.equal(v5.colors.primary,'#193D38');
  assert.equal(v5.colors.brand,'#A63232');
  assert.equal(v5.space.page,20);
  assert.ok(v5.touch>=48);
});

test('MASTER V5 shared surfaces display Vietnamese content',()=>{
  assert.match(renderComponent(Card,{children:React.createElement(Badge,{label:'Ước tính'})}).html,/Ước tính/);
  assert.match(renderComponent(EmptyState,{title:'Chưa có chuyến đi'}).html,/Chưa có chuyến đi/);
  assert.match(renderComponent(LoadingIndicator,{message:'Đang tải'}).html,/Đang tải/);
  let back=0;
  button(renderComponent(AppHeader,{title:'Bản đồ',onBack:()=>back++})).onPress();
  assert.equal(back,1);
});

test('MASTER V5 chip selection, blocked actions and AI CTA',()=>{
  let calls=0;
  const props={label:'Hội An',selected:true,onPress:()=>calls++};
  button(renderComponent(Chip,props)).onPress();
  button(renderComponent(Chip,{...props,disabled:true})).onPress();
  const ai=button(renderComponent(ActionButton,{...props,variant:'ai',busy:true}));
  assert.equal(ai.style.backgroundColor,v5.colors.brand);
  ai.onPress();
  assert.equal(calls,1);
});
