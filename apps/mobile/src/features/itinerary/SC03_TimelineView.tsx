import { useRef } from 'react';
import type { ComponentRef } from 'react';
import { View, Text, ScrollView } from 'react-native';
import type { Itinerary } from '../../contracts/types';
import { theme as t } from '../../theme';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { DayTabs } from '../../components/ui/DayTabs';
import { DayHeader, shortDate } from '../../components/ui/DayHeader';
import { TimelineCard } from '../../components/ui/TimelineCard';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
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
  const first = itinerary.days[0]?.date || itinerary.inputSnapshot.startDate;
  const last = itinerary.days.at(-1)?.date || first;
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
  const scroll = useRef<ComponentRef<typeof ScrollView>>(null);
  const positions = useRef<Record<number, number>>({});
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
          <ActionButton label="Chỉnh sửa lịch trình" disabled={saving} onPress={onStartEditing} />
          <ActionButton
            label={saving ? 'Đang lưu lịch trình…' : 'Lưu lịch trình'}
            busy={saving}
            variant="secondary"
            onPress={() => onSaveTrip?.()}
            disabled={!onSaveTrip}
          />
        </>
      }
    >
      {saveFeedback && (
        <FeedbackBanner severity={saveFeedback.kind} message={saveFeedback.message} />
      )}
      <Text accessibilityRole="header" style={{ ...t.typography.day, color: t.color.text.primary }}>{itinerary.inputSnapshot.region}</Text>
      <Text style={{ ...t.typography.caption, color: t.color.text.secondary }}>Dữ liệu mẫu · Giá và giờ chưa được xác minh</Text>
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          gap: t.spacing.sm,
          flexWrap: 'wrap',
        }}
      >
        <Text style={{ ...t.typography.label, color: t.color.text.secondary }}>
          Ngân sách cả nhóm
        </Text>
        <Text style={{ ...t.typography.bodyStrong, color: t.color.text.link }}>
          {itinerary.inputSnapshot.budget.groupTotalVnd.toLocaleString('vi-VN')} VND
        </Text>
      </View>
      <DayTabs
        days={itinerary.days}
        selected={selectedDayIndex}
        onSelect={(n) => {
          onSelectDay?.(n);
          scroll.current?.scrollTo({ y: positions.current[n] ?? 0, animated: true });
        }}
      />
      {itinerary.days.map((day) => (
        <View
          key={day.dayIndex}
          onLayout={(e) => {
            positions.current[day.dayIndex] = e.nativeEvent.layout.y;
          }}
          style={{ gap: t.spacing.md }}
        >
          <DayHeader dayIndex={day.dayIndex} date={day.date} />
          {day.activities.map((a) => (
            <TimelineCard key={a.id} activity={a} />
          ))}
          <Text style={{ ...t.typography.caption, color: t.color.text.secondary }}>
            Giá và giờ minh họa, chưa được xác minh thực tế.
          </Text>
        </View>
      ))}
      {onViewSaved && <TextAction label="Xem chuyến đã lưu" onPress={onViewSaved} />}
    </PrototypeLayout>
  );
}
