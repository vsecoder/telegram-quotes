/**
 * Base primitives shared across the whole schema.
 *
 * Field correspondences:
 *  - Bot API: https://core.telegram.org/bots/api
 *  - MTProto: PhotoSize, FileLocation (telethon/pyrogram)
 */

/** Unix time in seconds (same as `message.date` in the Bot API). */
export type UnixTimestamp = number;

/**
 * Color value. Accepted loosely, normalized at render time:
 *  - hex: "#1b1429" / "#fff"
 *  - rgb/rgba: "rgb(27,20,41)" / "rgba(0,0,0,.5)"
 *  - named Telegram gradient (by name-color index), see SenderColor
 *  - "transparent"
 */
export type Color = string;

/**
 * Reference to a media resource. Since the input contract is simplified
 * (Quotly-style), images/files are passed as ready-to-use URLs or data URIs;
 * the server does not fetch from Telegram by `file_id`. The `fileId` field is
 * an optional provenance hint only.
 */
export interface FileRef {
  /**
   * Image source. Accepts an http(s) URL, a `data:` URI, or a raw base64
   * payload (png/webp/jpeg/gif - the format is auto-detected and wrapped into a
   * data URI). Primary transport.
   */
  url: string;
  /** Original Bot API file_id, if known (for logs/dedup). */
  fileId?: string;
  /** Size in bytes, if known (for document captions, etc.). */
  size?: number;
}

/**
 * A single image variant (matches Bot API `PhotoSize` and MTProto `PhotoSize`).
 * In the simplified schema one variant is usually enough.
 */
export interface PhotoSize extends FileRef {
  width: number;
  height: number;
}

/** Rectangular media dimensions (used to lay out the bubble). */
export interface Dimensions {
  width: number;
  height: number;
}
