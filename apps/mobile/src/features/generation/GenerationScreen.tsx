import { v5 } from '../../theme';
import { Badge } from '../../components/ui/V5Primitives';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
import { useEffect, useRef } from 'react';
import { View, Text } from 'react-native';
import type { Itinerary, TripInput } from '../../contracts/types';
import type { MockGenerationAttempt } from './mockGenerationState';
import { retryMockGeneration } from './mockGenerationState';
import { semanticTheme as t } from '../../theme';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
export interface GenerationScreenProps {
  isLive?: boolean;
  attempt: MockGenerationAttempt;
  createRequestId: () => string;
  onRetry: (a: MockGenerationAttempt) => void;
  onBackToForm: (input: TripInput) => void;
  onContinue: (itinerary: Itinerary) => void;
}
export function GenerationScreen({
  attempt,
  isLive = false,
  createRequestId,
  onRetry,
  onBackToForm,
  onContinue,
}: GenerationScreenProps) {
  const typography = useComponentTypography();
  const g = attempt.generation;
  const handedOff = useRef<string | null>(null);
  useEffect(() => {
    if (
      g.status === 'success' &&
      g.result?.days.length &&
      handedOff.current !== attempt.requestId
    ) {
      handedOff.current = attempt.requestId;
      onContinue(g.result);
    }
  }, [g.status, g.result, attempt.requestId, onContinue]);
  const loading = g.status === 'loading';
  const failed = g.status === 'error';
  return (
    <PrototypeLayout
      title={
        loading
          ? isLive
            ? 'Đang tạo lịch trình'
            : 'Đang tạo lịch trình mẫu'
          : failed
            ? isLive
              ? 'Chưa tạo được lịch trình'
              : 'Chưa tạo được lịch trình mẫu'
            : g.status === 'success'
              ? isLive ? 'Đề xuất lịch trình đã sẵn sàng' : 'Lịch trình mẫu đã sẵn sàng'
              : 'Chưa xác định được kết quả'
      }
      subtitle={
        loading
          ? 'Thông tin chuyến đi đã được ghi nhận.'
          : failed
            ? 'Thông tin đã nhập vẫn được giữ nguyên.'
            : isLive
              ? 'Một số kiểm tra chưa đủ dữ liệu. Thông tin đã nhập được giữ lại.'
              : 'Chưa xác định được kết quả tạo lịch trình mẫu.'
      }
      actions={
        loading ? (
          <>
            <ActionButton label="Đang tạo lịch…" busy onPress={() => {}} />
            <TextAction
              label="Quay về biểu mẫu, giữ thông tin"
              onPress={() => onBackToForm(attempt.input)}
            />
          </>
        ) : failed ? (
          <>
            <ActionButton
              label="Thử lại"
              onPress={() => onRetry(retryMockGeneration(attempt, createRequestId()))}
            />
            <ActionButton
              label="Về biểu mẫu"
              variant="secondary"
              onPress={() => onBackToForm(attempt.input)}
            />
          </>
        ) : (
          <ActionButton
            label="Về biểu mẫu"
            variant="secondary"
            onPress={() => onBackToForm(attempt.input)}
          />
        )
      }
    >
      <Badge label={isLive ? 'AI Planner' : 'AI Planner · Dữ liệu mẫu'}/>
      {!loading && <Text style={{...typography.body,color:v5.colors.primary}}>
        {attempt.input.region} · {attempt.input.numberOfDays} ngày · {attempt.input.travelerCount} người
      </Text>}
      <FeedbackBanner
        severity={loading ? 'info' : failed ? 'error' : 'unknown'}
        message={
          loading
            ? 'Đang sắp xếp chuyến đi'
            : failed
              ? isLive
                ? 'Chưa thể tạo lịch trình'
                : 'Chưa thể tạo lịch trình mẫu'
              : 'Chưa xác định kết quả'
        }
        detail={
          loading
            ? `${attempt.input.numberOfDays} ngày · ${attempt.input.travelerCount} người · ${attempt.input.budget.groupTotalVnd.toLocaleString('vi-VN')} VND cả nhóm.`
            : failed
              ? isLive
                ? g.error || 'Vui lòng thử lại hoặc quay lại biểu mẫu.'
                : 'Vui lòng thử lại hoặc quay lại biểu mẫu.'
              : isLive && g.error
                ? g.error
                : 'Kết quả chưa được xác định là thành công hoặc thất bại. Thông tin đã nhập được giữ lại.'
        }
      />
      {loading && (
        <View
          accessible={false}
          style={{
            padding: t.spacing.md,
            gap: t.spacing.md,
            borderRadius: t.radius.readingSurface,
            backgroundColor: t.color.surface.default,
          }}
        >
          {[0.71, 1, 0.84].map((width, i) => (
            <View
              key={i}
              style={{
                width: `${width * 100}%`,
                height: i === 0 ? 20 : 12,
                borderRadius: v5.radius.sm,
                backgroundColor: t.color.action.selectedSurface,
              }}
            />
          ))}
        </View>
      )}
      <Text style={{ ...typography.caption, color: t.color.text.secondary }}>
        {isLive
          ? 'Kết quả chỉ được sử dụng sau bước kiểm tra và xem lại. Không tự thay đổi lịch trình đã lưu.'
          : 'Kết quả là dữ liệu mẫu, chưa phải kết quả AI thực tế.'}
      </Text>
    </PrototypeLayout>
  );
}
