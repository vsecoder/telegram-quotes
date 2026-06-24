/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { normalizeImageSrc } from "../../render/util.js";
import type { TgTokens } from "../theme.js";
import type { ReplyMessage } from "../../types/index.js";

const NBSP = "\u00A0";

const REPLY_WIDTH = 448;
const BAR_WIDTH = 3;
const THUMB_SIZE = 32;

const PREMIUM_ICON_POSITIONS = [
  { inline: 22, block: 38, opacity: 0.35, scale: 0.75 },
  { inline: 32, block: 12, opacity: 0.3, scale: 1 },
  { inline: 60, block: 22, opacity: 0.25, scale: 0.75 },
  { inline: 75, block: 44, opacity: 0.25, scale: 1 },
  { inline: 75, block: 2, opacity: 0.2, scale: 0.625 },
  { inline: 95, block: 18, opacity: 0.2, scale: 1 },
  { inline: 115, block: 38, opacity: 0.2, scale: 0.625 },
  { inline: 125, block: 12, opacity: 0.1, scale: 0.75 },
];

function mediaTypeLabel(type: ReplyMessage["mediaType"]): string | undefined {
  if (!type) return undefined;

  const labels: Partial<
    Record<NonNullable<ReplyMessage["mediaType"]>, string>
  > = {
    photo: "Photo",
    video: "Video",
    video_note: "Video Message",
    sticker: "Sticker",
    voice: "Voice message",
    audio: "Audio",
    document: "File",
    animation: "GIF",
    poll: "Poll",
    location: "Location",
    venue: "Location",
  };

  return labels[type] ?? "Message";
}

function truncate(value: string | undefined, max: number) {
  if (!value) return NBSP;
  return value.length > max ? `${value.slice(0, max - 1)}…` : value;
}

function PremiumBackground({
  src,
  isRtl,
  withGiftSpace,
}: {
  src?: string;
  isRtl?: boolean | undefined;
  withGiftSpace?: boolean | undefined;
}) {
  if (!src) return null;

  const giftShift = withGiftSpace ? 12 : 0;

  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        overflow: "hidden",
        display: "flex",
      }}
    >
      {PREMIUM_ICON_POSITIONS.map((pos, index) => {
        const size = Math.round(16 * pos.scale);

        return (
          <img
            key={index}
            src={normalizeImageSrc(src)}
            width={size}
            height={size}
            style={{
              position: "absolute",
              width: size,
              height: size,
              opacity: pos.opacity,
              top: pos.block,

              ...(isRtl
                ? { left: pos.inline + giftShift }
                : { right: pos.inline + giftShift }),
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * Telegram-like Reply / EmbeddedMessage.
 *
 * Повторяет идею telegram-tt:
 * - фон зависит от peer color;
 * - слева абсолютная цветная/градиентная полоска;
 * - premium background emoji лежит отдельным слоем под текстом;
 * - gift emoji, если есть, лежит справа поверх фона;
 * - thumbnail абсолютный, а текст получает indent.
 */
export function Reply({
  reply,
  tokens,
}: {
  reply: ReplyMessage;
  tokens: TgTokens;
}) {
  const isRtl = Boolean(reply.isRtl);
  const isQuote = Boolean(reply.isQuote);

  const accent = reply.color ?? tokens.accent;
  const backgroundColor = reply.backgroundColor ?? tokens.replyBg;
  const barBackground = reply.barGradient ?? accent;

  const preview = reply.text ?? mediaTypeLabel(reply.mediaType) ?? NBSP;

  const thumbSrc = reply.thumbnailUrl
    ? normalizeImageSrc(reply.thumbnailUrl)
    : undefined;

  const hasThumb = Boolean(thumbSrc);
  const hasGiftEmoji = Boolean(reply.giftEmojiUrl);
  const hasPremiumBackground = Boolean(reply.premiumBackgroundEmojiUrl);

  const roundThumb = reply.mediaType === "video_note";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      style={{
        position: "relative",
        overflow: "hidden",

        display: "flex",
        flexDirection: "row",
        alignItems: "center",

        // minWidth gives the inner flex-grow content something to grow into,
        // so reply doesn't collapse to bar+thumb only. maxWidth caps it.
        minWidth: 240,
        maxWidth: REPLY_WIDTH,
        minHeight: isQuote ? 48 : 42,

        marginBottom: 2,

        paddingTop: 3,
        paddingBottom: 3,

        paddingLeft: isRtl ? (hasGiftEmoji ? 28 : 6) : 9,
        paddingRight: isRtl ? 9 : hasGiftEmoji ? 28 : 6,

        borderRadius: 4,
        boxSizing: "border-box",

        backgroundColor,
        color: tokens.text,
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          bottom: 0,

          ...(isRtl ? { right: 0 } : { left: 0 }),

          width: BAR_WIDTH,
          background: barBackground,
        }}
      />

      {hasPremiumBackground && (
        <PremiumBackground
          {...(reply.premiumBackgroundEmojiUrl ? { src: reply.premiumBackgroundEmojiUrl } : {})}
          isRtl={isRtl}
          withGiftSpace={hasGiftEmoji}
        />
      )}

      {hasThumb && (
        <img
          src={thumbSrc}
          width={THUMB_SIZE}
          height={THUMB_SIZE}
          style={{
            position: "absolute",
            top: 5,

            ...(isRtl ? { right: 8 } : { left: 8 }),

            width: THUMB_SIZE,
            height: THUMB_SIZE,
            borderRadius: roundThumb ? THUMB_SIZE / 2 : 4,
            objectFit: "cover",
          }}
        />
      )}

      {hasGiftEmoji && (
        <img
          src={normalizeImageSrc(reply.giftEmojiUrl!)}
          width={20}
          height={20}
          style={{
            position: "absolute",
            top: 4,

            ...(isRtl ? { left: 4 } : { right: 4 }),

            width: 20,
            height: 20,
          }}
        />
      )}

      <div
        style={{
          position: "relative",

          display: "flex",
          flexDirection: "column",
          justifyContent: "center",

          minWidth: 0,
          flexGrow: 1,
          flexBasis: 0,

          paddingLeft: hasThumb && !isRtl ? 38 : 0,
          paddingRight: hasThumb && isRtl ? 38 : 0,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",

            minWidth: 0,
            height: 18,

            fontSize: 14,
            fontWeight: 500,
            lineHeight: "18px",
            color: accent,

            overflow: "hidden",
            whiteSpace: "nowrap",
            textOverflow: "ellipsis",
          }}
        >
          <span>{truncate(reply.name, hasGiftEmoji ? 34 : 40)}</span>

          {reply.forwardName && (
            <span
              style={{
                marginLeft: isRtl ? 0 : 4,
                marginRight: isRtl ? 4 : 0,
                fontWeight: 400,
                opacity: 0.85,
              }}
            >
              ↱ {truncate(reply.forwardName, 24)}
            </span>
          )}

          {isQuote && (
            <span
              style={{
                marginLeft: "auto",
                paddingLeft: 4,
                fontSize: 11,
                lineHeight: "11px",
                color: accent,
              }}
            >
              ❞
            </span>
          )}
        </div>

        <div
          style={{
            minWidth: 0,
            height: isQuote ? 34 : 18,

            fontSize: 14,
            lineHeight: isQuote ? "17px" : "18px",
            color: tokens.text,
            opacity: 0.86,

            overflow: "hidden",
            whiteSpace: isQuote ? "normal" : "nowrap",
            textOverflow: "ellipsis",
          }}
        >
          {truncate(preview, isQuote ? 96 : hasThumb ? 48 : 68)}
        </div>
      </div>
    </div>
  );
}
