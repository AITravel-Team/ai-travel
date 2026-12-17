import { ActivityIndicator, Text, View } from 'react-native';
import { semanticTheme as t, v5 } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
export function LoadingIndicator({ message }: { message: string }) {
  const type = useComponentTypography();
  return (
    <View
      accessibilityLiveRegion="polite"
      accessibilityState={{busy:true}}
      style={{ padding: v5.space.section, borderRadius:v5.radius.card, backgroundColor:v5.colors.surface, gap: t.spacing.lg, alignItems: 'center' }}
    >
      <ActivityIndicator accessible={false} size="large" color={t.color.action.primary} />
      <Text style={{ ...type.body, textAlign:"center", color: t.color.text.primary }}>{message}</Text>
    </View>
  );
}
