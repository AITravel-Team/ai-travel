import { useState } from 'react';
import { View, Text, Pressable } from 'react-native';
import { semanticTheme as t, v5 } from '../../theme';
import { FocusRing } from './FocusRing';
import { useComponentTypography } from './ComponentTypography';
export function ChoiceControl({
  label,
  options,
  selectedValue,
  onSelect,
  disabled = false,
  layout = 'auto',
}: {
  label: string;
  options: readonly { value: string; label: string }[];
  selectedValue: string;
  onSelect: (v: string) => void;
  disabled?: boolean;
  layout?: 'auto' | 'row' | 'stack';
}) {
  const type = useComponentTypography();
  const [focused, setFocused] = useState('');
  const stack =
    layout === 'stack' ||
    (layout === 'auto' && (options.length > 2 || options.some((o) => o.label.length > 16)));
  return (
    <View style={{ gap: t.spacing.sm }}>
      <Text style={{ ...type.label, color: t.color.text.primary }}>{label}</Text>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel={label}
        style={
          stack
            ? { gap: t.spacing.sm }
            : { flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.lg }
        }
      >
        {options.map((o) => {
          const selected = selectedValue === o.value;
          return (
            <View
              key={o.value}
              style={
                stack
                  ? { width: '100%' }
                  : { flex: 1, minWidth: t.layout.controlMinHeight }
              }
            >
              <FocusRing visible={focused === o.value && !disabled} />
              <Pressable
                accessibilityRole="radio"
                accessibilityLabel={o.label}
                accessibilityState={{ checked: selected, disabled }}
                aria-checked={selected}
                disabled={disabled}
                onFocus={() => setFocused(o.value)}
                onBlur={() => setFocused('')}
                onPress={() => {
                  if (!disabled && !selected) onSelect(o.value);
                }}
                style={({ pressed }) => ({
                  minHeight: t.layout.controlMinHeight,
                  paddingHorizontal: t.spacing.lg,
                  paddingVertical: t.spacing.md,
                  justifyContent: 'center',
                  borderRadius: v5.radius.sm,
                  borderWidth: 1,
                  borderColor: selected ? t.color.action.primary : t.color.border.control,
                  backgroundColor: disabled
                    ? t.color.surface.disabled
                    : selected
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
                    textAlign: stack ? 'left' : 'center',
                    flexShrink: 1,
                    color: disabled
                      ? t.color.text.disabled
                      : selected
                        ? t.color.surface.default
                        : t.color.text.primary,
                  }}
                >
                  {selected ? '✓ ' : ''}
                  {o.label}
                </Text>
              </Pressable>
            </View>
          );
        })}
      </View>
    </View>
  );
}
