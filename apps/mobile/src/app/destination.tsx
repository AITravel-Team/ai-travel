import { useRouter, useLocalSearchParams } from 'expo-router';
import { HeritageDetailScreen as DestinationDetailScreen } from '../features/discovery/HeritageDetailScreen';
import { useDiscoveryCatalog } from '../prototype/useDiscoveryCatalog';
export default function Destination() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string | string[] }>();
  const { state, reload } = useDiscoveryCatalog();
  return (
    <DestinationDetailScreen
      state={state}
      destinationId={id}
      onRetry={reload}
      onBack={() => router.replace('/explore')}
      onOpenPlanner={() => router.replace('/trip-input')}
    />
  );
}
