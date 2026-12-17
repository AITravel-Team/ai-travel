import {budgetState,dayCostBreakdown} from '@ai-travel/domain';
import { Text, View } from 'react-native';
import type { Itinerary, ValidationResult, CostLedger } from '@ai-travel/domain';
import { useComponentTypography } from './ComponentTypography';
import { semanticTheme as t, v5 } from '../../theme';
export function TripCostSummary({itinerary,validation,archivedLedger}:{itinerary:Itinerary;validation?:ValidationResult;archivedLedger?:CostLedger}){
 const type=useComponentTypography();const ledger=validation?.costLedger??archivedLedger;
 const fullTrip=!!ledger?.complete&&ledger.lines.some(line=>line.itemId.startsWith('trip-policy:meals:'))&&ledger.lines.some(line=>line.itemId.startsWith('trip-policy:transport:'));
 const incompleteTrip=ledger && !ledger.complete && (
   ledger.lines.some(line=>line.itemId?.startsWith('trip-policy:')) ||
   validation?.requiredChecks?.some(c=>['MEAL_COST_UNKNOWN','LOCAL_TRANSPORT_COST_UNKNOWN'].includes(c.code))
 );
 const daily=ledger?dayCostBreakdown(itinerary,ledger):[];
 const format=(n:number|null|undefined)=>n==null?'Chưa rõ':n.toLocaleString('vi-VN');
 const state=ledger&&Number.isFinite(itinerary.inputSnapshot.budget?.groupTotalVnd)?budgetState(ledger,itinerary.inputSnapshot.budget.groupTotalVnd):null;
 const stateLabel=state==='within'?(fullTrip?'Dự toán nằm trong ngân sách':'Phần chi phí đã tính nằm trong ngân sách'):state==='risk'?'Khoảng dự toán có thể vượt ngân sách':state==='over'?'Khoảng dự toán vượt ngân sách':state==='unknown'?'Chưa đủ dữ liệu để đối chiếu tổng ngân sách':null;
 const partialKnown=!!ledger&&!ledger.complete&&ledger.lines.length>0&&typeof ledger.knownLowVnd==='number'&&typeof ledger.knownHighVnd==='number'&&ledger.knownHighVnd>0;
 return <View style={{gap:t.spacing.md}}><View style={{flexDirection:'row',gap:v5.space.md,alignItems:'stretch'}}>
  <View style={{backgroundColor:v5.colors.surface,flex:1,minWidth:0,gap:v5.space.sm,padding:v5.space.md,borderWidth:1,borderColor:t.color.border.subtle,borderRadius:v5.radius.card}}>
   <Text style={{...type.caption,color:t.color.text.secondary}}>{ledger?(fullTrip||incompleteTrip?'Chi phí chuyến đi dự kiến':'Chi phí tham quan dự kiến'):'Ngân sách cả nhóm'}</Text>
   <Text style={{...type.numeric,...v5.type.headlineMedium,color:v5.colors.primary}}>{ledger?(ledger.complete&&ledger.totalLowVnd!=null&&ledger.totalHighVnd!=null?`${format(ledger.totalLowVnd)} – ${format(ledger.totalHighVnd)} VND`:'Chưa rõ'):`${format(itinerary.inputSnapshot.budget.groupTotalVnd)} VND`}</Text>
   {stateLabel&&<Text style={{...type.caption,color:state==='within'?t.color.text.primary:t.color.feedback.warning.foreground}}>{stateLabel}</Text>}
   {partialKnown&&<Text style={{...type.caption,color:t.color.text.secondary}}>Phần đã biết (chưa gồm khoản thiếu): {format(ledger.knownLowVnd)} – {format(ledger.knownHighVnd)} VND</Text>}
   <Text style={{...type.caption,color:t.color.text.secondary}}>{ledger?(incompleteTrip?'Dự toán còn thiếu khoản chi. Chưa thể kết luận tổng tiền có nằm trong ngân sách.':fullTrip?'Gồm tham quan, ăn uống và di chuyển nội vùng; không gồm lưu trú hoặc đi đến/rời khu vực.':'Khoảng tham khảo; chưa gồm ăn uống, lưu trú và di chuyển.'):'Không phải tổng chi phí thực tế.'}</Text>
  </View>
 </View>
 {daily.length>0&&<View style={{gap:v5.space.md,padding:v5.space.lg,borderRadius:v5.radius.card,backgroundColor:v5.colors.low}}>
  <Text style={{...type.label,color:t.color.text.secondary}}>{fullTrip||incompleteTrip?'Dự toán từng ngày':'Chi phí tham quan từng ngày'}</Text>
  {daily.map(day=><View key={day.dayIndex} style={{flexDirection:'row',gap:t.spacing.sm,justifyContent:'space-between'}}>
   <Text style={{...type.caption,color:t.color.text.secondary}}>Ngày {day.dayIndex}</Text>
   <Text style={{...type.numericSmall,color:t.color.text.primary,flexShrink:1}}>{day.complete?`${format(day.totalLowVnd)} – ${format(day.totalHighVnd)} VND`:'Chưa đủ chi phí'}</Text>
  </View>)}
 </View>}
 </View>;
}
