import { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Pressable,
  Text,
  ActivityIndicator,
  StyleSheet,
  View,
} from 'react-native';
import { semanticTheme as t, v5 } from '../../theme';
import { FocusRing } from './FocusRing';
import { useComponentTypography } from './ComponentTypography';
import { useHoverFeedback } from './useHoverFeedback';
export interface ActionButtonProps {
  label: string;
  busy?: boolean;
  disabled?: boolean;
  variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ai';
  onPress: () => void;
  accessibilityLabel?: string;
  accessibilityHint?: string;
  expanded?: boolean;
}
export function ActionButton({
  label,
  busy = false,
  disabled = false,
  variant = 'primary',
  onPress,
  accessibilityLabel,
  accessibilityHint,
  expanded,
}: ActionButtonProps) {
  const type = useComponentTypography();
  const [focused, setFocused] = useState(false);
  const activation = useRef(false);
  const { hoverProgress, lift, onHoverIn, onHoverOut } = useHoverFeedback();
  const blocked = busy || disabled;
  const inactive = disabled && !busy;
  const inverse = variant === 'ai' || variant === 'primary' || variant === 'danger';
  const foreground = inactive
    ? t.color.text.disabled
    : inverse
      ? t.color.surface.default
      : t.color.action.primary;
  useEffect(() => {
    if (blocked) {
      hoverProgress.stopAnimation();
      hoverProgress.setValue(0);
    }
  }, [blocked, hoverProgress]);

  return (
    <Animated.View
      style={{
        position: 'relative',
        isolation: 'isolate',
        transform: [{ translateY: lift }],
      }}
    >
      <FocusRing visible={focused && !blocked} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel || label}
        accessibilityState={{ disabled: blocked, busy, ...(expanded === undefined ? {} : {expanded}) }}
        accessibilityHint={accessibilityHint}
        aria-busy={busy}
        aria-disabled={blocked}
        disabled={blocked}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onHoverIn={() => !blocked && onHoverIn()}
        onHoverOut={onHoverOut}
        onPress={() => {
          if (blocked || activation.current) return;
          activation.current = true;
          try {
            onPress();
          } finally {
            queueMicrotask(() => {
              activation.current = false;
            });
          }
        }}
        style={({ pressed }) => ({
          minHeight: t.layout.controlMinHeight,
          minWidth: t.layout.controlMinHeight,
          paddingHorizontal: t.spacing.lg,
          paddingVertical: t.spacing.md,
          borderRadius: t.radius.control,
          flexDirection: 'row',
          gap: t.spacing.md,
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: inverse ? 0 : 1,
          borderColor: inactive ? t.color.surface.disabled : v5.colors.outline,
          backgroundColor: inactive
            ? t.color.surface.disabled
            : variant === 'ai'
              ? pressed ? v5.colors.brandInk : v5.colors.brand
            : variant === 'primary'
              ? pressed
                ? t.color.action.primaryPressed
                : t.color.action.primary
              : variant === 'danger'
                ? t.color.feedback.error.foreground
                : pressed
                  ? t.color.surface.selected
                  : t.color.surface.default,
        })}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            {
              borderRadius: t.radius.control,
              backgroundColor: inverse ? t.color.surface.default : t.color.action.primary,
              opacity: hoverProgress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, inactive ? 0 : 0.24],
              }),
            },
          ]}
        />
        <Text style={{ ...type.action, color: foreground, flexShrink: 1, textAlign: 'center' }}>
          {label}
        </Text>
        {busy && <ActivityIndicator accessible={false} color={foreground} />}
      </Pressable>
    </Animated.View>
  );
}
