import { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { usePrototype } from '../prototype/PrototypeProvider';
import { SavedItineraryScreen } from '../features/saved-itinerary/SavedItineraryScreen';
export default function SavedTripsRoute() {
  const router = useRouter();
  const p = usePrototype();
  useEffect(() => {
    void p.loadSaved();
  }, []);
  return (
    <SavedItineraryScreen
      status={p.readStatus}
      unreadableCount={p.unreadableSavedCount}
      records={p.records}
      originsById={p.savedOrigins}
      preferredId={p.itinerary?.id}
      savedMessage={p.feedback?.kind === 'success' ? p.feedback.message : undefined}
      onManage={p.manageSaved}
      onRetryRead={() => void p.loadSaved()}
      onOpen={(value) => p.showTimeline(value, true)}
      onNewTrip={() => router.replace('/trip-input')}
    />
  );
}
