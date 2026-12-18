import { Platform, View } from 'react-native';
import { semanticTheme as t } from '../../theme';

// Hide pointer-triggered focus rings on web while retaining keyboard-visible focus.
export function FocusRing({ visible }: { visible: boolean }) {
  const keyboardFocus =
    Platform.OS !== 'web' ||
    (typeof document !== 'undefined' &&
      document.activeElement?.matches?.(':focus-visible') === true);
  if (!visible || !keyboardFocus) return null;
  const gap = t.focus.button.gap;
  const width = t.focus.field.borderWidth;
  return (
    <View
      pointerEvents="none"
      accessible={false}
      style={{
        position: 'absolute',
        inset: -(gap + width),
        borderRadius: t.radius.control + gap + width,
        borderWidth: width,
        borderColor: t.focus.button.ringColor,
      }}
    >
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          inset: 0,
          borderWidth: gap,
          borderColor: t.focus.button.gapColor,
          borderRadius: t.radius.control + gap,
        }}
      />
    </View>
  );
}
