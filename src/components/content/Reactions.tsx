/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { normalizeImageSrc } from "../../render/util.js";
import type { TgTokens } from "../theme.js";
import type { Reaction } from "../../types/index.js";

/**
 * Reaction pills, ported from telegram-tt ReactionButton.module.scss:
 * height 1.875rem, radius 1.75rem, padding 0 .375 0 .25, gap .125, medium.
 * Background --color-reaction (dark: rgba(255,255,255,.1)). The chosen highlight
 * is dropped on purpose (these are quotes, not an interactive client).
 */
function Pill({ reaction, tokens }: { reaction: Reaction; tokens: TgTokens }) {
  const bg = tokens.text === "#000000" ? "rgba(0,0,0,0.08)" : "rgba(255,255,255,0.1)";
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        height: 30,
        paddingLeft: 4,
        paddingRight: 6,
        borderRadius: 28,
        backgroundColor: bg,
        marginRight: 4,
        marginTop: 4,
      }}
    >
      {reaction.emojiUrl ? (
        <img src={normalizeImageSrc(reaction.emojiUrl)} width={20} height={20} style={{ width: 20, height: 20 }} />
      ) : (
        reaction.emoji && <div style={{ fontSize: 16, lineHeight: "20px" }}>{reaction.emoji}</div>
      )}
      {reaction.count > 0 && (
        <div style={{ fontSize: 14, fontWeight: 500, lineHeight: "20px", color: tokens.text }}>{String(reaction.count)}</div>
      )}
    </div>
  );
}

export function Reactions({ reactions, tokens }: { reactions: Reaction[]; tokens: TgTokens }) {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", marginTop: 2, maxWidth: 448 }}>
      {reactions.map((r, i) => (
        <Pill key={i} reaction={r} tokens={tokens} />
      ))}
    </div>
  );
}
