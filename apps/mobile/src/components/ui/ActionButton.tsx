import { useState } from 'react';
import { Pressable, Text, ActivityIndicator, View } from 'react-native';
import { theme as t } from '../../theme';
export interface ActionButtonProps {
  label: string;
  busy?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  onPress: () => void;
  accessibilityLabel?: string;
}
export function ActionButton({
  label,
  busy = false,
  disabled = false,
  variant = 'primary',
  onPress,
  accessibilityLabel,
}: ActionButtonProps) {
  const [focused, setFocused] = useState(false);
  const blocked = busy || disabled;
  const inactive = disabled && !busy;
  const inverse = variant === 'primary' || variant === 'danger';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      accessibilityState={{ disabled: blocked, busy }}
      aria-busy={busy}
      aria-disabled={blocked}
      disabled={blocked}
      onPress={onPress}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => ({
        minHeight: t.layout.controlMinHeight,
        padding: t.spacing.md,
        borderRadius: t.radius.control,
        flexDirection: 'row',
        gap: t.spacing.sm,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: inverse ? 0 : 1,
        borderColor: inactive ? t.color.action.disabled : t.color.border.default,
        backgroundColor: inactive
          ? t.color.action.disabled
          : variant === 'primary'
            ? pressed
              ? t.color.action.primaryPressed
              : t.color.action.primary
            : variant === 'danger'
              ? pressed
                ? t.color.feedback.onError
                : t.color.feedback.error
              : variant === 'outline'
                ? pressed ? t.color.action.selectedSurface : t.color.surface.canvas
                : pressed
                  ? t.color.action.secondaryPressed
                  : t.color.action.secondarySurface,
      })}
    >
      {focused && (
        <View
          pointerEvents="none"
          style={{
            position: 'absolute',
            top: -4,
            left: -4,
            right: -4,
            bottom: -4,
            borderWidth: 2,
            borderColor: t.color.border.focus,
            borderRadius: t.radius.control + 4,
          }}
        />
      )}
      {busy && <ActivityIndicator color={inverse ? t.color.text.inverse : t.color.text.link} />}
      <Text
        style={{
          ...t.typography.button,
          color: inactive
            ? t.color.action.onDisabled
            : inverse
              ? t.color.text.inverse
              : t.color.action.onSecondary,
          flexShrink: 1,
          textAlign: 'center',
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
}
