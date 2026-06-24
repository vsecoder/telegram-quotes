/**
 * Shared helpers for the message layouts: text resolution, time formatting and
 * media classification.
 */

import { parseMarkdown } from "./markdown.js";
import { parseHtml } from "./html.js";
import type { AnimationMedia, QuoteMessage, MessageEntity, PhotoMedia, VideoMedia } from "../types/index.js";

export type ParseMode = "markdown" | "html" | "none";

/** Resolve a message's text + entities, applying the parse mode when appropriate. */
export function resolveText(
  msg: QuoteMessage,
  parseMode: ParseMode
): { text: string; entities: MessageEntity[] } | null {
  if (msg.text == null || msg.text === "") return null;
  // Explicit entities win over any parse mode.
  if (msg.entities && msg.entities.length > 0) return { text: msg.text, entities: msg.entities };
  if (parseMode === "markdown") return parseMarkdown(msg.text);
  if (parseMode === "html") return parseHtml(msg.text);
  return { text: msg.text, entities: [] };
}

/** Format a unix timestamp as HH:MM (24h, local server time). */
export function formatTime(date: number | undefined): string | undefined {
  if (!date) return undefined;
  const d = new Date(date * 1000);
  const hh = String(d.getHours()).padStart(2, "0");
  const mm = String(d.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

/** Format seconds as m:ss (e.g. 1 -> "0:01", 75 -> "1:15"). */
export function formatDuration(sec: number): string {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

/** Stickers and video notes render without a bubble (floating on the canvas). */
export function isFloatingMedia(msg: QuoteMessage): boolean {
  return msg.media?.type === "sticker" || msg.media?.type === "video_note";
}

/**
 * The photos to tile for a photo/album message, or null for other media.
 * Location/venue render as a single photo of their map `preview`.
 */
export function photoItemsOf(msg: QuoteMessage): Array<PhotoMedia | VideoMedia | AnimationMedia> | null {
  const m = msg.media;
  if (m?.type === "album") return m.items;
  if (m?.type === "photo") return [m];
  if ((m?.type === "location" || m?.type === "venue") && m.preview) {
    return [{ type: "photo", width: m.preview.width, height: m.preview.height, sizes: [m.preview] }];
  }
  return null;
}

/** Detect the image format of a raw base64 payload from its leading bytes. */
function base64Format(b64: string): "png" | "webp" | "jpeg" | "gif" {
  if (b64.startsWith("iVBOR")) return "png"; // PNG: \x89PNG
  if (b64.startsWith("UklGR")) return "webp"; // RIFF....WEBP
  if (b64.startsWith("/9j/")) return "jpeg"; // JPEG: \xFF\xD8\xFF
  if (b64.startsWith("R0lGOD")) return "gif"; // GIF8
  return "png";
}

/**
 * Normalize an image reference into something Satori can render.
 *
 * Accepts: a `data:` URI, an http(s) URL, or a raw base64 payload (png/webp,
 * also jpeg/gif). Raw base64 is wrapped into a `data:image/<fmt>;base64,...`
 * URI, detecting the format from the payload's signature.
 */
export function normalizeImageSrc(src: string | undefined): string {
  if (!src) return "";
  const s = src.trim();
  if (s === "" || s.startsWith("data:") || /^https?:\/\//i.test(s)) return s;
  return `data:image/${base64Format(s)};base64,${s}`;
}
