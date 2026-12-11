import { useRouter } from 'expo-router';
import { HeritageHomeScreen as HomeScreen } from '../features/discovery/HeritageHomeScreen';
import { useDiscoveryCatalog } from '../prototype/useDiscoveryCatalog';
export default function Home() {
  const router = useRouter();
  const { state, reload } = useDiscoveryCatalog();
  return (
    <HomeScreen
      state={state}
      onRetry={reload}
      onOpenExplore={() => router.replace('/explore')}
      onOpenDestination={(id) => router.push({ pathname: '/destination', params: { id } })}
      onOpenPlanner={() => router.replace('/trip-input')}
    />
  );
}
