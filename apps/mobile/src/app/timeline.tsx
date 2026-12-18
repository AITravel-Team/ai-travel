import { useRouter, useLocalSearchParams } from 'expo-router';
import { usePrototype } from '../prototype/PrototypeProvider';
import { ItineraryModule } from '../features/itinerary/ItineraryModule';
import { ActionButton } from '../components/ui/ActionButton';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { validateDraft } from '../features/itinerary/validation';
import { ProposalReviewScreen } from '../features/generation/ProposalReviewScreen';
import { useDiscoveryCatalog } from '../prototype/useDiscoveryCatalog';
export default function TimelineRoute() {
  const router = useRouter();
  const p = usePrototype();
  const { state: catalogState } = useDiscoveryCatalog();
  const catalog = catalogState.status === 'ready' ? catalogState.catalog : undefined;
  const { qaCheck } = useLocalSearchParams<{ qaCheck?: string }>();
  if (p.proposal)
    return (
      <ProposalReviewScreen
        itinerary={p.proposal.itinerary}
        validation={p.proposal.validation}
        onOpenMap={() => router.push({pathname:'/map',params:{mode:'itinerary',source:'proposal'}})}
        acknowledged={!!p.proposalAck}
        onAcknowledge={p.acknowledgeProposal}
        onAccept={() => {
          void p.acceptProposal();
        }}
        onSave={() => {
          void p.acceptProposal(true);
        }}
        onBack={() => {
          p.backToForm(p.proposal!.itinerary.inputSnapshot);
          router.replace('/trip-input');
        }}
      />
    );
  if (!p.itinerary)
    return (
      <PrototypeLayout
        title="Chưa có lịch trình"
        subtitle="Lập hành trình mới trong AI Planner hoặc mở lại một chuyến đã lưu trong Chuyến đi."
        actions={
          <ActionButton label={p.isLive ? "Lập lịch trình" : "Tạo lịch trình mẫu"} onPress={() => router.replace('/trip-input')} />
        }
      />
    );
  return (
    <ItineraryModule
      archivedPresentation={p.archivedPresentation}
      catalog={catalog}
      onOpenMap={() => router.push({pathname:'/map',params:{mode:'itinerary',source:'current'}})}
      validation={p.currentValidation}
      key={p.itinerary.id}
      itinerary={p.itinerary}
      state={p.itineraryState!}
      dispatch={p.dispatchItinerary}
      checkDraft={
        p.isLive
          ? p.checkLiveDraft
          : __DEV__ && ['unknown', 'error', 'stale'].includes(qaCheck || '')
            ? (draft, expectedDayCount) => {
                // Development-only fault injection; never introduces a production conflict rule.
                const result = validateDraft(draft, expectedDayCount);
                return qaCheck === 'stale'
                  ? { ...result, draftRevision: draft.revision - 1 }
                  : { ...result, status: qaCheck === 'error' ? 'error' : 'unknown' };
              }
            : undefined
      }
      saving={p.saving}
      saveFeedback={p.feedback}
      onViewSaved={() => router.replace('/saved-trips')}
      onSaveTrip={(value) => {
        void p.save(value).then((saved) => {
          if (saved) router.replace('/saved-trips');
        });
      }}
    />
  );
}
