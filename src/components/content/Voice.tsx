/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { playGlyphDataUri } from "../../render/icons.js";
import { formatDuration } from "../../render/util.js";
import { Meta } from "../parts/Meta.js";
import type { TgTokens } from "../theme.js";
import type { VoiceMedia } from "../../types/index.js";

const DEFAULT_WAVEFORM = [
  6, 22, 31, 28, 22, 28, 18, 9, 2, 9, 6, 18, 9, 2, 9, 6, 13, 18, 11, 18, 16, 6,
  22, 31, 28, 22, 28, 13, 18, 11, 18, 16, 6, 22, 31, 28, 22, 28, 18, 9, 2, 9, 6,
  18, 9, 2, 9, 6, 13, 18, 11, 18, 16, 6, 22, 31, 28, 22, 28, 13, 18, 11, 18, 16,
];

function waveformBars(waveform: number[] | undefined, color: string) {
  const MAX_BARS = 44;
  let amps = waveform && waveform.length > 0 ? waveform : DEFAULT_WAVEFORM;
  if (amps.length > MAX_BARS) {
    const step = amps.length / MAX_BARS;
    amps = Array.from(
      { length: MAX_BARS },
      (_, i) => amps[Math.floor(i * step)]!,
    );
  }
  return amps.map((a, i) => {
    const norm = Math.max(0, Math.min(31, a)) / 31;
    const height = 2 + Math.round(norm * 12);
    return (
      <div
        key={i}
        style={{ width: 2, height, borderRadius: 1, backgroundColor: color }}
      />
    );
  });
}

/** Voice message: accent play button, waveform, duration; time at duration level. */
export function Voice({
  media,
  tokens,
  time,
}: {
  media: VoiceMedia;
  tokens: TgTokens;
  time?: string | undefined;
}) {
  const accent = tokens.accent;
  return (
    <div
      style={{
        display: "flex",
        alignItems: "flex-end",
        gap: 8,
        paddingTop: 2,
        paddingBottom: 2,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            backgroundColor: accent,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <img
            src={playGlyphDataUri()}
            width={16}
            height={18}
            style={{ width: 16, height: 18, marginLeft: 2 }}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 5,
            justifyContent: "center",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "flex-end",
              gap: 2,
              height: 14,
            }}
          >
            {waveformBars(media.waveform, accent)}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <div style={{ fontSize: 11, lineHeight: "11px", color: accent }}>
              {formatDuration(media.durationSec)}
            </div>
            <div
              style={{
                width: 4,
                height: 4,
                borderRadius: 2,
                backgroundColor: accent,
              }}
            />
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
