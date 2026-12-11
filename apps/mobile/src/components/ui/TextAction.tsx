import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { FocusRing } from './FocusRing';
import { useComponentTypography } from './ComponentTypography';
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
  return (
    <View>
      <FocusRing visible={focused} />
      <Pressable
        accessibilityRole="button"
        accessibilityState={expanded === undefined ? undefined : {expanded}}
        accessibilityLabel={accessibilityLabel || label}
        onPress={onPress}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={({ pressed }) => ({
          minHeight: t.layout.controlMinHeight,
          minWidth: t.layout.controlMinHeight,
          paddingVertical: t.spacing.sm,
          paddingHorizontal: t.spacing.sm,
          borderRadius: t.radius.control,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: pressed ? t.color.surface.selected : 'transparent',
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
    </View>
  );
}
