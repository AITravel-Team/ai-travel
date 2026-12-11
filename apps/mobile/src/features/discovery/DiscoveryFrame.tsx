import { ScrollView, View } from 'react-native';
import type { PropsWithChildren, ReactNode } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { semanticTheme as t } from '../../theme';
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
      <View style={[s.page, { backgroundColor: t.color.surface.canvas }]}>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={{ flexGrow: 1 }}>
          {children}
        </ScrollView>
        {navigation === undefined ? <BottomNavigation /> : navigation}
      </View>
    </SafeAreaView>
  );
}
