import { View, Pressable, Text } from 'react-native';
import type { Day } from '../../contracts/types';
import { theme as t } from '../../theme';
import { shortDate } from './DayHeader';
export function DayTabs({
  days,
  selected,
  onSelect,
}: {
  days: Day[];
  selected: number;
  onSelect: (n: number) => void;
}) {
  return (
    <View accessibilityRole="tablist" style={{ flexDirection: 'row', gap: t.spacing.sm }}>
      {days.map((d) => {
        const active = d.dayIndex === selected;
        return (
          <Pressable
            key={d.dayIndex}
            accessibilityRole="tab"
            accessibilityLabel={`Ngày ${d.dayIndex}`}
            accessibilityState={{ selected: active }}
            aria-selected={active}
            onPress={() => onSelect(d.dayIndex)}
            style={{
              flex: 1,
              minHeight: 48,
              padding: t.spacing.sm,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: t.radius.control,
              backgroundColor: active ? t.color.action.primary : t.color.action.selectedSurface,
            }}
          >
            <Text
              style={{
                ...t.typography.label,
                color: active ? t.color.text.inverse : t.color.action.selectedText,
                textAlign: 'center',
              }}
            >
              Ngày {d.dayIndex}
              {active ? ` · ${shortDate(d.date)}` : ''}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
