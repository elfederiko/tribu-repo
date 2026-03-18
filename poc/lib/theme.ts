/**
 * Centralized theme — single source of truth for ALL colors.
 * Every component imports from here. Never hardcode hex/rgba values.
 *
 * To change the palette, edit ONLY this file.
 */

// ── Base palette — Insurtech purple + teal ──
const palette = {
  navy:       "#30007F",   // deep purple (primary, headings, buttons)
  navyMid:    "#3D1A8F",   // mid purple
  navyLight:  "#605ED5",   // medium purple (accents, hover, sidebar)
  blue:       "#605ED5",   // accent (same as navyLight — site uses purple, not blue)
  blueBright: "#66DDCB",   // teal (secondary CTA, highlights)
  bluePale:   "#A8F0E4",   // pale teal
  ice:        "#F0EEFF",   // very light purple tint
  iceSoft:    "#F7F6FC",   // barely-there purple
  bg:         "#FFFFFF",   // white background (matches site)
  white:      "#ffffff",

  green:      "#605ED5",   // accent purple — safe/covered
  greenDark:  "#30007F",   // primary — safe gradient end
  greenLight: "#A8F0E4",   // pale teal — safe light bg

  red:        "#555A8F",   // gray-purple — risk/empty status
  orange:     "#3D1A8F",   // navyMid — warning/partial status

  grayDark:   "#555A8F",   // body text (purple-gray)
  gray:       "#8B8FB5",   // lighter muted
  grayLight:  "#C5C7DE",   // very light
  border:     "#EBEBEB",   // light gray border (matches site)
} as const;

// ── Semantic tokens ──
export const colors = {
  // Text
  text:           palette.navy,
  textSecondary:  palette.grayDark,
  textTertiary:   palette.gray,
  textOnDark:     palette.bluePale,

  // Backgrounds
  bg:             palette.bg,
  card:           palette.white,
  muted:          palette.iceSoft,
  ice:            palette.ice,

  // Brand / Accent
  accent:         palette.blue,
  accentDark:     palette.navyLight,
  cta:            palette.blueBright,
  primary:        palette.navy,
  primaryLight:   palette.navyMid,

  // Semantic
  safe:           palette.green,
  safeDark:       palette.greenDark,
  safeLight:      palette.greenLight,
  warning:        palette.orange,
  risk:           palette.red,

  // Borders
  border:         palette.border,

  // Sidebar
  sidebar:        palette.navy,
  sidebarMuted:   palette.navyMid,
  sidebarAccent:  palette.navyLight,

  // Scrollbar
  scrollbar:      palette.grayLight,
  scrollbarHover: palette.blue,
} as const;

// ── Alpha helper — generates rgba from hex + opacity ──
export function alpha(hex: string, opacity: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r},${g},${b},${opacity})`;
}

// ── Gradient presets ──
export const gradients = {
  accent:     `linear-gradient(135deg, ${colors.accent} 0%, ${colors.accentDark} 100%)`,
  cta:        `linear-gradient(135deg, ${colors.cta} 0%, ${colors.accent} 100%)`,
  dark:       `linear-gradient(135deg, ${colors.primary} 0%, ${colors.accentDark} 100%)`,
  safe:       `linear-gradient(135deg, ${colors.safe} 0%, ${colors.safeDark} 100%)`,
  sidebar:    `linear-gradient(180deg, ${colors.card} 0%, ${colors.bg} 40%, ${colors.ice} 100%)`,
  heroFade:   `linear-gradient(135deg, ${alpha(colors.ice, 0.2)} 0%, rgba(255,255,255,0) 100%)`,
  riskFade:   `linear-gradient(135deg, ${alpha(colors.risk, 0.04)} 0%, ${colors.card} 100%)`,
  safeFade:   `linear-gradient(135deg, ${alpha(colors.safe, 0.03)} 0%, ${alpha(colors.ice, 0.15)} 100%)`,
} as const;

// ── Shadow presets ──
export const shadows = {
  accent:     `0 4px 14px ${alpha(colors.accent, 0.35)}, inset 0 1px 1px rgba(255,255,255,0.3)`,
  accentSm:   `0 2px 8px ${alpha(colors.accent, 0.3)}`,
  accentBtn:  `0 4px 16px ${alpha(colors.accent, 0.35)}, 0 1px 3px ${alpha(colors.accent, 0.2)}`,
  safe:       `0 2px 8px ${alpha(colors.safe, 0.25)}`,
  risk:       `0 2px 8px ${alpha(colors.risk, 0.25)}`,
  cta:        `0 2px 8px ${alpha(colors.cta, 0.3)}`,
  card:       `0 8px 24px ${alpha(colors.primary, 0.08)}, 0 2px 8px ${alpha(colors.primary, 0.04)}`,
} as const;

// ── Status color helper ──
export type Status = "covered" | "partial" | "empty";
export function statusColor(status: Status): string {
  if (status === "covered") return colors.safe;
  if (status === "partial") return colors.warning;
  return colors.risk;
}

// ── Feed item colors ──
export const feedTheme = {
  offer:   { bg: alpha(colors.safe, 0.04),    accent: colors.safe,    cta: colors.primary },
  gap:     { bg: alpha(colors.risk, 0.03),     accent: colors.risk,    cta: colors.primary },
  warning: { bg: alpha(colors.warning, 0.04),  accent: colors.warning, cta: colors.primary },
} as const;
