/**
 * Font loading for Satori.
 *
 * The Figma design uses SF Pro (Apple system font, not redistributable). Inter
 * is the closest free substitute with Cyrillic coverage. We register Latin and
 * Cyrillic subsets for weights 400 and 600; Satori falls back across the
 * registered fonts to cover all glyphs.
 */

import { readFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import type { SatoriOptions } from "satori";

type SatoriFont = SatoriOptions["fonts"][number];

/**
 * Resolve assets/fonts in a way that survives bundling (Vercel) and local dev.
 * 1. Walk up from this module until we find the `assets/fonts` directory.
 * 2. Fallback to process.cwd() for normal local invocation.
 */
function resolveFontDir(): string {
  const here = dirname(fileURLToPath(import.meta.url));
  let cur = here;
  for (let i = 0; i < 8; i++) {
    const candidate = join(cur, "assets", "fonts");
    if (existsSync(candidate)) return candidate;
    const parent = dirname(cur);
    if (parent === cur) break;
    cur = parent;
  }
  return join(process.cwd(), "assets", "fonts");
}

const FONT_DIR = resolveFontDir();

/**
 * Satori deduplicates fonts by (name, weight, style) and keeps only the first,
 * so the Latin and Cyrillic subsets must use distinct family names. We then list
 * both in `fontFamily` so Satori falls back per glyph: Latin first, Cyrillic for
 * the glyphs Latin lacks.
 */
type Style = "normal" | "italic";

const SOURCES: { file: string; name: string; weight: 400 | 600; style: Style }[] = [
  { file: "inter-latin-400-normal.woff", name: "Inter", weight: 400, style: "normal" },
  { file: "inter-latin-600-normal.woff", name: "Inter", weight: 600, style: "normal" },
  { file: "inter-latin-400-italic.woff", name: "Inter", weight: 400, style: "italic" },
  { file: "inter-latin-600-italic.woff", name: "Inter", weight: 600, style: "italic" },
  { file: "inter-cyrillic-400-normal.woff", name: "InterCyr", weight: 400, style: "normal" },
  { file: "inter-cyrillic-600-normal.woff", name: "InterCyr", weight: 600, style: "normal" },
  { file: "inter-cyrillic-400-italic.woff", name: "InterCyr", weight: 400, style: "italic" },
  { file: "inter-cyrillic-600-italic.woff", name: "InterCyr", weight: 600, style: "italic" },
  // Monospace for code / pre blocks.
  { file: "jetbrains-mono-latin-400-normal.woff", name: "Mono", weight: 400, style: "normal" },
  { file: "jetbrains-mono-cyrillic-400-normal.woff", name: "MonoCyr", weight: 400, style: "normal" },
];

let cached: SatoriFont[] | null = null;

/** Load and cache the font set. */
export function loadFonts(): SatoriFont[] {
  if (cached) return cached;
  cached = SOURCES.map(({ file, name, weight, style }) => ({
    name,
    data: readFileSync(join(FONT_DIR, file)),
    weight,
    style,
  }));
  return cached;
}

/** Font family stack used throughout the components (Latin -> Cyrillic fallback). */
export const FONT_FAMILY = 'Inter, InterCyr, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji';

/** Monospace stack for code / pre blocks. */
export const MONO_FAMILY = 'Mono, MonoCyr, Inter, InterCyr, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji';
