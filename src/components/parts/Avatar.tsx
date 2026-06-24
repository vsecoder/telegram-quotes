/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import type { TgTokens } from "../theme.js";
import type { MessageSender } from "../../types/index.js";

const SIZE = 33;

function initials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0] ?? "")
      .join("")
      .toUpperCase() || "?"
  );
}

export function Avatar({ sender, tokens }: { sender: MessageSender; tokens: TgTokens }) {
  const img = sender.photo?.image?.url;
  const name = sender.name ?? sender.username ?? "Unknown";
  if (img) {
    return (
      <img src={img} width={SIZE} height={SIZE} style={{ width: SIZE, height: SIZE, borderRadius: SIZE / 2, objectFit: "cover" }} />
    );
  }
  return (
    <div
      style={{
        width: SIZE,
        height: SIZE,
        borderRadius: SIZE / 2,
        backgroundColor: tokens.accent,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        fontWeight: 600,
        fontSize: 14,
      }}
    >
      {sender.photo?.initials ?? initials(name)}
    </div>
  );
}
