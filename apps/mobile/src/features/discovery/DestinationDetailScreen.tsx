import { useState } from 'react';
import { Linking, Text, View } from 'react-native';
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
  onOpenMap?: () => void;
  /** Opens the POI assistant (USER-2026-12-18-AUTH-CHAT); hidden when absent. */
  onAskAssistant?: () => void;
  navigation?: ReactNode;
}
export function DestinationDetailScreen({ state, destinationId, onRetry, onBack, onOpenPlanner, navigation }: DestinationDetailScreenProps) {
  const s = useDiscoveryStyles();
  const [linkError, setLinkError] = useState(false);
  const place = state.status === 'ready' ? selectDiscoveryPlace(state.catalog, destinationId) : undefined;
  const openSource = (url: string) => {
    if (!/^https?:\/\//.test(url)) { setLinkError(true); return; }
    setLinkError(false);
    void Linking.openURL(url).catch(() => setLinkError(true));
  };
  if (!place) return (
    <DiscoveryFrame navigation={navigation}>
      <View style={s.content}>
        <TextAction label="Quay lại Khám phá" onPress={onBack} />
        {state.status === 'ready'
          ? <FeedbackBanner severity="unknown" message="Không tìm thấy địa điểm" detail="Địa điểm này chưa có trong danh sách hiện tại." />
          : <DiscoveryCatalogStatus state={state} onRetry={onRetry} />}
      </View>
    </DiscoveryFrame>
  );
  const content = place.content;
  const hasPhoto = !!(place.photoKey || content?.photo);
  const paragraphs = content?.paragraphs.filter(p => p.trim() && p !== content.summary) ?? [];
  const sources = content?.sources ?? [];
  return (
    <DiscoveryFrame navigation={navigation}>
      {hasPhoto ? (
        <View style={{ position: 'relative' }}>
          <DiscoveryMedia photo={place.photoKey} remotePhoto={content?.photo} name={place.name} aspectRatio={1.55} fullBleed />
          <View style={{ position: 'absolute', top: t.spacing.lg, start: t.spacing.screenInset }}>
            <ActionButton label="Quay lại" variant="secondary" onPress={onBack} />
          </View>
        </View>
      ) : <View style={{ paddingHorizontal: t.spacing.screenInset, paddingTop: t.spacing.sm }}><TextAction label="Quay lại" onPress={onBack} /></View>}

      <View style={[s.content, hasPhoto ? {
        marginTop: -t.spacing.xl,
        borderTopStartRadius: t.radius.readingSurface,
        borderTopEndRadius: t.radius.readingSurface,
        backgroundColor: t.color.surface.canvas,
      } : undefined]}>
        <View style={{ gap: t.spacing.md }}>
          <Text style={[s.caption, { color: t.color.action.primary }]}>{content?.category || place.tags[0] || 'Điểm đến'} · {place.region}</Text>
          <Text accessibilityRole="header" style={s.title}>{place.name}</Text>
          {content?.summary && <Text style={s.strong}>{content.summary}</Text>}
          {content && <Text style={s.caption}>Thông tin tham khảo đang được đối soát.</Text>}
        </View>

        <View style={[s.divider, s.readingSection]}>
          <Text accessibilityRole="header" style={s.section}>Giới thiệu địa điểm</Text>
          {paragraphs.length > 0 ? paragraphs.map((paragraph, index) => <Text key={index} style={s.body}>{paragraph}</Text>) : (
            <Text style={s.body}>{content?.summary || (place.photoKey === 'hoi-an'
              ? 'Phố cổ, kiến trúc và nhịp sống ven sông. Khám phá theo cách của bạn.'
              : place.photoKey === 'my-khe' ? 'Dành một khoảng thở cho biển xanh.'
                : place.photoKey === 'cau-rong' ? 'Một góc nhìn về Đà Nẵng bên sông Hàn.'
                  : 'Thông tin giới thiệu địa điểm đang được bổ sung từ nguồn tham khảo.')}</Text>
          )}
        </View>

        <View style={[s.divider, s.readingSection]}>
          <Text accessibilityRole="header" style={s.section}>Trước khi ghé thăm</Text>
          {content?.address && <View style={{ gap: t.spacing.sm }}><Text style={s.caption}>Địa chỉ theo nguồn</Text><Text style={s.body}>{content.address}</Text></View>}
          {content?.facts?.length ? (
            <View style={{ gap: t.spacing.xl }}>
              {content.facts.map((fact, index) => <View key={index} style={{ gap: t.spacing.sm }}>
                <Text style={s.strong}>{fact.label}</Text>
                <Text style={s.body}>{fact.value}</Text>
                {fact.note && <Text style={s.caption}>{fact.note}</Text>}
              </View>)}
            </View>
          ) : (
            <View style={{ gap: t.spacing.lg }}>
              <View style={{ gap: t.spacing.sm }}><Text style={s.caption}>Giá tham khảo</Text><Text style={s.body}>{place.priceText}</Text></View>
              <View style={{ gap: t.spacing.sm }}><Text style={s.caption}>Giờ mở cửa</Text><Text style={s.body}>{place.openingHoursText}</Text></View>
              <View style={{ gap: t.spacing.sm }}><Text style={s.caption}>Thời lượng tham quan</Text><Text style={s.body}>{place.visitDurationText}</Text></View>
            </View>
          )}
          {content?.notice && <View style={s.previewNote}><Text style={s.body}>{content.notice}</Text></View>}
        </View>

        <View style={[s.divider, s.readingSection]}>
          <Text accessibilityRole="header" style={s.section}>Nguồn tham khảo</Text>
          <Text style={s.caption}>{content ? 'Đọc nguồn để kiểm tra điều kiện, giờ và giá áp dụng cho chuyến đi của bạn.' : place.evidenceText}</Text>
          {sources.length > 0 ? sources.map((source, index) => (
            <TextAction key={source.url + index} label={source.title} accessibilityLabel={'Mở nguồn ' + source.title} onPress={() => openSource(source.url)} />
          )) : <Text selectable style={s.caption}>{place.sourceText}</Text>}
          {content?.photo && <View style={{ gap: t.spacing.sm }}>
            <Text style={s.caption}>Ảnh: {content.photo.author} · {content.photo.license} · Cắt khung để hiển thị.</Text>
            <TextAction label="Nguồn ảnh" onPress={() => openSource(content.photo!.sourceUrl)} />
            <TextAction label={'Giấy phép ảnh · ' + content.photo.license} onPress={() => openSource(content.photo!.licenseUrl)} />
          </View>}
          {!content?.photo && <DiscoveryPhotoCredits photos={place.photoKey ? [place.photoKey] : []} />}
          {linkError && <Text accessibilityLiveRegion="polite" style={s.caption}>Chưa mở được liên kết. Bạn có thể thử lại.</Text>}
        </View>
        <View style={[s.divider, { paddingTop: t.spacing.xl, gap: t.spacing.md }]}>
          <Text style={s.body}>Bắt đầu từ nhu cầu của bạn để lên kế hoạch cho chuyến đi.</Text>
          <ActionButton label="Lập kế hoạch chuyến đi" onPress={onOpenPlanner} />
        </View>
      </View>
    </DiscoveryFrame>
  );
}
