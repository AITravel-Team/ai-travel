import { useState } from 'react';
import { Image, Pressable, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
import { FocusRing } from './FocusRing';

export const destinations = {
  'hoi-an': {
    name: 'Hội An',
    subtitle: 'Phố cổ · Ven sông',
    description: 'Đi chậm giữa phố cổ và những góc nhìn ven sông.',
    photo: require('../../assets/figma/hoi-an.png') as ImageSourcePropType,
  },
  'my-khe': {
    name: 'Mỹ Khê',
    subtitle: 'Biển · Đà Nẵng',
    description: 'Dành một khoảng thở cho biển xanh.',
    photo: require('../../assets/figma/my-khe.png') as ImageSourcePropType,
  },
};
export type DestinationId = keyof typeof destinations;
export function TravelMedia({
  destination = 'hoi-an',
  caption,
}: {
  destination?: DestinationId;
  caption?: string;
}) {
  const type = useComponentTypography();
  const d = destinations[destination];
  return (
    <View style={{ gap: t.spacing.sm }}>
      <View
        style={{
          width: '100%',
          aspectRatio: 1.5,
          borderRadius: t.radius.media,
          overflow: 'hidden',
        }}
      >
        <Image
          source={d.photo}
          accessibilityLabel={`Ảnh tham khảo ${d.name}`}
          resizeMode="cover"
          style={{ position: 'absolute', width: '100%', height: '100%' }}
        />
      </View>
      <Text style={{ ...type.caption, color: t.color.text.secondary }}>
        {caption || `${d.name} · Ảnh tham khảo`}
      </Text>
    </View>
  );
}
export function DestinationCard({
  destination,
  compact = false,
  onPress,
}: {
  destination: DestinationId;
  compact?: boolean;
  onPress: () => void;
}) {
  const type = useComponentTypography();
  const d = destinations[destination];
  const [focused, setFocused] = useState(false);
  return (
    <View style={{ flex: compact ? 1 : undefined }}>
      <FocusRing visible={focused} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Khám phá ${d.name}`}
        onPress={onPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={({ pressed }) => ({
          flex: compact ? 1 : undefined,
          minWidth: t.layout.controlMinHeight,
          gap: t.spacing.sm,
          borderRadius: t.radius.media,
          backgroundColor: pressed ? t.color.surface.selected : t.color.surface.canvas,
        })}
      >
        <View
          style={{
            width: '100%',
            aspectRatio: compact ? 4 / 3 : 342 / 192,
            borderRadius: t.radius.media,
            overflow: 'hidden',
          }}
        >
          <Image
            source={d.photo}
            accessible={false}
            resizeMode="cover"
            style={{ position: 'absolute', width: '100%', height: '100%' }}
          />
        </View>
        <Text
          style={{ ...(compact ? type.bodyStrong : type.section), color: t.color.text.primary }}
        >
          {d.name}
        </Text>
        <Text style={{ ...type.label, color: t.color.text.secondary }}>
          {compact ? d.subtitle : d.description}
        </Text>
      </Pressable>
    </View>
  );
}
export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  const type = useComponentTypography();
  return (
    <View style={{ gap: t.spacing.sm }}>
      <Text accessibilityRole="header" style={{ ...type.section, color: t.color.text.primary }}>
        {title}
      </Text>
      {subtitle && <Text style={{ ...type.label, color: t.color.text.secondary }}>{subtitle}</Text>}
    </View>
  );
}
