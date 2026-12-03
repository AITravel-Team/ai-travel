import { Image, View, Text } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
// Exact Figma image fill from AITravel/DestinationHero, not an exported screen.
export function DestinationHero() {
  const type = useComponentTypography();
  return (
    <View
      style={{
        borderRadius: t.radius.readingSurface,
        overflow: 'hidden',
        backgroundColor: t.color.surface.selected,
      }}
    >
      <Image
        source={require('../../assets/figma/destination-hero.png')}
        accessibilityLabel="Minh họa biển và phố Hội An bằng AI, không phải ảnh xác minh địa điểm"
        resizeMode="cover"
        style={{ width: '100%', height: 130 }}
      />
      <View
        style={{
          paddingHorizontal: t.spacing.lg,
          paddingVertical: t.spacing.sm,
          flexDirection: 'row',
          justifyContent: 'space-between',
          gap: t.spacing.sm,
          flexWrap: 'wrap',
        }}
      >
        <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>Đà Nẵng – Hội An</Text>
        <Text
          style={{
            ...type.caption,
            color: t.color.text.primary,
            alignSelf: 'center',
          }}
        >
          01–03 NGÀY
        </Text>
      </View>
    </View>
  );
}
