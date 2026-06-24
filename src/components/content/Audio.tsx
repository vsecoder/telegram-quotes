/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { playGlyphDataUri } from "../../render/icons.js";
import { normalizeImageSrc } from "../../render/util.js";
import { formatDuration } from "../../render/util.js";
import { Meta } from "../parts/Meta.js";
import type { TgTokens } from "../theme.js";
import type { AudioMedia } from "../../types/index.js";

export function Audio({ media, tokens, time }: { media: AudioMedia; tokens: TgTokens; time?: string | undefined }) {
  const cover = media.cover?.url ? normalizeImageSrc(media.cover.url) : undefined;
  const title = media.title || media.fileName || "Audio";
  const hasPerformer = Boolean(media.performer);

  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, paddingTop: 3, paddingBottom: 4, minWidth: 248 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, minWidth: 0, flexGrow: 1 }}>
        <div
          style={{
            position: "relative",
            width: 48,
            height: 48,
            borderRadius: 24,
            overflow: "hidden",
            backgroundColor: tokens.accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
          }}
        >
          {cover && (
            <img src={cover} width={48} height={48} style={{ position: "absolute", top: 0, left: 0, width: 48, height: 48, objectFit: "cover" }} />
          )}
          <img src={playGlyphDataUri()} width={16} height={18} style={{ width: 16, height: 18, marginLeft: 2 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", gap: 1, minWidth: 0, flexGrow: 1 }}>
          <div
            style={{
              fontSize: 16,
              fontWeight: 500,
              lineHeight: "20px",
              color: tokens.text,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {title}
          </div>
          <div style={{ display: "flex", alignItems: "center", minWidth: 0, fontSize: 14, lineHeight: "18px", color: tokens.meta }}>
            <div style={{ flexShrink: 0, fontVariantNumeric: "tabular-nums" }}>{formatDuration(media.durationSec)}</div>
            {hasPerformer && <div style={{ flexShrink: 0, marginLeft: 4, marginRight: 4 }}>{"\u2022"}</div>}
            {hasPerformer && (
              <div style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                {media.performer}
              </div>
            )}
          </div>
        </div>
      </div>
      {time && (
        <div style={{ display: "flex", paddingBottom: 1 }}>
          <Meta time={time} tokens={tokens} />
        </div>
      )}
    </div>
  );
}
