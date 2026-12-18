import { Platform, ScrollView, View } from 'react-native';
import type { PropsWithChildren, ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { semanticTheme as t, v5 } from '../../theme';
import { BottomNavigation } from '../../components/ui/BottomNavigation';
import { useDiscoveryStyles } from './discoveryStyles';
export function DiscoveryFrame({
  children,
  navigation,
  darkTop = false,
}: PropsWithChildren<{
  navigation?: ReactNode;
  darkTop?: boolean;
}>) {
  const s = useDiscoveryStyles();
  return (
    <SafeAreaView
      edges={['top', 'bottom']}
      style={[
        s.canvas,
        { backgroundColor: darkTop ? t.color.text.primary : t.color.surface.canvas },
      ]}
    >
      <View
        style={[
          s.page,
          {
            maxWidth: Platform.OS === 'web' ? v5.layout.webMaxWidth : v5.layout.maxWidth,
            backgroundColor: t.color.surface.canvas,
          },
        ]}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{ flexGrow: 1 }}
        >
          {children}
        </ScrollView>
        {navigation === undefined ? <BottomNavigation /> : navigation}
      </View>
    </SafeAreaView>
  );
}
