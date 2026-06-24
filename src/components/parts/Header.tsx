/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import type { TgTokens } from "../theme.js";
import type { MessageSender } from "../../types/index.js";

/**
 * .message-title (telegram-tt): sender name, accent color, font-size text-0.125rem
 * (~14px), font-weight medium, line-height 1.25rem. Rank shows as a meta on the
 * right; via @bot follows the name.
 */
export function Header({ sender, tokens, viaBot }: { sender: MessageSender; tokens: TgTokens; viaBot?: string | undefined }) {
  const botName = viaBot ? (viaBot.startsWith("@") ? viaBot : `@${viaBot}`) : undefined;
  const displayName = sender.name ?? (sender.username ? `@${sender.username}` : "Unknown");
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12, height: 20 }}>
      <div style={{ display: "flex", alignItems: "center" }}>
        <div style={{ fontSize: 14, fontWeight: 500, lineHeight: "20px", color: tokens.accent }}>{displayName}</div>
        {sender.emojiStatus && (
          <img src={sender.emojiStatus} width={18} height={18} style={{ width: 18, height: 18, marginLeft: 4 }} />
        )}
        {botName && (
          <div style={{ display: "flex", marginLeft: 5, fontSize: 13, lineHeight: "20px", color: tokens.meta, whiteSpace: "pre" }}>
            {"via "}
            <span style={{ color: tokens.accent }}>{botName}</span>
          </div>
        )}
      </div>
      {sender.rank && <div style={{ fontSize: 13, lineHeight: "20px", color: tokens.meta, marginLeft: 12 }}>{sender.rank}</div>}
    </div>
  );
}
