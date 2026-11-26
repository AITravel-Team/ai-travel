import { useEffect } from 'react';
import { router } from 'expo-router';
import { usePrototype } from '../prototype/PrototypeProvider';
import { SavedItineraryScreen } from '../features/saved-itinerary/SavedItineraryScreen';
export default function SavedTripsRoute() {
  const p = usePrototype();
  useEffect(() => {
    void p.loadSaved();
  }, []);
  return (
    <SavedItineraryScreen
      status={p.readStatus}
      records={p.records}
      preferredId={p.itinerary?.id}
      savedMessage={p.feedback?.kind === 'success' ? p.feedback.message : undefined}
      onRetryRead={() => void p.loadSaved()}
      onOpen={(value) => p.showTimeline(value, true)}
      onNewTrip={() => router.replace('/trip-input')}
    />
  );
}
