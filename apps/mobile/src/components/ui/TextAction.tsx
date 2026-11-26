import { Pressable, Text } from 'react-native';
import { theme as t } from '../../theme';
export function TextAction({
  label,
  onPress,
  accessibilityLabel,
}: {
  label: string;
  onPress: () => void;
  accessibilityLabel?: string;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      onPress={onPress}
      style={{
        minHeight: t.layout.controlMinTarget,
        paddingVertical: t.spacing.sm,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text style={{ ...t.typography.label, color: t.color.text.link, textAlign: 'center' }}>
        {label}
      </Text>
    </Pressable>
  );
}
