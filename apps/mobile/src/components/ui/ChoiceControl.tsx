import { View, Text, Pressable } from 'react-native';
import { theme as t } from '../../theme';
export function ChoiceControl({
  label,
  options,
  selectedValue,
  onSelect,
  disabled = false,
}: {
  label: string;
  options: readonly { value: string; label: string }[];
  selectedValue: string;
  onSelect: (v: string) => void;
  disabled?: boolean;
}) {
  return (
    <View style={{ gap: t.spacing.sm }}>
      <Text style={{ ...t.typography.label, color: t.color.text.primary }}>{label}</Text>
      <View
        accessibilityRole="radiogroup"
        style={{ flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.sm }}
      >
        {options.map((o) => (
          <Pressable
            key={o.value}
            accessibilityRole="radio"
            accessibilityLabel={o.label}
            accessibilityState={{ checked: selectedValue === o.value, disabled }}
            aria-checked={selectedValue === o.value}
            disabled={disabled}
            onPress={() => onSelect(o.value)}
            style={{
              flexGrow: 1,
              minHeight: t.layout.controlMinHeight,
              padding: 12,
              borderRadius: t.radius.control,
              borderWidth: 1,
              borderColor: t.color.border.default,
              backgroundColor:
                selectedValue === o.value ? t.color.action.primary : t.color.surface.canvas,
            }}
          >
            <Text
              style={{
                ...t.typography.bodyStrong,
                textAlign: 'center',
                color: selectedValue === o.value ? t.color.text.inverse : t.color.text.primary,
              }}
            >
              {selectedValue === o.value ? '✓ ' : ''}
              {o.label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
}
