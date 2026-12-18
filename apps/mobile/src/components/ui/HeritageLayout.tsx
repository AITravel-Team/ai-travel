import { ScrollView, View, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { ReactNode, RefObject, ComponentRef } from 'react';
import { BottomNavigation } from './BottomNavigation';
import { AppHeader } from './V5Primitives';

import { semanticTheme as t, v5 } from '../../theme';
export interface HeritageLayoutProps {
  title:string;subtitle?:string;children?:ReactNode;actions?:ReactNode;
  scrollRef?:RefObject<ComponentRef<typeof ScrollView>|null>;badge?:string;onBack?:()=>void;hideNavigation?:boolean;
}
export function HeritageLayout({title,subtitle,children,actions,scrollRef,onBack,hideNavigation=false}:HeritageLayoutProps){
  return <SafeAreaView edges={v5.layout.edges} style={{flex:1,backgroundColor:t.color.surface.canvas}}><KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==='ios'?'padding':undefined}>
    <ScrollView showsVerticalScrollIndicator={false} ref={scrollRef} keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingHorizontal:t.spacing.screenInset,paddingTop:Platform.OS==='web'?v5.layout.webTop:t.spacing.lg,paddingBottom:t.spacing.lg,gap:t.spacing.lg,width:'100%',maxWidth:Platform.OS==='web'?v5.layout.webMaxWidth:v5.layout.maxWidth,alignSelf:'center'}}>
      <AppHeader title={title} subtitle={subtitle} onBack={onBack}/>
      {children}
    </ScrollView>
    {!!actions&&<View style={{paddingHorizontal:t.spacing.screenInset,paddingTop:t.spacing.sm,paddingBottom:t.spacing.md,gap:t.spacing.md,width:'100%',maxWidth:Platform.OS==='web'?v5.layout.webMaxWidth:v5.layout.maxWidth,alignSelf:'center',backgroundColor:t.color.surface.canvas}}>{actions}</View>}
    {!hideNavigation&&<BottomNavigation/>}
  </KeyboardAvoidingView></SafeAreaView>;
}
