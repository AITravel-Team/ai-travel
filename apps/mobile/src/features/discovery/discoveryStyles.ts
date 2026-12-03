import { Platform, StyleSheet } from 'react-native';
import { semanticTheme as t } from '../../theme';
// DS3 metrics; registered fonts are owned by M04/M09, not guessed in this feature.
const face = Platform.OS === 'web' ? { fontFamily: 'system-ui' } : {};
const type = (role: keyof typeof t.typography) => {
  const { fontSize, lineHeight, fontWeight } = t.typography[role];
  return { fontSize, lineHeight, fontWeight, ...face };
};
export const discoveryStyles = StyleSheet.create({
  canvas: { flex: 1, backgroundColor: t.color.surface.canvas },
  page: { width: '100%', maxWidth: 600, alignSelf: 'center', flex: 1 },
  content: { padding: t.spacing.screenInset, gap: t.spacing.xl },
  display: { ...type('display'), color: t.color.text.primary },
  title: { ...type('title'), color: t.color.text.primary },
  section: { ...type('section'), color: t.color.text.primary },
  body: { ...type('body'), color: t.color.text.primary },
  strong: { ...type('bodyStrong'), color: t.color.text.primary },
  caption: { ...type('caption'), color: t.color.text.secondary },
  row: { flexDirection: 'row', gap: t.spacing.lg, alignItems: 'flex-start' },
  tile: { flex: 1, minWidth: 0, gap: t.spacing.md },
  media: {
    width: '100%',
    borderRadius: t.radius.media,
    overflow: 'hidden',
    backgroundColor: t.color.surface.selected,
  },
  placeholder: { padding: t.spacing.lg, alignItems: 'center', justifyContent: 'center' },
  focused: { borderWidth: t.focus.field.borderWidth, borderColor: t.focus.button.ringColor },
});
