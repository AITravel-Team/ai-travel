import { Badge } from '../../components/ui/V5Primitives';
import type { ArchivedTripPresentation } from '../../services/storage/tripPresentationCore';
import { itineraryOrigin } from './itineraryOrigin';
import { useRef } from 'react';
import type { ComponentRef } from 'react';
import { View, Text, ScrollView } from 'react-native';
import type { Itinerary } from '../../contracts/types';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { TripCostSummary } from '../../components/ui/TripCostSummary';
import { DayTabs } from '../../components/ui/DayTabs';
import { DayHeader, shortDate } from '../../components/ui/DayHeader';
import { TimelineCard } from '../../components/ui/TimelineCard';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { getTimelineBudgetDisplay, getVisibleTimelineDays } from './itineraryViewModel';

export interface SC03TimelineViewProps {
  archivedPresentation?:ArchivedTripPresentation|null;
  validation?: import('@ai-travel/domain').ValidationResult;
  itinerary: Itinerary;
  selectedDayIndex?: number;
  onSelectDay?: (n: number) => void;
  onStartEditing: () => void;
  onOpenMap?: () => void;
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
  validation,
  archivedPresentation,
  itinerary,
  selectedDayIndex = 1,
  onSelectDay,
  onStartEditing,
  onOpenMap,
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
  const sample = itinerary.id.startsWith('fallback-sample-');

  return (
    <PrototypeLayout
      hideNavigation={saving || saveFeedback?.kind === 'error'}
      title={saving ? 'Đang lưu lịch trình' : saveFeedback?.kind === 'error' ? 'Lưu chưa thành công' : itinerary.inputSnapshot.region}
      subtitle={`${tripDateRange(itinerary)} · ${itinerary.inputSnapshot.numberOfDays} ngày · ${itinerary.inputSnapshot.travelerCount} người`}
      scrollRef={scroll}
      actions={
        <View style={{flexDirection:'row',gap:t.spacing.md}}>
          <View style={{flex:1}}><ActionButton
            label="Chỉnh sửa"
            accessibilityLabel="Chỉnh sửa lịch trình"
            variant="outline"
            disabled={saving || visibleDays.length === 0}
            onPress={onStartEditing}
          /></View>
          <View style={{flex:1}}><ActionButton
            label={saving ? 'Đang lưu lịch trình…' : 'Lưu lịch trình'}
            busy={saving}
            variant="primary"
            onPress={() => onSaveTrip?.()}
            disabled={!onSaveTrip || visibleDays.length === 0}
          /></View>
        </View>
      }
    >
      {saveFeedback && (
        <FeedbackBanner severity={saveFeedback.kind} message={saveFeedback.message} />
      )}
      <Text style={{ ...type.caption, color: t.color.text.secondary }}>
        {sample ? 'Lịch trình dự phòng từ thuật toán — không phải kết quả AI. Giờ, thời lượng và chi phí cần được xác nhận trước khi đi.' : validation
          ? 'Đã kiểm tra trong phạm vi dữ liệu phát hành; chưa xác minh đầy đủ thời gian di chuyển thực tế.'
          : 'Chưa có kết quả kiểm tra kèm theo lịch này.'}
      </Text>

      <Badge label={itineraryOrigin(itinerary.id,Boolean(validation),archivedPresentation?.origin)}/>
      {onOpenMap&&<TextAction label="Xem lịch trình trên bản đồ" onPress={onOpenMap}/>}
      <TripCostSummary itinerary={itinerary} validation={validation} archivedLedger={archivedPresentation?.validation.costLedger}/>
      {archivedPresentation&&!validation&&<Text style={{...type.caption,color:t.color.text.secondary}}>Dự toán tại thời điểm lưu · Chưa kiểm tra lại dữ liệu hiện hành.</Text>}
      {!validation&&budgetDisplay.sampleUnknownCount>0&&<FeedbackBanner severity="unknown" message={`Chưa có giá cho ${budgetDisplay.sampleUnknownCount} hoạt động`}/>}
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
                day.activities.map((a) => (
                  <TimelineCard
                    key={a.id}
                    activity={a}
                    dataLabel={validation ? 'Giờ dự kiến · Theo dữ liệu phát hành' : 'Giờ dự kiến · Chưa có kết quả kiểm tra kèm theo'}
                  />
                ))
              )}
              <Text style={{ ...type.caption, color: t.color.text.secondary }}>
                {validation
                  ? 'Giờ hoạt động là đề xuất; hãy kiểm tra thay đổi thực tế trước chuyến đi.'
                  : 'Giờ và chi phí chưa được kiểm tra lại khi mở lịch này.'}
              </Text>
            </View>
          ))}
        </>
      )}
      {onViewSaved && <TextAction label="Xem chuyến đã lưu" onPress={onViewSaved} />}
    </PrototypeLayout>
  );
}
