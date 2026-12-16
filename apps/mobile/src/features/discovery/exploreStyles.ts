import { StyleSheet } from 'react-native';
import { semanticTheme as t } from '../../theme';
export const exploreStyles = StyleSheet.create({
  section: { gap: t.spacing.lg, marginTop: t.spacing.sm },
  sectionHeading: { gap: t.spacing.sm, maxWidth: 440 },
  eyebrow: { color: t.color.action.primary, letterSpacing: 1.5 },
  hero: { borderRadius: t.radius.readingSurface, overflow: 'hidden', backgroundColor: t.color.text.primary },
  heroCopy: { padding: t.spacing.xl, gap: t.spacing.md },
  white: { color: t.color.surface.default },
  lime: { color: t.color.action.accent },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: t.spacing.sm },
  category: { width: '23%', minHeight: t.layout.controlMinHeight * 1.6, justifyContent: 'center', alignItems: 'center', gap: t.spacing.sm, borderRadius: t.radius.control, borderWidth: t.focus.field.borderWidth, padding: t.spacing.sm },
  bento: { flexDirection: 'row', gap: t.spacing.md, alignItems: 'stretch' },
  bentoLarge: { flex: 1.1, minWidth: 0 },
  bentoSmall: { flex: 1, minWidth: 0, gap: t.spacing.xl },
  themeRow: { paddingVertical: t.spacing.lg, borderBottomWidth: 1, borderColor: t.color.border.subtle, minHeight: t.layout.controlMinHeight, gap: t.spacing.sm },
  planner: { backgroundColor: t.color.text.primary, padding: t.spacing.xl, borderRadius: t.radius.readingSurface, gap: t.spacing.lg },
  pagination: { gap: t.spacing.md, alignItems: 'stretch', paddingTop: t.spacing.lg },
});
