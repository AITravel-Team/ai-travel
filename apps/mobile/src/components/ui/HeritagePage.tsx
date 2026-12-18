import { ScrollView, View, Platform, KeyboardAvoidingView, Keyboard, TextInput, UIManager } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useEffect, useRef, useState } from 'react';
import type { ReactNode, RefObject, ComponentRef } from 'react';
import { BottomNavigation } from './BottomNavigation';
import { semanticTheme as t, v5 } from '../../theme';
import { heritage as h } from '../../theme/heritage';
export function HeritagePage({children,actions,navigation,inset=h.layout.inset,scrollRef}:{children:ReactNode;actions?:ReactNode;navigation?:ReactNode;inset?:number;scrollRef?:RefObject<ComponentRef<typeof ScrollView>|null>}) {
  const internalScrollRef=useRef<ComponentRef<typeof ScrollView>>(null);
  const pageRef=scrollRef??internalScrollRef;
  const contentMaxWidth=Platform.OS==='web'?v5.layout.webMaxWidth:v5.layout.maxWidth;
  const offset=useRef(0);
  const focusedTarget=useRef<number|undefined>(undefined);
  const [keyboardInset,setKeyboardInset]=useState(0);
  const focusTimer=useRef<ReturnType<typeof setTimeout>|undefined>(undefined);
  const revealFocusedControl=(keyboardTop?:number)=>{
    if(focusTimer.current)clearTimeout(focusTimer.current);
    focusTimer.current=setTimeout(()=>{
      const top=Keyboard.metrics()?.screenY??keyboardTop;
      if(top===undefined)return;
      const reveal=(_x:number,y:number,_width:number,height:number)=>{
        if(height<=0)return;
        const overflow=y+height+t.spacing.lg-top;
        if(overflow>0)pageRef.current?.scrollTo({y:offset.current+overflow,animated:false});
      };
      // Keyboard focus can land on a button as well as an editable input.
      if(Platform.OS!=='web'&&focusedTarget.current!==undefined)UIManager.measureInWindow(focusedTarget.current,reveal);
      else TextInput.State.currentlyFocusedInput()?.measureInWindow(reveal);
    },200);
  };
  useEffect(()=>{
    const shown=Keyboard.addListener('keyboardDidShow',event=>{
      setKeyboardInset(event.endCoordinates.height);
      revealFocusedControl(event.endCoordinates.screenY);
    });
    const hidden=Keyboard.addListener('keyboardDidHide',()=>setKeyboardInset(0));
    return ()=>{shown.remove();hidden.remove();if(focusTimer.current)clearTimeout(focusTimer.current);};
  },[pageRef]);
  return <SafeAreaView edges={v5.layout.edges} style={{flex:1,backgroundColor:t.color.surface.canvas}}>
    <KeyboardAvoidingView style={{flex:1}} behavior={Platform.OS==='ios'?'padding':undefined}>
    <ScrollView scrollEventThrottle={16} onScroll={event=>{offset.current=event.nativeEvent.contentOffset.y;}} onFocus={event=>{focusedTarget.current=event.nativeEvent.target;if(Keyboard.isVisible())revealFocusedControl();}} onBlur={event=>{if(focusedTarget.current===event.nativeEvent.target)focusedTarget.current=undefined;}} onTouchEnd={()=>{if(Keyboard.isVisible())revealFocusedControl();}} keyboardDismissMode="on-drag" ref={pageRef} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" contentContainerStyle={{paddingHorizontal:inset,paddingTop:Platform.OS==='web'?h.layout.headerTop:t.spacing.lg,paddingBottom:t.spacing.xl+(Platform.OS==='android'?keyboardInset:0),gap:t.spacing.lg,width:'100%',maxWidth:contentMaxWidth,alignSelf:'center'}}>{children}</ScrollView>
    </KeyboardAvoidingView>
    {actions&&<View style={{paddingHorizontal:inset,paddingVertical:t.spacing.md,gap:t.spacing.sm,width:'100%',maxWidth:contentMaxWidth,alignSelf:'center'}}>{actions}</View>}
    {navigation===undefined?<BottomNavigation/>:navigation}
  </SafeAreaView>;
}
