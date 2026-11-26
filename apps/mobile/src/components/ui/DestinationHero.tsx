import { Image, View, Text } from 'react-native';
import { theme as t } from '../../theme';
// Exact Figma image fill from AITravel/DestinationHero, not an exported screen.
export function DestinationHero() {
  return (
    <View
      style={{
        borderRadius: t.radius.panel,
        overflow: 'hidden',
        backgroundColor: t.color.action.selectedSurface,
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
          paddingHorizontal: t.spacing.md,
          paddingVertical: t.spacing.sm,
          flexDirection: 'row',
          justifyContent: 'space-between',
          gap: t.spacing.sm,
          flexWrap: 'wrap',
        }}
      >
        <Text style={{ ...t.typography.bodyStrong, color: t.color.action.selectedText }}>
          Đà Nẵng – Hội An
        </Text>
        <Text
          style={{
            ...t.typography.caption,
            color: t.color.action.selectedText,
            alignSelf: 'center',
          }}
        >
          01–03 NGÀY
        </Text>
      </View>
    </View>
  );
}
