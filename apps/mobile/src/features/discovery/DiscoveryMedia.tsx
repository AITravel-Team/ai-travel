import { useState } from 'react';
import { Image, Linking, Text, View } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { TextAction } from '../../components/ui/TextAction';
import { useDiscoveryStyles } from './discoveryStyles';
import { discoveryPhotos } from './discoveryImages';
import type { DiscoveryPhoto } from './discoveryImages';
import type { DiscoveryContent } from './discoveryContent';
export function DiscoveryMedia({
  photo,
  name,
  aspectRatio = 1.5,
  fullBleed = false,
  remotePhoto,
  quietPlaceholder = false,
}: {
  photo: DiscoveryPhoto | null;
  name: string;
  aspectRatio?: number;
  fullBleed?: boolean;
  remotePhoto?: DiscoveryContent['photo'];
  quietPlaceholder?: boolean;
}) {
  const s = useDiscoveryStyles();
  const [failedPhoto, setFailedPhoto] = useState<string | null>(null);
  const asset = photo ? discoveryPhotos[photo] : undefined;
  const remote = remotePhoto?.uri && /^https:\/\//.test(remotePhoto.uri) ? remotePhoto.uri : null;
  const imageKey = remote ?? photo;
  const imageSource = remote ? { uri: remote } : asset?.source;
  return (
    <View style={[s.media, { aspectRatio, borderRadius: fullBleed ? 0 : t.radius.media }]}>
      {imageSource && failedPhoto !== imageKey ? (
        <Image
          source={imageSource}
          resizeMode="cover"
          accessibilityLabel={`Ảnh tham khảo ${name}`}
          onError={() => setFailedPhoto(imageKey)}
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <View style={[{ flex: 1 }, s.placeholder]}>
          <Text style={[s.caption, { textAlign: 'center' }]}>
            {quietPlaceholder ? 'Ảnh đang bổ sung' : `Chưa có ảnh cho ${name}`}
          </Text>
        </View>
      )}
    </View>
  );
}
export function DiscoveryPhotoCredits({ photos, remotePhotos = [] }: { photos: readonly DiscoveryPhoto[]; remotePhotos?: readonly NonNullable<DiscoveryContent['photo']>[] }) {
  const s = useDiscoveryStyles();
  const [expanded, setExpanded] = useState(false);
  const [linkError, setLinkError] = useState(false);
  const unique = [...new Set(photos)];
  if (unique.length === 0 && remotePhotos.length === 0) return null;
  return (
    <View style={{ gap: t.spacing.sm }}>
      <TextAction
        label={expanded ? 'Ẩn nguồn ảnh & giấy phép' : 'Nguồn ảnh & giấy phép'}
        onPress={() => setExpanded(!expanded)}
      />
      {expanded &&
        unique.map((key) => {
          const asset = discoveryPhotos[key];
          return (
            <View key={key} style={{ gap: t.spacing.xs }}>
              <Text style={s.caption}>
                {asset.label} · {asset.author} · {asset.license} · Cắt khung/đổi kích thước
              </Text>
              <TextAction
                label={`Mở nguồn ảnh ${asset.label}`}
                onPress={() => {
                  setLinkError(false);
                  void Linking.openURL(asset.url).catch(() => setLinkError(true));
                }}
              />
            </View>
          );
        })}
      {expanded && remotePhotos.map(asset => (
        <View key={asset.sourceUrl} style={{ gap: t.spacing.xs }}>
          <Text style={s.caption}>Ảnh: {asset.author} · {asset.license} · Cắt khung để hiển thị.</Text>
          <TextAction label="Nguồn ảnh" onPress={() => { setLinkError(false); void Linking.openURL(asset.sourceUrl).catch(() => setLinkError(true)); }} />
          <TextAction label={'Giấy phép ảnh · ' + asset.license} onPress={() => { setLinkError(false); void Linking.openURL(asset.licenseUrl).catch(() => setLinkError(true)); }} />
        </View>
      ))}
      {linkError && (
        <Text accessibilityLiveRegion="polite" style={s.caption}>
          Chưa mở được nguồn ảnh. Vui lòng thử lại.
        </Text>
      )}
    </View>
  );
}
