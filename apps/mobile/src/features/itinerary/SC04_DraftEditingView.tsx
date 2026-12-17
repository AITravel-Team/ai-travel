import { v5 } from '../../theme';
import { View, Text } from 'react-native';
import type { Activity, Draft } from '../../contracts/types';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { DayTabs } from '../../components/ui/DayTabs';
import { DayHeader } from '../../components/ui/DayHeader';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextField } from '../../components/ui/TextField';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { getActivityTimeValidation } from './itineraryViewModel';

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
  const type = useComponentTypography();
  const visibleDays = draft.proposedDays.slice(0, 3);
  const day = visibleDays.find((d) => d.dayIndex === selectedDayIndex) || visibleDays[0];
  const blankName = visibleDays.some((d) => d.activities.some((a) => !a.name.trim()));

  return (
    <PrototypeLayout
      title="Chỉnh sửa bản nháp"
      onBack={onDiscard}
      subtitle="Chỉnh tên và giờ. Lịch hiện tại chỉ đổi khi bạn xác nhận."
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
        detail={
          draft.pendingChanges.length > 0
            ? `Đang có ${draft.pendingChanges.length} thay đổi chờ xem lại cả nhóm trước khi xác nhận.`
            : 'Xem lại cả nhóm thay đổi trước khi xác nhận.'
        }
      />
      {visibleDays.length > 1 && (
        <DayTabs
          days={visibleDays}
          selected={day?.dayIndex || 1}
          onSelect={(n) => onSelectDay?.(n)}
        />
      )}
      {day ? (
        <>
          <DayHeader dayIndex={day.dayIndex} date={day.date} />
          {day.activities.length === 0 ? (
            <FeedbackBanner
              severity="unknown"
              message={`Ngày ${day.dayIndex} chưa có hoạt động`}
              detail="Không có hoạt động nào để chỉnh sửa trong ngày này."
            />
          ) : (
            day.activities.map((a, i) => {
              const timeValidation = getActivityTimeValidation(a);
              return (
                <View
                  key={a.id}
                  style={{
                    padding: t.spacing.lg,
                    gap: t.spacing.md,
                    borderRadius: v5.radius.card,
                    borderWidth: 1,
                    borderColor: t.color.border.subtle,
                    backgroundColor: t.color.surface.default,
                  }}
                >
                  <Text style={{...type.label,color:v5.colors.primary}}>
                    {draft.pendingChanges.some(change=>change.targetId===a.id) ? 'Đã chỉnh sửa' : 'Hoạt động '+(i+1)}
                  </Text>
                  <TextField
                    label={`Tên hoạt động ${i + 1}`}
                    accessibilityLabel={`Tên hoạt động ${i + 1}`}
                    value={a.name}
                    errorText={!a.name.trim() ? 'Tên hoạt động không được để trống.' : undefined}
                    onChangeText={(name) => onUpdateActivity(day.dayIndex, { ...a, name })}
                  />
                  <View style={{ flexDirection: 'row', gap: t.spacing.md, flexWrap: 'wrap' }}>
                    <View style={{ flex: 1, minWidth: 120 }}>
                      <TextField
                        label="Bắt đầu"
                        accessibilityLabel={`Giờ bắt đầu hoạt động ${i + 1}`}
                        value={a.start || ''}
                        placeholder="09:00"
                        helperText={timeValidation.startError ? undefined : 'HH:mm'}
                        errorText={timeValidation.startError}
                        onChangeText={(start) =>
                          onUpdateActivity(day.dayIndex, { ...a, start: start || null })
                        }
                      />
                    </View>
                    <View style={{ flex: 1, minWidth: 120 }}>
                      <TextField
                        label="Kết thúc"
                        accessibilityLabel={`Giờ kết thúc hoạt động ${i + 1}`}
                        value={a.end || ''}
                        placeholder="10:30"
                        helperText={timeValidation.endError ? undefined : 'HH:mm'}
                        errorText={timeValidation.endError}
                        onChangeText={(end) =>
                          onUpdateActivity(day.dayIndex, { ...a, end: end || null })
                        }
                      />
                    </View>
                  </View>
                </View>
              );
            })
          )}
        </>
      ) : (
        <FeedbackBanner
          severity="unknown"
          message="Chưa có ngày nào trong bản nháp"
          detail="Vui lòng hủy và mở lại chỉnh sửa từ lịch trình."
        />
      )}
      <Text style={{ ...type.caption, color: t.color.text.secondary }}>
        Bạn có thể điều chỉnh tên và thời gian của nhiều hoạt động; địa điểm gốc được giữ nguyên.
      </Text>
    </PrototypeLayout>
  );
}
