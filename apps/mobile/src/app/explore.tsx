import { useRouter } from 'expo-router';
import { HeritageExploreScreen as ExploreScreen } from '../features/discovery/HeritageExploreScreen';
import { useDiscoveryCatalog } from '../prototype/useDiscoveryCatalog';
import { usePrototype } from '../prototype/PrototypeProvider';
export default function Explore() {
  const router = useRouter();
  const p = usePrototype();
  const { state, reload } = useDiscoveryCatalog();
  return (
    <ExploreScreen
      state={state}
      filterState={p.exploreFilters}
      onFilterStateChange={p.setExploreFilters}
      onRetry={reload}
      onOpenMap={() => router.push({pathname:'/map',params:{mode:'places'}})}
      onOpenPlanner={() => router.push('/trip-input')}
      onOpenDestination={(id) => router.push({ pathname: '/destination', params: { id } })}
    />
  );
}
