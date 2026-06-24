/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { tgTokens } from "./theme.js";
import { formatTime, photoItemsOf, resolveText } from "../render/util.js";
import { Avatar } from "./parts/Avatar.js";
import { Header } from "./parts/Header.js";
import { Appendix } from "./parts/Appendix.js";
import { Reply } from "./parts/Reply.js";
import { Forwarded } from "./parts/Forwarded.js";
import { Meta } from "./parts/Meta.js";
import { TextContent } from "./content/TextContent.js";
import { FileMessage } from "./content/FileMessage.js";
import { Voice } from "./content/Voice.js";
import { PhotoAlbum } from "./content/PhotoAlbum.js";
import { VideoMessage } from "./content/VideoMessage.js";
import { VideoNote } from "./content/VideoNote.js";
import { Sticker } from "./content/Sticker.js";
import { InlineButtons } from "./content/InlineButtons.js";
import { Reactions } from "./content/Reactions.js";
import { Audio } from "./content/Audio.js";
import { Poll } from "./content/Poll.js";
import { TodoList } from "./content/TodoList.js";
import { WebPage } from "./content/WebPage.js";
import { ContactCard } from "./content/ContactCard.js";
import { Dice } from "./content/Dice.js";
import { MapLocation } from "./content/MapLocation.js";
import { Game } from "./content/Game.js";
import { Invoice } from "./content/Invoice.js";
import { PaidMedia } from "./content/PaidMedia.js";
import type { ParseMode, QuoteMessage, Theme } from "../types/index.js";

const MESSAGE_MAX_WIDTH = 464;
const TEXT_SIDE_PADDING = 16;
const TEXT_CHAR_WIDTH = 7.4;
const META_RESERVE = 58;
const SINGLE_MEDIA_MAX_W = 288;

export interface MessageProps {
  message: QuoteMessage;
  theme?: Theme;
  parseMode?: ParseMode;
  groupFirst?: boolean;
  groupLast?: boolean;
}

function estimateLineWidth(text: string | undefined) {
  if (!text) return 0;
  return Math.max(...text.split("\n").map((line) => line.length), 0) * TEXT_CHAR_WIDTH;
}

function normalizeUrlForCompare(value: string | undefined) {
  if (!value) return "";
  return value
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/$/, "");
}

function isRawWebPageUrl(text: string | undefined, url: string | undefined) {
  if (!text || !url) return false;
  return normalizeUrlForCompare(text) === normalizeUrlForCompare(url);
}

function isImageOnlyWebPage(message: QuoteMessage) {
  const webPage = message.webPage;
  return Boolean(
    webPage?.photo &&
      !webPage.siteName &&
      !webPage.title &&
      !webPage.description &&
      !webPage.video &&
      !webPage.audio &&
      !webPage.document &&
      !webPage.button
  );
}

function estimateMessageWidth(message: QuoteMessage, resolvedText: ReturnType<typeof resolveText> | undefined, photoCount: number, hasVideo: boolean) {
  if (photoCount > 1 || message.media?.type === "paid_media") return MESSAGE_MAX_WIDTH;
  if (hasVideo) return SINGLE_MEDIA_MAX_W + TEXT_SIDE_PADDING;
  if (photoCount === 1) {
    const item = photoItemsOf(message)?.[0];
    if (item?.width && item.height) {
      const scale = Math.min(SINGLE_MEDIA_MAX_W / item.width, 420 / item.height, 1.5);
      return Math.min(MESSAGE_MAX_WIDTH, Math.round(item.width * scale) + TEXT_SIDE_PADDING);
    }
    return SINGLE_MEDIA_MAX_W + TEXT_SIDE_PADDING;
  }
  if (
    message.media?.type === "contact" ||
    message.media?.type === "location" ||
    message.media?.type === "venue" ||
    message.media?.type === "game" ||
    message.media?.type === "invoice"
  ) {
    return SINGLE_MEDIA_MAX_W + TEXT_SIDE_PADDING;
  }
  if (message.media?.type === "poll" || message.media?.type === "audio" || message.media?.type === "document") {
    return 336;
  }
  if (message.media?.type === "todo") {
    return 360;
  }
  if (message.media?.type === "dice") {
    return 128;
  }

  const textWidth = estimateLineWidth(resolvedText?.text) + TEXT_SIDE_PADDING + META_RESERVE;
  const senderName = message.from.name ?? (message.from.username ? `@${message.from.username}` : "Unknown");
  const nameWidth = message.showAuthor === false ? 0 : estimateLineWidth(senderName) + TEXT_SIDE_PADDING;
  const replyWidth = estimateLineWidth(message.replyMessage?.text) + TEXT_SIDE_PADDING;
  const forwardedWidth = estimateLineWidth(message.forwardedFrom?.name) + TEXT_SIDE_PADDING;
  return Math.min(MESSAGE_MAX_WIDTH, Math.max(textWidth, nameWidth, replyWidth, forwardedWidth, 0));
}

/**
 * One message, styled after Telegram Web A (telegram-tt): flat bubble, accent
 * only on the name/reply, appendix tail, meta absolute in the bottom-right.
 */
export function Message({ message, theme = "dark", parseMode = "markdown", groupFirst = true, groupLast = true }: MessageProps) {
  const t = tgTokens(theme, message.color ?? message.from.color);
  const time = message.date ? formatTime(message.date) : undefined;
  const resolved = resolveText(message, parseMode);
  const mapMedia = message.media?.type === "location" || message.media?.type === "venue" ? message.media : undefined;
  const photoItems = mapMedia ? null : photoItemsOf(message);
  const videoMedia = message.media?.type === "video" || message.media?.type === "animation" ? message.media : undefined;
  const paidMedia = message.media?.type === "paid_media" ? message.media : undefined;
  const imageOnlyWebPage = isImageOnlyWebPage(message);
  const hideRawWebPageText = imageOnlyWebPage && isRawWebPageUrl(resolved?.text, message.webPage?.url);
  const renderedText = hideRawWebPageText ? undefined : resolved;
  const isImageMedia = Boolean(photoItems || videoMedia || paidMedia);
  const isFloatingMedia = !renderedText && (message.media?.type === "sticker" || message.media?.type === "video_note");
  const showHeader = groupFirst && message.showAuthor !== false && Boolean(message.from.name ?? message.from.username);
  const hasPreMediaContent = showHeader || !!message.forwardedFrom || !!message.replyMessage;
  const hasWebPage = Boolean(message.webPage);
  const isInvertedWebPage = Boolean(message.webPage?.inverted);
  const textTime = hasWebPage && !isInvertedWebPage ? undefined : time;
  const standaloneWebPageTime = hasWebPage && !isInvertedWebPage ? time : undefined;
  const mediaTime = renderedText || isImageMedia ? undefined : time;
  const overlayTime = isImageMedia && !renderedText ? time : undefined;
  const mediaFlushTop = !hasPreMediaContent;
  const mediaFlushBottom = !renderedText;
  const hasButtons = Boolean(message.buttons?.length);
  const estimatedBubbleWidth = estimateMessageWidth(message, renderedText, photoItems?.length ?? 0, Boolean(videoMedia));

  if (isFloatingMedia) {
    return (
      <div style={{ display: "flex", alignItems: "flex-end", gap: 7, alignSelf: "flex-start", fontFamily: 'Inter, InterCyr, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif' }}>
        {groupLast ? <Avatar sender={message.from} tokens={t} /> : <div style={{ width: 33 }} />}
        <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
          {message.replyMessage && <Reply reply={message.replyMessage} tokens={t} />}
          {message.media?.type === "sticker" && <Sticker media={message.media} time={time} />}
          {message.media?.type === "video_note" && <VideoNote media={message.media} tokens={t} time={time} />}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 7, alignSelf: "flex-start", fontFamily: 'Inter, InterCyr, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif' }}>
      {groupLast ? <Avatar sender={message.from} tokens={t} /> : <div style={{ width: 33 }} />}

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start" }}>
        <div style={{ position: "relative", display: "flex" }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              // No alignItems: children should stretch to bubble width
              // (default), so that caption time lands at the bubble's right
              // edge when an album/photo is wider than the caption text.
              gap: 4,
              // telegram-tt .message-content text padding: 0.3125rem 0.5rem 0.375rem
              padding: "5px 8px 6px",
              backgroundColor: t.bubble,
              maxWidth: MESSAGE_MAX_WIDTH,
              borderTopRightRadius: 16,
              borderBottomRightRadius: hasButtons ? 6 : 16,
              borderTopLeftRadius: groupFirst ? 16 : 6,
              borderBottomLeftRadius: groupLast ? 0 : 6,
              overflow: "hidden",
            }}
          >
            {showHeader && <Header sender={message.from} tokens={t} viaBot={message.viaBot} />}
            {message.forwardedFrom && <Forwarded origin={message.forwardedFrom} tokens={t} />}
            {message.replyMessage && <Reply reply={message.replyMessage} tokens={t} />}

            {photoItems && (
              <PhotoAlbum
                items={photoItems}
                time={overlayTime}
                overlay={!resolved}
                flushTop={mediaFlushTop}
                flushBottom={mediaFlushBottom}
              />
            )}
            {videoMedia && (
              <VideoMessage
                media={videoMedia}
                time={overlayTime}
                overlay={!resolved}
                flushTop={mediaFlushTop}
                flushBottom={mediaFlushBottom}
              />
            )}
            {paidMedia && (
              <PaidMedia
                media={paidMedia}
                time={overlayTime}
                overlay={!resolved}
                flushTop={mediaFlushTop}
                flushBottom={mediaFlushBottom}
              />
            )}
            {message.media?.type === "sticker" && <Sticker media={message.media} time={mediaTime} />}
            {message.media?.type === "video_note" && <VideoNote media={message.media} tokens={t} time={mediaTime} />}
            {message.media?.type === "document" && <FileMessage media={message.media} tokens={t} time={mediaTime} />}
            {message.media?.type === "voice" && <Voice media={message.media} tokens={t} time={mediaTime} />}
            {message.media?.type === "audio" && <Audio media={message.media} tokens={t} time={mediaTime} />}
            {message.media?.type === "poll" && <Poll media={message.media} tokens={t} time={mediaTime} />}
            {message.media?.type === "todo" && <TodoList media={message.media} tokens={t} time={mediaTime} />}
            {message.media?.type === "contact" && <ContactCard media={message.media} tokens={t} time={mediaTime} />}
            {message.media?.type === "dice" && <Dice media={message.media} tokens={t} time={mediaTime} />}
            {mapMedia && <MapLocation media={mapMedia} tokens={t} time={mediaTime} />}
            {message.media?.type === "game" && <Game media={message.media} tokens={t} time={mediaTime} />}
            {message.media?.type === "invoice" && <Invoice media={message.media} tokens={t} time={mediaTime} />}

            {message.webPage?.inverted && <WebPage webPage={message.webPage} tokens={t} />}

            {renderedText && (
              <TextContent
                text={renderedText.text}
                entities={renderedText.entities}
                time={textTime}
                edited={message.edited}
                tokens={t}
              />
            )}

            {message.webPage && !message.webPage.inverted && <WebPage webPage={message.webPage} tokens={t} />}

            {standaloneWebPageTime && (
              <div style={{ display: "flex", justifyContent: "flex-end", marginTop: -1, paddingRight: 1 }}>
                <Meta time={standaloneWebPageTime} edited={message.edited} tokens={t} />
              </div>
            )}

            {message.reactions && message.reactions.length > 0 && (
              <Reactions reactions={message.reactions} tokens={t} />
            )}
          </div>

          {groupLast && <Appendix fill={t.bubble} />}
        </div>

        {message.buttons && <InlineButtons keyboard={message.buttons} tokens={t} minWidth={estimatedBubbleWidth} />}
      </div>
    </div>
  );
}
