import { useRouter, useLocalSearchParams } from 'expo-router';
import { HeritageDetailScreen as DestinationDetailScreen } from '../features/discovery/HeritageDetailScreen';
import { useDiscoveryCatalog } from '../prototype/useDiscoveryCatalog';
export default function Destination() {
  const router = useRouter();
  const { id, from } = useLocalSearchParams<{ id?: string | string[];from?:string }>();
  const { state, reload } = useDiscoveryCatalog();
  return (
    <DestinationDetailScreen
      state={state}
      destinationId={id}
      onRetry={reload}
      onBack={() => from==='map'&&router.canGoBack()?router.back():router.replace('/explore')}
      onOpenMap={typeof id==='string'?()=>router.push({pathname:'/map',params:{mode:'places',poiId:id}}):undefined}
      onOpenPlanner={() => router.replace('/trip-input')}
      onAskAssistant={
        typeof id === 'string' && state.status === 'ready' && !state.isMock
          ? () => router.push({ pathname: '/assistant', params: { poiId: id } })
          : undefined
      }
    />
  );
}
