/**
 * Root HTTP request contract for rendering and output options.
 * The POST /render body is a QuoteRequest.
 */

import type { Color } from "./common.js";
import type { QuoteMessage } from "./message.js";

/** Output image format. */
export type OutputFormat = "png" | "webp" | "svg";

/** Bubble theme. */
export type Theme = "light" | "dark";

/**
 * Emoji set (renders unicode emoji in a consistent style).
 * Matches the list supported by twemoji / og.
 */
export type EmojiBrand =
  | "apple"
  | "google"
  | "twitter"
  | "telegram"
  | "blob"
  | "noto"
  | "openmoji";

/** How to interpret message `text` when no explicit `entities` are provided. */
export type ParseMode = "markdown" | "html" | "none";

export interface RenderOptions {
  format?: OutputFormat; // defaults to "png"
  theme?: Theme; // defaults to "dark"

  /**
   * Text parsing for messages without explicit entities. Defaults to "markdown"
   * (**bold**, *italic*, `code`, etc.). "html" parses Telegram-style HTML
   * (<b>, <i>, <a href>, <code>, <tg-spoiler>, ...). "none" renders verbatim.
   */
  parseMode?: ParseMode;

  /** Canvas background. A color, gradient, or "transparent". */
  backgroundColor?: Color;

  /** Hard canvas width in px (otherwise derived from content). */
  width?: number;
  /** Hard height; usually unset - height follows content. */
  height?: number;

  /** Pixel density multiplier (1..3) for retina. */
  scale?: number;

  /** Outer padding around the messages block, px. */
  padding?: number;

  /** Unicode emoji rendering style. */
  emojiBrand?: EmojiBrand;

  /** Hide avatars globally (overrides message.avatar). */
  hideAvatars?: boolean;

  /** Show per-message timestamps. */
  showTimestamps?: boolean;
}

/**
 * Render request body. Multiple messages are rendered as a feed of bubbles
 * (consecutive messages from the same author are grouped).
 */
export interface QuoteRequest extends RenderOptions {
  /** Composition type. "quote" - a feed of bubbles, "single" - one bubble. */
  type?: "quote" | "single";
  messages: QuoteMessage[];
}
