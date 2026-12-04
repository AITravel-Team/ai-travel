import { View, Text } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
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
  const type = useComponentTypography();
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
          backgroundColor: t.color.action.accent,
        }}
      />
      <View style={{ flex: 1, gap: t.spacing.xs }}>
        <Text accessibilityRole="header" style={{ ...type.section, color: t.color.text.primary }}>
          Ngày {dayIndex} · {shortDate(date)}
        </Text>
        <Text style={{ ...type.label, color: t.color.text.secondary }}>{subtitle}</Text>
      </View>
    </View>
  );
}
