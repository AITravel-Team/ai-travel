import type { Draft, MockCheck } from '../../contracts/types';
import { PrototypeLayout } from '../../components/ui/PrototypeLayout';
import {
  ReviewConfirmationPanel,
  ReviewConfirmationActions,
} from '../../components/ui/ReviewConfirmationPanel';
import { canConfirmDraft } from './confirmationGate';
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
  const checking = props.checkResult?.status === 'checking';
  return (
    <PrototypeLayout
      onBack={props.onBackToEdit}
      title={
        checking
          ? 'Đang kiểm tra thay đổi'
          : gate.canConfirm
            ? 'Xem lại thay đổi'
            : 'Chưa thể xác nhận'
      }
      subtitle={
        gate.canConfirm
          ? `${props.draft.pendingChanges.length} hoạt động được chỉnh sửa · áp dụng cả nhóm`
          : 'Bản nháp vẫn được giữ nguyên.'
      }
      actions={<ReviewConfirmationActions {...props} />}
    >
      <ReviewConfirmationPanel {...props} renderActions={false} />
    </PrototypeLayout>
  );
}
