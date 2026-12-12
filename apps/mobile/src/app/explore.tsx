import { useRouter } from 'expo-router';
import { HeritageExploreScreen as ExploreScreen } from '../features/discovery/HeritageExploreScreen';
import { useDiscoveryCatalog } from '../prototype/useDiscoveryCatalog';
export default function Explore() {
  const router = useRouter();
  const { state, reload } = useDiscoveryCatalog();
  return (
    <ExploreScreen
      state={state}
      onRetry={reload}
      onOpenPlanner={() => router.push('/trip-input')}
      onOpenDestination={(id) => router.push({ pathname: '/destination', params: { id } })}
    />
  );
}
