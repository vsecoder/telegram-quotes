/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { formatDuration, normalizeImageSrc } from "../../render/util.js";
import { MediaPill } from "./MediaPill.js";
import type { AnimationMedia, VideoMedia } from "../../types/index.js";

const MAX_W = 288;
const MAX_H = 384;

function fit(width: number | undefined, height: number | undefined): { width: number; height: number } {
  if (!width || !height) return { width: MAX_W, height: Math.round(MAX_W * 0.66) };
  const scale = Math.min(MAX_W / width, MAX_H / height, 1.5);
  return { width: Math.round(width * scale), height: Math.round(height * scale) };
}

export function VideoMessage({
  media,
  time,
  overlay,
  flushTop,
  flushBottom,
  bleed = true,
}: {
  media: VideoMedia | AnimationMedia;
  time?: string | undefined;
  overlay: boolean;
  flushTop: boolean;
  flushBottom: boolean;
  bleed?: boolean | undefined;
}) {
  const preview = normalizeImageSrc(media.thumbnail?.url ?? media.file.url);
  const size = fit(media.width, media.height);
  const isGif = media.type === "animation";
  const cornerText = isGif ? "GIF" : media.durationSec != null ? formatDuration(media.durationSec) : undefined;

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        marginLeft: bleed ? -8 : 0,
        marginRight: bleed ? -8 : 0,
        marginTop: bleed && flushTop ? -5 : 0,
        marginBottom: bleed && flushBottom ? -6 : 0,
        overflow: "hidden",
        borderTopLeftRadius: flushTop ? 0 : 10,
        borderTopRightRadius: flushTop ? 0 : 10,
        borderBottomLeftRadius: flushBottom ? 0 : 10,
        borderBottomRightRadius: flushBottom ? 0 : 10,
      }}
    >
      <div style={{ width: size.width, height: size.height, display: "flex", overflow: "hidden", backgroundColor: "#243240" }}>
        {preview && (
          <img
            src={preview}
            width={size.width}
            height={size.height}
            style={{ width: size.width, height: size.height, objectFit: "cover" }}
          />
        )}
      </div>

      {cornerText && (
        <div style={{ position: "absolute", left: 6, bottom: 6, display: "flex" }}>
          <MediaPill text={cornerText} play={!isGif} />
        </div>
      )}

      {overlay && time && (
        <div style={{ position: "absolute", right: 6, bottom: 6, display: "flex" }}>
          <MediaPill text={time} />
        </div>
      )}
    </div>
  );
}
