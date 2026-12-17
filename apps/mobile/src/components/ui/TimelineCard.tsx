import { v5 } from '../../theme';
import { View, Text } from 'react-native';
import type { Activity } from '../../contracts/types';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
import { ActionButton } from './ActionButton';
export function TimelineCard({
  activity,
  onEditRequested,
  changed = false,
  dataLabel = 'Dữ liệu mẫu · Giờ dự kiến',
}: {
  activity: Activity;
  onEditRequested?: () => void;
  changed?: boolean;
  dataLabel?: string;
}) {
  const type = useComponentTypography();
  return (
    <View
      style={{
        padding: v5.space.md,
        gap: t.spacing.lg,
        minHeight: 80,
        borderRadius: v5.radius.control,
        borderLeftWidth: v5.space.xs,
        borderColor: changed ? v5.colors.accent : v5.colors.primary,
        backgroundColor: v5.colors.surface,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
      }}
    >
      <View style={{ flexBasis: 64, flexShrink: 0, gap: t.spacing.xs }}>
        <Text style={{ ...type.numeric, color: v5.colors.primary }}>
          {activity.start || '—'}
        </Text>
        <Text style={{ ...type.caption, color: t.color.text.secondary }}>
          {activity.end || '—'}
        </Text>
      </View>
      <View style={{ flex: 1, minWidth: 144, gap: t.spacing.sm }}>
        <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>{activity.name}</Text>
        <Text style={{ ...type.caption, color: t.color.text.secondary }}>{dataLabel}</Text>
        {changed && (
          <Text style={{ ...type.label, color: t.color.feedback.success.foreground }}>
            Đã chỉnh sửa · chưa áp dụng
          </Text>
        )}
        {onEditRequested && (
          <ActionButton
            label={`Sửa ${activity.name}`}
            variant="secondary"
            onPress={onEditRequested}
          />
        )}
      </View>
    </View>
  );
}
