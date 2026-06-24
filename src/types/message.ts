/**
 * A message in a quote - the main render unit. One bubble.
 *
 * Text and media caption are merged into a single `text` field (+ `entities`):
 * in the Bot API this is either text/entities or caption/caption_entities, but
 * for rendering there is no difference - it is text below/above the content.
 */

import type { UnixTimestamp } from "./common.js";
import type { MessageSender } from "./sender.js";
import type { MessageEntity } from "./entities.js";
import type { MessageMedia } from "./media.js";
import type { ReplyMessage, ReplyQuote, ForwardOrigin } from "./reply.js";
import type { Reaction } from "./reaction.js";
import type { InlineKeyboard } from "./buttons.js";
import type { WebPagePreview } from "./webpage.js";

export interface QuoteMessage {
  /** Message id (for grouping/anchors). */
  id?: number;

  /** Author. Required - drives the bubble header. */
  from: MessageSender;

  /** Whether to draw the avatar to the left of the bubble (like in a group chat). */
  avatar?: boolean;

  /** Whether to draw the author name header. Defaults to true. */
  showAuthor?: boolean;

  /** Message text or media caption. */
  text?: string;
  /** Formatting entities for `text`. */
  entities?: MessageEntity[];

  /** Attachment (one). `media.type: "album"` renders several photos in one bubble. */
  media?: MessageMedia;

  /** The message this is a reply to. */
  replyMessage?: ReplyMessage;
  /** The selected quoted fragment of the source message. */
  replyQuote?: ReplyQuote;

  /** If the message is forwarded - where from. */
  forwardedFrom?: ForwardOrigin;

  /** Sent via an inline bot: render "via @bot". */
  viaBot?: string;

  /** Send time (for the timestamp in the bubble corner). */
  date?: UnixTimestamp;
  /** Message was edited - "edited" marker. */
  edited?: boolean;

  /** Reactions under the message. */
  reactions?: Reaction[];

  /** Inline keyboard (rows of buttons) attached below the message. */
  buttons?: InlineKeyboard;

  /** Link preview (webpage), shown below the text (or above if inverted). */
  webPage?: WebPagePreview;

  /** Force the bubble/name accent color (overrides sender.color). */
  color?: string;
}
