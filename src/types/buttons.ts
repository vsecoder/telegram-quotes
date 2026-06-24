/**
 * Inline keyboard buttons attached below a message (Telegram `reply_markup`
 * inline_keyboard). Rows render as equal-width columns, independent of label
 * length. Long labels are truncated visually with an ellipsis.
 */

export type InlineButtonType =
  | "url"
  | "callback"
  | "web_app"
  | "webView"
  | "simpleWebView"
  | "switch_inline"
  | "switch_inline_current"
  | "switchBotInline"
  | "login"
  | "urlAuth"
  | "pay"
  | "buy"
  | "receipt"
  | "copy"
  | "suggestedMessage"
  | "giftOffer"
  | "noForwardsRequest"
  | "openThread";

export interface InlineButtonStyle {
  /** Telegram-style tint: primary = blue, success = green, destructive = red. */
  type?: "primary" | "success" | "destructive";
  /** Telegram custom emoji document id, kept for API compatibility. */
  iconId?: string;
  /** Ready-to-render icon image, e.g. a premium custom emoji sprite. */
  iconUrl?: string;
}

export interface InlineButton {
  /** Button label. */
  text: string;
  /** Button kind - drives the trailing icon. Defaults to "callback". */
  type?: InlineButtonType;
  /** Target URL (for url / web_app / login-like buttons). */
  url?: string;
  /** Optional Telegram-style tint and premium/custom icon. */
  style?: InlineButtonStyle;
  /** Suggested/gift/no-forwards button subtype. */
  buttonType?: "approve" | "decline" | "suggestChanges" | "accept" | "reject";
}

/** Inline keyboard: rows of buttons. */
export type InlineKeyboard = InlineButton[][];
