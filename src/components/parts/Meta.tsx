/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import type { TgTokens } from "../theme.js";

/**
 * Telegram-like MessageMeta for text bubbles.
 *
 * В текстовом bubble meta без фона, маленькая, вторичным цветом.
 */
export function Meta({
  time,
  edited,
  tokens,
}: {
  time: string;
  edited?: boolean | undefined;
  tokens: TgTokens;
}) {
  const label = edited ? `edited ${time}` : time;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "flex-end",

        height: 16,

        fontSize: 12,
        lineHeight: "12px",
        color: tokens.meta,

        whiteSpace: "nowrap",
        flexShrink: 0,
      }}
    >
      {label}
    </div>
  );
}
