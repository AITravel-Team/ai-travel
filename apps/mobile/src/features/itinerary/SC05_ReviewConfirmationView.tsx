import type { Draft, MockCheck } from '../../contracts/types';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import {
  ReviewConfirmationPanel,
  ReviewConfirmationActions,
} from '../../components/ui/ReviewConfirmationPanel';
import { canConfirmDraft } from './confirmationGate';
import { getReviewHeaderStatus } from './itineraryViewModel';

export interface SC05ReviewConfirmationViewProps {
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
      <ReviewConfirmationPanel {...props} renderActions={false} />
    </PrototypeLayout>
  );
}
