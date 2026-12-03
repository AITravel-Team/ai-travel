import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { FeedbackBanner } from '../../components/ui/FeedbackBanner';
import { LoadingIndicator } from '../../components/ui/LoadingIndicator';
import { useDiscoveryStyles } from './discoveryStyles';
import { DiscoveryMedia } from './DiscoveryMedia';
import type { DiscoveryPlace } from './discoveryPresentation';
import type { DiscoveryCatalogState } from './discoveryState';
export function DiscoveryCatalogStatus({
  state,
  onRetry,
}: {
  state: DiscoveryCatalogState;
  onRetry: () => void;
}) {
  if (state.status === 'loading') return <LoadingIndicator message="Đang tải địa điểm…" />;
  if (state.status === 'error')
    return (
      <FeedbackBanner
        severity="error"
        message="Chưa tải được địa điểm"
        detail="Kiểm tra kết nối và thử lại."
        actionLabel="Thử lại"
        onAction={onRetry}
      />
    );
  if (state.catalog.length === 0)
    return (
      <FeedbackBanner
        severity="info"
        message="Chưa có địa điểm"
        detail="Hiện chưa có địa điểm để hiển thị."
        actionLabel="Tải lại"
        onAction={onRetry}
      />
    );
  return null;
}
export function DiscoveryTile({
  place,
  onOpen,
  aspectRatio = 1.5,
  explore = false,
  large = false,
}: {
  place: DiscoveryPlace;
  onOpen: (id: string) => void;
  aspectRatio?: number;
  explore?: boolean;
  large?: boolean;
}) {
  const s = useDiscoveryStyles();
  const [focus, setFocus] = useState(false);
  const photo = explore && place.photoKey === 'hoi-an' ? 'hoi-an-explore' : place.photoKey;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`Khám phá ${place.name}`}
      onPress={() => onOpen(place.id)}
      onFocus={() => setFocus(true)}
      onBlur={() => setFocus(false)}
      style={({ pressed }) => ({
        gap: t.spacing.md,
        minHeight: t.layout.controlMinHeight,
        minWidth: t.layout.controlMinHeight,
        borderRadius: t.radius.media,
        padding: 0,
        borderWidth: t.focus.field.borderWidth,
        borderColor: focus ? t.focus.button.ringColor : 'transparent',
        backgroundColor: pressed ? t.color.surface.selected : t.color.surface.canvas,
      })}
    >
      <DiscoveryMedia photo={photo} name={place.name} aspectRatio={aspectRatio} />
      <Text style={large ? s.section : s.strong}>{place.name}</Text>
      {explore && <Text style={s.caption}>{place.region}</Text>}
    </Pressable>
  );
}
