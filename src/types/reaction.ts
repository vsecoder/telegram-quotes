/**
 * Reactions under a message. Matches Bot API `ReactionCount` / `ReactionType`
 * (emoji | custom_emoji | paid).
 */

export type ReactionKind = "emoji" | "custom_emoji" | "paid";

export interface Reaction {
  kind: ReactionKind;
  /** Unicode emoji (kind="emoji"). */
  emoji?: string;
  /** Custom emoji id (kind="custom_emoji"). */
  customEmojiId?: string;
  /** Ready-to-use emoji sprite URL (optional, to avoid resolving the id). */
  emojiUrl?: string;
  /** Count. */
  count: number;
}
