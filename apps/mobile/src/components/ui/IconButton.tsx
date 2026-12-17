import { useState } from 'react';
import { Image, Pressable, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';
import { semanticTheme as t, v5 } from '../../theme';
import { FocusRing } from './FocusRing';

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
  return (
    <View>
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
        style={({ pressed }) => ({
          minWidth: t.layout.controlMinHeight,
          minHeight: t.layout.controlMinHeight,
          borderRadius: t.radius.control,
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: pressed ? t.color.surface.selected : t.color.surface.default,
        })}
      >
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
    </View>
  );
}
