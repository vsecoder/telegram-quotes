/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { formatDuration, normalizeImageSrc } from "../../render/util.js";
import { MediaPill } from "./MediaPill.js";
import type { TgTokens } from "../theme.js";
import type { VideoNoteMedia } from "../../types/index.js";

export function VideoNote({
  media,
  tokens,
  time,
}: {
  media: VideoNoteMedia;
  tokens: TgTokens;
  time?: string | undefined;
}) {
  const diameter = media.length || 200;
  const preview = normalizeImageSrc(media.thumbnail?.url ?? media.file.url);

  return (
    <div style={{ position: "relative", display: "flex" }}>
      <div
        style={{
          padding: 1,
          borderRadius: (diameter + 2) / 2,
          backgroundColor: tokens.accent,
          display: "flex",
        }}
      >
        <div
          style={{
            width: diameter,
            height: diameter,
            borderRadius: diameter / 2,
            overflow: "hidden",
            display: "flex",
            backgroundColor: "#1c2733",
          }}
        >
          {preview && (
            <img
              src={preview}
              width={diameter}
              height={diameter}
              style={{ width: diameter, height: diameter, objectFit: "cover" }}
            />
          )}
        </div>
      </div>

      <div style={{ position: "absolute", left: 6, bottom: 10, display: "flex" }}>
        <MediaPill text={formatDuration(media.durationSec ?? 0)} dot />
      </div>

      {time && (
        <div style={{ position: "absolute", right: 6, bottom: 10, display: "flex" }}>
          <MediaPill text={time} />
        </div>
      )}
    </div>
  );
}
