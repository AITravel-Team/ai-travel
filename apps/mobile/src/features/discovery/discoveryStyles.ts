import { StyleSheet } from 'react-native';
import { semanticTheme as t } from '../../theme';
import { useComponentTypography } from '../../components/ui/ComponentTypography';
export const discoveryStyles = StyleSheet.create({
  canvas: { flex: 1, backgroundColor: t.color.surface.canvas },
  page: { width: '100%', maxWidth: 600, alignSelf: 'center', flex: 1 },
  content: { padding: t.spacing.screenInset, gap: t.spacing.xl },
  display: { color: t.color.text.primary },
  title: { color: t.color.text.primary },
  section: { color: t.color.text.primary },
  body: { color: t.color.text.primary },
  strong: { color: t.color.text.primary },
  caption: { color: t.color.text.secondary },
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

// Receive registered faces through the same provider as M05 components.
export function useDiscoveryStyles() {
  const typography = useComponentTypography();
  return {
    ...discoveryStyles,
    display: [discoveryStyles.display, typography.display],
    title: [discoveryStyles.title, typography.title],
    section: [discoveryStyles.section, typography.section],
    body: [discoveryStyles.body, typography.body],
    strong: [discoveryStyles.strong, typography.bodyStrong],
    caption: [discoveryStyles.caption, typography.caption],
  };
}
