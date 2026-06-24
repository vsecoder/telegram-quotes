/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { fileGlyphDataUri } from "../../render/icons.js";
import { normalizeImageSrc } from "../../render/util.js";
import { Meta } from "../parts/Meta.js";
import type { TgTokens } from "../theme.js";
import type { DocumentMedia } from "../../types/index.js";

function formatBytes(bytes: number | undefined): string | undefined {
  if (!bytes || bytes <= 0) return undefined;
  const units = ["B", "KB", "MB", "GB"];
  let v = bytes;
  let u = 0;
  while (v >= 1024 && u < units.length - 1) {
    v /= 1024;
    u++;
  }
  return `${v.toFixed(u === 0 ? 0 : 1)} ${units[u]}`;
}

function fileKind(media: DocumentMedia): string {
  const ext = media.fileName.split(".").pop()?.toUpperCase();
  if (media.mimeType?.startsWith("image/")) return "IMAGE";
  if (media.mimeType?.startsWith("video/")) return "VIDEO";
  if (media.mimeType?.startsWith("audio/")) return "AUDIO";
  if (media.mimeType === "application/pdf") return "PDF";
  return ext && ext.length <= 5 ? ext : "FILE";
}

/** File attachment: round accent icon + name + size; time at the size level. */
export function FileMessage({ media, tokens, time }: { media: DocumentMedia; tokens: TgTokens; time?: string | undefined }) {
  const sizeLabel = formatBytes(media.file.size);
  const kind = fileKind(media);
  const thumbnail = media.thumbnail?.url ? normalizeImageSrc(media.thumbnail.url) : undefined;
  return (
    <div style={{ display: "flex", alignItems: "flex-end", gap: 8, paddingTop: 2, paddingBottom: 2 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {thumbnail ? (
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 6,
              overflow: "hidden",
              display: "flex",
              backgroundColor: "#243240",
            }}
          >
            <img src={thumbnail} width={44} height={44} style={{ width: 44, height: 44, objectFit: "cover" }} />
          </div>
        ) : (
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 22,
              backgroundColor: tokens.accent,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img src={fileGlyphDataUri()} width={22} height={26} style={{ width: 22, height: 26 }} />
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div
            style={{
              fontSize: 16,
              lineHeight: "21px",
              color: tokens.text,
              whiteSpace: "nowrap",
              maxWidth: 328,
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {media.fileName}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ fontSize: 13, lineHeight: "17px", color: tokens.meta }}>{kind}</div>
            {sizeLabel && <div style={{ fontSize: 13, lineHeight: "17px", color: tokens.meta }}>{sizeLabel}</div>}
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
