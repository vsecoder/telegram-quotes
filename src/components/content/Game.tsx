/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { normalizeImageSrc } from "../../render/util.js";
import { Meta } from "../parts/Meta.js";
import type { TgTokens } from "../theme.js";
import type { GameMedia } from "../../types/index.js";

const GAME_WIDTH = 288;
const GAME_IMAGE_HEIGHT = 162;

export function Game({ media, tokens, time }: { media: GameMedia; tokens: TgTokens; time?: string | undefined }) {
  const image = media.photo?.url ? normalizeImageSrc(media.photo.url) : undefined;

  return (
    <div style={{ display: "flex", flexDirection: "column", width: GAME_WIDTH, gap: 7 }}>
      {image && (
        <div style={{ width: GAME_WIDTH, height: GAME_IMAGE_HEIGHT, borderRadius: 8, overflow: "hidden", display: "flex", backgroundColor: "#243240" }}>
          <img src={image} width={GAME_WIDTH} height={GAME_IMAGE_HEIGHT} style={{ width: GAME_WIDTH, height: GAME_IMAGE_HEIGHT, objectFit: "cover" }} />
        </div>
      )}
      <div style={{ display: "flex", alignItems: "flex-end", gap: 8 }}>
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0, flexGrow: 1 }}>
          <div
            style={{
              color: tokens.accent,
              fontSize: 15,
              lineHeight: "19px",
              fontWeight: 500,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {media.title}
          </div>
          {media.description && (
            <div
              style={{
                color: tokens.text,
                fontSize: 14,
                lineHeight: "18px",
                maxHeight: 36,
                overflow: "hidden",
              }}
            >
              {media.description}
            </div>
          )}
        </div>
        {time && <Meta time={time} tokens={tokens} />}
      </div>
    </div>
  );
}
