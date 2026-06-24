/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { Message } from "./Message.js";
import { tgTokens } from "./theme.js";
import type { QuoteMessage, QuoteRequest } from "../types/index.js";

// Bubble maxWidth (464, --max-width: 29rem) + avatar slot (33) + row gap (7) +
// canvas padding (16 * 2). Leaves a small margin so the bubble can wrap without
// being clipped by the canvas edge.
const DEFAULT_WIDTH = 560;
const DEFAULT_PADDING = 16;
const DEFAULT_BG_DARK = "#0e1621";
const DEFAULT_BG_LIGHT = "#cfd9e8";

/** Resolve the canvas width (used both for layout and the Satori call). */
export function canvasWidth(req: QuoteRequest): number {
  return req.width ?? DEFAULT_WIDTH;
}

function senderKey(message: QuoteMessage) {
  return message.from.id ?? message.from.username ?? message.from.name ?? "unknown";
}

/**
 * Canvas - the whole image: a vertical stack of messages on a background.
 * Consecutive messages from the same author are grouped (groupFirst/groupLast)
 * so the header / avatar / tail follow Telegram Web A behavior.
 */
export function Canvas({ req }: { req: QuoteRequest }) {
  const theme = req.theme ?? "dark";
  const padding = req.padding ?? DEFAULT_PADDING;
  const tokens = tgTokens(theme, undefined);
  const background = req.backgroundColor ?? (theme === "dark" ? DEFAULT_BG_DARK : DEFAULT_BG_LIGHT);
  const parseMode = req.parseMode ?? "markdown";

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 2,
        padding,
        width: canvasWidth(req),
        backgroundColor: background,
        color: tokens.text,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {req.messages.map((msg, i) => {
        const prev = req.messages[i - 1];
        const next = req.messages[i + 1];
        const groupFirst = !prev || senderKey(prev) !== senderKey(msg);
        const groupLast = !next || senderKey(next) !== senderKey(msg);
        return (
          <div
            key={i}
            style={{ display: "flex", marginTop: !prev || groupFirst ? (i === 0 ? 0 : 6) : 0 }}
          >
            <Message
              message={msg}
              theme={theme}
              parseMode={parseMode}
              groupFirst={groupFirst}
              groupLast={groupLast}
            />
          </div>
        );
      })}
    </div>
  );
}
