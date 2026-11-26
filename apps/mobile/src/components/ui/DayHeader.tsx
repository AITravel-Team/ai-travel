import { View, Text } from 'react-native';
import { theme as t } from '../../theme';
export function shortDate(date: string) {
  const [, m, d] = date.split('-');
  return `${d}/${m}`;
}
export function DayHeader({
  dayIndex,
  date,
  subtitle = 'Đà Nẵng – Hội An',
}: {
  dayIndex: number;
  date: string;
  subtitle?: string;
}) {
  return (
    <View
      style={{
        flexDirection: 'row',
        gap: t.spacing.sm,
        alignItems: 'flex-start',
        paddingVertical: t.spacing.sm,
      }}
    >
      <View
        style={{
          width: 4,
          height: 28,
          borderRadius: 2,
          backgroundColor: t.color.decoration.lantern,
        }}
      />
      <View style={{ flex: 1, gap: t.spacing.xs }}>
        <Text
          accessibilityRole="header"
          style={{ ...t.typography.day, color: t.color.text.primary }}
        >
          Ngày {dayIndex} · {shortDate(date)}
        </Text>
        <Text style={{ ...t.typography.label, color: t.color.text.secondary }}>{subtitle}</Text>
      </View>
    </View>
  );
}
