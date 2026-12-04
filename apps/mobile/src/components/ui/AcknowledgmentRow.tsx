import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { FocusRing } from './FocusRing';
import { useComponentTypography } from './ComponentTypography';
// Presentation only: the consumer owns proposal/draft/check identity, invalidation and guards.
export function AcknowledgmentRow({
  label,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
}) {
  const type = useComponentTypography();
  const [focus, setFocus] = useState(false);
  return (
    <View>
      <FocusRing visible={focus && !disabled} />
      <Pressable
        accessibilityRole="checkbox"
        accessibilityLabel={label}
        accessibilityState={{ checked, disabled }}
        aria-checked={checked}
        disabled={disabled}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        onPress={() => {
          if (!disabled) onChange(!checked);
        }}
        style={({ pressed }) => ({
          minHeight: t.layout.controlMinHeight,
          padding: t.spacing.md,
          flexDirection: 'row',
          alignItems: 'center',
          gap: t.spacing.md,
          borderWidth: 1,
          borderRadius: t.radius.control,
          borderColor: t.color.border.control,
          backgroundColor: disabled
            ? t.color.surface.disabled
            : pressed
              ? t.color.surface.selected
              : t.color.surface.default,
        })}
      >
        <Text
          accessible={false}
          style={{
            ...type.bodyStrong,
            color: disabled ? t.color.text.disabled : t.color.action.primary,
          }}
        >
          {checked ? '☑' : '☐'}
        </Text>
        <Text
          style={{
            ...type.body,
            flex: 1,
            color: disabled ? t.color.text.disabled : t.color.text.primary,
          }}
        >
          {label}
        </Text>
      </Pressable>
    </View>
  );
}
