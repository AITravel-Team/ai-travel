import type { PropsWithChildren } from 'react';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { semanticTheme as t } from '../../theme';
export function Screen({ children }: PropsWithChildren) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: t.color.surface.canvas }}>
      <ScrollView
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ flexGrow: 1, padding: t.spacing.screenInset, gap: t.spacing.lg }}
      >
        {children}
      </ScrollView>
    </SafeAreaView>
  );
}
