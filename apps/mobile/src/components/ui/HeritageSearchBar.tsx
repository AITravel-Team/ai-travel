import { useState } from 'react';
import { Image, TextInput, View } from 'react-native';
import { useComponentTypography } from './ComponentTypography';
import { semanticTheme as t } from '../../theme';
export function HeritageSearchBar({value,onChange}:{value:string;onChange:(value:string)=>void}){
  const type=useComponentTypography();const [focus,setFocus]=useState(false);
  return <View style={{minHeight:48,borderWidth:1,borderColor:focus?t.color.action.primary:t.color.border.control,borderRadius:t.radius.control,paddingHorizontal:t.spacing.lg,flexDirection:'row',alignItems:'center',gap:t.spacing.md,backgroundColor:t.color.surface.default}}><Image source={require('../../assets/r2/search.png')} accessible={false} style={{width:24,height:24}}/><TextInput accessibilityLabel="Tìm địa điểm" placeholder="Tìm địa điểm" placeholderTextColor={t.color.text.secondary} value={value} onChangeText={onChange} onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)} autoCorrect={false} style={{...type.body,fontSize:16,minHeight:t.layout.controlMinHeight,flex:1,minWidth:0,color:t.color.text.primary}}/></View>;
}
