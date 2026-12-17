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
  if (state.isMock)
    return (
      <FeedbackBanner
        severity="info"
        message="Dữ liệu mẫu"
        detail="Ứng dụng đang chạy chế độ minh họa cục bộ, chưa kết nối API danh mục trực tiếp."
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
  compact = false,
}: {
  place: DiscoveryPlace;
  onOpen: (id: string) => void;
  aspectRatio?: number;
  explore?: boolean;
  large?: boolean;
  compact?: boolean;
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
        flexDirection: compact ? 'row' : 'column',
        alignItems: compact ? 'flex-start' : undefined,
        minHeight: t.layout.controlMinHeight,
        minWidth: t.layout.controlMinHeight,
        borderRadius: t.radius.media,
        padding: 0,
        borderWidth: t.focus.field.borderWidth,
        borderColor: focus ? t.focus.button.ringColor : 'transparent',
        backgroundColor: pressed ? t.color.surface.selected : t.color.surface.canvas,
      })}
    >
      {(!compact || photo || place.content?.photo) && <View style={compact ? { width: t.layout.controlMinHeight * 2, flexShrink: 0 } : undefined}>
        <DiscoveryMedia photo={photo} remotePhoto={place.content?.photo} name={place.name} aspectRatio={compact ? 1 : aspectRatio} quietPlaceholder={compact} />
      </View>}
      <View style={{ flex: compact ? 1 : undefined, minWidth: 0, gap: t.spacing.sm }}>
        {explore && <Text style={s.caption}>{place.content?.category || place.tags[0] || 'Điểm đến'} · {place.region}</Text>}
        <Text style={large ? s.section : s.strong}>{place.name}</Text>
        {compact && place.content?.summary && <Text numberOfLines={3} style={s.caption}>{place.content.summary}</Text>}
      </View>
    </Pressable>
  );
}
