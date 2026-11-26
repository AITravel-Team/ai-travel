import { ActivityIndicator, Text, View } from 'react-native';
import { theme as t } from '../../theme';
export function LoadingIndicator({ message }: { message: string }) {
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{ padding: t.spacing.lg, gap: t.spacing.md, alignItems: 'center' }}
    >
      <ActivityIndicator size="large" color={t.color.action.primary} />
      <Text style={{ ...t.typography.body, color: t.color.text.primary }}>{message}</Text>
    </View>
  );
}
