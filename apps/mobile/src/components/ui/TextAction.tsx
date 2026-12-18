import { useState } from 'react';
import { Animated, Pressable, Text } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { FocusRing } from './FocusRing';
import { useComponentTypography } from './ComponentTypography';
import { useHoverFeedback } from './useHoverFeedback';
export function TextAction({
  label,
  onPress,
  accessibilityLabel,
  expanded,
}: {
  label: string;
  onPress: () => void;
  accessibilityLabel?: string;
  expanded?: boolean;
}) {
  const type = useComponentTypography();
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const { lift, onHoverIn, onHoverOut } = useHoverFeedback();
  return (
    <Animated.View style={{ position: 'relative', transform: [{ translateY: lift }] }}>
      <FocusRing visible={focused} />
      <Pressable
        accessibilityRole="button"
        accessibilityState={expanded === undefined ? undefined : {expanded}}
        accessibilityLabel={accessibilityLabel || label}
        onPress={onPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        onHoverIn={() => {
          setHovered(true);
          onHoverIn();
        }}
        onHoverOut={() => {
          setHovered(false);
          onHoverOut();
        }}
        style={({ pressed }) => ({
          minHeight: t.layout.controlMinHeight,
          minWidth: t.layout.controlMinHeight,
          paddingVertical: t.spacing.sm,
          paddingHorizontal: t.spacing.sm,
          borderRadius: t.radius.control,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor:
            pressed || hovered ? t.color.surface.selected : 'transparent',
        })}
      >
        <Text
          style={{
            ...type.action,
            color: t.color.action.primary,
            textAlign: 'center',
            flexShrink: 1,
          }}
        >
          {label}
        </Text>
      </Pressable>
    </Animated.View>
  );
}
