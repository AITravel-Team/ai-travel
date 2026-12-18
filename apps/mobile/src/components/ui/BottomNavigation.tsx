import {useLocalSearchParams} from 'expo-router';
import { useRouter, usePathname } from 'expo-router';
import { usePrototype } from '../../prototype/PrototypeProvider';
import { BottomNavigationView } from './BottomNavigationView';

export function BottomNavigation({activeRoute}:{activeRoute?:'/explore'|'/trip-input'} = {}) {
  const path = usePathname();
  const mapParams=useLocalSearchParams<{mode?:string}>();
  const router = useRouter();
  const p = usePrototype();
  const active =
    path === '/timeline'
      ? p.openedFromStorage
        ? '/saved-trips'
        : '/trip-input'
      : path === '/map' ? (mapParams.mode==='itinerary'?'/trip-input':'/explore') : path === '/destination'
        ? '/explore'
        : ['/help', '/privacy', '/credits', '/login', '/register', '/assistant'].includes(path)
          ? '/personal'
          : path;
  if (
    p.draftActive ||
    p.saving ||
    (path === '/trip-input' && p.attempt) ||
    (path === '/saved-trips' && p.readStatus === 'loading')
  )
    return null;
  return (
    <BottomNavigationView
      activeRoute={activeRoute??active}
      onSelect={(route) => {
        if (active !== route) router.replace(route);
      }}
    />
  );
}
