import { ActivityIndicator, Text, View } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
export function LoadingIndicator({ message }: { message: string }) {
  const type = useComponentTypography();
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{ padding: t.spacing.xl, gap: t.spacing.lg, alignItems: 'center' }}
    >
      <ActivityIndicator size="large" color={t.color.action.primary} />
      <Text style={{ ...type.body, color: t.color.text.primary }}>{message}</Text>
    </View>
  );
}
