/**
 * Telegram Web A design tokens (ported from telegram-tt SCSS), not our old
 * accent-tinted palette. Incoming bubbles are a flat surface; the peer/accent
 * color is used only for the sender name, reply bar and links.
 *
 * Dark theme (telegram-tt src/styles/index.scss):
 *   --color-background      rgb(33,33,33)   incoming bubble
 *   --color-background-own  rgb(118,106,200) outgoing bubble
 *   --color-text           rgb(255,255,255)
 *   --color-text-secondary rgb(170,170,170) (meta)
 */

import { resolveAccent } from "../render/theme.js";
import type { Theme } from "../types/index.js";

export interface TgTokens {
  /** Page background behind the bubbles. */
  canvas: string;
  /** Bubble surface. */
  bubble: string;
  /** Primary text. */
  text: string;
  /** Meta / secondary text. */
  meta: string;
  /** Accent (sender name, reply bar, links) - the peer color. */
  accent: string;
  /** Reply preview background (accent tinted). */
  replyBg: string;
}

const rgb = (r: number, g: number, b: number) => `rgb(${r}, ${g}, ${b})`;

export function tgTokens(theme: Theme, accentInput: string | number | undefined): TgTokens {
  const [r, g, b] = resolveAccent(accentInput, theme);
  const accent = rgb(r, g, b);
  if (theme === "light") {
    return {
      canvas: "#cfd9e8",
      bubble: "#ffffff",
      text: "#000000",
      meta: "rgba(0,0,0,0.4)",
      accent,
      replyBg: `rgba(${r}, ${g}, ${b}, 0.08)`,
    };
  }
  return {
    canvas: "#0e1621",
    bubble: "rgb(33, 33, 33)",
    text: "rgb(255, 255, 255)",
    meta: "rgb(170, 170, 170)",
    accent,
    replyBg: `rgba(${r}, ${g}, ${b}, 0.12)`,
  };
}
