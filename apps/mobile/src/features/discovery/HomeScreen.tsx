import { Text, View } from 'react-native';
import type { ReactNode } from 'react';
import { semanticTheme as t } from '../../theme';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { DiscoveryFrame } from './DiscoveryFrame';
import { DiscoveryCatalogStatus, DiscoveryTile } from './DiscoveryCatalog';
import { DiscoveryMedia, DiscoveryPhotoCredits } from './DiscoveryMedia';
import { presentDiscoveryCatalog } from './discoveryPresentation';
import { useDiscoveryStyles } from './discoveryStyles';
import type { DiscoveryCatalogState, DiscoveryCallbacks } from './discoveryState';
export interface HomeScreenProps extends DiscoveryCallbacks {
  state: DiscoveryCatalogState;
  onRetry: () => void;
  onOpenExplore: () => void;
  navigation?: ReactNode;
}
export function HomeScreen({
  state,
  onRetry,
  onOpenDestination,
  onOpenPlanner,
  onOpenExplore,
  navigation,
}: HomeScreenProps) {
  const s = useDiscoveryStyles();
  const places = state.status === 'ready' ? presentDiscoveryCatalog(state.catalog) : [];
  const order = ['hoi-an', 'my-khe'];
  const priority = (id: string) => {
    const i = order.indexOf(id);
    return i < 0 ? order.length : i;
  };
  const highlights = [...places].sort((a, b) => priority(a.id) - priority(b.id)).slice(0, 2);
  return (
    <DiscoveryFrame darkTop navigation={navigation}>
      <View style={{ backgroundColor: t.color.text.primary }}>
        <View style={{ padding: t.spacing.screenInset, gap: t.spacing.xl }}>
          <Text style={[s.section, { color: t.color.surface.default }]}>AI Travel</Text>
          <Text accessibilityRole="header" style={[s.display, { color: t.color.surface.default }]}>
            Ít lo hơn.{'\n'}Đi nhiều hơn.
          </Text>
          <Text style={[s.caption, { color: t.color.surface.default }]}>
            Đà Nẵng – Hội An · 1–3 ngày
          </Text>
        </View>
        <DiscoveryMedia
          photo="cau-rong"
          name="Cầu Rồng, Đà Nẵng"
          aspectRatio={390 / 238}
          fullBleed
        />
      </View>
      <View style={[s.content, { paddingTop: 0 }]}>
        <View style={{ marginTop: -t.spacing['2xl'] }}>
          <ActionButton label="Lập kế hoạch chuyến đi" onPress={onOpenPlanner} />
        </View>
        <Text accessibilityRole="header" style={s.section}>
          Ghé đâu tiếp theo?
        </Text>
        <DiscoveryCatalogStatus state={state} onRetry={onRetry} />
        {highlights.length > 0 && (
          <View style={s.row}>
            {highlights.map((place) => (
              <View key={place.id} style={s.tile}>
                <DiscoveryTile place={place} onOpen={onOpenDestination} />
              </View>
            ))}
          </View>
        )}
        <TextAction label="Xem các điểm đến" onPress={onOpenExplore} />
        <Text style={s.caption}>Ảnh tham khảo · Thông tin địa điểm theo nguồn được cung cấp.</Text>
        <DiscoveryPhotoCredits
          photos={['cau-rong', ...highlights.flatMap((p) => (p.photoKey ? [p.photoKey] : []))]}
        />
      </View>
    </DiscoveryFrame>
  );
}
