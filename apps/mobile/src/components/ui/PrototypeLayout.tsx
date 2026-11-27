import { ScrollView, Text, View, Image, Pressable, KeyboardAvoidingView, Platform } from 'react-native';
import type { ReactNode, RefObject, ComponentRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { theme as t } from '../../theme';
import { BottomNavigation } from './BottomNavigation';
export function PrototypeLayout({
  title,
  subtitle,
  children,
  actions,
  scrollRef,
  badge = 'Đà Nẵng – Hội An',
  onBack,
  hideNavigation = false,
}: {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  actions?: ReactNode;
  scrollRef?: RefObject<ComponentRef<typeof ScrollView> | null>;
  badge?: string;
  onBack?: () => void;
  hideNavigation?: boolean;
}) {
  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={{ flex: 1, backgroundColor: t.color.surface.canvas }}
    >
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          style={{marginBottom:actions?t.spacing.md:0}}
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: t.layout.screenInset,
            paddingTop: Platform.OS === 'web' ? 44 : t.spacing.md,
            paddingBottom: t.spacing.md,
            gap: t.spacing.md,
            width: '100%',
            maxWidth: 600,
            alignSelf: 'center',
          }}
        >
          <View style={{ gap: t.spacing.lg }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: onBack ? 'flex-start' : 'space-between',
                alignItems: 'center',
                minHeight: t.layout.controlMinHeight,
                gap: onBack ? t.spacing.md : t.spacing.sm,
              }}
            >
              {onBack && <Pressable accessibilityRole="button" accessibilityLabel="Quay lại" onPress={onBack} style={{ minWidth: 48, minHeight: 48, alignItems: 'center', justifyContent: 'center' }}><Image source={require('../../assets/figma/back.png')} accessible={false} style={{ width: 24, height: 24 }} /></Pressable>}
              <Text style={{ ...t.typography.bodyStrong, color: t.color.text.link, flexShrink: 1 }}>AI TRAVEL</Text>
              {!onBack && <View
                style={{
                  paddingHorizontal: t.spacing.sm,
                  paddingVertical: t.spacing.xs,
                  flexDirection: 'row',
                  alignItems: 'center',
                  gap: t.spacing.sm,
                  flex: 1,
                  minWidth: 0,
                  justifyContent: 'flex-end',
                }}
              >
                <Text style={{ ...t.typography.label, color: t.color.text.secondary, flexShrink: 1, textAlign: 'right' }}>
                  {badge}
                </Text>
              </View>}
            </View>
            <Text
              accessibilityRole="header"
              style={{ ...t.typography.title, color: t.color.text.primary }}
            >
              {title}
            </Text>
            {subtitle && (
              <Text style={{ ...t.typography.body, color: t.color.text.secondary }}>
                {subtitle}
              </Text>
            )}
          </View>
          {children}
        </ScrollView>
        {actions && (
          <View
            style={{
              paddingHorizontal: t.layout.screenInset,
              paddingTop: t.spacing.sm,
              paddingBottom: t.spacing.md,
              gap: t.spacing.sm,
              width: '100%',
              maxWidth: 600,
              alignSelf: 'center',
              backgroundColor: t.color.surface.canvas,
            }}
          >
            {actions}
          </View>
        )}
        {!hideNavigation && <BottomNavigation />}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
