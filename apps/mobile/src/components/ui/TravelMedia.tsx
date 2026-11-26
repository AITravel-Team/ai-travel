import { Image, Pressable, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { theme as t } from '../../theme';

export const destinations = {
  'hoi-an': { name: 'Hội An', subtitle: 'Phố cổ · Ven sông', description: 'Đi chậm giữa phố cổ và những góc nhìn ven sông.', photo: require('../../assets/figma/hoi-an.png') as ImageSourcePropType },
  'my-khe': { name: 'Mỹ Khê', subtitle: 'Biển · Đà Nẵng', description: 'Dành một khoảng thở cho biển xanh.', photo: require('../../assets/figma/my-khe.png') as ImageSourcePropType },
};
export type DestinationId = keyof typeof destinations;
export function TravelMedia({ destination = 'hoi-an', caption }: { destination?: DestinationId; caption?: string }) {
  const d = destinations[destination];
  return <View style={{ gap: t.spacing.sm }}>
    <View style={{ width: '100%', aspectRatio: 1.5, borderRadius: t.radius.card, overflow: 'hidden' }}>
      <Image source={d.photo} accessibilityLabel={`Ảnh tham khảo ${d.name}`} resizeMode="cover" style={{ position: 'absolute', width: '100%', height: '100%' }} />
    </View>
    <Text style={{ ...t.typography.caption, color: t.color.text.secondary }}>{caption || `${d.name} · Ảnh tham khảo`}</Text>
  </View>;
}
export function DestinationCard({ destination, compact = false, onPress }: { destination: DestinationId; compact?: boolean; onPress: () => void }) {
  const d = destinations[destination];
  return <Pressable accessibilityRole="button" accessibilityLabel={`Khám phá ${d.name}`} onPress={onPress} style={({ pressed }) => ({ flex: compact ? 1 : undefined, minWidth: t.layout.controlMinTarget, gap: t.spacing.sm, borderRadius: t.radius.card, backgroundColor: pressed ? t.color.surface.subtle : t.color.surface.canvas })}>
    <View style={{ width: '100%', aspectRatio: compact ? 4 / 3 : 342 / 192, borderRadius: t.radius.card, overflow: 'hidden' }}>
      <Image source={d.photo} accessible={false} resizeMode="cover" style={{ position: 'absolute', width: '100%', height: '100%' }} />
    </View>
    <Text style={{ ...(compact ? t.typography.bodyStrong : t.typography.day), color: t.color.text.primary }}>{d.name}</Text>
    <Text style={{ ...t.typography.label, color: t.color.text.secondary }}>{compact ? d.subtitle : d.description}</Text>
  </Pressable>;
}
export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return <View style={{ gap: t.spacing.sm }}><Text accessibilityRole="header" style={{ ...t.typography.day, color: t.color.text.primary }}>{title}</Text>{subtitle && <Text style={{ ...t.typography.label, color: t.color.text.secondary }}>{subtitle}</Text>}</View>;
}
