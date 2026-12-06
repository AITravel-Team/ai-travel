import { ScrollView, Text, View, KeyboardAvoidingView, Platform } from 'react-native';
import type { ReactNode, RefObject, ComponentRef } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
import { BottomNavigation } from './BottomNavigation';
import { IconButton } from './IconButton';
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
  const type = useComponentTypography();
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
          style={{ marginBottom: actions ? t.spacing.lg : 0 }}
          ref={scrollRef}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: t.spacing.screenInset,
            paddingTop: t.spacing.lg,
            paddingBottom: t.spacing.lg,
            gap: t.spacing.lg,
            width: '100%',
            maxWidth: 600,
            alignSelf: 'center',
          }}
        >
          <View style={{ gap: t.spacing.xl }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: onBack ? 'flex-start' : 'space-between',
                alignItems: 'center',
                minHeight: t.layout.controlMinHeight,
                gap: onBack ? t.spacing.lg : t.spacing.sm,
              }}
            >
              {onBack && (
                <IconButton
                  label="Quay lại"
                  onPress={onBack}
                  source={require('../../assets/figma/back.png')}
                />
              )}
              <Text style={{ ...type.bodyStrong, color: t.color.action.primary, flexShrink: 1 }}>
                AI TRAVEL
              </Text>
              {!onBack && (
                <View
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
                  <Text
                    style={{
                      ...type.label,
                      color: t.color.text.secondary,
                      flexShrink: 1,
                      textAlign: 'right',
                    }}
                  >
                    {badge}
                  </Text>
                </View>
              )}
            </View>
            <Text accessibilityRole="header" style={{ ...type.title, color: t.color.text.primary }}>
              {title}
            </Text>
            {subtitle && (
              <Text style={{ ...type.body, color: t.color.text.secondary }}>{subtitle}</Text>
            )}
          </View>
          {children}
        </ScrollView>
        {actions && (
          <View
            style={{
              paddingHorizontal: t.spacing.screenInset,
              paddingTop: t.spacing.sm,
              paddingBottom: t.spacing.lg,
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
