/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { normalizeImageSrc } from "../../render/util.js";
import { MediaPill } from "./MediaPill.js";
import type { StickerMedia } from "../../types/index.js";

function fit(width: number | undefined, height: number | undefined, max: number): { width: number; height: number } {
  if (!width || !height) return { width: max, height: max };
  const scale = max / Math.max(width, height);
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

export function Sticker({ media, time }: { media: StickerMedia; time?: string | undefined }) {
  const size = fit(media.width, media.height, 190);
  return (
    <div style={{ position: "relative", display: "flex" }}>
      <img
        src={normalizeImageSrc(media.file.url)}
        width={size.width}
        height={size.height}
        style={{ width: size.width, height: size.height, objectFit: "contain" }}
      />
      {time && (
        <div style={{ position: "absolute", right: 0, bottom: 6, display: "flex" }}>
          <MediaPill text={time} />
        </div>
      )}
    </div>
  );
}
