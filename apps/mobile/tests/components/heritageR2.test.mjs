import assert from 'node:assert/strict';
import { test } from 'node:test';
import { loadComponent, renderComponent } from './renderHost.mjs';
const { HeritagePlannerScreen }=loadComponent('src/features/trip-input/HeritagePlannerScreen.tsx');
const empty={region:'',startDate:'',numberOfDays:'',travelerCount:'',budgetAmount:'',budgetBasis:''};
test('R2 Planner starts empty and blocks advance; choosing a photo retains the combined-region contract',()=>{
 let next;let calls=0;
 const {records}=renderComponent(HeritagePlannerScreen,{values:empty,todayAtDestination:'2026-12-07',onValuesChange:v=>next=v,onBudgetBasisChange(){},onBudgetAmountEdited(){},onGenerate(){calls++;}});
 assert.equal(records.find(r=>r.accessibilityLabel==='Tiếp tục').accessibilityState.disabled,true);
 assert.ok(records.filter(r=>r.host==='TextInput').every(r=>!r.value));
 records.find(r=>r.accessibilityLabel==='Chọn hành trình Đà Nẵng – Hội An từ Đà Nẵng').onPress();
 assert.equal(next.region,'Đà Nẵng – Hội An');
 assert.equal(next.numberOfDays,'');assert.equal(next.travelerCount,'');assert.equal(next.budgetAmount,'');assert.equal(calls,0);
});
test('R2 destination card opens the actual ID without fabricating rating or a free price',()=>{
 const {HeritageDestinationCard}=loadComponent('src/features/discovery/HeritageDestinationCard.tsx');
 let opened;
 const place={id:'real-id',name:'Chùa Cầu',region:'Hội An',tags:['di tích'],photoKey:null};
 const result=renderComponent(HeritageDestinationCard,{place,onOpen:id=>opened=id});
 result.records.find(r=>r.accessibilityLabel==='Khám phá Chùa Cầu').onPress();
 assert.equal(opened,'real-id');assert.doesNotMatch(result.html,/5\.0|Miễn phí/);
 assert.ok(result.records.some(r=>r.style.aspectRatio===1));
});
test('R2 cost summary keeps unknown ledger values unknown, not zero/free',()=>{
 const {TripCostSummary}=loadComponent('src/components/ui/TripCostSummary.tsx');
 const result=renderComponent(TripCostSummary,{itinerary:{inputSnapshot:{budget:{groupTotalVnd:3000000}},days:[{dayIndex:1,date:'2026-12-10',activities:[{id:'a'}]}]},validation:{costLedger:{totalLowVnd:null,totalHighVnd:null,complete:false,lines:[],unknownActivityIds:['a']}}});
 assert.match(result.html,/Chưa rõ/);assert.doesNotMatch(result.html,/Miễn phí|>0 VND/);
});

test('AC-043/044: daily summary uses ledger and keeps an incomplete day unknown after reopen',()=>{
 const {TripCostSummary}=loadComponent('src/components/ui/TripCostSummary.tsx');
 const itinerary={inputSnapshot:{budget:{groupTotalVnd:9999999}},days:[{dayIndex:1,date:'2026-12-10',activities:[{id:'a'}]},{dayIndex:2,date:'2026-12-11',activities:[{id:'b'}]}]};
 const archivedLedger={complete:false,totalLowVnd:null,totalHighVnd:null,unknownActivityIds:['b'],lines:[{activityId:'a',itemId:'admission',lowVnd:100000,highVnd:200000}]};
 const result=renderComponent(TripCostSummary,{itinerary,archivedLedger});
 assert.match(result.html,/Chi phí tham quan từng ngày/);assert.match(result.html,/100.000/);assert.match(result.html,/Chưa đủ chi phí/);assert.doesNotMatch(result.html,/9.999.999/);
});

test('AC-039/040/041: full-trip TripCostSummary shows full scope and within/risk/over budget states',()=>{
 const {TripCostSummary}=loadComponent('src/components/ui/TripCostSummary.tsx');
 const days=[{dayIndex:1,date:'2026-12-10',activities:[{id:'a1'}]}];
 const lines=[
  {activityId:'a1',itemId:'admission',lowVnd:100000,highVnd:100000},
  {activityId:'a1',itemId:'trip-policy:meals:danang-hoian-v1:day1',lowVnd:300000,highVnd:800000},
  {activityId:'a1',itemId:'trip-policy:transport:danang-hoian-v1:day1',lowVnd:120000,highVnd:200000},
 ];
 const ledger={complete:true,totalLowVnd:520000,totalHighVnd:1100000,unknownActivityIds:[],lines};
 const within=renderComponent(TripCostSummary,{itinerary:{inputSnapshot:{budget:{groupTotalVnd:1200000}},days},archivedLedger:ledger});
 assert.match(within.html,/Chi phí chuyến đi dự kiến/);assert.match(within.html,/Dự toán nằm trong ngân sách/);assert.match(within.html,/Dự toán từng ngày/);
 const risk=renderComponent(TripCostSummary,{itinerary:{inputSnapshot:{budget:{groupTotalVnd:600000}},days},archivedLedger:ledger});
 assert.match(risk.html,/Khoảng dự toán có thể vượt ngân sách/);
 const over=renderComponent(TripCostSummary,{itinerary:{inputSnapshot:{budget:{groupTotalVnd:400000}},days},archivedLedger:ledger});
 assert.match(over.html,/Khoảng dự toán vượt ngân sách/);
});

test('AC-016/042: ProposalReviewScreen renders unknown-transport proposal without ack bypass and disables accept',()=>{
 const {ProposalReviewScreen}=loadComponent('src/features/generation/ProposalReviewScreen.tsx');
 const itinerary={
  id:'p1',
  inputSnapshot:{region:'Đà Nẵng – Hội An',startDate:'2026-12-10',numberOfDays:1,travelerCount:2,budget:{rawAmount:'1500000',basis:'group',currency:'VND',groupTotalVnd:1500000}},
  days:[{dayIndex:1,date:'2026-12-10',activities:[{id:'a1',poiId:'poi1',name:'Phố cổ Hội An',start:'09:00',end:'11:30',duration:150,travelEstimate:null,priceEstimate:null}]}],
 };
 const validation={
  targetKind:'initial-proposal',targetId:'p1',revision:1,snapshotHash:'a'.repeat(64),datasetVersion:'r1',checkId:'c1',
  status:'unknown',
  conflicts:[{code:'ESTIMATED_TRIP_COST',severity:'soft',message:'Est',activityIds:['a1']}],
  requiredChecks:[{code:'LOCAL_TRANSPORT_COST_UNKNOWN',status:'unknown',message:'Missing transport',activityIds:['a1']}],
  costLedger:{currency:'VND',complete:false,totalLowVnd:null,totalHighVnd:null,knownLowVnd:460000,knownHighVnd:940000,unknownActivityIds:['a1'],lines:[{activityId:'a1',itemId:'trip-policy:meals:danang-hoian-v1:day1',lowVnd:300000,highVnd:700000,basis:'person',quantity:2,source:'https://vuivivudanang.vn/',checkedAt:'2026-12-08T00:00:00Z'}],coverage:{included:[],excluded:[],unknown:['Chưa chọn phương tiện']}},
 };
 const result=renderComponent(ProposalReviewScreen,{itinerary,validation,acknowledged:false,onAcknowledge(){},onAccept(){},onSave(){},onBack(){}});
 assert.match(result.html,/Phố cổ Hội An/);
 assert.match(result.html,/Chưa rõ/);
 assert.match(result.html,/460\.000/);
 assert.equal(result.records.find(r=>r.accessibilityLabel==='Chưa đủ dữ liệu để nhận lịch').accessibilityState.disabled,true);
 assert.equal(result.records.find(r=>r.accessibilityLabel==='Tôi đã xem lại lịch trình và chi phí dự kiến'),undefined);
});

test('SavedItineraryScreen shows Gemini origin from archived presentation metadata and preserves AC-083 unreadable alert',()=>{
 const {SavedItineraryScreen}=loadComponent('src/features/saved-itinerary/SavedItineraryScreen.tsx');
 const geminiTrip={
  id:'337b8748-6db1-4ea5-bfdc-edd640aad688',
  inputSnapshot:{region:'Đà Nẵng – Hội An',startDate:'2026-12-16',numberOfDays:2,travelerCount:2,budget:{rawAmount:'3000000',basis:'group',currency:'VND',groupTotalVnd:3000000}},
  days:[{dayIndex:1,date:'2026-12-16',activities:[]},{dayIndex:2,date:'2026-12-17',activities:[]}],
 };
 const management={status:'ready',records:[{title:'Kỳ nghỉ',itinerary:geminiTrip}],onManage(){},onRetryRead(){},onOpen(){}};
 const active=renderComponent(SavedItineraryScreen,{...management,preferredId:geminiTrip.id});
 assert.match(active.html,/Kỳ nghỉ/);
 assert.match(active.html,/Đổi tên/);
 assert.doesNotMatch(active.html,/Xóa chuyến đi/);
 assert.match(renderComponent(SavedItineraryScreen,management).html,/Xóa chuyến đi/);
 assert.doesNotMatch(renderComponent(SavedItineraryScreen,{...management,unreadableCount:1}).html,/Đổi tên|Xóa chuyến đi/);
 const withOrigin=renderComponent(SavedItineraryScreen,{status:'ready',records:[{schemaVersion:'0.2',itinerary:geminiTrip,savedAt:'2026-12-08T10:00:00Z',saveStatus:'saved'}],originsById:{[geminiTrip.id]:'gemini'},onRetryRead(){},onOpen(){}});
 assert.match(withOrigin.html,/Đề xuất bởi Gemini/);
 assert.doesNotMatch(withOrigin.html,/Chưa có thông tin nguồn tạo/);
 const withoutOrigin=renderComponent(SavedItineraryScreen,{status:'ready',records:[{schemaVersion:'0.2',itinerary:geminiTrip,savedAt:'2026-12-08T10:00:00Z',saveStatus:'saved'}],onRetryRead(){},onOpen(){}});
 assert.match(withoutOrigin.html,/Chưa có thông tin nguồn tạo/);
 const allCorrupt=renderComponent(SavedItineraryScreen,{status:'ready',records:[],unreadableCount:2,onRetryRead(){},onOpen(){}});
 assert.match(allCorrupt.html,/2 bản lưu chưa đọc được/);
 assert.doesNotMatch(allCorrupt.html,/Chuyến đi đầu tiên đang chờ bạn/);
});

test('SavedItineraryScreen stacks multi-trip selector chips full-width to prevent mid-word wrapping at large font scales',()=>{
 const {SavedItineraryScreen}=loadComponent('src/features/saved-itinerary/SavedItineraryScreen.tsx');
 const makeTrip=(id,startDate)=>({
  id,
  inputSnapshot:{region:'Đà Nẵng – Hội An',startDate,numberOfDays:2,travelerCount:2,budget:{rawAmount:'3000000',basis:'group',currency:'VND',groupTotalVnd:3000000}},
  days:[{dayIndex:1,date:startDate,activities:[]}],
 });
 const rendered=renderComponent(SavedItineraryScreen,{
  status:'ready',
  records:[
   {schemaVersion:'0.2',itinerary:makeTrip('t1','2026-12-20'),savedAt:'2026-12-09T10:00:00Z',saveStatus:'saved'},
   {schemaVersion:'0.2',itinerary:makeTrip('t2','2026-12-16'),savedAt:'2026-12-08T10:00:00Z',saveStatus:'saved'},
   {schemaVersion:'0.2',itinerary:makeTrip('t3','2026-12-10'),savedAt:'2026-12-07T10:00:00Z',saveStatus:'saved'},
   {schemaVersion:'0.2',itinerary:makeTrip('t4','2026-12-07'),savedAt:'2026-12-06T10:00:00Z',saveStatus:'saved'},
  ],
  onRetryRead(){},
  onOpen(){},
 });
 const radios=rendered.records.filter(r=>r.accessibilityRole==='radio');
 assert.equal(radios.length,4);
 assert.ok(radios.every(r=>r.style.minHeight>=48));
 assert.match(rendered.html,/width:100%/);
});
