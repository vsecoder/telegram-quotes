/**
 * Message attachments - a discriminated union keyed by `type`.
 * Only what is actually renderable into a quote is covered.
 *
 * Bot API correspondences: Photo, Sticker, Animation, Video, VideoNote, Voice,
 * Audio, Document, Poll, Contact, Dice, Location, Venue, Game, Invoice,
 * PaidMediaInfo.
 */

import type { Color, FileRef, PhotoSize, Dimensions } from "./common.js";
import type { MessageEntity } from "./entities.js";

/** Preview image for media without its own image (video/file/gif). */
export interface Thumbnail extends PhotoSize {}

/** Photo. In the Bot API this is an array of PhotoSize; we take the best one. */
export interface PhotoMedia extends Dimensions {
  type: "photo";
  sizes: PhotoSize[];
  /** Blurred preview behind a spoiler. */
  spoiler?: boolean;
}

/**
 * Album / media group: several photos/videos shown as a tiled grid in one bubble.
 * (Bot API delivers these as separate messages sharing a media_group_id; here
 * they are grouped explicitly so a single bubble can render the grid.)
 */
export interface AlbumMedia {
  type: "album";
  items: Array<PhotoMedia | VideoMedia | AnimationMedia>;
}

export type AlbumItemMedia = PhotoMedia | VideoMedia | AnimationMedia;

/** Paid media preview: locked photos/videos/GIFs with a Telegram Stars price. */
export interface PaidMedia {
  type: "paid_media";
  /** Telegram Stars amount. */
  stars: number;
  /** Optional locked previews. If omitted, a generic locked block is shown. */
  items?: AlbumItemMedia[];
  /** Total media count, useful when previews are omitted or only partial. */
  mediaCount?: number;
  /** Optional action label, defaults to "Unlock". */
  unlockText?: string;
}

/** Sticker: static (webp), animated (tgs/lottie), video (webm). */
export interface StickerMedia extends Dimensions {
  type: "sticker";
  format: "static" | "animated" | "video";
  /** Ready-to-use sticker image/frame for rasterization. */
  file: FileRef;
  /** Emoji the sticker maps to. */
  emoji?: string;
  /** Short set name (for the caption). */
  setName?: string;
}

/** Animation (GIF / silent mp4). */
export interface AnimationMedia extends Dimensions {
  type: "animation";
  file: FileRef;
  thumbnail?: Thumbnail;
  durationSec?: number;
  spoiler?: boolean;
}

/** Video. */
export interface VideoMedia extends Dimensions {
  type: "video";
  file: FileRef;
  thumbnail?: Thumbnail;
  durationSec?: number;
  spoiler?: boolean;
}

/** Video note (round video). Always square/circular. */
export interface VideoNoteMedia {
  type: "video_note";
  file: FileRef;
  thumbnail?: Thumbnail;
  /** Diameter in pixels. */
  length: number;
  durationSec?: number;
}

/** Voice message: render a waveform and the duration. */
export interface VoiceMedia {
  type: "voice";
  file?: FileRef;
  durationSec: number;
  /** Waveform amplitudes 0..31 (like MTProto `waveform`), optional. */
  waveform?: number[];
}

/** Audio / music: cover art + performer + title. */
export interface AudioMedia {
  type: "audio";
  file?: FileRef;
  durationSec: number;
  title?: string;
  fileName?: string;
  performer?: string;
  cover?: Thumbnail;
}

/** Document / file: extension icon + name + size. */
export interface DocumentMedia {
  type: "document";
  file: FileRef;
  fileName: string;
  mimeType?: string;
  /** Preview (for PDFs / image documents). */
  thumbnail?: Thumbnail;
}

/** A single poll answer option. */
export interface PollOption {
  text: string;
  /** Vote share 0..100 (when results are visible). */
  voterPercent?: number;
  /** Absolute number of votes for this option (shown on the right). */
  voters?: number;
  chosen?: boolean;
}

/** Poll / quiz. */
export interface PollMedia {
  type: "poll";
  question: string;
  options: PollOption[];
  pollType: "regular" | "quiz";
  anonymous?: boolean;
  multipleAnswers?: boolean;
  totalVoters?: number;
  closed?: boolean;
}

/** A single checklist / todo item. */
export interface TodoItem {
  id: number;
  title: string;
  entities?: MessageEntity[];
  completed?: boolean;
  completedByName?: string;
}

/** Checklist / todo list. Telegram renders this as a static list in message history. */
export interface TodoMedia {
  type: "todo";
  title: string;
  titleEntities?: MessageEntity[];
  items: TodoItem[];
  othersCanAppend?: boolean;
  othersCanComplete?: boolean;
}

/** Contact. */
export interface ContactMedia {
  type: "contact";
  phoneNumber: string;
  firstName: string;
  lastName?: string;
  userId?: number;
  /** Contact avatar. */
  photo?: PhotoSize;
}

/** Dice / emoji die. */
export interface DiceMedia {
  type: "dice";
  /** One of the dice emoji (die, dart, basketball, football, bowling, slot). */
  emoji: string;
  value: number;
}

/** Geolocation (including live). */
export interface LocationMedia {
  type: "location";
  latitude: number;
  longitude: number;
  /** Live location duration in seconds, if applicable. */
  livePeriodSec?: number;
  /** Ready-to-use map preview. */
  preview?: PhotoSize;
}

/** Venue - adds a title and address on top of a location. */
export interface VenueMedia {
  type: "venue";
  latitude: number;
  longitude: number;
  title: string;
  address: string;
  preview?: PhotoSize;
}

/** Game. */
export interface GameMedia {
  type: "game";
  title: string;
  description?: string;
  photo?: PhotoSize;
}

/** Invoice / payment. */
export interface InvoiceMedia {
  type: "invoice";
  title: string;
  description?: string;
  /** Formatted amount with currency, e.g. "$9.99". */
  totalAmount: string;
  currency: string;
  photo?: PhotoSize;
}

/**
 * Discriminated union of all supported media.
 * The caption lives at the message level, see QuoteMessage.text.
 */
export type MessageMedia =
  | PhotoMedia
  | AlbumMedia
  | PaidMedia
  | StickerMedia
  | AnimationMedia
  | VideoMedia
  | VideoNoteMedia
  | VoiceMedia
  | AudioMedia
  | DocumentMedia
  | PollMedia
  | TodoMedia
  | ContactMedia
  | DiceMedia
  | LocationMedia
  | VenueMedia
  | GameMedia
  | InvoiceMedia;

export type MediaType = MessageMedia["type"];

/** Media caption: text plus its entities (like caption/caption_entities). */
export interface MediaCaption {
  text: string;
  entities?: MessageEntity[];
}

/** Background color for media placeholders without a preview (location, file). */
export type MediaPlaceholderColor = Color;
