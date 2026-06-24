/**
 * Message author - what gets drawn in the bubble header (name, avatar, color, rank).
 *
 * Merges Bot API `User` and `Chat` (for channels/anonymous): for a quote we only
 * ever need the display name, an identifier (for color) and a photo.
 */

import type { PhotoSize } from "./common.js";

/**
 * Telegram "name color" index (peer color). Telegram assigns each user/chat one
 * of the predefined accent colors based on `id`. Either pass the index - then we
 * use the Telegram palette - or an explicit Color.
 */
export type SenderColor = number | string;

/** Sender kind - affects what we show (name vs channel title). */
export type SenderKind = "user" | "bot" | "channel" | "group" | "anonymous";

/** Sender avatar: either an image or initials on a colored background. */
export interface SenderPhoto {
  /** Ready-to-use avatar image (URL/data URI). */
  image?: PhotoSize;
  /** When no image is present, draw initials (1-2 characters). */
  initials?: string;
}

export interface MessageSender {
  /**
   * Identifier. Used to pick the accent color and to group messages. Optional
   * when `username` is provided to the HTTP API; the render route hydrates a
   * deterministic id before drawing.
   */
  id?: number;

  /**
   * Display name: "First Last" for a user, or the channel/group title.
   * Optional when `username` is provided to the HTTP API; the render route tries
   * to load it from the public t.me profile.
   */
  name?: string;

  /** Sender kind (defaults to "user"). */
  kind?: SenderKind;

  /** @username without the leading "@", if any. */
  username?: string;

  /**
   * Avatar. If omitted while the message-level avatar=true, we draw initials
   * derived from `name` on an accent-colored background.
   */
  photo?: SenderPhoto;

  /** Accent color of the name / left stripe (palette index or explicit color). */
  color?: SenderColor;

  /** Custom-emoji status to the right of the name (custom_emoji id or URL). */
  emojiStatus?: string;

  /** Admin rank/signature in a group ("admin", "owner", custom text). */
  rank?: string;

  /** Telegram Premium badge (drawn next to the name). */
  isPremium?: boolean;

  /** Verified account (check mark). */
  isVerified?: boolean;

  /** Scam/fake labels. */
  isScam?: boolean;
  isFake?: boolean;
}
