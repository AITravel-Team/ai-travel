import { Text, View } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from './ComponentTypography';
export function DiffRow({
  title,
  before,
  after,
}: {
  title: string;
  before: string;
  after: string;
}) {
  const type = useComponentTypography();
  return (
    <View
      style={{
        gap: t.spacing.sm,
        padding: t.spacing.lg,
        borderWidth: 1,
        borderColor: t.color.border.subtle,
        borderRadius: t.radius.media,
      }}
    >
      <Text style={{ ...type.bodyStrong, color: t.color.text.primary }}>{title}</Text>
      {(
        [
          { label: 'Cũ', value: before, color: t.color.feedback.error.foreground },
          { label: 'Mới', value: after, color: t.color.feedback.success.foreground },
        ] as const
      ).map((row) => (
        <View key={row.label} style={{ flexDirection: 'row', gap: t.spacing.sm }}>
          <Text style={{ ...type.label, color: row.color, width: 44 }}>{row.label}</Text>
          <Text
            style={{
              ...(row.label === 'Mới' ? type.bodyStrong : type.body),
              color: row.color,
              flex: 1,
            }}
          >
            {row.value}
          </Text>
        </View>
      ))}
    </View>
  );
}
