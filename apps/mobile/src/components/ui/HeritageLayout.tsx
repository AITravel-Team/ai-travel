import { ScrollView, Text, View, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { ReactNode, RefObject, ComponentRef } from 'react';
import { BottomNavigation } from './BottomNavigation';
import { IconButton } from './IconButton';
import { useComponentTypography } from './ComponentTypography';
import { semanticTheme as t } from '../../theme';
export interface HeritageLayoutProps {
  title:string;subtitle?:string;children?:ReactNode;actions?:ReactNode;
  scrollRef?:RefObject<ComponentRef<typeof ScrollView>|null>;badge?:string;onBack?:()=>void;hideNavigation?:boolean;
}
export function HeritageLayout({title,subtitle,children,actions,scrollRef,onBack,hideNavigation=false}:HeritageLayoutProps){
  const type=useComponentTypography();return <SafeAreaView edges={['top','bottom']} style={{flex:1,backgroundColor:t.color.surface.canvas}}><KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==='ios'?'padding':undefined}>
    <ScrollView showsVerticalScrollIndicator={false} ref={scrollRef} keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingHorizontal:t.spacing.screenInset,paddingTop:Platform.OS==='web'?(onBack?48:64):t.spacing.lg,paddingBottom:t.spacing.lg,gap:t.spacing.lg,width:'100%',maxWidth:600,alignSelf:'center'}}>
      {onBack&&<IconButton label="Quay lại" source={require('../../assets/figma/back.png')} onPress={onBack}/>}
      <Text accessibilityRole="header" style={{...type.title,color:t.color.text.primary}}>{title}</Text>
      {!!subtitle&&<Text style={{...type.body,color:t.color.text.secondary}}>{subtitle}</Text>}
      {children}
    </ScrollView>
    {!!actions&&<View style={{paddingHorizontal:t.spacing.screenInset,paddingTop:t.spacing.sm,paddingBottom:t.spacing.md,gap:t.spacing.md,width:'100%',maxWidth:600,alignSelf:'center',backgroundColor:t.color.surface.canvas}}>{actions}</View>}
    {!hideNavigation&&<BottomNavigation/>}
  </KeyboardAvoidingView></SafeAreaView>;
}
