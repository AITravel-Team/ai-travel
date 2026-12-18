import { useState } from 'react';
import { Animated, Image, Pressable, StyleSheet } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { semanticTheme as t, v5 } from '../../theme';
import { FocusRing } from './FocusRing';
import { useHoverFeedback } from './useHoverFeedback';

export function IconButton({
  label,
  source,
  onPress,
  disabled = false,
}: {
  label: string;
  source: ImageSourcePropType;
  onPress: () => void;
  disabled?: boolean;
}) {
  const [focused, setFocused] = useState(false);
  const { hoverProgress, lift, onHoverIn, onHoverOut } = useHoverFeedback();
  return (
    <Animated.View style={{ position: 'relative', transform: [{ translateY: lift }] }}>
      <FocusRing visible={focused && !disabled} />
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={() => {
          if (!disabled) onPress();
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onHoverIn={() => !disabled && onHoverIn()}
        onHoverOut={onHoverOut}
        style={({ pressed }) => ({
          minWidth: t.layout.controlMinHeight,
          minHeight: t.layout.controlMinHeight,
          borderRadius: t.radius.control,
          overflow: 'hidden',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: pressed ? t.color.surface.selected : t.color.surface.default,
        })}
      >
        <Animated.View
          pointerEvents="none"
          style={[
            StyleSheet.absoluteFill,
            {
              backgroundColor: v5.colors.successSurface,
              opacity: hoverProgress.interpolate({
                inputRange: [0, 1],
                outputRange: [0, disabled ? 0 : 0.72],
              }),
            },
          ]}
        />
        <Image
          source={source}
          accessible={false}
          style={{
            width: v5.icon.nav,
            height: v5.icon.nav,
            tintColor: disabled ? t.color.text.disabled : v5.colors.primary,
          }}
        />
      </Pressable>
    </Animated.View>
  );
}
