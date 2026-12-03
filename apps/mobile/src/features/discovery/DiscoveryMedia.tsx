import { useState } from 'react';
import { Image, Linking, Text, View } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { TextAction } from '../../components/ui/TextAction';
import { useDiscoveryStyles } from './discoveryStyles';
import { discoveryPhotos } from './discoveryImages';
import type { DiscoveryPhoto } from './discoveryImages';
export function DiscoveryMedia({
  photo,
  name,
  aspectRatio = 1.5,
  fullBleed = false,
}: {
  photo: DiscoveryPhoto | null;
  name: string;
  aspectRatio?: number;
  fullBleed?: boolean;
}) {
  const s = useDiscoveryStyles();
  const [failedPhoto, setFailedPhoto] = useState<DiscoveryPhoto | null>(null);
  const asset = photo ? discoveryPhotos[photo] : undefined;
  return (
    <View style={[s.media, { aspectRatio, borderRadius: fullBleed ? 0 : t.radius.media }]}>
      {asset && failedPhoto !== photo ? (
        <Image
          source={asset.source}
          resizeMode="cover"
          accessibilityLabel={`Ảnh tham khảo ${name}`}
          onError={() => setFailedPhoto(photo)}
          style={{ width: '100%', height: '100%' }}
        />
      ) : (
        <View style={[{ flex: 1 }, s.placeholder]}>
          <Text style={s.caption}>Chưa có ảnh cho {name}</Text>
        </View>
      )}
    </View>
  );
}
export function DiscoveryPhotoCredits({ photos }: { photos: readonly DiscoveryPhoto[] }) {
  const s = useDiscoveryStyles();
  const [expanded, setExpanded] = useState(false);
  const [linkError, setLinkError] = useState(false);
  const unique = [...new Set(photos)];
  if (unique.length === 0) return null;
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
      {linkError && (
        <Text accessibilityLiveRegion="polite" style={s.caption}>
          Chưa mở được nguồn ảnh. Vui lòng thử lại.
        </Text>
      )}
    </View>
  );
}
