import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

// Browser connectivity only. Native remains unknown without a platform network module;
// local itinerary access never depends on this informational signal.
export function useOfflineStatus() {
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    if (Platform.OS !== 'web') return;
    const update = () => setOffline(!window.navigator.onLine);
    update();
    window.addEventListener('online', update);
    window.addEventListener('offline', update);
    return () => { window.removeEventListener('online', update); window.removeEventListener('offline', update); };
  }, []);
  return offline;
}
