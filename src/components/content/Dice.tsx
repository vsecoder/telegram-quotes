/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { Meta } from "../parts/Meta.js";
import type { TgTokens } from "../theme.js";
import type { DiceMedia } from "../../types/index.js";

const DICE_WIDTH = 112;

export function Dice({ media, tokens, time }: { media: DiceMedia; tokens: TgTokens; time?: string | undefined }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", width: DICE_WIDTH, alignItems: "center", gap: 2, paddingTop: 2 }}>
      <div style={{ fontSize: 58, lineHeight: "64px", textAlign: "center" }}>{media.emoji || "\u{1F3B2}"}</div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
        <div
          style={{
            color: tokens.meta,
            fontSize: 12,
            lineHeight: "16px",
            whiteSpace: "nowrap",
          }}
        >
          value {media.value}
        </div>
        {time && <Meta time={time} tokens={tokens} />}
      </div>
    </div>
  );
}
