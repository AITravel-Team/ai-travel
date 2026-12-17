import { Text, View } from 'react-native';
import { semanticTheme as t, v5 } from '../../theme';
import { ActionButton } from './ActionButton';
import { useComponentTypography } from './ComponentTypography';
export interface FeedbackBannerProps {
  severity: 'error' | 'warning' | 'success' | 'info' | 'unknown';
  message: string;
  detail?: string;
  actionLabel?: string;
  onAction?: () => void;
}
export function FeedbackBanner({
  severity,
  message,
  detail,
  actionLabel,
  onAction,
}: FeedbackBannerProps) {
  const type = useComponentTypography();
  const c = t.color.feedback[severity];
  const marker = { error: '!', warning: '⚠', success: '✓', info: 'ⓘ', unknown: '?' }[severity];
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{
        paddingHorizontal: v5.space.lg,
        paddingVertical: t.spacing.md,
        borderRadius: v5.radius.control,
        gap: t.spacing.xs,
        backgroundColor: c.surface,
        borderWidth: severity === 'unknown' ? 1 : 0,
        borderColor: c.foreground,
        borderStyle: severity === 'unknown' ? 'dashed' : 'solid',
      }}
    >
      <Text style={{ ...type.bodyStrong, color: c.foreground }}>
        {marker} {message}
      </Text>
      {!!detail && <Text style={{ ...type.body, color: t.color.text.secondary }}>{detail}</Text>}
      {onAction && actionLabel ? (
        <ActionButton variant="secondary" label={actionLabel} onPress={onAction} />
      ) : null}
    </View>
  );
}
