/**
 * Link preview (Telegram WebPage). Accompanies a text message with a link;
 * rendered as a block with an accent bar, site name, title, description and
 * optional nested media. Telegram TT supports article photo/video/audio/document
 * previews; this schema models that static renderable subset.
 * `inverted` shows the preview ABOVE the text (telegram-tt isInvertedMedia).
 */

import type { PhotoSize } from "./common.js";
import type { AudioMedia, DocumentMedia, VideoMedia, AnimationMedia } from "./media.js";
import type { InlineButton } from "./buttons.js";

export interface WebPagePreview {
  /** Target URL (used for the site-name fallback). */
  url?: string;
  /** Site name (accent, semibold). */
  siteName?: string;
  /** Title (semibold). */
  title?: string;
  /** Description text. */
  description?: string;
  /** Preview image. */
  photo?: PhotoSize;
  /** Inline video preview inside the web page card. */
  video?: VideoMedia | AnimationMedia;
  /** Inline audio preview inside the web page card. */
  audio?: AudioMedia;
  /** Inline document preview inside the web page card. */
  document?: DocumentMedia;
  /** Render the photo as a small 80px square to the right of the text. */
  smallPhoto?: boolean;
  /** Telegram quick button under special previews. */
  button?: InlineButton;
  /** Show the preview above the text instead of below. */
  inverted?: boolean;
}
