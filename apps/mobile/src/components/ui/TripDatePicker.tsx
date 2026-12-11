import {createElement,forwardRef,useImperativeHandle,useRef,useState} from 'react';
import {Platform,Text,TextInput,View} from 'react-native';
import type {ComponentRef} from 'react';
import {TextField} from './TextField';
import {ActionButton} from './ActionButton';
import {semanticTheme as t} from '../../theme';
export const TripDatePicker=forwardRef<ComponentRef<typeof TextInput>,{value:string;onChange:(value:string)=>void;minimum?:string;errorText?:string;disabled?:boolean}>(function TripDatePicker({value,onChange,minimum,errorText,disabled},ref){
 const [open,setOpen]=useState(false);const input=useRef<HTMLInputElement|null>(null);const native=useRef<ComponentRef<typeof TextInput>>(null);
 useImperativeHandle(ref,()=>({focus:()=>{if(Platform.OS==='web')input.current?.focus();else native.current?.focus();}} as ComponentRef<typeof TextInput>));
 const date=(v:string)=>{const [y,m,d]=v.split('-').map(Number);return new Date(y!,m!-1,d!,12);};
 if(Platform.OS==='web')return <View style={{gap:t.spacing.sm}}><Text style={{color:t.color.text.primary}}>Ngày khởi hành</Text>{createElement('input',{ref:input,type:'date','aria-label':'Ngày khởi hành, bắt buộc'+(errorText?'. Lỗi: '+errorText:''),'aria-invalid':!!errorText,'aria-required':true,value,min:minimum,disabled,onChange:(e:{target:{value:string}})=>onChange(e.target.value),onInput:(e:{currentTarget:{value:string}})=>onChange(e.currentTarget.value),style:{minHeight:48,padding:12,borderRadius:14,border:'1px solid '+t.color.border.control,background:t.color.surface.default,color:t.color.text.primary,font:'inherit',boxSizing:'border-box',width:'100%'}})}{!!errorText&&<Text style={{color:t.color.feedback.error.foreground}}>{errorText}</Text>}</View>;
 const Picker=open?require('@react-native-community/datetimepicker').default:null;
 return <View style={{gap:t.spacing.sm}}><TextField ref={native} label="Ngày đi" accessibilityLabel="Ngày khởi hành, bắt buộc" value={value} onChangeText={onChange} placeholder="YYYY-MM-DD" editable={!disabled} errorText={errorText}/><ActionButton label="Chọn ngày trên lịch" variant="outline" disabled={disabled} onPress={()=>setOpen(true)}/>{open&&Picker&&<Picker mode="date" value={/^\d{4}-\d{2}-\d{2}$/.test(value)?date(value):minimum?date(minimum):new Date()} minimumDate={minimum?date(minimum):undefined} onChange={(event:{type:string},selected?:Date)=>{if(Platform.OS==='android')setOpen(false);if(event.type==='set'&&selected)onChange([selected.getFullYear(),String(selected.getMonth()+1).padStart(2,'0'),String(selected.getDate()).padStart(2,'0')].join('-'));}}/>}{open&&Platform.OS==='ios'&&<ActionButton label="Xong" onPress={()=>setOpen(false)}/>}</View>;
});
