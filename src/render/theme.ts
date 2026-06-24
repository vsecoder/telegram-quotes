/**
 * Theme tokens and accent (name-color) derivation.
 *
 * The Figma design themes the bubble by a single swappable accent variable
 * ("Messages - Dark"). The accent drives the name text, the reply bar, and a
 * subtle tint of the bubble background. The base theme (dark/light) drives the
 * neutral surfaces and text colors.
 *
 * Note: Satori (the renderer behind @vercel/og) does not support
 * backdrop-filter / mix-blend-mode / mask, so the glassmorphism in the design
 * is flattened here into solid colors that approximate the same look.
 */

import type { Theme } from "../types/index.js";

/** Resolved palette used by the bubble components. */
export interface Palette {
  /** Page background behind the bubbles. */
  canvas: string;
  /** Bubble surface (accent-tinted). */
  bubble: string;
  /** Primary text (message body). */
  text: string;
  /** Secondary text (time, file size, subtitle). */
  textSecondary: string;
  /** Rank / "Admin" label. */
  rank: string;
  /** Accent for the author name. */
  name: string;
  /** Accent for the reply bar and reply title. */
  accent: string;
  /** Reply block background. */
  replyBg: string;
  /** Default file-icon circle color. */
  fileIcon: string;
}

/** Telegram dark name-color palette (peer color index -> hex). */
const NAME_COLORS_DARK = [
  "#e8726d", // 0 red
  "#e8a45b", // 1 orange
  "#cf9be8", // 2 purple/violet
  "#7ad17a", // 3 green
  "#62c5d8", // 4 cyan
  "#5aa5e8", // 5 blue
  "#e87aa8", // 6 pink
];

/** Parse "#rgb"/"#rrggbb" into [r,g,b]; returns null if not a hex color. */
function hexToRgb(hex: string): [number, number, number] | null {
  const m = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return null;
  let h = m[1]!;
  if (h.length === 3) h = h[0]! + h[0]! + h[1]! + h[1]! + h[2]! + h[2]!;
  return [
    parseInt(h.slice(0, 2), 16),
    parseInt(h.slice(2, 4), 16),
    parseInt(h.slice(4, 6), 16),
  ];
}

const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, "0");
const rgb = (r: number, g: number, b: number) => `#${toHex(r)}${toHex(g)}${toHex(b)}`;

/** Linear mix of two colors by t (0 = a, 1 = b). */
function mix(a: [number, number, number], b: [number, number, number], t: number): string {
  return rgb(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t);
}

/** Lighten a color toward white by t. */
function lighten(c: [number, number, number], t: number): string {
  return mix(c, [255, 255, 255], t);
}

/**
 * Resolve the accent color from either a Telegram name-color index (0..6) or an
 * explicit hex/color string. Defaults to blue (index 5) when unset/unknown.
 */
export function resolveAccent(input: string | number | undefined, theme: Theme): [number, number, number] {
  if (typeof input === "number") {
    const hex = NAME_COLORS_DARK[((input % NAME_COLORS_DARK.length) + NAME_COLORS_DARK.length) % NAME_COLORS_DARK.length]!;
    return hexToRgb(hex)!;
  }
  if (typeof input === "string") {
    const parsed = hexToRgb(input);
    if (parsed) return parsed;
  }
  // default accent depends on theme to stay legible
  return hexToRgb(theme === "light" ? "#3390ec" : "#5aa5e8")!;
}

/**
 * Build the full palette for a bubble from the base theme and an accent.
 */
export function buildPalette(theme: Theme, accentInput: string | number | undefined): Palette {
  const accent = resolveAccent(accentInput, theme);

  if (theme === "light") {
    return {
      canvas: "#ffffff",
      bubble: "#ffffff",
      text: "#000000",
      textSecondary: "rgba(0,0,0,0.45)",
      rank: "#8a9aa9",
      name: rgb(...accent),
      accent: rgb(...accent),
      replyBg: "rgba(0,0,0,0.04)",
      fileIcon: rgb(...accent),
    };
  }

  // dark theme: tint a near-black surface toward the accent
  const bubble = mix([24, 28, 34], accent, 0.06);
  return {
    canvas: "#0e1621",
    bubble,
    text: "#ffffff",
    textSecondary: "rgba(235,235,245,0.6)",
    rank: "#708499",
    name: lighten(accent, 0.18),
    accent: rgb(...accent),
    replyBg: "rgba(255,255,255,0.08)",
    fileIcon: rgb(...accent),
  };
}
