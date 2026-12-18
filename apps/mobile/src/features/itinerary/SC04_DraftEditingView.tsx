import { useMemo, useState } from 'react';
import { v5 } from '../../theme';
import { Modal, Pressable, ScrollView, View, Text } from 'react-native';
import type { Activity, Draft } from '../../contracts/types';
import type { DiscoveryPoi } from '../discovery/discoveryContent';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { DayTabs } from '../../components/ui/DayTabs';
import { DayHeader } from '../../components/ui/DayHeader';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { TextField } from '../../components/ui/TextField';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { getActivityTimeValidation } from './itineraryViewModel';
import { filterReplacementCandidates } from './poiReplaceModel';

export interface SC04DraftEditingViewProps {
  draft: Draft;
  selectedDayIndex?: number;
  onSelectDay?: (n: number) => void;
  onUpdateActivity: (dayIndex: number, a: Activity) => void;
  onReplacePoi?: (
    dayIndex: number,
    activityId: string,
    replacement: {
      poiId: string;
      name: string;
      duration: number | null;
      priceEstimate: number | null;
    },
  ) => void;
  catalog?: readonly DiscoveryPoi[];
  travelerCount?: number;
  onNavigateToReview: () => void;
  onDiscard: () => void;
}

export function SC04_DraftEditingView({
  draft,
  selectedDayIndex = 1,
  onSelectDay,
  onUpdateActivity,
  onReplacePoi,
  catalog,
  travelerCount = 1,
  onNavigateToReview,
  onDiscard,
}: SC04DraftEditingViewProps) {
  const type = useComponentTypography();
  const [pickerTarget, setPickerTarget] = useState<{ dayIndex: number; activity: Activity } | null>(null);
  const [replaceQuery, setReplaceQuery] = useState('');
  const candidates = useMemo(
    () =>
      pickerTarget && catalog?.length
        ? filterReplacementCandidates(catalog, replaceQuery, pickerTarget.activity.poiId, travelerCount)
        : [],
    [pickerTarget, catalog, replaceQuery, travelerCount],
  );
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
                  {onReplacePoi && catalog && catalog.length > 0 && (
                    <TextAction
                      label={`Đổi địa điểm ${i + 1}`}
                      accessibilityLabel={`Đổi địa điểm cho hoạt động ${i + 1}: ${a.name}`}
                      onPress={() => {
                        setReplaceQuery('');
                        setPickerTarget({ dayIndex: day.dayIndex, activity: a });
                      }}
                    />
                  )}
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
        {onReplacePoi && catalog?.length
          ? 'Bạn có thể chỉnh tên, giờ hoặc thay thế 1:1 địa điểm từ catalog; lịch hiện tại chỉ đổi sau khi kiểm tra và xác nhận.'
          : 'Bạn có thể điều chỉnh tên và thời gian của nhiều hoạt động; địa điểm gốc được giữ nguyên.'}
      </Text>
      <Modal
        visible={!!pickerTarget}
        transparent
        animationType="fade"
        onRequestClose={() => setPickerTarget(null)}
      >
        <ScrollView
          style={{ flex: 1, backgroundColor: v5.colors.overlay }}
          contentContainerStyle={{
            flexGrow: 1,
            justifyContent: 'center',
            padding: t.spacing.screenInset,
          }}
          keyboardShouldPersistTaps="handled"
        >
          <View
            style={{
              padding: t.spacing.xl,
              gap: t.spacing.md,
              backgroundColor: t.color.surface.default,
              borderRadius: v5.radius.hero,
              borderWidth: 1,
              borderColor: t.color.border.subtle,
              width: '100%',
              maxWidth: 480,
              alignSelf: 'center',
            }}
          >
            <Text accessibilityRole="header" style={{ ...type.section, color: v5.colors.brand }}>
              Chọn địa điểm thay thế (1:1)
            </Text>
            <Text style={{ ...type.caption, color: t.color.text.secondary }}>
              Thay cho: {pickerTarget?.activity.name} ({pickerTarget?.activity.start || '—'}–{pickerTarget?.activity.end || '—'}). Giữ nguyên cấu trúc số hoạt động; kết quả kiểm tra cũ sẽ vô hiệu.
            </Text>
            <TextField
              label="Tìm địa điểm trong danh mục"
              accessibilityLabel="Tìm địa điểm thay thế"
              value={replaceQuery}
              onChangeText={setReplaceQuery}
              placeholder="Tên địa điểm, Đà Nẵng, Hội An…"
            />
            {candidates.slice(0, 12).map((cand) => (
              <Pressable
                key={cand.poiId}
                accessibilityRole="button"
                accessibilityLabel={`Chọn thay thế thành ${cand.name}`}
                onPress={() => {
                  if (!pickerTarget || !onReplacePoi) return;
                  onReplacePoi(pickerTarget.dayIndex, pickerTarget.activity.id, {
                    poiId: cand.poiId,
                    name: cand.name,
                    duration: cand.duration,
                    priceEstimate: cand.priceEstimate,
                  });
                  setPickerTarget(null);
                }}
                style={{
                  padding: t.spacing.md,
                  gap: t.spacing.xs,
                  borderRadius: v5.radius.card,
                  borderWidth: 1,
                  borderColor: v5.colors.divider,
                  backgroundColor: v5.colors.surface,
                  minHeight: v5.touch,
                }}
              >
                <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
                  {cand.name} · {cand.region}
                </Text>
                <Text style={{ ...type.caption, color: v5.colors.primary }}>{cand.priceText}</Text>
                <Text style={{ ...type.caption, color: t.color.text.secondary }}>
                  {cand.visitDurationText} · {cand.openingHoursText}
                </Text>
                {cand.missingRequiredData && (
                  <Text style={{ ...type.caption, color: t.color.feedback.warning.foreground }}>
                    Thiếu dữ liệu bắt buộc ({cand.missingReasons.join(', ')}): kiểm tra sẽ chặn áp dụng.
                  </Text>
                )}
              </Pressable>
            ))}
            {candidates.length === 0 && (
              <Text style={{ ...type.body, color: t.color.text.secondary }}>
                Không tìm thấy địa điểm thay thế phù hợp trong danh mục.
              </Text>
            )}
            <ActionButton label="Đóng" variant="secondary" onPress={() => setPickerTarget(null)} />
          </View>
        </ScrollView>
      </Modal>
    </PrototypeLayout>
  );
}
