import { View, Text } from 'react-native';
import type { Activity, Draft } from '../../contracts/types';
import { theme as t } from '../../theme';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { DayTabs } from '../../components/ui/DayTabs';
import { DayHeader } from '../../components/ui/DayHeader';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextField } from '../../components/ui/TextField';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
export interface SC04DraftEditingViewProps {
  draft: Draft;
  selectedDayIndex?: number;
  onSelectDay?: (n: number) => void;
  onUpdateActivity: (dayIndex: number, a: Activity) => void;
  onNavigateToReview: () => void;
  onDiscard: () => void;
}
export function SC04_DraftEditingView({
  draft,
  selectedDayIndex = 1,
  onSelectDay,
  onUpdateActivity,
  onNavigateToReview,
  onDiscard,
}: SC04DraftEditingViewProps) {
  const day =
    draft.proposedDays.find((d) => d.dayIndex === selectedDayIndex) || draft.proposedDays[0];
  const blankName = draft.proposedDays.some((d) => d.activities.some((a) => !a.name.trim()));
  return (
    <PrototypeLayout
      title={'Điều chỉnh\ncho vừa ý bạn.'}
      onBack={onDiscard}
      subtitle="Chỉnh tên và giờ; lịch trình hiện tại chưa thay đổi."
      actions={
        <>
          <ActionButton
            label="Kiểm tra & xem lại"
            disabled={!draft.pendingChanges.length || blankName}
            onPress={onNavigateToReview}
          />
          <ActionButton label="Hủy thay đổi" variant="secondary" onPress={onDiscard} />
        </>
      }
    >
      <FeedbackBanner
        severity="info"
        message="Bản nháp đang được chỉnh sửa"
        detail="Xem lại cả nhóm thay đổi trước khi xác nhận."
      />
      {draft.proposedDays.length > 1 && (
        <DayTabs
          days={draft.proposedDays}
          selected={day?.dayIndex || 1}
          onSelect={(n) => onSelectDay?.(n)}
        />
      )}
      {day && <DayHeader dayIndex={day.dayIndex} date={day.date} />}
      {day?.activities.map((a, i) => (
        <View key={a.id} style={{ gap: t.spacing.md }}>
          <TextField
            label={`Tên hoạt động ${i + 1}`}
            accessibilityLabel={`Tên hoạt động ${i + 1}`}
            value={a.name}
            errorText={!a.name.trim() ? 'Tên hoạt động không được để trống.' : undefined}
            onChangeText={(name) => onUpdateActivity(day.dayIndex, { ...a, name })}
          />
          <View style={{ flexDirection: 'row', gap: t.spacing.sm }}>
            <View style={{ flex: 1 }}>
              <TextField
                label="Bắt đầu"
                accessibilityLabel={`Giờ bắt đầu hoạt động ${i + 1}`}
                value={a.start || ''}
                placeholder="09:00"
                onChangeText={(start) =>
                  onUpdateActivity(day.dayIndex, { ...a, start: start || null })
                }
              />
            </View>
            <View style={{ flex: 1 }}>
              <TextField
                label="Kết thúc"
                accessibilityLabel={`Giờ kết thúc hoạt động ${i + 1}`}
                value={a.end || ''}
                placeholder="10:30"
                onChangeText={(end) => onUpdateActivity(day.dayIndex, { ...a, end: end || null })}
              />
            </View>
          </View>
        </View>
      ))}
      <Text style={{ ...t.typography.caption, color: t.color.text.secondary }}>
        Bạn có thể điều chỉnh tên và thời gian của nhiều hoạt động.
      </Text>
    </PrototypeLayout>
  );
}
