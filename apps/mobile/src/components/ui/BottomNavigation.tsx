import { useRouter, usePathname } from 'expo-router';
import { usePrototype } from '../../prototype/PrototypeProvider';
import { BottomNavigationView } from './BottomNavigationView';

export function BottomNavigation() {
  const path = usePathname();
  const router = useRouter();
  const p = usePrototype();
  const active =
    path === '/timeline'
      ? p.openedFromStorage
        ? '/saved-trips'
        : '/trip-input'
      : path === '/destination'
        ? '/explore'
        : ['/help', '/privacy', '/credits'].includes(path)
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
      activeRoute={active}
      onSelect={(route) => {
        if (active !== route) router.replace(route);
      }}
    />
  );
}
