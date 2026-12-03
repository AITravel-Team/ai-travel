import { Text, View } from 'react-native';
import type { ReactNode } from 'react';
import { semanticTheme as t } from '../../theme';
import { TextField } from '../../components/ui/TextField';
import { DiscoveryFrame } from './DiscoveryFrame';
import { DiscoveryCatalogStatus, DiscoveryTile } from './DiscoveryCatalog';
import { DiscoveryPhotoCredits } from './DiscoveryMedia';
import { presentDiscoveryCatalog } from './discoveryPresentation';
import { useDiscoveryStyles } from './discoveryStyles';
import type { DiscoveryCatalogState } from './discoveryState';
export interface ExploreScreenProps {
  state: DiscoveryCatalogState;
  onRetry: () => void;
  onOpenDestination: (id: string) => void;
  navigation?: ReactNode;
  // Only supplied after the conditional search scope and its external controller are approved.
  search?: { query: string; onQueryChange: (query: string) => void };
}
export function ExploreScreen({
  state,
  onRetry,
  onOpenDestination,
  navigation,
  search,
}: ExploreScreenProps) {
  const s = useDiscoveryStyles();
  const places = state.status === 'ready' ? presentDiscoveryCatalog(state.catalog) : [];
  return (
    <DiscoveryFrame navigation={navigation}>
      <View style={s.content}>
        <Text accessibilityRole="header" style={s.title}>
          Đi tìm một{'\n'}trải nghiệm mới.
        </Text>
        {search && (
          <TextField
            label="Tìm địa điểm"
            value={search.query}
            onChangeText={search.onQueryChange}
          />
        )}
        <DiscoveryCatalogStatus state={state} onRetry={onRetry} />
        {places.length > 0 && (
          <View style={s.row}>
            {places[0] && (
              <View style={{ flex: 1.6, minWidth: 0 }}>
                <DiscoveryTile
                  place={places[0]}
                  onOpen={onOpenDestination}
                  aspectRatio={200 / 252}
                  explore
                  large
                />
              </View>
            )}
            {places[1] && (
              <View style={{ flex: 1, minWidth: 0, paddingTop: t.spacing['3xl'] }}>
                <DiscoveryTile
                  place={places[1]}
                  onOpen={onOpenDestination}
                  aspectRatio={126 / 210}
                  explore
                />
              </View>
            )}
          </View>
        )}
        {places.slice(2).map((place) => (
          <DiscoveryTile
            key={place.id}
            place={place}
            onOpen={onOpenDestination}
            aspectRatio={342 / 138}
            explore
          />
        ))}
        {places.length > 0 && (
          <Text style={s.caption}>
            Thông tin giá, giờ và nguồn được trình bày riêng tại từng địa điểm.
          </Text>
        )}
        <DiscoveryPhotoCredits
          photos={places.flatMap((p) =>
            p.photoKey ? [p.photoKey === 'hoi-an' ? 'hoi-an-explore' : p.photoKey] : [],
          )}
        />
      </View>
    </DiscoveryFrame>
  );
}
