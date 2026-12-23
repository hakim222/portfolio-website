export const TEXT_COLORS = [
  "text-primary",
  "text-secondary",
  "accent-link",
  "line-control",
] as const;
export const SURFACES = ["surface-ground", "surface-overlay", "surface-field"] as const;

export type TextColor = (typeof TEXT_COLORS)[number];
export type Surface = (typeof SURFACES)[number];
export type Palette = Record<TextColor | Surface, string>;
