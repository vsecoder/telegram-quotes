/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { normalizeImageSrc } from "../../render/util.js";
import { InlineButtons } from "./InlineButtons.js";
import { Audio } from "./Audio.js";
import { FileMessage } from "./FileMessage.js";
import { VideoMessage } from "./VideoMessage.js";
import type { TgTokens } from "../theme.js";
import type { WebPagePreview } from "../../types/index.js";

const BLOCK_MAX_W = 448;
const LARGE_PHOTO_MAX_W = 360;
const SMALL_PHOTO = 80;
const DESCRIPTION_MAX = 170;

function hostOf(url?: string): string | undefined {
  if (!url) return undefined;
  return url.replace(/^https?:\/\//, "").replace(/^www\./, "").split("/")[0];
}

function fitPhoto(w?: number, h?: number) {
  if (!w || !h) return { width: LARGE_PHOTO_MAX_W, height: Math.round(LARGE_PHOTO_MAX_W * 0.56) };
  const scale = Math.min(LARGE_PHOTO_MAX_W / w, 1);
  return { width: Math.round(w * scale), height: Math.round(h * scale) };
}

function trimDescription(value: string | undefined) {
  if (!value || value.length <= DESCRIPTION_MAX) return value;
  return `${value.slice(0, DESCRIPTION_MAX - 3).trimEnd()}...`;
}

/**
 * Link preview (telegram-tt WebPage): accent bar + tinted background, site-name
 * (semibold accent), title (semibold), description, and a preview image - large
 * below the text, or a small 80px square to the right.
 */
export function WebPage({ webPage, tokens }: { webPage: WebPagePreview; tokens: TgTokens }) {
  const photoSrc = webPage.photo?.url ? normalizeImageSrc(webPage.photo.url) : undefined;
  const hasInlineMedia = Boolean(webPage.video || webPage.audio || webPage.document);
  const imageOnly = Boolean(
    webPage.photo &&
      !webPage.siteName &&
      !webPage.title &&
      !webPage.description &&
      !hasInlineMedia &&
      !webPage.button
  );
  const name = webPage.siteName ?? (imageOnly ? undefined : hostOf(webPage.url));
  const small = webPage.smallPhoto && photoSrc && !hasInlineMedia;
  const large = !webPage.smallPhoto && photoSrc && !hasInlineMedia;
  const description = trimDescription(webPage.description);
  const hasTextBlock = Boolean(name || webPage.title || description);

  const textBlock = hasTextBlock ? (
    <div style={{ display: "flex", flexDirection: "column", minWidth: 0, fontSize: 15, lineHeight: "19px", color: tokens.text }}>
      {name && <div style={{ fontWeight: 600, color: tokens.accent, marginBottom: 2 }}>{name}</div>}
      {webPage.title && <div style={{ fontWeight: 600, marginBottom: 2 }}>{webPage.title}</div>}
      {description && <div>{description}</div>}
    </div>
  ) : undefined;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        maxWidth: BLOCK_MAX_W,
        minWidth: 0,
        marginTop: 4,
        marginBottom: 2,
        paddingTop: 3,
        paddingBottom: 3,
        paddingLeft: 9,
        paddingRight: 6,
        borderRadius: 4,
        backgroundColor: tokens.replyBg,
      }}
    >
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 3, backgroundColor: tokens.accent }} />

      {small ? (
        <div style={{ display: "flex", flexDirection: "row", alignItems: "flex-start", gap: 8, minWidth: 0 }}>
          {textBlock}
          <img
            src={photoSrc}
            width={SMALL_PHOTO}
            height={SMALL_PHOTO}
            style={{ width: SMALL_PHOTO, height: SMALL_PHOTO, borderRadius: 4, objectFit: "cover", flexShrink: 0 }}
          />
        </div>
      ) : (
        <>
          {textBlock}
          {large && (
            <img
              src={photoSrc}
              {...fitPhoto(webPage.photo?.width, webPage.photo?.height)}
              style={{ ...fitPhoto(webPage.photo?.width, webPage.photo?.height), borderRadius: 4, objectFit: "cover", marginTop: hasTextBlock ? 4 : 0 }}
            />
          )}
          {webPage.video && (
            <div style={{ display: "flex", marginTop: 4 }}>
              <VideoMessage media={webPage.video} overlay={false} flushTop={false} flushBottom={false} bleed={false} />
            </div>
          )}
          {webPage.audio && (
            <div style={{ display: "flex", marginTop: 6 }}>
              <Audio media={webPage.audio} tokens={tokens} />
            </div>
          )}
          {webPage.document && (
            <div style={{ display: "flex", marginTop: 6 }}>
              <FileMessage media={webPage.document} tokens={tokens} />
            </div>
          )}
        </>
      )}

      {webPage.button && (
        <div style={{ display: "flex", flexDirection: "column", marginTop: 6, marginBottom: -3 }}>
          <div style={{ height: 1, backgroundColor: tokens.replyBg }} />
          <InlineButtons keyboard={[[webPage.button]]} tokens={tokens} minWidth={180} />
        </div>
      )}
    </div>
  );
}
