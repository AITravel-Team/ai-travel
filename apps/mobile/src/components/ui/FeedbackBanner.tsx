import { Text, View } from 'react-native';
import { theme as t } from '../../theme';
import { ActionButton } from './ActionButton';
export function FeedbackBanner({
  severity,
  message,
  detail,
  actionLabel,
  onAction,
}: {
  severity: 'error' | 'warning' | 'success' | 'info' | 'unknown';
  message: string;
  detail?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const f = t.color.feedback;
  const colors = {
    error: [f.errorSurface, f.onError],
    warning: [f.warningSurface, f.onWarning],
    success: [f.successSurface, f.onSuccess],
    info: [f.infoSurface, f.onInfo],
    unknown: [f.unknownSurface, f.onUnknown],
  } as const;
  const c = colors[severity];
  return (
    <View
      accessibilityLiveRegion="polite"
      style={{
        padding: t.spacing.md,
        borderRadius: t.radius.card,
        gap: t.spacing.sm,
        backgroundColor: c[0],
        borderWidth: severity === 'unknown' ? 1 : 0,
        borderLeftWidth: severity === 'info' ? 4 : severity === 'unknown' ? 1 : 0,
        borderColor: c[1],
        borderStyle: severity === 'unknown' ? 'dashed' : 'solid',
      }}
    >
      <Text style={{ ...t.typography.bodyStrong, color: c[1] }}>
        {{ error: '! ', warning: '⚠ ', success: '✓ ', info: 'ⓘ ', unknown: '? ' }[severity]}
        {message}
      </Text>
      {detail && <Text style={{ ...t.typography.body, color: c[1] }}>{detail}</Text>}
      {onAction && actionLabel && (
        <ActionButton variant="secondary" label={actionLabel} onPress={onAction} />
      )}
    </View>
  );
}
