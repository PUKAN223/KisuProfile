// ─── Shared design-system tokens (mirrors globals.css) ───────────────
export const NOTHING_FONTS = {
  dot: "'Nothing', var(--font-jetbrains-mono), 'JetBrains Mono', monospace",
  mono: "var(--font-jetbrains-mono), 'JetBrains Mono', ui-monospace, monospace",
  sans: "var(--font-space-grotesk), 'Space Grotesk', system-ui, -apple-system, sans-serif",
} as const;

export const DS = {
  bg: "#09090B",
  bgElevated: "#0E0E11",
  surf: "#121215",
  surf2: "#1A1A1E",
  surf3: "#242429",
  glass: "rgba(18, 18, 21, 0.78)",
  border: "rgba(255, 255, 255, 0.07)",
  border2: "rgba(255, 255, 255, 0.14)",
  text: "#F4F4F6",
  text2: "#8E8E96",
  text3: "#52525A",
  teal: "#10B981",
  green: "#10B981",
  purple: "#9575cd",
  pink: "#f06292",
  amber: "#F59E0B",
  red: "#D71921",
  redMuted: "rgba(215, 25, 33, 0.12)",
  redBorder: "rgba(215, 25, 33, 0.35)",
  font: NOTHING_FONTS.sans,
  mono: NOTHING_FONTS.mono,
  dot: NOTHING_FONTS.dot,
} as const;

export const b = `1px solid ${DS.border}`;
export const b2 = `1px solid ${DS.border2}`;

export type NothingMode = "dark" | "light";

export const NOTHING_THEMES = {
  dark: {
    mode: "dark" as const,
    bg: "#09090B",
    bgElevated: "#0E0E11",
    surface: "#121215",
    surface2: "#1A1A1E",
    surface3: "#242429",
    glass: "rgba(18, 18, 21, 0.78)",
    text: "#F4F4F6",
    text2: "#8E8E96",
    text3: "#52525A",
    textInverse: "#09090B",
    red: "#D71921",
    redMuted: "rgba(215, 25, 33, 0.12)",
    redBorder: "rgba(215, 25, 33, 0.35)",
    amber: "#F59E0B",
    green: "#10B981",
    border: "rgba(255, 255, 255, 0.07)",
    border2: "rgba(255, 255, 255, 0.14)",
    gridLine: "rgba(255, 255, 255, 0.025)",
    gridMajor: "rgba(255, 255, 255, 0.05)",
    dotInactive: "rgba(255, 255, 255, 0.08)",
    dotActive: "#F4F4F6",
    glyphGlow: "rgba(255, 255, 255, 0.45)",
  },
  light: {
    mode: "light" as const,
    bg: "#F8F8F7",
    bgElevated: "#F1F1EF",
    surface: "#FFFFFF",
    surface2: "#F1F1EF",
    surface3: "#E4E4E1",
    glass: "rgba(255, 255, 255, 0.82)",
    text: "#111113",
    text2: "#636369",
    text3: "#9D9DA3",
    textInverse: "#FFFFFF",
    red: "#D71921",
    redMuted: "rgba(215, 25, 33, 0.08)",
    redBorder: "rgba(215, 25, 33, 0.28)",
    amber: "#D97706",
    green: "#059669",
    border: "rgba(0, 0, 0, 0.07)",
    border2: "rgba(0, 0, 0, 0.14)",
    gridLine: "rgba(0, 0, 0, 0.028)",
    gridMajor: "rgba(0, 0, 0, 0.055)",
    dotInactive: "rgba(0, 0, 0, 0.08)",
    dotActive: "#111113",
    glyphGlow: "rgba(17, 17, 19, 0.3)",
  },
} as const;

export type NothingTheme = (typeof NOTHING_THEMES)[NothingMode];
