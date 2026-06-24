/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { Meta } from "../parts/Meta.js";
import { splitRichSegments } from "./RichText.js";
import type { MessageEntity } from "../../types/index.js";
import type { TgTokens } from "../theme.js";

const MAX_TEXT_WIDTH = 448;
const FONT_SIZE = 16;
const LINE_HEIGHT = 21;
const META_HEIGHT = 16;

function getMetaLabel(time?: string, edited?: boolean) {
  if (!time) return "";
  return edited ? `edited ${time}` : time;
}

function estimateMetaWidth(label: string) {
  if (!label) return 0;
  return Math.ceil(label.length * 6.4 + 8);
}

/**
 * Telegram-like text content for Satori.
 *
 * Two layout strategies:
 * - Inline-only (no pre/blockquote): single flex-wrap row. Meta is rendered
 *   absolute bottom-right, with a trailing spacer reserving its footprint on
 *   the last line (Telegram Web uses float:right; Satori has no float).
 * - With blocks: column of rows. Inline runs are flex-wrap rows; blocks
 *   (CodeBlock/Blockquote) are siblings. Meta is appended inline at the end
 *   of the last inline run - using absolute positioning + a spacer in this
 *   mode makes Yoga inflate the bubble to its maxWidth.
 */
export function TextContent({
  text,
  entities,
  time,
  edited,
  tokens,
}: {
  text: string;
  entities?: MessageEntity[] | undefined;
  time?: string | undefined;
  edited?: boolean | undefined;
  tokens: TgTokens;
}) {
  const segments = splitRichSegments(text, entities, tokens);
  // Use column layout when there are multiple segments (blocks or paragraphs).
  // A single flex-wrap row holding multi-line text would distend to maxWidth
  // because newlines are forced via width:100% break-divs.
  const useColumn = segments.length > 1 || segments.some((s) => s.kind === "block");

  // Inline-only: original layout (flex-wrap + absolute meta).
  if (!useColumn) {
    const inlineNodes = segments.flatMap((s) => (s.kind === "inline" ? s.nodes : []));
    const metaLabel = getMetaLabel(time, edited);
    const reserveWidth = estimateMetaWidth(metaLabel);
    return (
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          minWidth: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            flexWrap: "wrap",
            alignItems: "baseline",
            // No maxWidth - Yoga treats max-width as preferred width and would
            // inflate the row to that value, distending the bubble.
            minWidth: 0,
            fontSize: FONT_SIZE,
            lineHeight: `${LINE_HEIGHT}px`,
            color: tokens.text,
          }}
        >
          {inlineNodes}
          {time && <div style={{ width: reserveWidth, height: META_HEIGHT, flexShrink: 0 }} />}
        </div>
        {time && (
          <div style={{ position: "absolute", right: 0, bottom: 1, display: "flex" }}>
            <Meta time={time} edited={edited} tokens={tokens} />
          </div>
        )}
      </div>
    );
  }

  // With blocks/multi-paragraph: column-of-rows.
  // Meta sits absolute bottom-right of the column root (right edge of the
  // widest child = the bubble's right side). When the last segment is inline,
  // we also reserve room in that row so meta doesn't overlap text.
  const lastIndex = segments.length - 1;
  const lastIsInline = segments[lastIndex]?.kind === "inline";
  const metaLabel2 = getMetaLabel(time, edited);
  const reserveWidth2 = estimateMetaWidth(metaLabel2);

  return (
    <div
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignSelf: "flex-start",
        minWidth: 0,
      }}
    >
      {segments.map((seg, i) => {
        if (seg.kind === "block") {
          return <React.Fragment key={`b-${i}`}>{seg.node}</React.Fragment>;
        }
        const isLastInline = lastIsInline && i === lastIndex;
        return (
          <div
            key={`i-${i}`}
            style={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "wrap",
              alignItems: "baseline",
              alignSelf: "flex-start",
              minWidth: 0,
              fontSize: FONT_SIZE,
              lineHeight: `${LINE_HEIGHT}px`,
              color: tokens.text,
            }}
          >
            {seg.nodes}
            {/* Reserve room so absolute meta doesn't overlap the last word. */}
            {time && isLastInline && (
              <div style={{ width: reserveWidth2, height: META_HEIGHT, flexShrink: 0 }} />
            )}
          </div>
        );
      })}
      {/* If the message ends with a block, add an empty row to host meta. */}
      {time && !lastIsInline && (
        <div style={{ display: "flex", height: META_HEIGHT, width: reserveWidth2, marginTop: 2 }} />
      )}
      {time && (
        <div style={{ position: "absolute", right: 0, bottom: 1, display: "flex" }}>
          <Meta time={time} edited={edited} tokens={tokens} />
        </div>
      )}
    </div>
  );
}
