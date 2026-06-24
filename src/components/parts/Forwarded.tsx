/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { forwardGlyphDataUri } from "../../render/icons.js";
import type { TgTokens } from "../theme.js";
import type { ForwardOrigin } from "../../types/index.js";

/** Forwarded header: forward arrow + "Forwarded from <name>" on one line. */
export function Forwarded({ origin, tokens }: { origin: ForwardOrigin; tokens: TgTokens }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
      <img src={forwardGlyphDataUri(tokens.accent)} width={15} height={14} style={{ width: 15, height: 14 }} />
      <div style={{ fontSize: 14, lineHeight: "18px", color: tokens.meta }}>Forwarded from</div>
      <div style={{ fontSize: 14, fontWeight: 500, lineHeight: "18px", color: tokens.accent }}>{origin.name}</div>
    </div>
  );
}
