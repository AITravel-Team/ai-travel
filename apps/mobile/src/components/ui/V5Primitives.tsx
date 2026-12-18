import type { ReactNode } from 'react';
import { Animated, Pressable, StyleSheet, Text, View } from 'react-native';
import { useState } from 'react';
import { semanticTheme as t, v5 } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
import { IconButton } from './IconButton';
import { FocusRing } from './FocusRing';
import { useHoverFeedback } from './useHoverFeedback';

export function Card({children, raised=false}: {children:ReactNode; raised?:boolean}) {
  return <View style={[{
    padding:v5.space.lg, gap:v5.space.md, borderRadius:v5.radius.card,
    borderWidth:1, borderColor:v5.colors.divider, backgroundColor:v5.colors.surface,
  },raised && v5.shadow]}>{children}</View>;
}

export function Chip({label,selected,disabled=false,onPress}:{
  label:string; selected:boolean; disabled?:boolean; onPress:()=>void;
}) {
  const type=useComponentTypography();
  const [focus,setFocus]=useState(false);
  const {hoverProgress,lift,onHoverIn,onHoverOut}=useHoverFeedback();
  return <Animated.View style={{maxWidth:'100%',position:'relative',transform:[{translateY:lift}]}}>
    <FocusRing visible={focus&&!disabled}/>
    <Pressable accessibilityRole="button" accessibilityLabel={label} aria-pressed={selected}
      accessibilityState={{selected,disabled}} disabled={disabled}
      onFocus={()=>setFocus(true)} onBlur={()=>setFocus(false)}
      onHoverIn={()=>{if(!disabled)onHoverIn();}}
      onHoverOut={onHoverOut}
      onPress={()=>{if(!disabled) onPress();}}
      style={({pressed})=>({
        minHeight:v5.touch, minWidth:v5.touch, paddingHorizontal:v5.space.md,
        paddingVertical:v5.space.sm, justifyContent:'center', borderRadius:v5.radius.sm,
        overflow:'hidden',
        backgroundColor:disabled?v5.colors.muted:selected?v5.colors.primary:
          focus||pressed?v5.colors.successSurface:v5.colors.low,
      })}>
      <Animated.View pointerEvents="none" style={[StyleSheet.absoluteFill,{
        backgroundColor:selected?v5.colors.surface:v5.colors.successSurface,
        opacity:hoverProgress.interpolate({inputRange:[0,1],outputRange:[0,selected?0.16:0.62]}),
      }]}/>
      <View style={{flexDirection:'row',alignItems:'center',justifyContent:'center',gap:v5.space.xs}}>
        {selected&&<Text accessible={false} style={{...type.label,color:v5.colors.surface}}>✓</Text>}
        <Text style={{...type.label,textAlign:'center',color:disabled?v5.colors.secondary:
          selected?v5.colors.surface:focus?v5.colors.primary:v5.colors.text}}>{label}</Text>
      </View>
    </Pressable>
  </Animated.View>;
}

export function Badge({label,tone='info'}:{
  label:string; tone?:keyof typeof t.color.feedback;
}) {
  const palette=t.color.feedback[tone];
  const type=useComponentTypography();
  return <View style={{alignSelf:'flex-start',maxWidth:'100%',paddingHorizontal:v5.space.sm,
    paddingVertical:v5.space.xs,borderRadius:v5.radius.sm,backgroundColor:palette.surface}}>
    <Text style={{...type.label,color:palette.foreground}}>{label}</Text>
  </View>;
}

export function AppHeader({title,subtitle,onBack}:{
  title:string; subtitle?:string; onBack?:()=>void;
}) {
  const type=useComponentTypography();
  return <View style={{gap:v5.space.sm}}>
    <View style={{flexDirection:'row',alignItems:'center',gap:v5.space.md}}>
      {onBack&&<View><IconButton label="Quay lại" source={require('../../assets/figma/back.png')} onPress={onBack}/></View>}
      <Text accessibilityRole="header" style={{...type.title,flex:1,color:v5.colors.text}}>{title}</Text>
    </View>
    {!!subtitle&&<Text style={{...type.body,color:v5.colors.secondary}}>{subtitle}</Text>}
  </View>;
}

export function EmptyState({title,detail,action}:{
  title:string; detail?:string; action?:ReactNode;
}) {
  const type=useComponentTypography();
  return <Card>
    <Text accessibilityRole="header" style={{...type.section,textAlign:'center',color:v5.colors.primary}}>{title}</Text>
    {!!detail&&<Text style={{...type.body,textAlign:'center',color:v5.colors.secondary}}>{detail}</Text>}
    {action}
  </Card>;
}
