import { Badge } from '../../components/ui/V5Primitives';
import type { Draft, MockCheck } from '../../contracts/types';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import {
  ReviewConfirmationPanel,
  ReviewConfirmationActions,
} from '../../components/ui/ReviewConfirmationPanel';
import { canConfirmDraft } from './confirmationGate';
import { getReviewHeaderStatus } from './itineraryViewModel';
import { ActionButton } from '../../components/ui/ActionButton';

export interface SC05ReviewConfirmationViewProps {
  onAcknowledge?: () => void;
  draft: Draft;
  checkResult: MockCheck | null;
  onConfirmBatch: () => void;
  onReject: () => void;
  onBackToEdit: () => void;
  isConfirming?: boolean;
}

export function SC05_ReviewConfirmationView(props: SC05ReviewConfirmationViewProps) {
  const gate = canConfirmDraft(props.draft, props.checkResult);
  const header = getReviewHeaderStatus(props.draft, props.checkResult, gate);

  return (
    <PrototypeLayout
      onBack={props.onBackToEdit}
      title={header.title}
      subtitle={header.subtitle}
      actions={<ReviewConfirmationActions {...props} />}
    >
      <Badge label={`Bản nháp · ${props.draft.pendingChanges.length} thay đổi`}/>
      <ReviewConfirmationPanel {...props} renderActions={false} />
      {props.checkResult?.serverValidation?.status === 'soft-warning' && (
        <ActionButton
          label={
            props.checkResult.acknowledgment
              ? 'Đã xác nhận đã đọc cảnh báo'
              : 'Tôi đã đọc và chấp nhận cảnh báo'
          }
          variant="secondary"
          onPress={() => props.onAcknowledge?.()}
        />
      )}
    </PrototypeLayout>
  );
}
