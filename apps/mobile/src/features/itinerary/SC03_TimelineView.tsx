import { useRef } from 'react';
import type { ComponentRef } from 'react';
import { View, Text, ScrollView } from 'react-native';
import type { Itinerary } from '../../contracts/types';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { DayTabs } from '../../components/ui/DayTabs';
import { DayHeader, shortDate } from '../../components/ui/DayHeader';
import { TimelineCard } from '../../components/ui/TimelineCard';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { getTimelineBudgetDisplay, getVisibleTimelineDays } from './itineraryViewModel';

export interface SC03TimelineViewProps {
  itinerary: Itinerary;
  selectedDayIndex?: number;
  onSelectDay?: (n: number) => void;
  onStartEditing: () => void;
  onSaveTrip?: () => void;
  saving?: boolean;
  onViewSaved?: () => void;
  saveFeedback?: { kind: 'success' | 'error'; message: string } | null;
}

export function tripDateRange(itinerary: Itinerary) {
  const days = getVisibleTimelineDays(itinerary);
  const first = days[0]?.date || itinerary.inputSnapshot.startDate;
  const last = days.at(-1)?.date || first;
  return first === last
    ? shortDate(first)
    : first.slice(0, 7) === last.slice(0, 7)
      ? `${first.slice(8)}–${shortDate(last)}`
      : `${shortDate(first)}–${shortDate(last)}`;
}

export function SC03_TimelineView({
  itinerary,
  selectedDayIndex = 1,
  onSelectDay,
  onStartEditing,
  onSaveTrip,
  saving = false,
  onViewSaved,
  saveFeedback,
}: SC03TimelineViewProps) {
  const type = useComponentTypography();
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const positions = useRef<Record<number, number>>({});
  const visibleDays = getVisibleTimelineDays(itinerary);
  const budgetDisplay = getTimelineBudgetDisplay(itinerary);

  return (
    <PrototypeLayout
      hideNavigation={saving || saveFeedback?.kind === 'error'}
      title={
        saving
          ? 'Đang lưu lịch trình'
          : saveFeedback?.kind === 'error'
            ? 'Lưu chưa thành công'
            : 'Lịch trình mẫu'
      }
      subtitle={`${itinerary.inputSnapshot.region} · ${tripDateRange(itinerary)} · ${itinerary.inputSnapshot.travelerCount} người`}
      scrollRef={scroll}
      actions={
        <>
          <ActionButton
            label="Chỉnh sửa lịch trình"
            disabled={saving || visibleDays.length === 0}
            onPress={onStartEditing}
          />
          <ActionButton
            label={saving ? 'Đang lưu lịch trình…' : 'Lưu lịch trình'}
            busy={saving}
            variant="secondary"
            onPress={() => onSaveTrip?.()}
            disabled={!onSaveTrip || visibleDays.length === 0}
          />
        </>
      }
    >
      {saveFeedback && (
        <FeedbackBanner severity={saveFeedback.kind} message={saveFeedback.message} />
      )}
      <Text accessibilityRole="header" style={{ ...type.section, color: t.color.text.primary }}>
        {itinerary.inputSnapshot.region}
      </Text>
      <Text style={{ ...type.caption, color: t.color.text.secondary }}>
        Dữ liệu mẫu · Giá và giờ chưa được xác minh
      </Text>

      <View
        style={{
          padding: t.spacing.lg,
          gap: t.spacing.sm,
          borderRadius: t.radius.media,
          borderWidth: 1,
          borderColor: t.color.border.subtle,
          backgroundColor: t.color.surface.default,
        }}
      >
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            gap: t.spacing.sm,
            flexWrap: 'wrap',
          }}
        >
          <Text style={{ ...type.label, color: t.color.text.secondary }}>
            Ngân sách cả nhóm
          </Text>
          <Text style={{ ...type.bodyStrong, color: t.color.action.primary }}>
            {budgetDisplay.groupTotalVnd.toLocaleString('vi-VN')} VND
          </Text>
        </View>
        {budgetDisplay.basisNote && (
          <Text style={{ ...type.caption, color: t.color.text.secondary }}>
            {budgetDisplay.basisNote}
          </Text>
        )}
        <Text
          style={{
            ...type.caption,
            color: budgetDisplay.isCoverageKnown
              ? t.color.text.secondary
              : t.color.feedback.unknown.foreground,
          }}
        >
          {budgetDisplay.coverage}
        </Text>
        {budgetDisplay.totalActivitiesCount > 0 && (
          <View style={{ gap: t.spacing.xs, paddingTop: t.spacing.xs }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                gap: t.spacing.sm,
                flexWrap: 'wrap',
              }}
            >
              <Text style={{ ...type.label, color: t.color.text.secondary }}>
                Tổng ước tính mẫu (chưa xác minh)
              </Text>
              <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>
                {budgetDisplay.sampleKnownTotalVnd.toLocaleString('vi-VN')} (mẫu · chưa chốt đơn vị)
              </Text>
            </View>
            <Text style={{ ...type.caption, color: t.color.text.secondary }}>
              Chỉ là số liệu mẫu tham khảo, không phải tổng chi phí hay sổ chi tiêu thực tế.
            </Text>
          </View>
        )}
        {budgetDisplay.sampleUnknownCount > 0 && (
          <View
            style={{
              marginTop: t.spacing.xs,
              paddingHorizontal: t.spacing.md,
              paddingVertical: t.spacing.sm,
              borderRadius: t.radius.control,
              borderWidth: 1,
              borderColor: t.color.feedback.unknown.foreground,
              borderStyle: 'dashed',
              backgroundColor: t.color.feedback.unknown.surface,
            }}
          >
            <Text style={{ ...type.caption, color: t.color.feedback.unknown.foreground }}>
              ? Có {budgetDisplay.sampleUnknownCount} hoạt động chưa có giá mẫu (chưa xác minh).
            </Text>
          </View>
        )}
      </View>

      {visibleDays.length === 0 ? (
        <FeedbackBanner
          severity="unknown"
          message="Chưa có lịch trình để hiển thị"
          detail="Hãy quay lại biểu mẫu để tạo lịch trình mẫu mới."
        />
      ) : (
        <>
          <DayTabs
            days={visibleDays}
            selected={selectedDayIndex}
            onSelect={(n) => {
              onSelectDay?.(n);
              scroll.current?.scrollTo({ y: positions.current[n] ?? 0, animated: true });
            }}
          />
          {visibleDays.map((day) => (
            <View
              key={day.dayIndex}
              onLayout={(e) => {
                positions.current[day.dayIndex] = e.nativeEvent.layout.y;
              }}
              style={{ gap: t.spacing.lg }}
            >
              <DayHeader dayIndex={day.dayIndex} date={day.date} />
              {day.activities.length === 0 ? (
                <FeedbackBanner
                  severity="unknown"
                  message={`Ngày ${day.dayIndex} chưa có hoạt động`}
                  detail="Không có hoạt động mẫu nào được ghi nhận cho ngày này."
                />
              ) : (
                day.activities.map((a) => <TimelineCard key={a.id} activity={a} />)
              )}
              <Text style={{ ...type.caption, color: t.color.text.secondary }}>
                Giá và giờ minh họa, chưa được xác minh thực tế.
              </Text>
            </View>
          ))}
        </>
      )}
      {onViewSaved && <TextAction label="Xem chuyến đã lưu" onPress={onViewSaved} />}
    </PrototypeLayout>
  );
}
