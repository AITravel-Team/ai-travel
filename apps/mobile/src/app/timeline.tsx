import { router, useLocalSearchParams } from 'expo-router';
import { usePrototype } from '../prototype/PrototypeProvider';
import { ItineraryModule } from '../features/itinerary/ItineraryModule';
import { ActionButton } from '../components/ui/ActionButton';
import { PrototypeLayout } from '../components/ui/PrototypeLayout';
import { validateDraft } from '../features/itinerary/validation';
export default function TimelineRoute() {
  const p = usePrototype();
  const { qaCheck } = useLocalSearchParams<{ qaCheck?: string }>();
  if (!p.itinerary)
    return (
      <PrototypeLayout
        title="Chưa có lịch trình"
        actions={
          <ActionButton label="Tạo lịch trình mẫu" onPress={() => router.replace('/trip-input')} />
        }
      />
    );
  return (
    <ItineraryModule
      key={p.itinerary.id}
      itinerary={p.itinerary}
      state={p.itineraryState!}
      dispatch={p.dispatchItinerary}
      checkDraft={__DEV__ && ['unknown', 'error', 'stale'].includes(qaCheck || '') ? (draft, expectedDayCount) => {
        // Development-only fault injection; never introduces a production conflict rule.
        const result = validateDraft(draft, expectedDayCount);
        return qaCheck === 'stale' ? { ...result, draftRevision: draft.revision - 1 }
          : { ...result, status: qaCheck === 'error' ? 'error' : 'unknown' };
      } : undefined}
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
