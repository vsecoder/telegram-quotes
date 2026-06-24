/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { lockGlyphDataUri, starGlyphDataUri } from "../../render/icons.js";
import { MediaPill } from "./MediaPill.js";
import { PhotoAlbum } from "./PhotoAlbum.js";
import type { PaidMedia as PaidMediaType } from "../../types/index.js";

const PAID_W = 288;
const PAID_H = 176;
const FONT_FAMILY = 'Inter, InterCyr, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif';

function formatStars(stars: number) {
  return new Intl.NumberFormat("en-US").format(Math.max(0, Math.round(stars)));
}

function Placeholder({ count }: { count: number | undefined }) {
  const label = count && count > 1 ? `${count} media` : "Paid media";
  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        width: PAID_W,
        height: PAID_H,
        overflow: "hidden",
        backgroundColor: "#243240",
      }}
    >
      <div style={{ position: "absolute", left: 0, top: 0, width: PAID_W, height: PAID_H, backgroundColor: "#1f2a37" }} />
      <div style={{ position: "absolute", left: 0, top: 0, width: PAID_W, height: PAID_H, opacity: 0.16, display: "flex", flexWrap: "wrap" }}>
        {Array.from({ length: 12 }).map((_, index) => (
          <div key={index} style={{ width: 72, height: 59, borderRight: "1px solid rgba(255,255,255,0.28)", borderBottom: "1px solid rgba(255,255,255,0.28)" }} />
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 12,
          bottom: 10,
          fontFamily: FONT_FAMILY,
          fontSize: 13,
          lineHeight: "17px",
          color: "rgba(255,255,255,0.72)",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function PaidOverlay({ media }: { media: PaidMediaType }) {
  const unlockText = media.unlockText ?? "Unlock";
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: "rgba(0,0,0,0.42)",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 42,
            height: 42,
            borderRadius: 21,
            backgroundColor: "rgba(0,0,0,0.38)",
          }}
        >
          <img src={lockGlyphDataUri()} width={22} height={22} style={{ width: 22, height: 22 }} />
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 6,
            padding: "6px 10px",
            borderRadius: 14,
            backgroundColor: "rgba(0,0,0,0.52)",
            color: "#fff",
            fontFamily: FONT_FAMILY,
            fontSize: 13,
            lineHeight: "16px",
            fontWeight: 500,
          }}
        >
          <span>{unlockText}</span>
          <img src={starGlyphDataUri()} width={15} height={15} style={{ width: 15, height: 15 }} />
          <span>{formatStars(media.stars)}</span>
        </div>
      </div>
    </div>
  );
}

export function PaidMedia({
  media,
  time,
  overlay,
  flushTop,
  flushBottom,
}: {
  media: PaidMediaType;
  time?: string | undefined;
  overlay: boolean;
  flushTop: boolean;
  flushBottom: boolean;
}) {
  const hasItems = Boolean(media.items?.length);
  const showTime = overlay && time;
  const topRadius = flushTop ? 0 : 10;
  const bottomRadius = flushBottom ? 0 : 10;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        width: hasItems && media.items!.length > 1 ? 384 : "auto",
        minWidth: hasItems && media.items!.length > 1 ? 220 : undefined,
        marginLeft: -8,
        marginRight: -8,
        marginTop: flushTop ? -5 : 0,
        marginBottom: flushBottom ? -6 : 0,
        overflow: "hidden",
        borderTopLeftRadius: topRadius,
        borderTopRightRadius: topRadius,
        borderBottomLeftRadius: bottomRadius,
        borderBottomRightRadius: bottomRadius,
      }}
    >
      {hasItems ? (
        <PhotoAlbum items={media.items!} overlay={false} flushTop={false} flushBottom={false} bleed={false} />
      ) : (
        <Placeholder count={media.mediaCount} />
      )}
      <PaidOverlay media={media} />
      {showTime && (
        <div style={{ position: "absolute", right: 6, bottom: 6, display: "flex" }}>
          <MediaPill text={time} />
        </div>
      )}
    </div>
  );
}
