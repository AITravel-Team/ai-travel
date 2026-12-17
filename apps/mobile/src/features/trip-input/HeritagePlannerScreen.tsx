import { v5 } from '../../theme';
import { Card, Badge } from '../../components/ui/V5Primitives';
import { useEffect, useRef, useState } from 'react';
import type { ComponentRef } from 'react';
import { AccessibilityInfo, findNodeHandle, Keyboard, Platform, ScrollView, Image, Pressable, Text, TextInput, View, useWindowDimensions } from 'react-native';
import type { TripInputScreenProps } from './TripInputScreen';
import type { TripInputFormValues } from './validateTripInput';
import { getGroupTotalVnd, prepareTripInputForValidation, validateTripInput } from './validateTripInput';
import { HeritagePage } from '../../components/ui/HeritagePage';
import { heritagePhotos } from '../../components/ui/HeritageMedia';
import { TripDatePicker } from '../../components/ui/TripDatePicker';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { TextField } from '../../components/ui/TextField';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t } from '../../theme';
import { heritage as h } from '../../theme/heritage';
const region='Đà Nẵng – Hội An';
function Stepper({label,value,onChange,max,errorText}:{label:string;value:string;onChange:(v:string)=>void;max:number;errorText?:string}){
  const type=useComponentTypography();const {fontScale}=useWindowDimensions();const n=Number(value);return <View style={{flexDirection:'row',alignItems:'center',minHeight:48,gap:t.spacing.sm}}>
    <Text style={{...type.bodyStrong,flex:1,color:t.color.text.primary}}>{label}</Text>
    <Pressable accessibilityRole="button" accessibilityLabel={'Giảm '+label.toLowerCase()} accessibilityState={{disabled:!value||n<=1}} disabled={!value||n<=1} onPress={()=>onChange(String(n-1))} style={{minWidth:48,minHeight:48,alignItems:'center',justifyContent:'center'}}><Text style={{...type.bodyStrong,color:!value||n<=1?t.color.text.disabled:t.color.action.primary}}>−</Text></Pressable>
    <TextInput accessibilityLabel={label+', bắt buộc'+(errorText?'. Lỗi: '+errorText:'')} aria-required aria-invalid={!!errorText} value={value} onChangeText={onChange} keyboardType="number-pad" placeholder={label==='Số ngày'?'1–3':'1–10'} placeholderTextColor={t.color.text.secondary} style={{...type.body,width:t.layout.controlMinHeight*Math.max(1,fontScale),textAlign:'center',minHeight:48,color:t.color.text.primary}}/>
    <Pressable accessibilityRole="button" accessibilityLabel={'Tăng '+label.toLowerCase()} accessibilityState={{disabled:n>=max}} disabled={n>=max} onPress={()=>onChange(String(value?Math.min(n+1,max):1))} style={{minWidth:48,minHeight:48,alignItems:'center',justifyContent:'center'}}><Text style={{...type.bodyStrong,color:n>=max?t.color.text.disabled:t.color.action.primary}}>+</Text></Pressable>
  </View>;
}
export function HeritagePlannerScreen({values:storedValues,onValuesChange,onBudgetAmountEdited,onGenerate,todayAtDestination,canonicalGroupTotalVnd,isSubmitting=false}:TripInputScreenProps){
  const type=useComponentTypography();const [step,setStep]=useState(1);const [transportOpen,setTransportOpen]=useState(false);const [preferencesOpen,setPreferencesOpen]=useState(false);
  const titleRef=useRef<ComponentRef<typeof Text>>(null);
  const scrollRef=useRef<ComponentRef<typeof ScrollView>>(null);
  useEffect(()=>{
    let active=true;
    Keyboard.dismiss();
    scrollRef.current?.scrollTo({y:0,animated:false});
    const timer=setTimeout(()=>{
      if(Platform.OS==='web') (titleRef.current as unknown as {focus?:()=>void})?.focus?.();
      else void AccessibilityInfo.isScreenReaderEnabled().then(enabled=>{
        if(!active||!enabled||!titleRef.current)return;
        const tag=findNodeHandle(titleRef.current);if(tag)AccessibilityInfo.setAccessibilityFocus(tag);
      });
    },150);
    return ()=>{active=false;clearTimeout(timer);};
  },[step]);
  // Existing per-person drafts are presented as their equivalent group total.
  // Never reinterpret a stored per-person amount as a group amount.
  const priorTotal=canonicalGroupTotalVnd??(storedValues.budgetBasis==='person'?getGroupTotalVnd(storedValues.budgetAmount,'person',Number(storedValues.travelerCount)):undefined);
  const values:TripInputFormValues={...storedValues,budgetBasis:'group',budgetAmount:priorTotal!==undefined?String(priorTotal):storedValues.budgetAmount};
  const update=(field:keyof TripInputFormValues,value:string)=>{
    if(field==='budgetAmount')onBudgetAmountEdited();
    onValuesChange({...values,[field]:value,budgetBasis:'group'});
  };
  const total=getGroupTotalVnd(values.budgetAmount,'group',Number(values.travelerCount));
  const validation=validateTripInput(prepareTripInputForValidation(values),{todayAtDestination});
  const errors=validation.ready?{}:validation.fieldErrors;
  const stepReady=step===1?!validation.contextError&&!['region','startDate','numberOfDays','travelerCount'].some(k=>Object.hasOwn(errors,k)):validation.ready;
  const selected=(values.optionalPreferences??'').split(',').map(v=>v.trim()).filter(Boolean);
  const toggle=(label:string)=>update('optionalPreferences',(selected.includes(label)?selected.filter(x=>x!==label):[...selected,label]).join(', '));
  const title=step===1?'Bạn muốn đi đâu?':step===2?'Ngân sách chuyến đi':'Đi theo cách của bạn';
  const subtitle=step===1?'Chọn hành trình kết hợp Đà Nẵng và Hội An.':step===2?'Nhập tổng ngân sách dành cho tất cả người tham gia.':'Sở thích và phương tiện là tùy chọn.';
  const fieldNames:Record<string,string>={region:'chọn Đà Nẵng và Hội An',startDate:'chọn ngày khởi hành hợp lệ',numberOfDays:'nhập số ngày từ 1 đến 3',travelerCount:'nhập số người từ 1 đến 10',budgetAmount:'nhập tổng ngân sách hợp lệ'};
  const relevant=step===1?['region','startDate','numberOfDays','travelerCount']:['budgetAmount'];
  const incomplete=relevant.filter(k=>Object.hasOwn(errors,k)).map(k=>fieldNames[k]);
  const blockedReason=validation.contextError?'Chưa xác định được ngày hiện tại tại điểm đến.':incomplete.length?'Cần hoàn thành: '+incomplete.join('; ')+'.':undefined;
  return <HeritagePage scrollRef={scrollRef}>
    <Text style={{...type.label,fontSize:13,color:t.color.text.primary}}>AI TRAVEL · Bước {step}/3</Text>
    <View accessible={false} style={{flexDirection:'row',gap:v5.space.xs}}>
      {[1,2,3].map(index=><View key={index} style={{height:v5.space.xs,flex:1,borderRadius:v5.radius.full,backgroundColor:index<=step?v5.colors.primary:v5.colors.divider}}/>)}
    </View>
    <Text ref={titleRef} accessible accessibilityRole="header" tabIndex={-1} style={{...type.title,...v5.type.displayMobile,color:v5.colors.primary}}>{title}</Text>
    <Text style={{...type.body,color:t.color.text.secondary}}>{subtitle}</Text>
    {step===1?<>
      <View style={{flexDirection:'row',gap:h.layout.gap}}>{(['bridge','oldTown'] as const).map((photo,i)=><Pressable key={photo} accessibilityRole="button" accessibilityLabel={'Chọn hành trình Đà Nẵng – Hội An từ '+(i?'Hội An':'Đà Nẵng')} accessibilityState={{selected:values.region===region}} onPress={()=>update('region',values.region===region?'':region)} style={{flex:1,minWidth:48,gap:t.spacing.sm}}><View style={{aspectRatio:1.55,borderRadius:v5.radius.card,overflow:'hidden',borderWidth:values.region===region?2:0,borderColor:t.color.action.primary}}><Image accessible={false} source={heritagePhotos[photo]} resizeMode="cover" style={{width:'100%',height:'100%'}}/></View><Text style={{...type.bodyStrong,color:t.color.text.primary}}>{i?'Hội An':'Đà Nẵng'}</Text><Text style={{...type.caption,color:t.color.text.secondary}}>{values.region===region?'Đã chọn cả hai khu vực':'Chưa chọn'}</Text></Pressable>)}</View>
      <Pressable accessibilityRole="checkbox" accessibilityLabel="Chọn Đà Nẵng và Hội An" accessibilityState={{checked:values.region===region}} aria-checked={values.region===region} onPress={()=>update('region',values.region===region?'':region)} style={{minHeight:v5.touch,paddingHorizontal:v5.space.md,backgroundColor:values.region===region?v5.colors.successSurface:v5.colors.surface,borderRadius:v5.radius.control,flexDirection:'row',alignItems:'center',justifyContent:'space-between'}}><Text style={{...type.bodyStrong,color:t.color.text.primary}}>Đà Nẵng &amp; Hội An</Text><Text style={{...type.body,color:t.color.text.secondary}}>{values.region===region?'Đã chọn ✓':'Chưa chọn'}</Text></Pressable>
      <TripDatePicker value={values.startDate} onChange={v=>update('startDate',v)} minimum={todayAtDestination} errorText={values.startDate&&errors.startDate?'Chọn ngày hợp lệ, không trước hôm nay.':undefined}/>
      <Card>
      <Stepper label="Số ngày" value={values.numberOfDays} onChange={v=>update('numberOfDays',v)} max={3} errorText={values.numberOfDays&&errors.numberOfDays?'Số ngày phải là số nguyên từ 1 đến 3.':undefined}/>
      <Stepper label="Số người" value={values.travelerCount} onChange={v=>update('travelerCount',v)} max={10} errorText={values.travelerCount&&errors.travelerCount?'Số người phải là số nguyên từ 1 đến 10.':undefined}/>
      </Card>
      {(['numberOfDays','travelerCount'] as const).map(field=>values[field]&&errors[field]?<Text key={field} accessibilityLiveRegion="polite" style={{...type.caption,color:t.color.feedback.error.foreground}}>{field==='numberOfDays'?'Số ngày phải là số nguyên từ 1 đến 3.':'Số người phải là số nguyên từ 1 đến 10.'}</Text>:null)}
      {validation.contextError&&<Text style={{...type.caption,color:t.color.text.secondary}}>Chưa xác định được ngày hiện tại tại điểm đến. Vui lòng thử lại.</Text>}
    </>:step===2?<>
      <Badge label={`${values.region} · ${values.numberOfDays} ngày · ${values.travelerCount} người`}/>
      <Card>
      <Text style={{...type.label,fontSize:13,color:t.color.text.primary}}>Tổng ngân sách chuyến đi · VND</Text>
      <TextField label="" accessibilityLabel="Tổng ngân sách chuyến đi bằng VND, bắt buộc" placeholder="Nhập tổng tiền cả nhóm" keyboardType="number-pad" errorText={values.budgetAmount&&errors.budgetAmount?'Ngân sách phải là số nguyên dương trong giới hạn số tiền hợp lệ.':undefined} required value={values.budgetAmount} onChangeText={v=>update('budgetAmount',v)}/>
      <Text style={{...type.label,fontSize:13,color:t.color.text.primary}}>Dự kiến mỗi người</Text>
      <Text style={{...type.section,color:t.color.text.primary}}>{total!==undefined?`${total%Number(values.travelerCount)?'≈ ':''}${Math.round(total/Number(values.travelerCount)).toLocaleString('vi-VN')} đ`:'Chưa có ngân sách'}</Text>
      </Card>
      <Text style={{...type.bodyStrong,color:t.color.text.primary}}>Chọn nhanh ngân sách</Text>
      <View style={{flexDirection:'row',gap:h.layout.gap}}>{[1000000,3000000].map(amount=><View key={amount} style={{flex:1}}><ActionButton label={amount.toLocaleString('vi-VN')+' đ'} variant="outline" onPress={()=>update('budgetAmount',String(amount))}/></View>)}</View>
      <Text style={{...type.caption,color:t.color.text.secondary}}>Gồm ăn uống, vé tham quan và di chuyển nội vùng. Không gồm lưu trú, đi/đến vùng và chi cá nhân. Dự toán có thể chưa đủ các khoản này nếu nguồn dữ liệu còn thiếu.</Text>
    </>:<>
      <Text style={{...type.bodyStrong,color:t.color.text.primary}}>Bạn thích trải nghiệm nào?</Text>
      <View style={{gap:v5.space.sm}}>{['Văn hóa & di sản','Biển & thiên nhiên','Ẩm thực địa phương'].map(label=><Pressable key={label} accessibilityRole="checkbox" accessibilityLabel={label} accessibilityState={{checked:selected.includes(label)}} aria-checked={selected.includes(label)} onPress={()=>toggle(label)} style={{minWidth:0,minHeight:v5.touch,borderWidth:1,borderColor:selected.includes(label)?v5.colors.primary:v5.colors.divider,borderRadius:v5.radius.control,backgroundColor:selected.includes(label)?v5.colors.successSurface:v5.colors.surface,padding:v5.space.md,alignItems:'flex-start',justifyContent:'center'}}><Text style={{...type.label,textAlign:'center',color:t.color.text.primary}}>{selected.includes(label)?'✓ ':''}{label}</Text></Pressable>)}</View>
      <TextAction expanded={preferencesOpen} label="Sở thích khác · tùy chọn" onPress={()=>setPreferencesOpen(!preferencesOpen)}/>
      {preferencesOpen&&<TextField label="Sở thích của bạn" value={values.optionalPreferences??''} onChangeText={v=>update('optionalPreferences',v)}/>}
      <Text style={{...type.bodyStrong,color:t.color.text.primary}}>Phương tiện di chuyển</Text>
      <ActionButton expanded={transportOpen} accessibilityLabel={'Phương tiện di chuyển: '+(values.transport||'Chưa quyết định')} label={values.transport||'Chưa quyết định'} variant="outline" onPress={()=>setTransportOpen(!transportOpen)}/>
      {transportOpen&&<View style={{gap:t.spacing.sm}}>{['Xe máy','Ô tô','Đi bộ','Chưa quyết định'].map(label=><TextAction key={label} label={label} onPress={()=>{update('transport',label==='Chưa quyết định'?'':label);setTransportOpen(false);}}/>) }<TextField label="Phương tiện khác · tùy chọn" value={values.transport??''} onChangeText={v=>update('transport',v)}/></View>}
      <Card><Text style={{...type.section,color:v5.colors.primary}}>Tóm tắt chuyến đi</Text>
      <Text style={{...type.body,color:t.color.text.primary}}>{values.region} · {values.startDate}{'\n'}{values.numberOfDays} ngày · {values.travelerCount} người · Ngân sách {total?.toLocaleString('vi-VN')} đ</Text></Card>
      <Text style={{...type.caption,color:t.color.text.secondary}}>Thông tin chuyến đi được gửi đến dịch vụ AI. Bạn sẽ xem lại trước khi nhận và lưu lịch.</Text>
    </>}
    {!stepReady&&blockedReason&&<Text accessibilityLiveRegion="polite" style={{...type.caption,color:t.color.text.secondary}}>{blockedReason}</Text>}
    <ActionButton accessibilityHint={!stepReady?blockedReason:undefined} label={step===3?'Tạo lịch trình':'Tiếp tục'} disabled={!stepReady||isSubmitting} busy={isSubmitting} onPress={()=>{if(step<3)setStep(step+1);else if(validation.ready)onGenerate(validation.value);}}/>
    {step>1&&<TextAction label="Quay lại" onPress={()=>setStep(step-1)}/>}
  </HeritagePage>;
}
