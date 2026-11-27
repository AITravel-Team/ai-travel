import { View, Text } from 'react-native';
import type { Activity } from '../../contracts/types';
import { theme as t } from '../../theme';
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
  return (
    <View
      style={{
        padding: t.spacing.md,
        gap: t.spacing.md,
        borderRadius: t.radius.card,
        borderWidth: 1,
        borderColor: onEditRequested ? t.color.border.default : t.color.border.subtle,
        backgroundColor: t.color.surface.canvas,
        flexDirection: 'row',
        alignItems: 'flex-start',
      }}
    >
      <View style={{ width: 49, gap: t.spacing.xs }}>
        <Text style={{ ...t.typography.time, color: t.color.text.link }}>
          {activity.start || '—'}
        </Text>
        <Text style={{ ...t.typography.caption, color: t.color.text.secondary }}>
          {activity.end || '—'}
        </Text>
      </View>
      <View style={{ flex: 1, gap: t.spacing.sm }}>
        <Text style={{ ...t.typography.bodyStrong, color: t.color.text.primary }}>
          {activity.name}
        </Text>
        <Text style={{ ...t.typography.caption, color: t.color.text.secondary }}>
          Dữ liệu mẫu · Giờ dự kiến
        </Text>
        {changed && (
          <Text style={{ ...t.typography.label, color: t.color.diff.added }}>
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
