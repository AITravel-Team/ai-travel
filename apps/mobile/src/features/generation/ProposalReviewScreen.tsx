import {TextAction} from '../../components/ui/TextAction';
import { Text, View } from 'react-native';
import type { Itinerary, ValidationResult } from '@ai-travel/domain';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { ActionButton } from '../../components/ui/ActionButton';
import { TimelineCard } from '../../components/ui/TimelineCard';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { semanticTheme as t } from '../../theme';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { TripCostSummary } from '../../components/ui/TripCostSummary';
export function ProposalReviewScreen({
  itinerary,
  validation,
  acknowledged,
  onAcknowledge,
  onAccept,
  onSave,
  onBack,
  onOpenMap,
}: {
  itinerary: Itinerary;
  validation: ValidationResult;
  acknowledged: boolean;
  onAcknowledge: () => void;
  onAccept: () => void;
  onSave: () => void;
  onBack: () => void;
  onOpenMap?: () => void;
}) {
  const type = useComponentTypography(),
    soft = validation.status === 'soft-warning',
    blocked = validation.status !== 'ready' && validation.status !== 'soft-warning';
  const sample = itinerary.id.startsWith('fallback-sample-');
  const unknownTransport = validation.requiredChecks.some((c) => c.code === 'LOCAL_TRANSPORT_COST_UNKNOWN');
  const unknownMeals = validation.requiredChecks.some(c => c.code === 'MEAL_COST_UNKNOWN');
  const transport = itinerary.inputSnapshot.transport?.trim();
  const costExplanation = [
    unknownMeals && 'Chưa đủ dữ liệu chi phí ăn uống cho ngày đi.',
    unknownTransport && (transport
      ? `Đã chọn ${transport}. Chưa đủ dữ liệu giá di chuyển cho ngày đi và số người này.`
      : 'Hãy chọn phương tiện trong biểu mẫu để kiểm tra dự toán.'),
  ].filter(Boolean).join(' ');
  return (
    <PrototypeLayout
      title={sample ? 'Lịch trình dự phòng' : 'Lịch trình đề xuất'}
      subtitle={sample ? 'Sắp xếp bằng thuật toán từ catalog' : itinerary.id.startsWith('groq-') ? 'Đề xuất bởi Groq · Xem lại trước khi nhận lịch' : 'Đề xuất bởi Gemini · Xem lại trước khi nhận lịch'}
      hideNavigation
      onBack={onBack}
      actions={
        <>
          <ActionButton
            label={blocked ? 'Chưa đủ dữ liệu để nhận lịch' : soft ? 'Nhận lịch trình' : 'Lưu chuyến đi'}
            disabled={blocked || (soft && !acknowledged)}
            onPress={soft ? onAccept : onSave}
          />
          <ActionButton label="Điều chỉnh thông tin" variant="secondary" onPress={onBack} />
        </>
      }
    >
      {soft && <FeedbackBanner severity="warning" message="Xem lại đề xuất trước khi nhận lịch"
        detail="Nhận lịch để mở và chỉnh sửa. Chọn Lưu lịch trình sau đó để giữ trên thiết bị."/>}
      <TripCostSummary itinerary={itinerary} validation={validation}/>
      {onOpenMap&&<TextAction label="Xem lịch trình trên bản đồ" onPress={onOpenMap}/>}
      {blocked && (
        <FeedbackBanner
          severity={validation.status==='hard'?'error':'unknown'}
          message={validation.status === 'hard'
            ? 'Có xung đột cần xử lý trước khi nhận lịch.'
            : costExplanation
              ? 'Chưa đủ dữ liệu để tính tổng chi phí chuyến đi.'
              : 'Một kiểm tra bắt buộc chưa đủ dữ liệu; không thể nhận hoặc lưu lịch.'}
          detail={costExplanation || validation.costLedger.coverage.unknown.join(' ') || undefined}
        />
      )}
      {itinerary.days.map((day) => (
        <View key={day.dayIndex} style={{ gap: t.spacing.md }}>
          <Text accessibilityRole="header" style={{ ...type.section, color: t.color.text.primary }}>
            Ngày {day.dayIndex} · {day.date}
          </Text>
          {day.activities.map((a) => (
            <TimelineCard
              key={a.id}
              activity={a}
              dataLabel="Giờ dự kiến · Theo dữ liệu phát hành"
            />
          ))}
        </View>
      ))}
      {soft && !blocked && (
        <ActionButton
          label={
            acknowledged
              ? 'Đã xác nhận xem lại lịch trình'
              : 'Tôi đã xem lại lịch trình và chi phí dự kiến'
          }
          variant="secondary"
          onPress={onAcknowledge}
        />
      )}
    </PrototypeLayout>
  );
}
