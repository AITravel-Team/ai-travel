import { Text, View } from 'react-native';
import { theme as t } from '../../theme';
export function DiffRow({ title, before, after }: { title: string; before: string; after: string }) {
  return <View style={{ gap: t.spacing.sm, padding: t.spacing.md, borderWidth: 1, borderColor: t.color.border.subtle, borderRadius: t.radius.card }}>
    <Text style={{ ...t.typography.bodyStrong, color: t.color.text.primary }}>{title}</Text>
    {([{ label: 'Cũ', value: before, color: t.color.diff.removed }, { label: 'Mới', value: after, color: t.color.diff.added }] as const).map(row => <View key={row.label} style={{ flexDirection: 'row', gap: t.spacing.sm }}>
      <Text style={{ ...t.typography.label, color: row.color, width: 44 }}>{row.label}</Text>
      <Text style={{ ...(row.label === 'Mới' ? t.typography.bodyStrong : t.typography.body), color: row.color, flex: 1 }}>{row.value}</Text>
    </View>)}
  </View>;
}
