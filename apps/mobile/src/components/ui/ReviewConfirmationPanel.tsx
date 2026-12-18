import { v5 } from '../../theme';
import {reviewConflictMessages} from '../../features/itinerary/reviewMessages';
import { View, Text } from 'react-native';
import type { Draft, MockCheck } from '../../contracts/types';
import { canConfirmDraft } from '../../features/itinerary/confirmationGate';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
import { ActionButton } from './ActionButton';
import { TextAction } from './TextAction';
import { FeedbackBanner } from './FeedbackBanner';
import { TimelineCard } from './TimelineCard';
import { DiffRow } from './DiffRow';
export interface ReviewProps {
  draft: Draft;
  checkResult: MockCheck | null;
  onConfirmBatch: () => void;
  onReject: () => void;
  onBackToEdit: () => void;
  isConfirming?: boolean;
}
export function ReviewConfirmationActions({
  draft,
  checkResult,
  onConfirmBatch,
  isConfirming = false,
}: ReviewProps) {
  const gate = canConfirmDraft(draft, checkResult);
  return (
    <>
      <ActionButton
        label={
          checkResult?.status === 'checking'
            ? 'Đang kiểm tra…'
            : gate.canConfirm
              ? 'Xác nhận áp dụng tất cả'
              : 'Xác nhận đang bị chặn'
        }
        accessibilityLabel="Xác nhận áp dụng tất cả"
        disabled={!gate.canConfirm || isConfirming}
        busy={checkResult?.status === 'checking' || isConfirming}
        onPress={onConfirmBatch}
      />
    </>
  );
}
export function ReviewConfirmationPanel({
  draft,
  checkResult,
  ...actions
}: ReviewProps & { renderActions?: boolean }) {
  const type = useComponentTypography();
  const gate = canConfirmDraft(draft, checkResult);
  const hard = gate.blockingConflicts.length > 0;
  const ready = gate.canConfirm;
  const checking = checkResult?.status === 'checking';
  return (
    <View style={{ gap: t.spacing.lg }}>
      <FeedbackBanner
        severity={
          hard
            ? 'error'
            : ready
              ? gate.softConflicts.length
                ? 'warning'
                : 'info'
              : checking
                ? 'info'
                : checkResult?.status === 'error'
                  ? 'error'
                  : 'unknown'
        }
        message={
          hard
            ? 'Có xung đột thời gian'
            : ready
              ? gate.softConflicts.length
                ? 'Có cảnh báo cần xem xét'
                : 'Không phát hiện xung đột'
              : checking
                ? 'Đang kiểm tra thay đổi…'
                : 'Chưa thể xác nhận'
        }
        detail={
          hard
            ? 'Điều chỉnh thời gian và kiểm tra lại. Lịch trình hiện tại chưa thay đổi.'
            : ready
              ? checkResult?.serverValidation
                ? 'Dựa trên phiên bản dữ liệu phát hành. Chưa xác minh đầy đủ thời gian di chuyển thực tế.'
                : 'Trong dữ liệu mẫu vừa kiểm tra. Không xác minh tính khả thi ngoài thực tế.'
              : gate.reason
        }
      />
      {hard
        ? draft.proposedDays
            .flatMap((d) => d.activities)
            .filter((a) => gate.blockingConflicts.some((c) => c.activityIds.includes(a.id)))
            .map((a) => <TimelineCard key={a.id} activity={a} dataLabel={checkResult?.serverValidation?'Giờ dự kiến · Bản nháp chưa áp dụng':undefined} />)
        : draft.pendingChanges.map((c, index) => {
            const before = c.before as { poiId?: string; name: string; start: string | null; end: string | null };
            const after = c.after as typeof before;
            const poiChanged = Boolean(before.poiId && after.poiId && before.poiId !== after.poiId);
            return (
              <View key={c.targetId} style={{ gap:v5.space.md, backgroundColor:v5.colors.surface, padding:v5.space.md, borderRadius:v5.radius.card }}>
                {poiChanged && (
                  <DiffRow
                    title={`Hoạt động ${index + 1} · Địa điểm (1:1)`}
                    before={`${before.name} (${before.poiId})`}
                    after={`${after.name} (${after.poiId})`}
                  />
                )}
                {!poiChanged && before.name !== after.name && (
                  <DiffRow
                    title={`Hoạt động ${index + 1} · Tên`}
                    before={before.name}
                    after={after.name}
                  />
                )}
                {(before.start !== after.start || before.end !== after.end) && (
                  <DiffRow
                    title={`Hoạt động ${index + 1} · Giờ`}
                    before={`${before.start || '—'} – ${before.end || '—'}`}
                    after={`${after.start || '—'} – ${after.end || '—'}`}
                  />
                )}
              </View>
            );
          })}
      {checkResult?.serverValidation?.costLedger && (
        <View style={{ padding: v5.space.md, borderRadius: v5.radius.card, backgroundColor: v5.colors.surface, gap: v5.space.xs }}>
          <Text style={{ ...type.label, color: v5.colors.secondary }}>Tác động dự toán sau thay đổi</Text>
          <Text style={{ ...type.bodyStrong, color: v5.colors.primary }}>
            {checkResult.serverValidation.costLedger.complete &&
            checkResult.serverValidation.costLedger.totalLowVnd !== null &&
            checkResult.serverValidation.costLedger.totalHighVnd !== null
              ? `${checkResult.serverValidation.costLedger.totalLowVnd.toLocaleString('vi-VN')} – ${checkResult.serverValidation.costLedger.totalHighVnd.toLocaleString('vi-VN')} VND`
              : checkResult.serverValidation.costLedger.knownHighVnd > 0
                ? `Phần đã biết: ${checkResult.serverValidation.costLedger.knownLowVnd.toLocaleString('vi-VN')} – ${checkResult.serverValidation.costLedger.knownHighVnd.toLocaleString('vi-VN')} VND (còn mục chưa rõ giá)`
                : 'Chưa đủ dữ liệu chi phí cho toàn bộ thay đổi'}
          </Text>
        </View>
      )}

      {reviewConflictMessages(checkResult).map((c, i) => (
        <Text
          key={`${c.code}-${i}`}
          style={{
            ...type.body,
            color:
              c.severity === 'hard'
                ? t.color.feedback.error.foreground
                : t.color.feedback.warning.foreground,
          }}
        >
          {c.message}
        </Text>
      ))}
      {[...new Set(checkResult?.consequences??[])]
        .filter((c) => !c.startsWith('Thay đổi:'))
        .map((c, i) => (
          <Text key={i} style={{ ...type.body, color: t.color.text.primary }}>
            {c}
          </Text>
        ))}
      {actions.renderActions !== false && (
        <ReviewConfirmationActions draft={draft} checkResult={checkResult} {...actions} />
      )}
      <TextAction label="Sửa tiếp, giữ bản nháp" onPress={actions.onBackToEdit} />
      <TextAction label="Không áp dụng thay đổi" onPress={actions.onReject} />
    </View>
  );
}
