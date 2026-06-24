/**
 * Replies (reply), forwards (forward origin) and partial quotes (TextQuote).
 *
 * Bot API correspondences:
 *  - reply_to_message  -> ReplyMessage
 *  - quote             -> ReplyQuote (TextQuote)
 *  - forward_origin    -> ForwardOrigin (MessageOrigin*)
 */

import type { MessageEntity } from "./entities.js";
import type { MessageMedia, MediaType } from "./media.js";
import type { UnixTimestamp } from "./common.js";

/**
 * Compact preview of the message being replied to. Drawn as a narrow strip with
 * a colored bar on the left: author name + short text/media type.
 */
export interface ReplyMessage {
  /** id of the source message (for anchoring/navigation, optional). */
  id?: number;

  /** Author name of the source message. */
  name: string;

  /** Accent color of the bar/name. */
  color?: string;

  /**
   * Light background derived from peer color.
   * Telegram-tt uses --accent-background-color.
   */
  backgroundColor?: string;

  /**
   * Bar gradient for collectible/premium peer colors.
   * Telegram-tt uses --bar-gradient.
   */
  barGradient?: string;

  /** Short preview text (truncated at render time). */
  text?: string;

  entities?: MessageEntity[];

  /** If the source had media, show its type/thumbnail. */
  mediaType?: MediaType;

  /** Source media thumbnail (small square on the left). */
  thumbnailUrl?: string;

  /**
   * Premium/custom emoji pattern background.
   * In telegram-tt this comes from peer.color.backgroundEmojiId
   * and is rendered through EmojiIconBackground.
   *
   * For Satori лучше передавать уже готовую PNG/WebP/SVG-картинку.
   * Желательно уже затинтованную в accent color.
   */
  premiumBackgroundEmojiUrl?: string;

  /**
   * Gift emoji shown on the right side for collectible peer colors.
   * In telegram-tt this comes from peer.color.giftEmojiId.
   */
  giftEmojiUrl?: string;

  /** Optional forwarded-from title inside reply title line. */
  forwardName?: string;

  /** Quote mode: makes preview multiline and adds quote mark. */
  isQuote?: boolean;

  /** RTL layout support. */
  isRtl?: boolean;
}

/**
 * Partial quote of a selected fragment (the "Reply to quote" feature).
 * Matches Bot API `TextQuote`.
 */
export interface ReplyQuote {
  text: string;
  entities?: MessageEntity[];
  /** Quote offset in the source text (UTF-16), if known. */
  position?: number;
}

/**
 * Origin of a forwarded message. Matches the newer Bot API `MessageOrigin`
 * (which replaced the forward_from / forward_sender_name pairs).
 */
export type ForwardOrigin =
  | ForwardOriginUser
  | ForwardOriginHiddenUser
  | ForwardOriginChat
  | ForwardOriginChannel;

interface ForwardOriginBase {
  /** When the original message was sent. */
  date?: UnixTimestamp;
}

/** Forwarded from a user with an open profile. */
export interface ForwardOriginUser extends ForwardOriginBase {
  type: "user";
  name: string;
  username?: string;
}

/** Forwarded from a user who hid their account in privacy settings. */
export interface ForwardOriginHiddenUser extends ForwardOriginBase {
  type: "hidden_user";
  /** Name only, no profile link. */
  name: string;
}

/** Forwarded on behalf of a group / anonymous admin. */
export interface ForwardOriginChat extends ForwardOriginBase {
  type: "chat";
  /** Title of the sending chat. */
  name: string;
  /** Author signature (author_signature). */
  authorSignature?: string;
}

/** Forwarded from a channel (with a link to the specific post). */
export interface ForwardOriginChannel extends ForwardOriginBase {
  type: "channel";
  /** Channel title. */
  name: string;
  username?: string;
  /** Post id in the channel. */
  messageId?: number;
  authorSignature?: string;
}

/** Re-export the assembled media type for reply previews. */
export type { MessageMedia };

export interface TgTokens {
  text: string;
  meta: string;
  accent: string;

  /**
   * Default reply background when peer-specific backgroundColor is missing.
   * Например: rgba(51, 144, 236, 0.10)
   */
  replyBg: string;
}
