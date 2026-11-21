import { Link } from 'expo-router';
import { Text, View } from 'react-native';
import { Screen } from '@/components/ui/Screen';

const ROUTES = [
  { href: '/', label: 'Foundation' },
  { href: '/trip-input', label: 'SC-01, SC-02 Trip Input và Mock Generation' },
  { href: '/timeline', label: 'SC-03, SC-04, SC-05 Timeline, Draft và Review' },
  { href: '/saved-trips', label: 'SC-06 Save/Reopen' },
] as const;

export function PlaceholderScreen({ title, owner }: { title: string; owner: string }) {
  return (
    <Screen>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>{title}</Text>
      <Text>Chờ {owner} bàn giao</Text>
      <View style={{ gap: 12 }}>
        {ROUTES.map((r) => (
          <Link key={r.href} href={r.href} style={{ fontSize: 16 }}>
            {r.label}
          </Link>
        ))}
      </View>
    </Screen>
  );
}