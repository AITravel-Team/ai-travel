import { semanticTheme } from '../../../theme';
// Local review harness only. Not imported by production routes or exported from discovery/index.
import { useState } from 'react';
import { Text, View } from 'react-native';
import { registerRootComponent } from 'expo';
import { HomeScreen } from '../HomeScreen';
import { ExploreScreen } from '../ExploreScreen';
import { DestinationDetailScreen } from '../DestinationDetailScreen';
import { pois } from '../../../mocks/fixtures';
import type { DiscoveryCatalogState } from '../discoveryState';
function Preview() {
  const [screen, setScreen] = useState<'home' | 'explore' | 'detail' | 'planner'>('home');
  const [id, setId] = useState('hoi-an');
  const [status, setStatus] = useState<'ready' | 'loading' | 'error' | 'empty'>('ready');
  const catalog = [...pois].sort((a, b) => (a.id === 'hoi-an' ? -1 : b.id === 'hoi-an' ? 1 : 0));
  const state: DiscoveryCatalogState =
    status === 'loading'
      ? { status: 'loading' }
      : status === 'error'
        ? { status: 'error' }
        : { status: 'ready', catalog: status === 'empty' ? [] : catalog };
  const open = (nextId: string) => {
    setId(nextId);
    setScreen('detail');
  };
  const navigation = (
    <View
      style={{
        padding: 8,
        backgroundColor: semanticTheme.color.surface.default,
        flexDirection: 'row',
        gap: 12,
        flexWrap: 'wrap',
      }}
    >
      {(['home', 'explore'] as const).map((value) => (
        <Text key={value} accessibilityRole="button" onPress={() => setScreen(value)}>
          {value}
        </Text>
      ))}
      {(['ready', 'loading', 'error', 'empty'] as const).map((value) => (
        <Text key={value} accessibilityRole="button" onPress={() => setStatus(value)}>
          {value}
        </Text>
      ))}
    </View>
  );
  if (screen === 'planner')
    return <Text accessibilityRole="header">Planner callback reached — preview only</Text>;
  const common = { state, onRetry: () => setStatus('ready'), navigation };
  return screen === 'home' ? (
    <HomeScreen
      {...common}
      onOpenDestination={open}
      onOpenPlanner={() => setScreen('planner')}
      onOpenExplore={() => setScreen('explore')}
    />
  ) : screen === 'explore' ? (
    <ExploreScreen {...common} onOpenDestination={open} />
  ) : (
    <DestinationDetailScreen
      {...common}
      destinationId={id}
      onBack={() => setScreen('explore')}
      onOpenPlanner={() => setScreen('planner')}
    />
  );
}
registerRootComponent(Preview);
