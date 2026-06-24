/** @jsxRuntime automatic @jsxImportSource react */
import React from "react";
import { normalizeImageSrc } from "../../render/util.js";
import { Meta } from "../parts/Meta.js";
import type { TgTokens } from "../theme.js";
import type { ContactMedia } from "../../types/index.js";

const CARD_WIDTH = 288;

function initials(media: ContactMedia): string {
  const first = media.firstName.trim().charAt(0);
  const last = media.lastName?.trim().charAt(0) ?? "";
  return `${first}${last}`.toUpperCase() || "?";
}

export function ContactCard({ media, tokens, time }: { media: ContactMedia; tokens: TgTokens; time?: string | undefined }) {
  const name = [media.firstName, media.lastName].filter(Boolean).join(" ");
  const avatar = media.photo?.url ? normalizeImageSrc(media.photo.url) : undefined;

  return (
    <div style={{ display: "flex", flexDirection: "column", width: CARD_WIDTH, paddingTop: 3, paddingBottom: 1 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <div
          style={{
            width: 44,
            height: 44,
            borderRadius: 22,
            overflow: "hidden",
            backgroundColor: tokens.accent,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 16,
            fontWeight: 600,
            lineHeight: "20px",
            flexShrink: 0,
          }}
        >
          {avatar ? <img src={avatar} width={44} height={44} style={{ width: 44, height: 44, objectFit: "cover" }} /> : initials(media)}
        </div>
        <div style={{ display: "flex", flexDirection: "column", minWidth: 0, flexGrow: 1 }}>
          <div
            style={{
              fontSize: 16,
              lineHeight: "20px",
              fontWeight: 500,
              color: tokens.text,
              whiteSpace: "nowrap",
              overflow: "hidden",
              textOverflow: "ellipsis",
            }}
          >
            {name}
          </div>
          <div style={{ fontSize: 14, lineHeight: "18px", color: tokens.meta, whiteSpace: "nowrap" }}>
            {media.phoneNumber}
          </div>
        </div>
        {time && <Meta time={time} tokens={tokens} />}
      </div>

      {media.userId && (
        <div style={{ display: "flex", flexDirection: "column", marginTop: 8 }}>
          <div style={{ height: 1, backgroundColor: tokens.replyBg }} />
          <div style={{ display: "flex", height: 34 }}>
            <div
              style={{
                display: "flex",
                flexBasis: "50%",
                alignItems: "center",
                justifyContent: "center",
                color: tokens.accent,
                fontSize: 13,
                lineHeight: "17px",
                fontWeight: 500,
              }}
            >
              Message
            </div>
            <div style={{ width: 1, backgroundColor: tokens.replyBg }} />
            <div
              style={{
                display: "flex",
                flexBasis: "50%",
                alignItems: "center",
                justifyContent: "center",
                color: tokens.accent,
                fontSize: 13,
                lineHeight: "17px",
                fontWeight: 500,
              }}
            >
              Add Contact
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
