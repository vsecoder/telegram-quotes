/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { Meta } from "../parts/Meta.js";
import { renderRichTextReact } from "./RichText.js";
import type { TgTokens } from "../theme.js";
import type { TodoMedia } from "../../types/index.js";

const MIN_WIDTH = 240;
const MAX_WIDTH = 360;

function completedCount(media: TodoMedia) {
  return media.items.filter((item) => item.completed).length;
}

function listType(media: TodoMedia) {
  if (media.othersCanComplete) return "Group to-do list";
  return "To-do list";
}

export function TodoList({ media, tokens, time }: { media: TodoMedia; tokens: TgTokens; time?: string | undefined }) {
  const count = completedCount(media);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minWidth: MIN_WIDTH,
        maxWidth: MAX_WIDTH,
        paddingTop: 2,
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          marginBottom: 8,
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            color: tokens.text,
            fontSize: 16,
            lineHeight: "20px",
            fontWeight: 500,
          }}
        >
          {renderRichTextReact(media.title, media.titleEntities, tokens)}
        </div>
        <div style={{ fontSize: 14, lineHeight: "18px", color: tokens.meta, marginTop: 2 }}>{listType(media)}</div>
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        {media.items.map((item) => (
          <div key={item.id} style={{ display: "flex", alignItems: "flex-start", paddingBottom: 8 }}>
            <div
              style={{
                width: 16,
                height: 20,
                marginRight: 8,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                color: tokens.accent,
                fontSize: 15,
                lineHeight: "16px",
                fontWeight: 600,
              }}
            >
              {item.completed ? (
                <img
                  width={14}
                  height={11}
                  style={{ width: 14, height: 11 }}
                  src={`data:image/svg+xml;utf8,${encodeURIComponent(
                    `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="11" viewBox="0 0 14 11"><path d="M1 6l4 4 8-9" fill="none" stroke="${tokens.accent}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
                  )}`}
                />
              ) : (
                <div style={{ width: 4, height: 4, borderRadius: 2, backgroundColor: tokens.accent }} />
              )}
            </div>
            <div style={{ display: "flex", flexDirection: "column", minWidth: 0, flexGrow: 1 }}>
              <div
                style={{
                  display: "flex",
                  flexWrap: "wrap",
                  color: item.completed ? tokens.meta : tokens.text,
                  fontSize: 15,
                  lineHeight: "20px",
                  textDecoration: item.completed ? "line-through" : "none",
                }}
              >
                {renderRichTextReact(item.title, item.entities, tokens)}
              </div>
              {item.completedByName && (
                <div style={{ color: tokens.meta, fontSize: 12, lineHeight: "16px" }}>{item.completedByName}</div>
              )}
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 8, marginTop: 2 }}>
        <div style={{ flexGrow: 1, textAlign: "center", color: tokens.meta, fontSize: 14, lineHeight: "18px" }}>
          {`${count} of ${media.items.length} completed`}
        </div>
        {time && <Meta time={time} tokens={tokens} />}
      </div>
    </div>
  );
}
