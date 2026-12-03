import { useState } from 'react';
import { View, Pressable, Text } from 'react-native';
import type { Day } from '../../contracts/types';
import { semanticTheme as t } from '../../theme';
import { shortDate } from './DayHeader';
import { FocusRing } from './FocusRing';
import { useComponentTypography } from './ComponentTypography';
export function DayTabs({
  days,
  selected,
  onSelect,
}: {
  days: Day[];
  selected: number;
  onSelect: (n: number) => void;
}) {
  const type = useComponentTypography();
  const [focus, setFocus] = useState<number | null>(null);
  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel="Ngày trong chuyến đi"
      style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.sm }}
    >
      {days.map((d) => {
        const active = d.dayIndex === selected;
        return (
          <View key={d.dayIndex} style={{ flex: 1, minWidth: t.layout.controlMinHeight }}>
            <FocusRing visible={focus === d.dayIndex} />
            <Pressable
              accessibilityRole="tab"
              accessibilityLabel={`Ngày ${d.dayIndex}`}
              accessibilityState={{ selected: active }}
              aria-selected={active}
              onFocus={() => setFocus(d.dayIndex)}
              onBlur={() => setFocus(null)}
              onPress={() => {
                if (!active) onSelect(d.dayIndex);
              }}
              style={({ pressed }) => ({
                minHeight: t.layout.controlMinHeight,
                padding: t.spacing.sm,
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: t.radius.control,
                borderWidth: 1,
                borderColor: active ? t.color.action.primary : t.color.border.control,
                backgroundColor: active
                  ? pressed
                    ? t.color.action.primaryPressed
                    : t.color.action.primary
                  : pressed
                    ? t.color.surface.selected
                    : t.color.surface.default,
              })}
            >
              <Text
                style={{
                  ...type.action,
                  flexShrink: 1,
                  textAlign: 'center',
                  color: active ? t.color.surface.default : t.color.text.primary,
                }}
              >
                Ngày {d.dayIndex}
                {active ? ` · ${shortDate(d.date)}` : ''}
              </Text>
            </Pressable>
          </View>
        );
      })}
    </View>
  );
}
