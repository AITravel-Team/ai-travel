import {test} from 'node:test';
import assert from 'node:assert/strict';
import {loadComponent,renderComponent,setFontScale,setNavigationEnvironment,setKeyboardEnvironment} from './renderHost.mjs';
const {HeritagePlannerScreen}=loadComponent('src/features/trip-input/HeritagePlannerScreen.tsx');
const empty={region:'',startDate:'',numberOfDays:'',travelerCount:'',budgetAmount:'',budgetBasis:''};
const base={values:empty,todayAtDestination:'2026-12-10',onValuesChange(){},onBudgetAmountEdited(){},onGenerate(){throw Error('must stay disabled');}};
test('AC-017: initially empty Planner names missing requirements without red errors or fabricated defaults',()=>{
 const r=renderComponent(HeritagePlannerScreen,base);
 assert.match(r.html,/Cần hoàn thành: chọn khu vực chuyến đi; chọn ngày khởi hành hợp lệ; nhập số ngày từ 1 đến 3; nhập số người từ 1 đến 10/);
 const cta=r.records.find(x=>x.accessibilityLabel==='Tiếp tục');assert.equal(cta.accessibilityState.disabled,true);assert.match(cta.accessibilityHint,/ngày khởi hành/);
 assert.ok(r.records.filter(x=>x.host==='TextInput').every(x=>!x.value));
});
test('AC-017: invalid day/people errors are attached to the field accessible name and not only color',()=>{
 const r=renderComponent(HeritagePlannerScreen,{...base,values:{...empty,numberOfDays:'4',travelerCount:'0'}});
 for(const name of ['Số ngày','Số người']){const input=r.records.find(x=>x.host==='TextInput'&&x.accessibilityLabel?.startsWith(name+', bắt buộc'));assert.equal(input['aria-invalid'],true);assert.match(input.accessibilityLabel,/Lỗi:/);}
});
test('days and travelers are typed numbers only: no quick-pick chips or −/+ buttons, non-digits dropped',()=>{
 const changes=[];const r=renderComponent(HeritagePlannerScreen,{...base,onValuesChange:v=>changes.push(v)});
 assert.ok(!r.records.some(x=>/^(Chọn \d+ (ngày|người)|Tăng số|Giảm số)/.test(x.accessibilityLabel??'')));
 const days=r.records.find(x=>x.host==='TextInput'&&x.accessibilityLabel?.startsWith('Số ngày, bắt buộc'));
 assert.equal(days.keyboardType,'number-pad');assert.equal(days.maxLength,2);
 days.onChangeText('2 ngày');assert.equal(changes.at(-1)?.numberOfDays,'2');
});
test('AC-017: TextField error remains in accessible name even when hints are not announced',()=>{
 const {TextField}=loadComponent('src/components/ui/TextField.tsx');const r=renderComponent(TextField,{label:'Ngân sách',required:true,errorText:'Nhập số nguyên dương',value:'0'});
 const field=r.records.find(x=>x.host==='TextInput');assert.match(field.accessibilityLabel,/Ngân sách. Lỗi: Nhập số nguyên dương/);assert.equal(field['aria-required'],true);assert.ok(field.style.minHeight>=48);
});
test('AC-111: expanded controls expose state while preserving disabled/busy action guard',()=>{
 const {ActionButton}=loadComponent('src/components/ui/ActionButton.tsx');const r=renderComponent(ActionButton,{label:'Phương tiện',expanded:true,busy:true,onPress(){throw Error('busy');}});
 const p=r.records.find(x=>x.host==='Pressable');assert.equal(p.accessibilityState.expanded,true);assert.equal(p.accessibilityState.disabled,true);assert.equal(p.accessibilityState.busy,true);p.onPress();
});
test('AC-111: five navigation destinations reflow for large text and retain names/selected semantics',()=>{
 const {BottomNavigationView}=loadComponent('src/components/ui/BottomNavigationView.tsx');
 try{setFontScale(1.299999952);const r=renderComponent(BottomNavigationView,{activeRoute:'/trip-input',onSelect(){}});const tabs=r.records.filter(x=>x.accessibilityRole==='tab');assert.equal(tabs.length,5);assert.equal(tabs.find(x=>x.accessibilityLabel==='AI Planner').accessibilityState.selected,true);assert.ok(r.records.some(x=>x.style.flexWrap==='wrap'));assert.equal(r.records.filter(x=>x.style.flexBasis==='30%').length,5);assert.ok(tabs.every(x=>x.style.minHeight>=48));}finally{setFontScale(1);}
});

test('navigation uses the mounted router context when the global imperative router is unavailable after activity recreation',()=>{
 const {BottomNavigation}=loadComponent('src/components/ui/BottomNavigation.tsx');
 const env=setNavigationEnvironment('/trip-input',{},true);
 try{const r=renderComponent(BottomNavigation);r.records.find(x=>x.accessibilityRole==='tab'&&x.accessibilityLabel==='Chuyến đi').onPress();assert.deepEqual(env.calls,['/saved-trips']);}finally{setNavigationEnvironment('/',{});}
});

test('AC-111: search input itself has the minimum touch target, not only its surrounding frame',()=>{
 const {HeritageSearchBar}=loadComponent('src/components/ui/HeritageSearchBar.tsx');let value;
 const r=renderComponent(HeritageSearchBar,{value:'',onChange:v=>value=v});const input=r.records.find(x=>x.host==='TextInput');assert.ok(input.style.minHeight>=48);assert.equal(input.accessibilityLabel,'Tìm địa điểm');input.onChangeText('Hội An');assert.equal(value,'Hội An');
});

test('AC-111: keyboard focus on a partly obscured button scrolls the entire control above the IME',async()=>{
 const {HeritagePage}=loadComponent('src/components/ui/HeritagePage.tsx');const calls=[];
 const env=setKeyboardEnvironment({bounds:{42:[0,470,100,80]}});
 try{const r=renderComponent(HeritagePage,{children:'QA',scrollRef:{current:{scrollTo:v=>calls.push(v)}}});const scroll=r.records.find(x=>x.host==='ScrollView');scroll.onScroll({nativeEvent:{contentOffset:{y:10}}});scroll.onFocus({nativeEvent:{target:42}});await new Promise(resolve=>setTimeout(resolve,240));assert.deepEqual(env.measured,[42]);assert.equal(calls.length,1);assert.ok(470+80-(calls[0].y-10)<500);assert.equal(calls[0].animated,false);}finally{env.restore();}
});

test('AC-111: rapid focus changes reveal the latest control rather than a stale input',async()=>{
 const {HeritagePage}=loadComponent('src/components/ui/HeritagePage.tsx');const calls=[];const env=setKeyboardEnvironment({bounds:{42:[0,470,100,80],43:[0,200,100,48]}});
 try{const r=renderComponent(HeritagePage,{children:'QA',scrollRef:{current:{scrollTo:v=>calls.push(v)}}});const scroll=r.records.find(x=>x.host==='ScrollView');scroll.onFocus({nativeEvent:{target:42}});scroll.onFocus({nativeEvent:{target:43}});await new Promise(resolve=>setTimeout(resolve,240));assert.deepEqual(env.measured,[43]);assert.deepEqual(calls,[]);}finally{env.restore();}
});

test('AC-111: missing keyboard geometry does not invent a scroll position',async()=>{
 const {HeritagePage}=loadComponent('src/components/ui/HeritagePage.tsx');const calls=[];const env=setKeyboardEnvironment({top:undefined,bounds:{42:[0,470,100,80]}});
 try{const r=renderComponent(HeritagePage,{children:'QA',scrollRef:{current:{scrollTo:v=>calls.push(v)}}});r.records.find(x=>x.host==='ScrollView').onFocus({nativeEvent:{target:42}});await new Promise(resolve=>setTimeout(resolve,240));assert.deepEqual(env.measured,[]);assert.deepEqual(calls,[]);}finally{env.restore();}
});
