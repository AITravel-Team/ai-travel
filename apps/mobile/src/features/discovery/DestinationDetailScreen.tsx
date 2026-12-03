import { Text, View } from 'react-native';
import type { ReactNode } from 'react';
import { semanticTheme as t } from '../../theme';
import { ActionButton } from '../../components/ui/ActionButton';
import { TextAction } from '../../components/ui/TextAction';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { DiscoveryFrame } from './DiscoveryFrame';
import { DiscoveryCatalogStatus } from './DiscoveryCatalog';
import { DiscoveryMedia, DiscoveryPhotoCredits } from './DiscoveryMedia';
import { selectDiscoveryPlace } from './discoveryPresentation';
import { useDiscoveryStyles } from './discoveryStyles';
import type { DiscoveryCatalogState } from './discoveryState';
export interface DestinationDetailScreenProps {
  state: DiscoveryCatalogState;
  destinationId: string | readonly string[] | undefined;
  onRetry: () => void;
  onBack: () => void;
  onOpenPlanner: () => void;
  navigation?: ReactNode;
}
export function DestinationDetailScreen({
  state,
  destinationId,
  onRetry,
  onBack,
  onOpenPlanner,
  navigation,
}: DestinationDetailScreenProps) {
  const s = useDiscoveryStyles();
  const place =
    state.status === 'ready' ? selectDiscoveryPlace(state.catalog, destinationId) : undefined;
  if (!place)
    return (
      <DiscoveryFrame navigation={navigation}>
        <View style={s.content}>
          <TextAction label="Quay lại Khám phá" onPress={onBack} />
          {state.status === 'ready' ? (
            <FeedbackBanner
              severity="unknown"
              message="Không tìm thấy địa điểm"
              detail="Địa điểm này chưa có trong danh sách hiện tại."
            />
          ) : (
            <DiscoveryCatalogStatus state={state} onRetry={onRetry} />
          )}
        </View>
      </DiscoveryFrame>
    );
  return (
    <DiscoveryFrame navigation={navigation}>
      <View style={{ position: 'relative' }}>
        <DiscoveryMedia
          photo={place.photoKey}
          name={place.name}
          aspectRatio={390 / 316}
          fullBleed
        />
        <View style={{ position: 'absolute', top: t.spacing.lg, start: t.spacing.screenInset }}>
          <ActionButton label="Quay lại" variant="secondary" onPress={onBack} />
        </View>
      </View>
      <View
        style={[
          s.content,
          {
            marginTop: -t.spacing.xl,
            borderTopStartRadius: t.radius.readingSurface,
            borderTopEndRadius: t.radius.readingSurface,
            backgroundColor: t.color.surface.canvas,
          },
        ]}
      >
        <Text accessibilityRole="header" style={s.title}>
          {place.name}
        </Text>
        <Text style={s.caption}>{place.region}</Text>
        <Text style={s.body}>
          {place.photoKey === 'hoi-an'
            ? 'Phố cổ, kiến trúc và nhịp sống ven sông. Khám phá theo cách của bạn.'
            : place.photoKey === 'my-khe'
              ? 'Dành một khoảng thở cho biển xanh.'
              : place.photoKey === 'cau-rong'
                ? 'Một góc nhìn về Đà Nẵng bên sông Hàn.'
                : 'Khám phá địa điểm theo thông tin được cung cấp.'}
        </Text>
        <View style={[s.row, { flexWrap: 'wrap' }]}>
          <View style={{ flex: 1, minWidth: 120, gap: t.spacing.sm }}>
            <Text style={s.caption}>Giá tham khảo</Text>
            <Text style={s.strong}>{place.priceText}</Text>
          </View>
          <View style={{ flex: 1, minWidth: 120, gap: t.spacing.sm }}>
            <Text style={s.caption}>Giờ mở cửa</Text>
            <Text style={s.strong}>{place.openingHoursText}</Text>
          </View>
        </View>
        <View
          style={{
            borderTopWidth: 1,
            borderColor: t.color.border.subtle,
            paddingTop: t.spacing.lg,
            gap: t.spacing.sm,
          }}
        >
          <Text style={s.caption}>{place.evidenceText}</Text>
          <Text selectable style={s.caption}>
            {place.sourceText}
          </Text>
        </View>
        <DiscoveryPhotoCredits photos={place.photoKey ? [place.photoKey] : []} />
        <ActionButton label="Lập kế hoạch chuyến đi" onPress={onOpenPlanner} />
      </View>
    </DiscoveryFrame>
  );
}
