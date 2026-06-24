/**
 * Text formatting entities - 1:1 with Bot API `MessageEntity`.
 * https://core.telegram.org/bots/api#messageentity
 *
 * Important (same as the Bot API): offset and length are counted in UTF-16 code
 * units, not Unicode code points. This matters at render time for emoji and
 * surrogate pairs.
 */

export type EntityType =
  // - simple (rely on offset/length only) -
  | "mention" // @username
  | "hashtag" // #tag
  | "cashtag" // $USD
  | "bot_command" // /start@jobs_bot
  | "url" // bare link in text
  | "email"
  | "phone_number"
  | "bold"
  | "italic"
  | "underline"
  | "strikethrough"
  | "spoiler"
  | "blockquote" // regular blockquote
  | "expandable_blockquote" // collapsible blockquote
  | "code" // inline monospace
  // - with extra fields -
  | "pre" // code block, optional language
  | "text_link" // link with text, requires url
  | "text_mention" // mention without username, requires user
  | "custom_emoji"; // custom emoji, requires custom_emoji_id

/** Base fields of any entity. */
interface BaseEntity {
  type: EntityType;
  /** Offset in UTF-16 code units from the start of the text. */
  offset: number;
  /** Length in UTF-16 code units. */
  length: number;
}

/** pre: code block with an optional highlight language. */
export interface PreEntity extends BaseEntity {
  type: "pre";
  language?: string;
}

/** text_link: hyperlink attached to a text fragment. */
export interface TextLinkEntity extends BaseEntity {
  type: "text_link";
  url: string;
}

/** text_mention: mention of a user without an @username. */
export interface TextMentionEntity extends BaseEntity {
  type: "text_mention";
  /** Only id and name are needed to render the mention link. */
  user: { id: number; name: string };
}

/** custom_emoji: replaces a text fragment with a custom emoji. */
export interface CustomEmojiEntity extends BaseEntity {
  type: "custom_emoji";
  /** custom emoji document_id. Image is resolved via `emojiUrl` at render time. */
  customEmojiId: string;
  /** Optional ready-to-use emoji sprite URL, to avoid resolving the id. */
  emojiUrl?: string;
}

/** All "simple" types without extra fields. */
export interface SimpleEntity extends BaseEntity {
  type: Exclude<
    EntityType,
    "pre" | "text_link" | "text_mention" | "custom_emoji"
  >;
}

/** Discriminated union of all entities. */
export type MessageEntity =
  | SimpleEntity
  | PreEntity
  | TextLinkEntity
  | TextMentionEntity
  | CustomEmojiEntity;
