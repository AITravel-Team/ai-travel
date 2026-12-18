import { useLocalSearchParams, useRouter } from 'expo-router';
import { AssistantScreen } from '../features/assistant/AssistantScreen';
import { useDiscoveryCatalog } from '../prototype/useDiscoveryCatalog';

export default function Assistant() {
  const router = useRouter();
  const { poiId } = useLocalSearchParams<{ poiId?: string | string[] }>();
  const { state } = useDiscoveryCatalog();
  const id = typeof poiId === 'string' && /^[A-Za-z0-9_-]{1,64}$/.test(poiId) ? poiId : undefined;
  const poiName =
    id && state.status === 'ready' ? state.catalog.find((p) => p.id === id)?.name : undefined;
  return (
    <AssistantScreen
      poiId={id}
      poiName={poiName}
      onBack={() =>
        router.canGoBack()
          ? router.back()
          : id
            ? router.replace({ pathname: '/destination', params: { id } })
            : router.replace('/personal')
      }
      onLogin={() => router.push('/login')}
    />
  );
}
