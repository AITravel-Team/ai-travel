import { v5 } from './masterV5';

// Compatibility for feature screens awaiting their own layout pass.
const c = v5.colors;
export const heritage = {
  color: { canvas:c.background, primary:c.text, action:c.primary, pressed:c.primaryInk,
    secondary:c.secondary, border:c.outline, divider:c.divider, selected:c.successSurface,
    disabled:c.muted, overlay:c.overlay },
  layout: { inset:v5.space.page, gap:v5.space.md, sectionGap:v5.space.section,
    headerTop:v5.layout.webTop, controlRadius:v5.radius.control, mediaRadius:v5.radius.card },
} as const;
