/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { playGlyphDataUri } from "../../render/icons.js";

const FONT_FAMILY = 'Inter, InterCyr, "Apple Color Emoji", "Segoe UI Emoji", "Noto Color Emoji", emoji, sans-serif';

export function MediaPill({ text, play, dot }: { text: string; play?: boolean; dot?: boolean }) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 5,
        backgroundColor: "rgba(0,0,0,0.35)",
        borderRadius: 7,
        paddingLeft: 6,
        paddingRight: 6,
        paddingTop: 3,
        paddingBottom: 3,
      }}
    >
      {play && <img src={playGlyphDataUri()} width={8} height={9} style={{ width: 8, height: 9 }} />}
      <div style={{ fontFamily: FONT_FAMILY, fontSize: 11, lineHeight: "12px", color: "#fff" }}>{text}</div>
      {dot && <div style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: "#fff" }} />}
    </div>
  );
}
