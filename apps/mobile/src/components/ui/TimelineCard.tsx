import { View, Text } from 'react-native';
import type { Activity } from '../../contracts/types';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
import { ActionButton } from './ActionButton';
export function TimelineCard({
  activity,
  onEditRequested,
  changed = false,
}: {
  activity: Activity;
  onEditRequested?: () => void;
  changed?: boolean;
}) {
  const type = useComponentTypography();
  return (
    <View
      style={{
        padding: t.spacing.lg,
        gap: t.spacing.lg,
        borderRadius: t.radius.media,
        borderWidth: 1,
        borderColor: onEditRequested ? t.color.border.control : t.color.border.subtle,
        backgroundColor: t.color.surface.canvas,
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'flex-start',
      }}
    >
      <View style={{ flexBasis: 64, flexShrink: 0, gap: t.spacing.xs }}>
        <Text style={{ ...type.bodyStrong, color: t.color.action.primary }}>
          {activity.start || '—'}
        </Text>
        <Text style={{ ...type.caption, color: t.color.text.secondary }}>
          {activity.end || '—'}
        </Text>
      </View>
      <View style={{ flex: 1, minWidth: 144, gap: t.spacing.sm }}>
        <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>{activity.name}</Text>
        <Text style={{ ...type.caption, color: t.color.text.secondary }}>
          Dữ liệu mẫu · Giờ dự kiến
        </Text>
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
