/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { Meta } from "../parts/Meta.js";
import type { TgTokens } from "../theme.js";
import type { PollMedia, PollOption } from "../../types/index.js";

const POLL_MIN_W = 240;

function votesLabel(n: number): string {
  if (n <= 0) return "No votes";
  return `${n} vote${n === 1 ? "" : "s"}`;
}

function Option({ option, tokens }: { option: PollOption; tokens: TgTokens }) {
  const pct = Math.max(0, Math.min(100, Math.round(option.voterPercent ?? 0)));
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
        <div style={{ width: 38, fontWeight: 600, fontSize: 15, lineHeight: "20px", color: tokens.text }}>{`${pct}%`}</div>
        <div style={{ display: "flex", flexGrow: 1, flexBasis: 0, minWidth: 0, fontSize: 15, lineHeight: "20px", color: tokens.accent }}>
          {option.text}
        </div>
        {option.voters != null && (
          <div style={{ fontSize: 14, lineHeight: "20px", color: tokens.meta }}>{String(option.voters)}</div>
        )}
      </div>
      <div style={{ display: "flex", height: 4, borderRadius: 2, backgroundColor: "rgba(255,255,255,0.12)" }}>
        <div style={{ width: `${pct}%`, height: 4, borderRadius: 2, backgroundColor: tokens.accent }} />
      </div>
    </div>
  );
}

/** Poll / quiz: question, options with percent/text/bar/count, votes + time. */
export function Poll({ media, tokens, time }: { media: PollMedia; tokens: TgTokens; time?: string | undefined }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, minWidth: POLL_MIN_W, maxWidth: 448 }}>
      <div style={{ fontSize: 16, fontWeight: 600, lineHeight: "21px", color: tokens.text }}>{media.question}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {media.options.map((o, i) => (
          <Option key={i} option={o} tokens={tokens} />
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ fontSize: 13, lineHeight: "16px", color: tokens.meta }}>{votesLabel(media.totalVoters ?? 0)}</div>
        {time && <Meta time={time} tokens={tokens} />}
      </div>
    </div>
  );
}
